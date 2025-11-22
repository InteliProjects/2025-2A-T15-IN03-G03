import os
import tempfile
from typing import Dict, List, Optional, Any
from datetime import datetime

from fastapi import FastAPI, File, UploadFile, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

import pandas as pd
import numpy as np
import joblib
from pathlib import Path
from scipy import stats
from sklearn.preprocessing import StandardScaler

from logistic_regression_model import create_robust_features, COLS_TO_REMOVE

app = FastAPI(title="API Análise de Risco de Reprovação")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

trained_models = {}

def load_models():
    """Carrega modelos pré-treinados"""
    global trained_models
    
    models_path = Path("models")
    if models_path.exists():
        for week in [4, 8, 12, 15]:
            model_file = models_path / f"model_week_{week}.joblib"
            if model_file.exists():
                trained_models[f'week{week}'] = joblib.load(model_file)

def preprocess_missing_values(df: pd.DataFrame) -> pd.DataFrame:
    """
    Trata valores ausentes seguindo a lógica do notebook:
    - Variáveis de notas: substituir NaN por 0 (não participação)
    - Variáveis de tempo: substituir NaN por 0 (não participação)
    - Variáveis categóricas: preencher com moda se necessário
    """
    df_processed = df.copy()
    
    # 1. Variáveis numéricas de notas (parciais, projetos, talleres, quizzes)
    numeric_grade_cols = [col for col in df_processed.columns 
                         if any(x in col for x in ['Quiz', 'Parcial', 'Proyecto', 'Taller', 'Quices'])]
    
    for col in numeric_grade_cols:
        if col in df_processed.columns:
            # Converter para numérico se necessário
            df_processed[col] = pd.to_numeric(df_processed[col], errors='coerce')
            # Substituir NaN e infinitos por 0
            df_processed[col] = df_processed[col].replace([np.inf, -np.inf], np.nan)
            df_processed[col] = df_processed[col].fillna(0)
    
    # 2. Variáveis de tempo
    time_cols = [col for col in df_processed.columns if 'Tiempo' in col or 'Tempo' in col]
    for col in time_cols:
        if col in df_processed.columns:
            # Tratar valores que vêm como strings (ex: "10 minutos", "5 min", etc.)
            if df_processed[col].dtype == 'object':
                def parse_time(val):
                    if pd.isna(val):
                        return 0
                    if isinstance(val, (int, float)):
                        return val
                    # Tentar extrair número da string
                    val_str = str(val).lower()
                    # Remover "minutos", "min", "m", etc.
                    val_str = val_str.replace('minutos', '').replace('minuto', '').replace('min', '').replace('m', '').strip()
                    try:
                        return float(val_str)
                    except:
                        return 0
                
                df_processed[col] = df_processed[col].apply(parse_time)
            else:
                df_processed[col] = pd.to_numeric(df_processed[col], errors='coerce')
            
            # Converter segundos para minutos se necessário
            # Se a média dos valores não-zero for > 60, provavelmente está em segundos
            non_zero_values = df_processed[col][df_processed[col] > 0]
            if len(non_zero_values) > 0:
                mean_value = non_zero_values.mean()
                if mean_value > 60:  # Provavelmente em segundos
                    df_processed[col] = df_processed[col] / 60  # Converter para minutos
            
            # Substituir NaN e infinitos por 0
            df_processed[col] = df_processed[col].replace([np.inf, -np.inf], np.nan)
            df_processed[col] = df_processed[col].fillna(0)
    
    # 3. Variáveis categóricas importantes
    categorical_cols = ['Aprobo', 'MejoraNotaQuices', 'Semestre', 'STEM', 'Edad']
    for col in categorical_cols:
        if col in df_processed.columns:
            missing_count = df_processed[col].isnull().sum()
            if missing_count > 0:
                mode_value = df_processed[col].mode()
                if len(mode_value) > 0:
                    df_processed[col] = df_processed[col].fillna(mode_value[0])
    
    return df_processed


def treat_outliers(df: pd.DataFrame) -> pd.DataFrame:
    """
    Trata outliers usando winsorização (5% e 95% percentis)
    conforme a lógica do notebook
    """
    df_treated = df.copy()
    
    # Variáveis numéricas para tratamento de outliers
    numeric_cols = ['Parcial_1', 'Parcial_2', 'Proyecto_Parte1', 'Proyecto_Parte2', 
                   'Talleres', 'Quices', 'Calificación_Oficial']
    
    # Adicionar colunas de quiz
    quiz_cols = [col for col in df_treated.columns if col.startswith('Quiz') and col[4:].isdigit()]
    numeric_cols.extend(quiz_cols)
    
    # Filtrar apenas colunas que existem
    numeric_cols = [col for col in numeric_cols if col in df_treated.columns]
    
    for col in numeric_cols:
        if df_treated[col].dtype in ['float64', 'int64']:
            # Calcular percentis
            lower_percentile = df_treated[col].quantile(0.05)
            upper_percentile = df_treated[col].quantile(0.95)
            
            # Aplicar winsorização
            df_treated[col] = df_treated[col].clip(lower=lower_percentile, upper=upper_percentile)
    
    return df_treated


def encode_categorical_variables(df: pd.DataFrame) -> pd.DataFrame:
    """
    Codifica variáveis categóricas se necessário.
    Se já estiver em formato one-hot encoding, apenas valida.
    """
    df_encoded = df.copy()
    
    # Verificar se já está em formato one-hot encoding
    has_onehot = (
        'MejoraNotaQuices_True' in df_encoded.columns or
        'Edad_Mayor' in df_encoded.columns or
        'STEM_SI' in df_encoded.columns
    )
    
    if has_onehot:
        # Já está em formato one-hot, não precisa codificar
        # Apenas garantir que não há valores nulos
        onehot_cols = ['MejoraNotaQuices_True', 'MejoraNotaQuices_False', 
                       'Edad_Mayor', 'Edad_Menor', 'STEM_SI', 'STEM_NO']
        for col in onehot_cols:
            if col in df_encoded.columns:
                # Substituir infinitos por NaN antes de preencher
                df_encoded[col] = df_encoded[col].replace([np.inf, -np.inf], np.nan)
                df_encoded[col] = df_encoded[col].fillna(0).astype(int)
    
    # Codificar Aprobo se existir
    if 'Aprobo' in df_encoded.columns:
        # Codificação binária para aprovação (não é usada na predição)
        mapping = {'Reprobó': 0, 'Aprobó': 1, 'Desconhecido': 0}
        if df_encoded['Aprobo'].dtype == 'object':
            df_encoded['Aprobo'] = df_encoded['Aprobo'].map(mapping)
            df_encoded['Aprobo'] = df_encoded['Aprobo'].fillna(0).astype(int)
    
    # Codificar Semestre se existir
    if 'Semestre' in df_encoded.columns and df_encoded['Semestre'].dtype == 'object':
        # Criar um mapeamento dinâmico baseado nos valores únicos
        unique_vals = df_encoded['Semestre'].unique()
        sorted_vals = sorted([v for v in unique_vals if pd.notna(v)])
        mapping = {val: idx for idx, val in enumerate(sorted_vals)}
        df_encoded['Semestre'] = df_encoded['Semestre'].map(mapping)
        df_encoded['Semestre'] = df_encoded['Semestre'].fillna(0).astype(int)
    
    return df_encoded


def normalize_numeric_variables(df: pd.DataFrame) -> pd.DataFrame:
    """
    Normaliza variáveis numéricas usando StandardScaler (Z-score)
    conforme a lógica do notebook
    """
    df_normalized = df.copy()
    
    # Identificar variáveis numéricas para normalização
    numeric_to_normalize = ['Parcial_1', 'Parcial_2', 'Proyecto_Parte1', 'Proyecto_Parte2', 
                           'Talleres', 'Quices']
    
    # Adicionar colunas de quiz
    quiz_cols = [col for col in df_normalized.columns if col.startswith('Quiz') and col[4:].isdigit()]
    numeric_to_normalize.extend(quiz_cols)
    
    # Adicionar colunas de tempo
    time_cols = [col for col in df_normalized.columns if 'TiempoQ' in col]
    numeric_to_normalize.extend(time_cols)
    
    # Filtrar apenas colunas que existem no dataset
    numeric_to_normalize = [col for col in numeric_to_normalize if col in df_normalized.columns]
    
    # Aplicar normalização usando StandardScaler (Z-score)
    scaler = StandardScaler()
    
    for col in numeric_to_normalize:
        if df_normalized[col].dtype in ['float64', 'int64']:
            # Obter dados não nulos
            non_null_mask = df_normalized[col].notna()
            
            if non_null_mask.sum() > 1:  # Precisa de pelo menos 2 valores para calcular std
                # Normalizar valores não nulos
                normalized_values = scaler.fit_transform(df_normalized.loc[non_null_mask, [col]])
                df_normalized.loc[non_null_mask, col + '_normalized'] = normalized_values.flatten()
    
    return df_normalized


def normalize_csv_format(df: pd.DataFrame) -> tuple[pd.DataFrame, List[str]]:
    """
    Normaliza o formato do CSV para o formato esperado pelo modelo.
    Mantém o formato one-hot encoding se já existir (compatível com modelos treinados).
    """
    warnings = []
    df_normalized = df.copy()
    
    # Verificar se já está em formato one-hot encoding (formato dos modelos treinados)
    has_onehot = (
        'MejoraNotaQuices_True' in df_normalized.columns or
        'Edad_Mayor' in df_normalized.columns or
        'STEM_SI' in df_normalized.columns
    )
    
    if has_onehot:
        # Manter formato one-hot encoding (compatível com modelos)
        warnings.append("Formato one-hot encoding detectado. Mantendo formato original do modelo.")
        
        # Garantir que todas as colunas one-hot existam
        if 'MejoraNotaQuices_True' not in df_normalized.columns:
            df_normalized['MejoraNotaQuices_True'] = 0
        if 'MejoraNotaQuices_False' not in df_normalized.columns:
            df_normalized['MejoraNotaQuices_False'] = 1
        
        if 'Edad_Mayor' not in df_normalized.columns:
            df_normalized['Edad_Mayor'] = 1
        if 'Edad_Menor' not in df_normalized.columns:
            df_normalized['Edad_Menor'] = 0
        
        if 'STEM_SI' not in df_normalized.columns:
            df_normalized['STEM_SI'] = 0
        if 'STEM_NO' not in df_normalized.columns:
            df_normalized['STEM_NO'] = 1
    else:
        # Converter formato original para one-hot encoding
        if 'MejoraNotaQuices' in df_normalized.columns:
            # Converter para boolean se string
            if df_normalized['MejoraNotaQuices'].dtype == 'object':
                df_normalized['MejoraNotaQuices'] = df_normalized['MejoraNotaQuices'].map(
                    {'True': True, 'False': False, 'true': True, 'false': False}
                )
            # Preencher NaN antes de converter
            df_normalized['MejoraNotaQuices'] = df_normalized['MejoraNotaQuices'].fillna(False)
            df_normalized['MejoraNotaQuices_True'] = df_normalized['MejoraNotaQuices'].astype(int)
            df_normalized['MejoraNotaQuices_False'] = (1 - df_normalized['MejoraNotaQuices'].astype(int))
            df_normalized = df_normalized.drop('MejoraNotaQuices', axis=1)
        else:
            df_normalized['MejoraNotaQuices_True'] = 0
            df_normalized['MejoraNotaQuices_False'] = 1
        
        if 'Edad' in df_normalized.columns:
            # Preencher NaN com valor padrão antes de comparar
            df_normalized['Edad'] = df_normalized['Edad'].fillna('Mayor')
            df_normalized['Edad_Mayor'] = (df_normalized['Edad'].astype(str).str.lower() == 'mayor').astype(int)
            df_normalized['Edad_Menor'] = (df_normalized['Edad'].astype(str).str.lower() == 'menor').astype(int)
            df_normalized = df_normalized.drop('Edad', axis=1)
        else:
            df_normalized['Edad_Mayor'] = 1
            df_normalized['Edad_Menor'] = 0
        
        if 'STEM' in df_normalized.columns:
            # Preencher NaN com valor padrão antes de comparar
            df_normalized['STEM'] = df_normalized['STEM'].fillna('NO')
            df_normalized['STEM_SI'] = (df_normalized['STEM'].astype(str).str.upper() == 'SI').astype(int)
            df_normalized['STEM_NO'] = (df_normalized['STEM'].astype(str).str.upper() == 'NO').astype(int)
            df_normalized = df_normalized.drop('STEM', axis=1)
        else:
            df_normalized['STEM_SI'] = 0
            df_normalized['STEM_NO'] = 1
        
        warnings.append("Formato original detectado. Convertido para one-hot encoding.")
    
    # Remover colunas desnecessárias se existirem
    cols_to_drop = []
    if 'Horario' in df_normalized.columns:
        cols_to_drop.append('Horario')
    if 'Periodo' in df_normalized.columns:
        # Converter Periodo para Semestre se necessário
        if 'Semestre' not in df_normalized.columns:
            df_normalized['Semestre'] = df_normalized['Periodo']
        cols_to_drop.append('Periodo')
    
    # Remover colunas de data dos quizzes
    fecha_cols = [col for col in df_normalized.columns if col.startswith('Fecha_Quiz')]
    cols_to_drop.extend(fecha_cols)
    
    # Remover colunas de processamento
    if 'Calificación_Oficial' in df_normalized.columns:
        cols_to_drop.append('Calificación_Oficial')
    if 'DesvPad_Quizzes' in df_normalized.columns:
        cols_to_drop.append('DesvPad_Quizzes')
    
    if cols_to_drop:
        df_normalized = df_normalized.drop([col for col in cols_to_drop if col in df_normalized.columns], axis=1)
        if cols_to_drop:
            warnings.append(f"Removidas colunas desnecessárias: {', '.join(cols_to_drop[:5])}" + ("..." if len(cols_to_drop) > 5 else ""))
    
    return df_normalized, warnings


def validate_and_normalize_csv(df: pd.DataFrame, week: int) -> tuple[pd.DataFrame, List[str]]:
    """
    Valida e normaliza o CSV para garantir que tenha a estrutura mínima necessária.
    Retorna o dataframe normalizado e uma lista de avisos/mensagens.
    """
    warnings = []
    df_normalized = df.copy()
    
    # Colunas essenciais que devem existir (baseado na semana)
    essential_cols = {
        4: ['Parcial_1', 'Proyecto_Parte1', 'Talleres'],
        8: ['Parcial_1', 'Proyecto_Parte1', 'Talleres'],
        12: ['Parcial_1', 'Parcial_2', 'Proyecto_Parte1', 'Proyecto_Parte2', 'Talleres'],
        15: ['Parcial_1', 'Parcial_2', 'Proyecto_Parte1', 'Proyecto_Parte2', 'Talleres']
    }
    
    required_for_week = essential_cols.get(week, essential_cols[4])
    
    # Verificar se colunas essenciais existem
    missing_cols = [col for col in required_for_week if col not in df_normalized.columns]
    
    # Se colunas essenciais estão faltando, criar com valores padrão
    for col in missing_cols:
        df_normalized[col] = 0.0
        warnings.append(f"Coluna '{col}' ausente. Criada com valor 0.")
    
    # Verificar colunas de Quiz
    quiz_cols = [col for col in df_normalized.columns if col.startswith('Quiz') and len(col) > 4 and col[4:].replace('_', '').isdigit()]
    if not quiz_cols:
        # Criar pelo menos Quiz1 se não existir
        df_normalized['Quiz1'] = 0.0
        warnings.append("Nenhuma coluna de Quiz encontrada. Criada 'Quiz1' com valor 0.")
    
    # Garantir que Quices existe (soma dos quizzes se não existir)
    if 'Quices' not in df_normalized.columns:
        quiz_cols = [col for col in df_normalized.columns if col.startswith('Quiz') and len(col) > 4 and col[4:].replace('_', '').isdigit()]
        if quiz_cols:
            df_normalized['Quices'] = df_normalized[quiz_cols].sum(axis=1)
        else:
            df_normalized['Quices'] = 0.0
        warnings.append("Coluna 'Quices' criada como soma dos quizzes.")
    
    # Garantir que existe uma coluna de aprovação (mesmo que fictícia para o processamento)
    if 'Aprobo' not in df_normalized.columns:
        # Criar coluna temporária (não será usada na predição real)
        df_normalized['Aprobo'] = 'Desconhecido'
        warnings.append("Coluna 'Aprobo' ausente. Criada com valor padrão para processamento.")
    
    return df_normalized, warnings


def validate_csv(df: pd.DataFrame) -> bool:
    """Valida se o CSV tem estrutura mínima necessária (versão relaxada)"""
    # Pelo menos uma coluna numérica que pareça ser de avaliação
    numeric_cols = df.select_dtypes(include=[np.number]).columns.tolist()
    
    if not numeric_cols:
        return False
    
    # Verificar se há pelo menos algumas colunas que parecem ser de avaliação
    evaluation_patterns = ['parcial', 'proyecto', 'taller', 'quiz', 'quices']
    has_evaluation = any(
        any(pattern.lower() in col.lower() for pattern in evaluation_patterns)
        for col in df.columns
    )
    
    return has_evaluation

def prepare_data(df: pd.DataFrame, week: int) -> pd.DataFrame:
    """Prepara dados para predição"""
    df_enhanced = create_robust_features(df)
    cols_to_remove = [col for col in COLS_TO_REMOVE[week] if col in df_enhanced.columns]
    df_week = df_enhanced.drop(cols_to_remove, axis=1)
    
    if 'Aprobo' in df_week.columns:
        df_week = df_week.drop('Aprobo', axis=1)
    
    # Remover colunas adicionais que não estão no modelo
    extra_cols_to_remove = ['Quiz_Max', 'Quiz_Count', 'Semestre']
    for col in extra_cols_to_remove:
        if col in df_week.columns:
            df_week = df_week.drop(col, axis=1)
    
    # Garantir que TODAS as features esperadas pelo modelo existam
    # Features esperadas por semana (ORDEM EXATA esperada pelos modelos treinados)
    expected_features = {
        4: ['Quiz1', 'TiempoQ1', 'Edad_Mayor', 'STEM_SI', 'Quiz_Avg', 'Quiz_Std', 'Quiz_Min', 
            'Quiz_Range', 'Tiempo_Avg', 'Tiempo_Std', 'Tiempo_Consistency', 'Proyecto_Parte1_Score', 
            'Proyecto_Total', 'Proyecto_Diff', 'Parcial_1_Score', 'Parcial_Avg', 'Parcial_Diff', 
            'Talleres_Score', 'Quiz_Time_Ratio', 'Quiz_Efficiency'],
        8: ['Parcial_1', 'Quiz1', 'TiempoQ1', 'Quiz2', 'TiempoQ2', 'Quiz3', 'TiempoQ3', 'Quiz4', 
            'TiempoQ4', 'Edad_Mayor', 'STEM_SI', 'Quiz_Avg', 'Quiz_Std', 'Quiz_Min', 'Quiz_Range',
            'Tiempo_Avg', 'Tiempo_Std', 'Tiempo_Consistency', 'Proyecto_Parte1_Score', 'Proyecto_Total',
            'Proyecto_Diff', 'Parcial_1_Score', 'Parcial_Avg', 'Parcial_Diff', 'Talleres_Score',
            'Quiz_Time_Ratio', 'Quiz_Efficiency'],
        12: ['Parcial_1', 'Quiz1', 'TiempoQ1', 'Quiz2', 'TiempoQ2', 'Quiz3', 'TiempoQ3', 'Quiz4', 
             'TiempoQ4', 'Quiz5', 'TiempoQ5', 'Quiz6', 'TiempoQ6', 'Quiz7', 'TiempoQ7', 'Edad_Mayor',
             'STEM_SI', 'Quiz_Avg', 'Quiz_Std', 'Quiz_Min', 'Quiz_Range', 'Tiempo_Avg', 'Tiempo_Std',
             'Tiempo_Consistency', 'Proyecto_Parte1_Score', 'Proyecto_Total', 'Proyecto_Diff',
             'Parcial_1_Score', 'Parcial_Avg', 'Parcial_Diff', 'Talleres_Score', 'Quiz_Time_Ratio',
             'Quiz_Efficiency'],
        15: ['Parcial_1', 'Proyecto_Parte1', 'Talleres', 'Quices', 'Quiz1', 'TiempoQ1', 'Quiz2', 
             'TiempoQ2', 'Quiz3', 'TiempoQ3', 'Quiz4', 'TiempoQ4', 'Quiz5', 'TiempoQ5', 'Quiz6', 
             'TiempoQ6', 'Quiz7', 'TiempoQ7', 'Edad_Mayor', 'STEM_SI', 'Quiz_Avg', 'Quiz_Std', 
             'Quiz_Min', 'Quiz_Range', 'Tiempo_Avg', 'Tiempo_Std', 'Tiempo_Consistency', 
             'Proyecto_Parte1_Score', 'Proyecto_Total', 'Proyecto_Diff', 'Parcial_1_Score', 
             'Parcial_Avg', 'Parcial_Diff', 'Talleres_Score', 'Quiz_Time_Ratio', 'Quiz_Efficiency']
    }
    
    # Adicionar features faltantes com valores padrão apropriados
    # Features categóricas têm valores padrão baseados na distribuição dos dados de treinamento
    default_values = {
        'Edad_Mayor': 1,  # Maioria dos alunos são "Mayor"
        'STEM_SI': 0,     # Maioria não são STEM
        'Edad_Menor': 0,  # Complemento de Edad_Mayor
        'STEM_NO': 1      # Complemento de STEM_SI
    }
    
    for feature in expected_features.get(week, []):
        if feature not in df_week.columns:
            df_week[feature] = default_values.get(feature, 0)
    
    # Reordenar colunas para corresponder à ordem esperada pelo modelo
    available_features = [f for f in expected_features.get(week, []) if f in df_week.columns or f in expected_features.get(week, [])]
    df_week = df_week[available_features]
    
    # Garantir que não há valores infinitos ou NaN após todo o processamento
    numeric_cols = df_week.select_dtypes(include=[np.number]).columns
    
    # Substituir infinitos por NaN
    df_week[numeric_cols] = df_week[numeric_cols].replace([np.inf, -np.inf], np.nan)
    
    # Preencher NaN com 0 (última camada de segurança)
    df_week[numeric_cols] = df_week[numeric_cols].fillna(0)
    
    return df_week

def predict(model, X: pd.DataFrame) -> Dict[str, Any]:
    """Faz predição usando o modelo"""
    if model is None:
        return {"prediction": "Erro", "probability": 0.5, "risk_level": "unknown"}
    
    prediction_proba = model.predict_proba(X)
    prediction = model.predict(X)
    
    pass_prob = prediction_proba[0][1] if len(prediction_proba[0]) > 1 else 0.5
    
    if pass_prob >= 0.8:
        risk_level = "baixo"
    elif pass_prob >= 0.6:
        risk_level = "médio"
    else:
        risk_level = "alto"
    
    return {
        "prediction": "Aprovado" if prediction[0] == 1 else "Reprovado",
        "probability": float(pass_prob),
        "risk_level": risk_level
    }

@app.on_event("startup")
async def startup_event():
    load_models()

@app.get("/")
async def root():
    return {"message": "API Análise de Risco", "status": "active"}

@app.get("/health")
async def health():
    return {"status": "ok", "models": len(trained_models)}

@app.post("/upload")
async def analyze_risk(file: UploadFile = File(...), week: int = 4):
    """Analisa risco de reprovação com pré-processamento robusto"""
    
    if week not in [4, 8, 12, 15]:
        raise HTTPException(status_code=400, detail="Semana deve ser 4, 8, 12 ou 15")
    
    # Aceitar CSV ou Excel
    if not (file.filename.endswith('.csv') or file.filename.endswith('.xlsx')):
        raise HTTPException(status_code=400, detail="Arquivo deve ser CSV ou Excel (.xlsx)")
    
    model_key = f'week{week}'
    if model_key not in trained_models:
        raise HTTPException(status_code=503, detail=f"Modelo para semana {week} não disponível")
    
    # Processar arquivo
    suffix = '.xlsx' if file.filename.endswith('.xlsx') else '.csv'
    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp_file:
        content = await file.read()
        tmp_file.write(content)
        tmp_file.flush()
        
        try:
            # Ler CSV ou Excel
            if file.filename.endswith('.xlsx'):
                # Para arquivos Excel, ler a sheet "Datos"
                df = pd.read_excel(tmp_file.name, sheet_name='Datos')
            else:
                # Para CSV
                df = pd.read_csv(tmp_file.name)
            
            # Validação básica
            if not validate_csv(df):
                raise HTTPException(
                    status_code=400, 
                    detail="Estrutura de dados inválida. O arquivo deve conter colunas de avaliação (Parcial, Projeto, Taller, Quiz, etc.)"
                )
            
            # PRÉ-PROCESSAMENTO (seguindo a lógica do notebook)
            preprocessing_warnings = []
            
            # 0. Normalizar formato do CSV (detectar e converter one-hot encoding)
            df_format_normalized, format_warnings = normalize_csv_format(df)
            preprocessing_warnings.extend(format_warnings)
            
            # 1. Normalizar e validar estrutura do CSV
            df_normalized, warnings = validate_and_normalize_csv(df_format_normalized, week)
            preprocessing_warnings.extend(warnings)
            
            # 2. Tratar valores ausentes
            df_no_missing = preprocess_missing_values(df_normalized)
            
            # 3. Tratar outliers (winsorização 5%-95%)
            df_no_outliers = treat_outliers(df_no_missing)
            
            # 4. Codificar variáveis categóricas
            df_encoded = encode_categorical_variables(df_no_outliers)
            
            # 5. Preparar dados para o modelo (feature engineering)
            # Nota: A normalização é feita dentro do pipeline do modelo
            X = prepare_data(df_encoded, week)
            
            # PREDIÇÃO
            model = trained_models[model_key]
            
            results = []
            for idx in range(len(X)):
                student_data = X.iloc[[idx]]
                prediction = predict(model, student_data)
                prediction["student_id"] = idx + 1
                results.append(prediction)
            
            # Estatísticas resumidas
            total = len(results)
            high = len([r for r in results if r["risk_level"] == "alto"])
            medium = len([r for r in results if r["risk_level"] == "médio"])
            low = len([r for r in results if r["risk_level"] == "baixo"])
            
            response = {
                "success": True,
                "week": week,
                "preprocessing": {
                    "warnings": preprocessing_warnings if preprocessing_warnings else None,
                    "rows_processed": len(df),
                    "columns_original": len(df.columns),
                    "columns_after_preprocessing": len(X.columns)
                },
                "summary": {
                    "total_students": total,
                    "high_risk": high,
                    "medium_risk": medium,
                    "low_risk": low,
                    "high_risk_percentage": round((high / total) * 100, 2) if total > 0 else 0
                },
                "students": results
            }
            
            return response
            
        except HTTPException:
            raise
        except ValueError as e:
            # Erros de valor (ex.: dados inválidos, conversões falhas)
            raise HTTPException(
                status_code=400,
                detail=f"Erro de validação dos dados: {str(e)}"
            )
        except KeyError as e:
            # Erros de colunas faltantes
            raise HTTPException(
                status_code=400,
                detail=f"Coluna esperada não encontrada: {str(e)}"
            )
        except Exception as e:
            # Outros erros
            import traceback
            error_trace = traceback.format_exc()
            print(f"Erro no processamento:\n{error_trace}")
            raise HTTPException(
                status_code=500, 
                detail=f"Erro ao processar arquivo: {str(e)}"
            )
        finally:
            try:
                os.unlink(tmp_file.name)
            except:
                pass

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="0.0.0.0", port=8000, reload=True)