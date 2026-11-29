"""Salary prediction route."""

from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException

from schemas import PredictionRequest, PredictionResponse
from services.history_service import save_prediction_record
from services.ml_service import ModelNotAvailableError, predict_salary

router = APIRouter(prefix="/api", tags=["Prediction"])


@router.post("/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest):
    payload = request.model_dump()
    try:
        result = predict_salary(payload)
    except ModelNotAvailableError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {exc}") from exc

    timestamp = datetime.now(timezone.utc).isoformat()
    prediction_id = None
    if request.save_to_history:
        prediction_id = save_prediction_record(
            {
                "years_of_experience": payload["years_of_experience"],
                "job_role": payload["job_role"],
                "education": payload["education"],
                "skills": payload["skills"],
                "employment_type": payload["employment_type"],
                "previous_salary_inr": payload["previous_salary_inr"],
                "predicted_salary_inr": result["predicted_salary_inr"],
                "predicted_salary_lpa": result["predicted_salary_lpa"],
                "model_name": result["model_name"],
                "timestamp": timestamp,
            }
        )

    return PredictionResponse(
        prediction_id=prediction_id,
        predicted_salary_inr=result["predicted_salary_inr"],
        predicted_salary_formatted=result["predicted_salary_formatted"],
        predicted_salary_lpa=result["predicted_salary_lpa"],
        model_name=result["model_name"],
        timestamp=timestamp,
        input_summary={
            "years_of_experience": payload["years_of_experience"],
            "job_role": payload["job_role"],
            "education": payload["education"],
            "skills": payload["skills"],
            "employment_type": payload["employment_type"],
            "previous_salary_inr": payload["previous_salary_inr"],
        },
        explanation=result["explanation"],
    )

