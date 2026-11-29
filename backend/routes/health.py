"""Health check route."""

from fastapi import APIRouter
from services.ml_service import is_model_ready

router = APIRouter(prefix="/api", tags=["Health"])


@router.get("/health")
def health_check():
    model_ready = is_model_ready()
    return {
        "status": "ok",
        "service": "Employee Salary Prediction API",
        "model_ready": model_ready,
    }

