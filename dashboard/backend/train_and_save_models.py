import os
import sys
from pathlib import Path
import joblib
from logistic_regression_model import main as train_models

def save_trained_models(models, results):
    """Salva os modelos treinados em arquivos joblib"""
    models_dir = Path("models")
    models_dir.mkdir(exist_ok=True)
    
    for week_key, model in models.items():
        if model is not None:
            week_num = week_key.replace('week', '')
            model_file = models_dir / f"model_week_{week_num}.joblib"
            joblib.dump(model, model_file)

def main():
    """Função principal para treinar e salvar modelos"""
    if not os.path.exists("data/data_final.csv"):
        return False
    
    models, results = train_models()
    save_trained_models(models, results)
    return True

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)