"""Prediction History Service wrapping SQLite operations."""

from typing import List, Dict, Any
from database.db import insert_prediction, fetch_all_predictions, delete_prediction_by_id
from utils.formatting import format_inr


def save_prediction_record(record: Dict[str, Any]) -> int:
    return insert_prediction(record)


def list_prediction_history() -> List[Dict[str, Any]]:
    rows = fetch_all_predictions()
    for row in rows:
        row["predicted_salary_formatted"] = format_inr(row["predicted_salary_inr"])
    return rows


def remove_prediction(prediction_id: int) -> bool:
    return delete_prediction_by_id(prediction_id)

