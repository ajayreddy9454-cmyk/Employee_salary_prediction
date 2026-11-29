# Employee Salary Prediction

## 1. Project Overview
**Project 3: Employee Salary Prediction** is a full-stack AI & Machine Learning web application built for a BTech AI & ML academic project. It estimates an employee's annual salary in **INR (₹)** and **LPA (Lakhs Per Annum)** using a trained Scikit-learn regression pipeline, a Python FastAPI backend, SQLite persistence, and a React + Tailwind CSS + Recharts dashboard.

## 2. Problem Statement
Estimate an employee's salary using experience and job-related details such as years of experience, job role, education qualification, technical skills, employment type, and past salary records (when available).

## 3. Project Objectives
- Build an end-to-end supervised regression pipeline using Pandas, NumPy, and Scikit-learn.
- Clean raw data, perform Exploratory Data Analysis (EDA), and store the cleaned dataset separately.
- Train and compare **Linear Regression** (baseline), **Random Forest Regressor**, and **Gradient Boosting Regressor**.
- Automatically select and save the best-performing pipeline (`ColumnTransformer` + Regressor) with Joblib.
- Serve real-time predictions via FastAPI REST APIs and store prediction history in SQLite.

## 4. Input Features
| Feature | Type | Description |
| :--- | :--- | :--- |
| `years_of_experience` | Numerical | Total relevant industry experience (0 to 35 years) |
| `job_role` | Categorical | Primary role (e.g., Software Developer, Data Scientist, ML Engineer) |
| `education` | Categorical | Highest academic qualification (e.g., B.Tech / B.E., M.Tech, MBA) |
| `skills` | Categorical | Primary technical skill stack |
| `employment_type` | Categorical | Work arrangement (Full-Time, Remote Full-Time, Contract, Internship) |
| `previous_salary_inr` | Numerical | Previous annual salary in INR (0 if fresher or unavailable) |

## 5. Machine Learning Workflow
1. Load raw dataset (`backend/dataset/raw_salary_dataset.csv`).
2. Clean duplicates, missing values, and invalid salary entries (`backend/training/preprocess.py`).
3. Save the cleaned dataset (`backend/dataset/cleaned_salary_dataset.csv`).
4. Split into 80% training and 20% testing sets (`random_state=42`).
5. Fit `LinearRegression`, `RandomForestRegressor`, and `GradientBoostingRegressor` inside identical Scikit-learn `Pipeline`s.
6. Evaluate all models on the test set and save the winning pipeline (`backend/models/salary_model.joblib`) + metrics (`backend/models/model_metadata.json`).

## 6. Dataset Information & Source
- **Dataset Name:** Employee Salary Dataset (Synthetic Academic Dataset)
- **Source:** Reproducibly generated in `backend/training/generate_dataset.py` (`seed=42`) for academic development.
- **Metadata:** Documented in `backend/dataset/dataset_info.json`.
- **Target Variable:** `salary_inr` (annual gross compensation in INR).
- **Note:** This dataset is clearly labelled as synthetic, not real-world corporate payroll data.

## 7. Data Preprocessing
Implemented in `backend/training/preprocess.py` using `ColumnTransformer`:
- **Numerical features:** `SimpleImputer(strategy="median")` + `StandardScaler()`
- **Categorical features:** `SimpleImputer(strategy="most_frequent")` + `OneHotEncoder(handle_unknown="ignore")`

## 8. Algorithms Used
1. **Linear Regression** (Baseline model)
2. **Random Forest Regressor** (`n_estimators=200`, `max_depth=16`, `random_state=42`)
3. **Gradient Boosting Regressor** (`n_estimators=200`, `learning_rate=0.08`, `max_depth=4`, `random_state=42`)

## 9. Model Evaluation Metrics
Models are evaluated on the 20% held-out test split using:
- **MAE** (Mean Absolute Error)
- **MSE** (Mean Squared Error)
- **RMSE** (Root Mean Squared Error)
- **R² Score**

Real training results are saved in `backend/models/model_metadata.json` and rendered dynamically on the **Model Performance** page.

## 10. Technology Stack
- **Frontend:** React.js, Vite, JavaScript, Tailwind CSS, Recharts, Lucide React
- **Backend:** Python 3.12, FastAPI, Uvicorn, Pydantic
- **Machine Learning:** Pandas, NumPy, Scikit-learn, Joblib
- **Database:** SQLite

## 11. Database Details
SQLite database (`backend/database/salary_predictions.db`, created automatically at runtime and excluded from Git) with table `prediction_history` storing `id`, `years_of_experience`, `job_role`, `education`, `skills`, `employment_type`, `previous_salary_inr`, `predicted_salary_inr`, `predicted_salary_lpa`, `model_name`, and `timestamp`.

## 12. Project Folder Structure
```text
employee-salary-prediction/
├── backend/
│   ├── database/
│   │   └── db.py
│   ├── dataset/
│   │   ├── cleaned_salary_dataset.csv
│   │   ├── dataset_info.json
│   │   └── raw_salary_dataset.csv
│   ├── models/
│   │   ├── model_metadata.json
│   │   └── salary_model.joblib
│   ├── routes/
│   │   ├── health.py
│   │   ├── history.py
│   │   ├── model_info.py
│   │   └── predict.py
│   ├── services/
│   │   ├── history_service.py
│   │   └── ml_service.py
│   ├── tests/
│   │   └── test_api_and_ml.py
│   ├── training/
│   │   ├── generate_dataset.py
│   │   ├── preprocess.py
│   │   └── train_model.py
│   ├── utils/
│   │   └── formatting.py
│   ├── main.py
│   ├── requirements.txt
│   └── schemas.py
├── frontend/
│   ├── src/
│   │   ├── charts/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .env.example
├── .gitignore
└── README.md
```

## 13. Installation & Execution Instructions

### 1. Environment Configuration (Optional)
Copy `.env.example` to `.env` if you want to customize ports or database paths.

### 2. Backend Setup & Model Training
```bash
cd backend
pip install -r requirements.txt
python training/train_model.py
uvicorn main:app --reload --host 127.0.0.1 --port 8001
```

### 3. Frontend Setup & Execution
```bash
cd frontend
npm install
npm run dev
```
Open `http://127.0.0.1:5173` in your browser.

## 14. API Endpoints
- `GET /api/health` — Backend and ML model status check.
- `GET /api/model-info` — Selected model, comparison metrics, dataset metadata, feature options, and EDA summary.
- `POST /api/predict` — Validates employee input, runs the trained Joblib pipeline, saves to SQLite, and returns INR + LPA.
- `GET /api/history` — Returns saved prediction records from SQLite.
- `DELETE /api/history/{id}` — Deletes a specific prediction record by ID.

## 15. Screenshots
*(Add screenshots of the Home Overview, Prediction Form & Result, Model Performance & EDA Charts, and Prediction History pages here.)*

## 16. Limitations & Future Enhancements
- **Limitations:** Trained on a synthetic academic dataset; does not account for city tier, company size, equity/RSUs, or market cycles.
- **Future Enhancements:** Incorporate real-world anonymized survey datasets, hyperparameter tuning (`GridSearchCV`), and prediction confidence intervals.
