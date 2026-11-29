"""SQLite database setup and CRUD operations for prediction history."""

from pathlib import Path
import sqlite3
from typing import List, Dict, Any

DB_PATH = Path(__file__).resolve().parent / "salary_predictions.db"


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    """Create the prediction_history table if it does not exist."""
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    with get_connection() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS prediction_history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                years_of_experience REAL NOT NULL,
                job_role TEXT NOT NULL,
                education TEXT NOT NULL,
                skills TEXT NOT NULL,
                employment_type TEXT NOT NULL,
                previous_salary_inr REAL NOT NULL DEFAULT 0.0,
                predicted_salary_inr REAL NOT NULL,
                predicted_salary_lpa REAL NOT NULL,
                model_name TEXT NOT NULL,
                timestamp TEXT NOT NULL
            )
            """
        )
        conn.commit()


def insert_prediction(record: Dict[str, Any]) -> int:
    with get_connection() as conn:
        cursor = conn.execute(
            """
            INSERT INTO prediction_history (
                years_of_experience,
                job_role,
                education,
                skills,
                employment_type,
                previous_salary_inr,
                predicted_salary_inr,
                predicted_salary_lpa,
                model_name,
                timestamp
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                record["years_of_experience"],
                record["job_role"],
                record["education"],
                record["skills"],
                record["employment_type"],
                record["previous_salary_inr"],
                record["predicted_salary_inr"],
                record["predicted_salary_lpa"],
                record["model_name"],
                record["timestamp"],
            ),
        )
        conn.commit()
        return int(cursor.lastrowid)


def fetch_all_predictions() -> List[Dict[str, Any]]:
    with get_connection() as conn:
        rows = conn.execute(
            """
            SELECT id, years_of_experience, job_role, education, skills,
                   employment_type, previous_salary_inr, predicted_salary_inr,
                   predicted_salary_lpa, model_name, timestamp
            FROM prediction_history
            ORDER BY id DESC
            """
        ).fetchall()
        return [dict(row) for row in rows]


def delete_prediction_by_id(prediction_id: int) -> bool:
    with get_connection() as conn:
        cursor = conn.execute(
            "DELETE FROM prediction_history WHERE id = ?", (prediction_id,)
        )
        conn.commit()
        return cursor.rowcount > 0

