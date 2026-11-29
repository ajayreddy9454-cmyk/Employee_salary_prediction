"""Model info, evaluation metrics, and EDA summary routes."""

from fastapi import APIRouter, HTTPException
from services.ml_service import ModelNotAvailableError, get_model_metadata

router = APIRouter(prefix="/api", tags=["Model"])


@router.get("/model-info")
def model_info():
    try:
        meta = get_model_metadata()
    except ModelNotAvailableError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc

    return {
        "status": "ready",
        "model_name": meta.get("selected_model"),
        "selected_model_metrics": meta.get("selected_model_metrics"),
        "available_algorithms": meta.get("model_comparison", []),
        "training_info": meta.get("training_info", {}),
        "cleaning_report": meta.get("cleaning_report", {}),
        "dataset_info": meta.get("dataset_info", {}),
        "feature_options": meta.get("feature_options", {}),
        "actual_vs_predicted": meta.get("actual_vs_predicted", []),
        "eda_summary": meta.get("eda_summary", {}),
    }

