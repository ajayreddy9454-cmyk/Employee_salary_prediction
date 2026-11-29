"""ML Model Loading and Inference Service."""

import json
from pathlib import Path
from typing import Dict, Any, Optional
import joblib
import pandas as pd

from utils.formatting import format_inr, to_lpa

MODELS_DIR = Path(__file__).resolve().parent.parent / "models"
MODEL_PATH = MODELS_DIR / "salary_model.joblib"
METADATA_PATH = MODELS_DIR / "model_metadata.json"

_cached_model = None
_cached_metadata: Optional[Dict[str, Any]] = None


class ModelNotAvailableError(RuntimeError):
    """Raised when the trained ML model or metadata file cannot be loaded."""


def get_model():
    global _cached_model
    if _cached_model is None:
        if not MODEL_PATH.exists():
            raise ModelNotAvailableError(
                f"Trained model file not found at {MODEL_PATH}. Run backend/training/train_model.py first."
            )
        _cached_model = joblib.load(MODEL_PATH)
    return _cached_model


def get_model_metadata() -> Dict[str, Any]:
    global _cached_metadata
    if _cached_metadata is None:
        if not METADATA_PATH.exists():
            raise ModelNotAvailableError(
                f"Model metadata file not found at {METADATA_PATH}. Run backend/training/train_model.py first."
            )
        _cached_metadata = json.loads(METADATA_PATH.read_text(encoding="utf-8"))
    return _cached_metadata


def is_model_ready() -> bool:
    return MODEL_PATH.exists() and METADATA_PATH.exists()


def predict_salary(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Run inference using the saved Scikit-learn Pipeline (identical preprocessing + regressor)."""
    model = get_model()
    metadata = get_model_metadata()

    input_df = pd.DataFrame(
        [
            {
                "years_of_experience": float(payload["years_of_experience"]),
                "previous_salary_inr": float(payload["previous_salary_inr"]),
                "job_role": str(payload["job_role"]),
                "education": str(payload["education"]),
                "skills": str(payload["skills"]),
                "employment_type": str(payload["employment_type"]),
            }
        ]
    )

    raw_pred = float(model.predict(input_df)[0])
    # Clamp to positive minimum realistic bound
    predicted_inr = round(max(120_000.0, raw_pred), 2)
    predicted_lpa = to_lpa(predicted_inr)
    formatted_inr = format_inr(predicted_inr)
    model_name = metadata.get("selected_model", "Trained Regression Pipeline")

    prev_note = (
        f" and previous compensation of {format_inr(payload['previous_salary_inr'])}"
        if float(payload["previous_salary_inr"]) > 0
        else ""
    )
    explanation = (
        f"Estimated by the trained {model_name} pipeline using {payload['years_of_experience']} years of "
        f"experience as a {payload['job_role']} ({payload['employment_type']}) with {payload['education']} "
        f"qualification, {payload['skills']} skills{prev_note}. This is a statistical estimate learned from "
        f"the training dataset."
    )

    return {
        "predicted_salary_inr": predicted_inr,
        "predicted_salary_formatted": formatted_inr,
        "predicted_salary_lpa": predicted_lpa,
        "model_name": model_name,
        "explanation": explanation,
    }

