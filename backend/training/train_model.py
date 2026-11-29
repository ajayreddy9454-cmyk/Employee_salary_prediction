"""
Model Training & Evaluation Script for Project 3: Employee Salary Prediction.
Trains Linear Regression (baseline), Random Forest Regressor, and Gradient Boosting Regressor,
compares real evaluation metrics (MAE, MSE, RMSE, R²), selects the best model,
and saves the full Scikit-learn Pipeline + metadata using Joblib.
"""

from datetime import datetime, timezone
import json
from pathlib import Path
import sys
import joblib
import numpy as np
from sklearn.ensemble import GradientBoostingRegressor, RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline

# Allow running directly via `python backend/training/train_model.py`
CURRENT_DIR = Path(__file__).resolve().parent
BACKEND_DIR = CURRENT_DIR.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from training.generate_dataset import generate_raw_dataset
from training.preprocess import (
    CATEGORICAL_FEATURES,
    NUMERICAL_FEATURES,
    TARGET_COLUMN,
    build_preprocessor,
    preprocess_dataset,
)

RANDOM_SEED = 42


def evaluate_regression(y_true: np.ndarray, y_pred: np.ndarray) -> dict:
    mae = float(mean_absolute_error(y_true, y_pred))
    mse = float(mean_squared_error(y_true, y_pred))
    rmse = float(np.sqrt(mse))
    r2 = float(r2_score(y_true, y_pred))
    return {
        "mae": round(mae, 2),
        "mse": round(mse, 2),
        "rmse": round(rmse, 2),
        "r2": round(r2, 4),
        "mae_lpa": round(mae / 100_000.0, 3),
        "rmse_lpa": round(rmse / 100_000.0, 3),
    }


def train_and_save() -> dict:
    dataset_dir = BACKEND_DIR / "dataset"
    models_dir = BACKEND_DIR / "models"
    models_dir.mkdir(parents=True, exist_ok=True)

    raw_path = dataset_dir / "raw_salary_dataset.csv"
    cleaned_path = dataset_dir / "cleaned_salary_dataset.csv"
    dataset_info_path = dataset_dir / "dataset_info.json"

    if not raw_path.exists():
        print(f"Raw dataset not found at {raw_path}. Generating synthetic dataset...")
        generate_raw_dataset(raw_path)

    df_clean, cleaning_report, eda_summary = preprocess_dataset(raw_path, cleaned_path)

    feature_cols = NUMERICAL_FEATURES + CATEGORICAL_FEATURES
    X = df_clean[feature_cols]
    y = df_clean[TARGET_COLUMN].values

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=RANDOM_SEED
    )

    candidate_models = {
        "Linear Regression": LinearRegression(),
        "Random Forest Regressor": RandomForestRegressor(
            n_estimators=200,
            max_depth=16,
            min_samples_split=4,
            random_state=RANDOM_SEED,
            n_jobs=-1,
        ),
        "Gradient Boosting Regressor": GradientBoostingRegressor(
            n_estimators=200,
            learning_rate=0.08,
            max_depth=4,
            random_state=RANDOM_SEED,
        ),
    }

    comparison_results = []
    trained_pipelines = {}

    for model_name, estimator in candidate_models.items():
        pipeline = Pipeline(
            steps=[
                ("preprocessor", build_preprocessor()),
                ("regressor", estimator),
            ]
        )
        pipeline.fit(X_train, y_train)
        y_pred = pipeline.predict(X_test)
        metrics = evaluate_regression(y_test, y_pred)

        comparison_results.append(
            {
                "model_name": model_name,
                "is_baseline": model_name == "Linear Regression",
                **metrics,
            }
        )
        trained_pipelines[model_name] = (pipeline, y_pred, metrics)

    # Select best model by highest R² (and lowest RMSE on tie)
    best_entry = max(comparison_results, key=lambda m: (m["r2"], -m["rmse"]))
    best_model_name = best_entry["model_name"]
    best_pipeline, best_y_pred, best_metrics = trained_pipelines[best_model_name]

    # Save winning pipeline (includes preprocessing + estimator)
    model_file = models_dir / "salary_model.joblib"
    joblib.dump(best_pipeline, model_file)

    # Sample actual vs predicted & residuals on test set (up to 80 points)
    n_points = min(80, len(y_test))
    actual_vs_predicted = [
        {
            "index": i + 1,
            "actual_lpa": round(float(y_test[i]) / 100_000.0, 2),
            "predicted_lpa": round(float(best_y_pred[i]) / 100_000.0, 2),
            "residual_lpa": round(float(y_test[i] - best_y_pred[i]) / 100_000.0, 2),
        }
        for i in range(n_points)
    ]

    dataset_info = {}
    if dataset_info_path.exists():
        dataset_info = json.loads(dataset_info_path.read_text(encoding="utf-8"))

    feature_options = {
        col: sorted(df_clean[col].unique().tolist())
        for col in CATEGORICAL_FEATURES
    }

    metadata = {
        "selected_model": best_model_name,
        "selected_model_metrics": best_metrics,
        "model_comparison": comparison_results,
        "training_info": {
            "random_seed": RANDOM_SEED,
            "total_cleaned_samples": int(len(df_clean)),
            "train_samples": int(len(X_train)),
            "test_samples": int(len(X_test)),
            "test_split_ratio": 0.2,
            "trained_at_utc": datetime.now(timezone.utc).isoformat(),
            "features_used": feature_cols,
            "target_variable": TARGET_COLUMN,
        },
        "cleaning_report": cleaning_report,
        "dataset_info": dataset_info,
        "feature_options": feature_options,
        "actual_vs_predicted": actual_vs_predicted,
        "eda_summary": eda_summary,
    }

    metadata_file = models_dir / "model_metadata.json"
    metadata_file.write_text(json.dumps(metadata, indent=2), encoding="utf-8")

    print("\n=== Model Training Complete ===")
    for res in comparison_results:
        tag = " [SELECTED]" if res["model_name"] == best_model_name else ""
        print(
            f"- {res['model_name']}{tag}: "
            f"R²={res['r2']:.4f}, MAE=₹{res['mae']:,.0f}, RMSE=₹{res['rmse']:,.0f}"
        )
    print(f"Saved model pipeline to: {model_file}")
    print(f"Saved metadata to: {metadata_file}")
    return metadata


if __name__ == "__main__":
    train_and_save()

