"""Pydantic schemas for request validation and structured API responses."""

from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field, field_validator


class PredictionRequest(BaseModel):
    years_of_experience: float = Field(..., ge=0.0, le=35.0, description="Years of relevant experience (0 to 35)")
    job_role: str = Field(..., min_length=2, max_length=80)
    education: str = Field(..., min_length=2, max_length=80)
    skills: str = Field(..., min_length=2, max_length=100)
    employment_type: str = Field(default="Full-Time", min_length=2, max_length=40)
    previous_salary_inr: float = Field(default=0.0, ge=0.0, le=10_000_000.0)
    save_to_history: bool = Field(default=True)

    @field_validator("job_role", "education", "skills", "employment_type")
    @classmethod
    def strip_non_empty(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be empty or whitespace.")
        return cleaned


class PredictionResponse(BaseModel):
    prediction_id: Optional[int] = None
    predicted_salary_inr: float
    predicted_salary_formatted: str
    predicted_salary_lpa: float
    model_name: str
    timestamp: str
    input_summary: Dict[str, Any]
    explanation: str


class HistoryRecord(BaseModel):
    id: int
    years_of_experience: float
    job_role: str
    education: str
    skills: str
    employment_type: str
    previous_salary_inr: float
    predicted_salary_inr: float
    predicted_salary_formatted: str
    predicted_salary_lpa: float
    model_name: str
    timestamp: str


class HistoryListResponse(BaseModel):
    records: List[HistoryRecord]
    total: int

