"""End-to-end verification tests for ML artifacts, FastAPI endpoints, validation, and SQLite."""

from pathlib import Path
import sys
from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from main import app


def run_tests():
    raw_csv = BACKEND_DIR / "dataset" / "raw_salary_dataset.csv"
    clean_csv = BACKEND_DIR / "dataset" / "cleaned_salary_dataset.csv"
    model_file = BACKEND_DIR / "models" / "salary_model.joblib"
    meta_file = BACKEND_DIR / "models" / "model_metadata.json"

    assert raw_csv.exists(), "Raw dataset missing"
    assert clean_csv.exists(), "Cleaned dataset missing"
    assert model_file.exists(), "Saved joblib model missing"
    assert meta_file.exists(), "Model metadata JSON missing"

    with TestClient(app) as client:
        # 1. Health endpoint
        r_health = client.get("/api/health")
        assert r_health.status_code == 200, r_health.text
        assert r_health.json()["model_ready"] is True

        # 2. Model info endpoint
        r_info = client.get("/api/model-info")
        assert r_info.status_code == 200, r_info.text
        info = r_info.json()
        assert len(info["available_algorithms"]) == 3
        assert info["selected_model_metrics"]["r2"] > 0.8

        # 3. Predict endpoint (3-year Software Developer case)
        payload = {
            "years_of_experience": 3.0,
            "job_role": "Software Developer",
            "education": "B.Tech / B.E.",
            "skills": "React & Node.js",
            "employment_type": "Full-Time",
            "previous_salary_inr": 0.0,
            "save_to_history": True,
        }
        r_pred = client.post("/api/predict", json=payload)
        assert r_pred.status_code == 200, r_pred.text
        pred = r_pred.json()
        assert pred["predicted_salary_inr"] > 120_000
        assert pred["predicted_salary_lpa"] > 1.2
        assert pred["prediction_id"] is not None
        created_id = pred["prediction_id"]
        print(
            f"3-yr Software Developer Prediction: {pred['predicted_salary_formatted']} "
            f"({pred['predicted_salary_lpa']} LPA) via {pred['model_name']}"
        )

        # 4. Validation check (negative experience must fail with 422)
        bad_payload = {**payload, "years_of_experience": -2}
        r_bad = client.post("/api/predict", json=bad_payload)
        assert r_bad.status_code == 422, f"Expected 422, got {r_bad.status_code}"

        # 5. History fetch
        r_hist = client.get("/api/history")
        assert r_hist.status_code == 200
        ids = [item["id"] for item in r_hist.json()["records"]]
        assert created_id in ids

        # 6. History delete
        r_del = client.delete(f"/api/history/{created_id}")
        assert r_del.status_code == 200

        # 7. Deleting again returns 404
        r_del_missing = client.delete(f"/api/history/{created_id}")
        assert r_del_missing.status_code == 404

    print("ALL BACKEND & ML INTEGRATION TESTS PASSED!")


if __name__ == "__main__":
    run_tests()

