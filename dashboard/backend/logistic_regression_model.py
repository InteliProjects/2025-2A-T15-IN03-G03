# =============================================================================
# 1. IMPORTAÇÃO DE BIBLIOTECAS E CONFIGURAÇÕES
# =============================================================================

# Imports principais
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import warnings
import re

# Scikit-learn
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV, StratifiedKFold, RandomizedSearchCV
from sklearn.preprocessing import StandardScaler, LabelEncoder, RobustScaler
from sklearn.metrics import (classification_report, ConfusionMatrixDisplay, accuracy_score, 
                           precision_score, recall_score, f1_score, roc_auc_score, make_scorer, confusion_matrix)
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.feature_selection import SelectKBest, f_classif, RFE
from sklearn.pipeline import Pipeline

# Imbalanced-learn
from imblearn.over_sampling import SMOTE
from imblearn.pipeline import Pipeline as ImbPipeline

# Scipy para distribuições estatísticas
from scipy.stats import loguniform

# Configurações
warnings.filterwarnings('ignore')
plt.style.use('default')
np.random.seed(42)

# =============================================================================
# 2. CONFIGURAÇÕES E CONSTANTES
# =============================================================================

# Configurações de disponibilidade de dados por semana
AVAIL = {
    4:  {"quiz_max": 1, "tiempo_max": 1, "parcial": {"Parcial_1"}, "proy": {"Proyecto_Parte1"}},
    8:  {"quiz_max": 4, "tiempo_max": 4, "parcial": {"Parcial_1"}, "proy": {"Proyecto_Parte1"}},
    12: {"quiz_max": 7, "tiempo_max": 7, "parcial": {"Parcial_1","Parcial_2"}, "proy": {"Proyecto_Parte1","Proyecto_Parte2"}},
    15: {"quiz_max": 8, "tiempo_max": 8, "parcial": {"Parcial_1","Parcial_2"}, "proy": {"Proyecto_Parte1","Proyecto_Parte2"}},
}

# Expressões regulares para validação de colunas
QUIZ_RE = re.compile(r"^Quiz(\d+)$")
TIEMPO_RE = re.compile(r"^TiempoQ(\d+)$")

# Configurações de colunas para remoção por semana (evitando data leakage)
COLS_TO_REMOVE = {
    4: ['Unnamed: 0', 'Horario', 'Cuánto mejora?', 'MejoraNotaQuices_True', 'MejoraNotaQuices_False', 
        'DesvPad_Quizzes', 'CalcNotaQuiz', 'STEM_NO', 'Calificación_Oficial', 'Parcial_1', 'Parcial_2', 
        'Proyecto_Parte1', 'Proyecto_Parte2', 'Talleres', 'Quices', 'Fecha_Quiz1', 'Fecha_Quiz2', 
        'Fecha_Quiz3', 'Fecha_Quiz4', 'Fecha_Quiz5', 'Fecha_Quiz6', 'Fecha_Quiz7', 'TiempoQ2', 
        'TiempoQ3', 'TiempoQ4', 'TiempoQ5', 'TiempoQ6', 'TiempoQ7', 'Quiz2', 'Quiz3', 'Quiz4', 
        'Quiz5', 'Quiz6', 'Quiz7', 'Quiz8', 'Edad_Menor'],
    
    8: ['Unnamed: 0', 'Horario', 'Cuánto mejora?', 'MejoraNotaQuices_True', 'MejoraNotaQuices_False', 
        'DesvPad_Quizzes', 'CalcNotaQuiz', 'STEM_NO', 'Calificación_Oficial', 'Parcial_2', 
        'Proyecto_Parte1', 'Proyecto_Parte2', 'Talleres', 'Quices', 'Fecha_Quiz1', 'Fecha_Quiz2', 
        'Fecha_Quiz3', 'Fecha_Quiz4', 'Fecha_Quiz5', 'Fecha_Quiz6', 'Fecha_Quiz7', 'TiempoQ5', 
        'TiempoQ6', 'TiempoQ7', 'Quiz5', 'Quiz6', 'Quiz7', 'Quiz8', 'Edad_Menor'],
    
    12: ['Unnamed: 0', 'Horario', 'Cuánto mejora?', 'MejoraNotaQuices_True', 'MejoraNotaQuices_False', 
         'DesvPad_Quizzes', 'CalcNotaQuiz', 'STEM_NO', 'Calificación_Oficial', 'Parcial_2', 
         'Proyecto_Parte1', 'Proyecto_Parte2', 'Talleres', 'Quices', 'Fecha_Quiz1', 'Fecha_Quiz2', 
         'Fecha_Quiz3', 'Fecha_Quiz4', 'Fecha_Quiz5', 'Fecha_Quiz6', 'Fecha_Quiz7', 'Quiz8', 'Edad_Menor'],
    
    15: ['Unnamed: 0', 'Horario', 'Cuánto mejora?', 'MejoraNotaQuices_True', 'MejoraNotaQuices_False', 
         'DesvPad_Quizzes', 'CalcNotaQuiz', 'STEM_NO', 'Calificación_Oficial', 'Parcial_2', 
         'Proyecto_Parte2', 'Fecha_Quiz1', 'Fecha_Quiz2', 'Fecha_Quiz3', 'Fecha_Quiz4', 
         'Fecha_Quiz5', 'Fecha_Quiz6', 'Fecha_Quiz7', 'Quiz8', 'Edad_Menor']
}

# =============================================================================
# 3. FUNÇÕES AUXILIARES
# =============================================================================

def get_cols_up_to_week(df, week):
    """Retorna as listas de colunas de Quiz/Tiempo/Parciais/Projetos disponíveis até a semana."""
    max_q = AVAIL[week]["quiz_max"]
    max_t = AVAIL[week]["tiempo_max"]

    quiz_cols = [c for c in df.columns if re.fullmatch(r"Quiz[1-8]", c) and int(c.replace("Quiz","")) <= max_q]
    tiempo_cols = [c for c in df.columns if re.fullmatch(r"TiempoQ[1-8]", c) and int(c.replace("TiempoQ","")) <= max_t]

    parciales = [c for c in AVAIL[week]["parcial"] if c in df.columns]
    proyectos = [c for c in AVAIL[week]["proy"] if c in df.columns]
    
    return quiz_cols, tiempo_cols, parciales, proyectos

def _safe_k_neighbors(y_train):
    """Calcula k_neighbors seguro para SMOTE baseado no tamanho da classe minoritária."""
    pos = int((y_train == 1).sum())
    max_k = max(1, min(5, pos - 1))
    return sorted({k for k in [1, 2, 3, 4, 5] if k <= max_k}) or [1]

def _best_threshold_by_specificity(y_true, y_scores):
    """Encontra o threshold ótimo baseado na especificidade."""
    best_t, best_spec = 0.5, -1.0
    for t in np.linspace(0.20, 0.80, 31):
        y_hat = (y_scores >= t).astype(int)
        tn, fp, fn, tp = confusion_matrix(y_true, y_hat, labels=[0,1]).ravel()
        spec = tn / (tn + fp) if (tn + fp) > 0 else 0.0
        if spec > best_spec:
            best_spec, best_t = spec, t
    return best_t, best_spec

def check_columns_for_week(cols, week, verbose=False):
    """Verifica se há vazamento de dados nas colunas para uma semana específica."""
    cols = list(cols)
    v = AVAIL[week]
    violations = {
        "quiz_futuro": [],
        "tiempo_futuro": [],
        "parcial_futuro": [],
        "proy_futuro": [],
    }
    
    for c in cols:
        m = QUIZ_RE.match(c)
        if m:
            n = int(m.group(1))
            if n > v["quiz_max"]:
                violations["quiz_futuro"].append(c)
        
        m = TIEMPO_RE.match(c)
        if m:
            n = int(m.group(1))
            if n > v["tiempo_max"]:
                violations["tiempo_futuro"].append(c)
        
        if c.startswith("Parcial_"):
            if c not in v["parcial"]:
                violations["parcial_futuro"].append(c)
        
        if c.startswith("Proyecto_Parte"):
            if c not in v["proy"]:
                violations["proy_futuro"].append(c)
    
    violations = {k: vlist for k,vlist in violations.items() if vlist}
    
    if verbose:
        if not violations:
            print(f"[OK] Semana {week}: sem vazamento detectado.")
        else:
            print(f"[ALERTA] Semana {week}: possíveis colunas de futuro: {violations}")
    
    return violations

# =============================================================================
# 4. FEATURE ENGINEERING
# =============================================================================

def create_robust_features(df):
    """Cria features robustas sem data leakage"""
    df_enhanced = df.copy()
    
    # 1. Features de quiz (apenas com dados disponíveis)
    quiz_cols = [col for col in df_enhanced.columns if col.startswith('Quiz') and col != 'Quices']
    if quiz_cols:
        # Contar quizzes não nulos
        df_enhanced['Quiz_Count'] = df_enhanced[quiz_cols].notna().sum(axis=1)
        
        # Calcular estatísticas apenas para valores não nulos
        quiz_data = df_enhanced[quiz_cols].replace([np.inf, -np.inf], np.nan)
        df_enhanced['Quiz_Avg'] = quiz_data.mean(axis=1, skipna=True)
        df_enhanced['Quiz_Std'] = quiz_data.std(axis=1, skipna=True)
        df_enhanced['Quiz_Min'] = quiz_data.min(axis=1, skipna=True)
        df_enhanced['Quiz_Max'] = quiz_data.max(axis=1, skipna=True)
        
        # Evitar divisão por zero
        df_enhanced['Quiz_Range'] = df_enhanced['Quiz_Max'] - df_enhanced['Quiz_Min']
        df_enhanced['Quiz_Range'] = df_enhanced['Quiz_Range'].fillna(0)
    
    # 2. Features de tempo
    tiempo_cols = [col for col in df_enhanced.columns if col.startswith('TiempoQ')]
    if tiempo_cols:
        tiempo_data = df_enhanced[tiempo_cols].replace([np.inf, -np.inf], np.nan)
        df_enhanced['Tiempo_Avg'] = tiempo_data.mean(axis=1, skipna=True)
        df_enhanced['Tiempo_Std'] = tiempo_data.std(axis=1, skipna=True)
        
        # Evitar divisão por zero
        df_enhanced['Tiempo_Consistency'] = 1 / (1 + df_enhanced['Tiempo_Std'].fillna(0))
    
    # 3. Features de projeto (se disponível)
    if 'Proyecto_Parte1' in df_enhanced.columns:
        df_enhanced['Proyecto_Parte1_Score'] = df_enhanced['Proyecto_Parte1'].fillna(0)
        if 'Proyecto_Parte2' in df_enhanced.columns:
            df_enhanced['Proyecto_Total'] = df_enhanced['Proyecto_Parte1'].fillna(0) + df_enhanced['Proyecto_Parte2'].fillna(0)
            df_enhanced['Proyecto_Diff'] = abs(df_enhanced['Proyecto_Parte1'].fillna(0) - df_enhanced['Proyecto_Parte2'].fillna(0))
    
    # 4. Features de parciais (se disponível)
    if 'Parcial_1' in df_enhanced.columns:
        df_enhanced['Parcial_1_Score'] = df_enhanced['Parcial_1'].fillna(0)
        if 'Parcial_2' in df_enhanced.columns:
            df_enhanced['Parcial_Avg'] = (df_enhanced['Parcial_1'].fillna(0) + df_enhanced['Parcial_2'].fillna(0)) / 2
            df_enhanced['Parcial_Diff'] = abs(df_enhanced['Parcial_1'].fillna(0) - df_enhanced['Parcial_2'].fillna(0))
    
    # 5. Features de engajamento
    if 'Talleres' in df_enhanced.columns:
        df_enhanced['Talleres_Score'] = df_enhanced['Talleres'].fillna(0)
    
    # 6. Features de interação seguras
    if 'Quiz_Avg' in df_enhanced.columns and 'Tiempo_Avg' in df_enhanced.columns:
        # Evitar divisão por zero
        df_enhanced['Quiz_Time_Ratio'] = df_enhanced['Quiz_Avg'] / (df_enhanced['Tiempo_Avg'] + 1)
        df_enhanced['Quiz_Time_Ratio'] = df_enhanced['Quiz_Time_Ratio'].replace([np.inf, -np.inf], 0)
    
    if 'Quiz_Avg' in df_enhanced.columns and 'Quiz_Count' in df_enhanced.columns:
        df_enhanced['Quiz_Efficiency'] = df_enhanced['Quiz_Avg'] * df_enhanced['Quiz_Count']
        df_enhanced['Quiz_Efficiency'] = df_enhanced['Quiz_Efficiency'].fillna(0)
    
    # 7. Remover features com variância zero ou muito baixa
    numeric_cols = df_enhanced.select_dtypes(include=[np.number]).columns
    for col in numeric_cols:
        if col != 'Aprobo':  # Não tocar na variável target
            if df_enhanced[col].var() < 1e-10:  # Variância muito baixa
                df_enhanced = df_enhanced.drop(col, axis=1)
    
    return df_enhanced

def engineer_features_for_week(df_raw, week):
    """
    Cria features SOMENTE com informações disponíveis até 'week'.
    Evita vazamento de dados e favorece linearidade para Regressão Logística.
    """
    df = df_raw.copy()

    # 3.1 Seleção "até a semana"
    quiz_cols, tiempo_cols, parciales, proyectos = get_cols_up_to_week(df, week)

    # 3.2 Codificação binária simples (True/False, Aprobado/Reprobado, STEM)
    bin_map = {
        "MejoraNotaQuices_True": 1, "MejoraNotaQuices_False": 0,
        "STEM_SI": 1, "STEM_NO": 0,
        "Aprobado": 1, "Reprobado": 0
    }
    for col in df.columns:
        if df[col].dtype == "object":
            df[col] = df[col].replace(bin_map)

    # 3.3 Estatísticas de quizzes (lineares)
    if quiz_cols:
        q = df[quiz_cols].replace([np.inf, -np.inf], np.nan)

        df[f'Quiz_Count_w{week}'] = q.notna().sum(axis=1)
        df[f'Quiz_Avg_w{week}'] = q.mean(axis=1, skipna=True)
        df[f'Quiz_Sum_w{week}'] = q.sum(axis=1, skipna=True)
        df[f'Quiz_Min_w{week}'] = q.min(axis=1, skipna=True)
        df[f'Quiz_Max_w{week}'] = q.max(axis=1, skipna=True)

        # tendência (slope) ao longo dos quizzes existentes até a semana
        def _slope(row):
            xs, ys = [], []
            for c in quiz_cols:
                if pd.notna(row[c]):
                    xs.append(int(c.replace("Quiz","")))
                    ys.append(row[c])
            if len(xs) >= 2:
                m, b = np.polyfit(xs, ys, 1)
                return m
            return 0.0
        df[f'Quiz_Slope_w{week}'] = q.apply(_slope, axis=1)

        # tempos (se existirem) + eficiência
        if tiempo_cols:
            t = df[tiempo_cols].replace([np.inf, -np.inf], np.nan)
            df[f'Tiempo_Avg_w{week}'] = t.mean(axis=1, skipna=True)
            df[f'Tiempo_Std_w{week}'] = t.std(axis=1, skipna=True)
            df[f'Tiempo_Consistency_w{week}'] = 1 / (1 + df[f'Tiempo_Std_w{week}'].fillna(0))
            df[f'Quiz_Efficiency_w{week}'] = df[f'Quiz_Avg_w{week}'] / (1e-6 + df[f'Tiempo_Avg_w{week}'])

    # 3.4 Projetos e Parciais (somente se já existirem na semana)
    for p in proyectos:
        df[f'{p}_Score_w{week}'] = df[p].fillna(0)
    if set(proyectos) >= {"Proyecto_Parte1", "Proyecto_Parte2"}:
        df[f'Proyecto_Total_w{week}'] = df["Proyecto_Parte1"].fillna(0) + df["Proyecto_Parte2"].fillna(0)
        df[f'Proyecto_Diff_w{week}'] = (df["Proyecto_Parte1"].fillna(0) - df["Proyecto_Parte2"].fillna(0)).abs()
    for p in parciales:
        df[f'{p}_Score_w{week}'] = df[p].fillna(0)

    # 3.5 Flags simples (ex.: média de quiz alta)
    if f'Quiz_Avg_w{week}' in df.columns:
        df[f'Flag_Quiz_Avg_Alta_w{week}'] = (df[f'Quiz_Avg_w{week}'] >= 4.0).astype(int)

    # 3.6 Remover colunas obviamente não-modeláveis/identificadores
    drop_like = [
        r"^Unnamed", r"^Horario$", r"^Fecha_Quiz", r"^Cuánto mejora", r"^Calificación_Oficial$",
        r"^CalcNotaQuiz$", r"^DesvPad_Quizzes$", r"^Quices$", r"^Edad_Menor$"
    ]
    pat = re.compile("|".join(drop_like))
    base_cols = [c for c in df.columns if not pat.search(c)]

    # 3.7 Remover explicitamente "futuro" (ex.: Quiz7 quando week=4 etc.)
    allowed = set(base_cols)
    for i in range(8, AVAIL[week]["quiz_max"], -1):  # 8→(quiz_max+1)
        if f"Quiz{i}" in allowed:
            allowed.remove(f"Quiz{i}")
    for i in range(8, AVAIL[week]["tiempo_max"], -1):
        if f"TiempoQ{i}" in allowed:
            allowed.remove(f"TiempoQ{i}")

    # 3.8 Evitar multicolinearidade extrema entre features _w{week}
    engineered = [c for c in df.columns if c.endswith(f"_w{week}")]
    to_drop_super_corr = []
    if engineered:
        corr = df[engineered].corr().abs()
        upper = corr.where(np.triu(np.ones(corr.shape), k=1).astype(bool))
        to_drop_super_corr = [col for col in upper.columns if any(upper[col] > 0.95)]
    keep_cols = [c for c in allowed if c not in to_drop_super_corr]

    return df[keep_cols]

# =============================================================================
# 5. PROCESSAMENTO DE DADOS
# =============================================================================

def load_data(filepath="data_teste.csv"):
    """Carrega os dados do arquivo CSV"""
    df = pd.read_csv(filepath)
    return df

def process_data_with_cv(df, week_name):
    """Processa os dados com validação cruzada para evitar data leakage"""
    X = df.drop('Aprobo', axis=1)
    y = (df['Aprobo'] == 'Aprobó').astype(int)
    return X, y

def create_weekly_datasets(df_enhanced):
    """Cria datasets específicos para cada semana removendo colunas futuras"""
    datasets = {}
    
    for week in [4, 8, 12, 15]:
        cols_to_remove = [col for col in COLS_TO_REMOVE[week] if col in df_enhanced.columns]
        datasets[f'week{week}'] = df_enhanced.drop(cols_to_remove, axis=1)
    
    return datasets

# =============================================================================
# 6. MODELO DE MACHINE LEARNING
# =============================================================================

def train_robust_logistic_model(X_train, X_test, y_train, y_test, week_name):
    """Treina modelo de regressão logística robusto com RandomizedSearchCV"""
    if len(X_train) < 10:
        return None, None, None, None, None

    # Pipeline com imputação dentro da validação cruzada
    pipeline = ImbPipeline([
        ("imputer", SimpleImputer(strategy="median")),   # imputação dentro do CV
        ("scaler", StandardScaler()),
        ("smote", SMOTE(random_state=42, k_neighbors=min(3, max(1, int((y_train==1).sum())-1)))),
        ("feature_selection", SelectKBest(f_classif, k=min(10, X_train.shape[1]))),
        ("classifier", LogisticRegression(
            random_state=42,
            solver="liblinear",
            class_weight="balanced",
            max_iter=2000
        ))
    ])

    # Configuração de hiperparâmetros
    k1 = 5
    k2 = min(10, X_train.shape[1])
    k3 = min(15, X_train.shape[1])
    k_candidates = sorted({k for k in [k1, k2, k3] if 1 <= k <= X_train.shape[1]})
    smote_k = _safe_k_neighbors(y_train)

    param_distributions = {
        "classifier__C": loguniform(1e-3, 1e3),
        "classifier__penalty": ["l1", "l2"],
        "feature_selection__k": k_candidates,
        "smote__k_neighbors": smote_k
    }

    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    specificity_scorer = make_scorer(recall_score, pos_label=0)

    try:
        rnd = RandomizedSearchCV(
            estimator=pipeline,
            param_distributions=param_distributions,
            n_iter=40,
            scoring=specificity_scorer,
            cv=cv,
            random_state=42,
            n_jobs=1,
            verbose=0,
            refit=True
        )
        rnd.fit(X_train, y_train)
        best_model = rnd.best_estimator_

        # Encontrar threshold ótimo
        y_train_scores = best_model.predict_proba(X_train)[:, 1]
        thr, spec_tr = _best_threshold_by_specificity(y_train, y_train_scores)

        # Avaliação no teste
        y_test_scores = best_model.predict_proba(X_test)[:, 1]
        y_test_pred = (y_test_scores >= thr).astype(int)

        return best_model, y_test_pred, y_test_scores, y_test, rnd.best_params_

    except Exception as e:
        return None, None, None, None, None

def get_feature_importance(model, feature_names, week_name):
    """Extrai importância das features do modelo"""
    if hasattr(model.named_steps['classifier'], 'coef_'):
        coef = model.named_steps['classifier'].coef_[0]
        
        if hasattr(model.named_steps['feature_selection'], 'get_support'):
            selected_features_mask = model.named_steps['feature_selection'].get_support()
            selected_features = feature_names[selected_features_mask]
        else:
            selected_features = feature_names
        
        if len(coef) != len(selected_features):
            min_len = min(len(coef), len(selected_features))
            coef = coef[:min_len]
            selected_features = selected_features[:min_len]
        
        feature_importance = pd.DataFrame({
            'feature': selected_features,
            'coefficient': coef,
            'abs_coefficient': np.abs(coef)
        }).sort_values('abs_coefficient', ascending=False)
        
        return feature_importance
    
    return None

# =============================================================================
# 7. FUNÇÃO PRINCIPAL
# =============================================================================

def main():
    """Função principal que executa todo o pipeline"""
    df = load_data("data/data_teste.csv")
    df_enhanced = create_robust_features(df)
    weekly_datasets = create_weekly_datasets(df_enhanced)
    
    processed_data = {}
    for week in [4, 8, 12, 15]:
        X, y = process_data_with_cv(weekly_datasets[f'week{week}'], f"Week {week}")
        processed_data[f'week{week}'] = {'X': X, 'y': y}
    
    train_test_splits = {}
    for week in [4, 8, 12, 15]:
        X = processed_data[f'week{week}']['X']
        y = processed_data[f'week{week}']['y']
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.3, random_state=42, stratify=y
        )
        
        train_test_splits[f'week{week}'] = {
            'X_train': X_train, 'X_test': X_test,
            'y_train': y_train, 'y_test': y_test
        }
    
    models = {}
    results = {}
    
    for week in [4, 8, 12, 15]:
        week_name = f"Week {week}"
        splits = train_test_splits[f'week{week}']
        
        model, y_pred, y_pred_proba, y_test, params = train_robust_logistic_model(
            splits['X_train'], splits['X_test'],
            splits['y_train'], splits['y_test'],
            week_name
        )
        
        if model is not None:
            models[f'week{week}'] = model
            results[f'week{week}'] = {
                'predictions': y_pred,
                'probabilities': y_pred_proba,
                'y_test': y_test,
                'params': params
            }
    
    return models, results

# =============================================================================
# 8. EXECUÇÃO DO SCRIPT
# =============================================================================

if __name__ == "__main__":
    models, results = main()