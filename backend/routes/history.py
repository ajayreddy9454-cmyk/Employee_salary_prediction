"""Prediction history routes."""

from fastapi import APIRouter, HTTPException
from schemas import HistoryListResponse
from services.history_service import list_prediction_history, remove_prediction

router = APIRouter(prefix="/api", tags=["History"])


@router.get("/history", response_model=HistoryListResponse)
def get_history():
    records = list_prediction_history()
    return HistoryListResponse(records=records, total=len(records))


@router.delete("/history/{prediction_id}")
def delete_history_item(prediction_id: int):
    deleted = remove_prediction(prediction_id)
    if not deleted:
        raise HTTPException(
            status_code=404,
            detail=f"Prediction record with ID {prediction_id} not found.",
        )
    return {"status": "deleted", "id": prediction_id}

