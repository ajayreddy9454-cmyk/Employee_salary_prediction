"""
Data Preprocessing & Exploratory Data Analysis (EDA) Pipeline
for Project 3: Employee Salary Prediction.
"""

from pathlib import Path
from typing import Dict, Any, Tuple
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

NUMERICAL_FEATURES = ["years_of_experience", "previous_salary_inr"]
CATEGORICAL_FEATURES = ["job_role", "education", "skills", "employment_type"]
TARGET_COLUMN = "salary_inr"


def build_preprocessor() -> ColumnTransformer:
    """Create a Scikit-learn ColumnTransformer for identical training & inference preprocessing."""
    numeric_transformer = Pipeline(
        steps=[
            ("imputer", SimpleImputer(strategy="median")),
            ("scaler", StandardScaler()),
        ]
    )

    categorical_transformer = Pipeline(
        steps=[
            ("imputer", SimpleImputer(strategy="most_frequent")),
            ("encoder", OneHotEncoder(handle_unknown="ignore", sparse_output=False)),
        ]
    )

    return ColumnTransformer(
        transformers=[
            ("num", numeric_transformer, NUMERICAL_FEATURES),
            ("cat", categorical_transformer, CATEGORICAL_FEATURES),
        ]
    )


def compute_eda_summary(df: pd.DataFrame) -> Dict[str, Any]:
    """Compute real EDA statistics from the cleaned dataset for dashboard visualizations."""
    df_eda = df.copy()
    df_eda["salary_lpa"] = df_eda[TARGET_COLUMN] / 100_000.0

    # 1. Salary distribution histogram (in LPA)
    counts, bin_edges = np.histogram(df_eda["salary_lpa"], bins=10)
    salary_distribution = [
        {
            "range": f"{bin_edges[i]:.1f}-{bin_edges[i+1]:.1f} LPA",
            "count": int(counts[i]),
        }
        for i in range(len(counts))
    ]

    # 2. Experience vs Salary scatter (sampled up to 160 points for clean rendering)
    sample_df = df_eda.sample(n=min(160, len(df_eda)), random_state=42)
    experience_vs_salary = [
        {
            "experience": round(float(row["years_of_experience"]), 1),
            "salary_lpa": round(float(row["salary_lpa"]), 2),
            "role": str(row["job_role"]),
        }
        for _, row in sample_df.iterrows()
    ]

    # 3. Job role vs average salary
    role_stats = (
        df_eda.groupby("job_role")["salary_lpa"]
        .agg(["mean", "count"])
        .sort_values("mean", ascending=False)
        .reset_index()
    )
    job_role_vs_salary = [
        {
            "role": str(row["job_role"]),
            "avg_lpa": round(float(row["mean"]), 2),
            "count": int(row["count"]),
        }
        for _, row in role_stats.iterrows()
    ]

    # 4. Education vs average salary
    edu_stats = (
        df_eda.groupby("education")["salary_lpa"]
        .agg(["mean", "count"])
        .sort_values("mean", ascending=False)
        .reset_index()
    )
    education_vs_salary = [
        {
            "education": str(row["education"]),
            "avg_lpa": round(float(row["mean"]), 2),
            "count": int(row["count"]),
        }
        for _, row in edu_stats.iterrows()
    ]

    # 5. Experience groups vs salary
    bins = [-0.1, 2.0, 5.0, 10.0, 30.0]
    labels = ["0-2 yrs", "2-5 yrs", "5-10 yrs", "10+ yrs"]
    df_eda["exp_group"] = pd.cut(df_eda["years_of_experience"], bins=bins, labels=labels)
    exp_group_stats = (
        df_eda.groupby("exp_group", observed=False)["salary_lpa"]
        .agg(["mean", "min", "max", "count"])
        .reset_index()
    )
    experience_groups = [
        {
            "group": str(row["exp_group"]),
            "avg_lpa": round(float(row["mean"]), 2),
            "min_lpa": round(float(row["min"]), 2),
            "max_lpa": round(float(row["max"]), 2),
            "count": int(row["count"]),
        }
        for _, row in exp_group_stats.iterrows()
    ]

    # 6. Numerical correlation matrix
    num_cols = ["years_of_experience", "previous_salary_inr", "salary_inr"]
    corr = df_eda[num_cols].corr().round(3)
    correlations = {
        col: {inner: float(corr.loc[col, inner]) for inner in num_cols}
        for col in num_cols
    }

    return {
        "salary_distribution": salary_distribution,
        "experience_vs_salary": experience_vs_salary,
        "job_role_vs_salary": job_role_vs_salary,
        "education_vs_salary": education_vs_salary,
        "experience_groups": experience_groups,
        "correlations": correlations,
    }


def preprocess_dataset(
    raw_path: Path, cleaned_path: Path
) -> Tuple[pd.DataFrame, Dict[str, Any], Dict[str, Any]]:
    """
    Load raw dataset, inspect & clean data, save cleaned CSV separately,
    and return (cleaned_df, cleaning_report, eda_summary).
    """
    df_raw = pd.read_csv(raw_path)
    raw_rows = len(df_raw)
    missing_before = {col: int(val) for col, val in df_raw.isna().sum().items()}

    # 1. Remove exact duplicate rows
    duplicates_removed = int(df_raw.duplicated().sum())
    df = df_raw.drop_duplicates().copy()

    # 2. Validate target variable (must be finite, positive, and within realistic INR bounds)
    df = df.dropna(subset=[TARGET_COLUMN])
    invalid_salary_mask = (df[TARGET_COLUMN] <= 100_000) | (df[TARGET_COLUMN] > 10_000_000)
    invalid_salaries_removed = int(invalid_salary_mask.sum())
    df = df[~invalid_salary_mask].copy()

    # 3. Clean numerical features before saving cleaned dataset (impute for clean CSV; pipeline also imputes)
    df["years_of_experience"] = pd.to_numeric(df["years_of_experience"], errors="coerce")
    df["years_of_experience"] = df["years_of_experience"].clip(lower=0.0, upper=35.0)
    df["years_of_experience"] = df["years_of_experience"].fillna(df["years_of_experience"].median())

    df["previous_salary_inr"] = pd.to_numeric(df["previous_salary_inr"], errors="coerce")
    df["previous_salary_inr"] = df["previous_salary_inr"].clip(lower=0.0, upper=10_000_000.0)
    df["previous_salary_inr"] = df["previous_salary_inr"].fillna(df["previous_salary_inr"].median())

    # 4. Clean categorical features
    for col in CATEGORICAL_FEATURES:
        df[col] = df[col].astype("string").str.strip()
        mode_val = df[col].mode(dropna=True)[0]
        df[col] = df[col].fillna(mode_val).astype(str)

    df = df.reset_index(drop=True)

    # Save cleaned dataset separately from raw dataset
    cleaned_path.parent.mkdir(parents=True, exist_ok=True)
    df.to_csv(cleaned_path, index=False)

    cleaning_report = {
        "raw_rows": raw_rows,
        "cleaned_rows": len(df),
        "duplicates_removed": duplicates_removed,
        "invalid_salaries_removed": invalid_salaries_removed,
        "missing_values_before_cleaning": missing_before,
        "missing_values_after_cleaning": {col: int(val) for col, val in df.isna().sum().items()},
    }

    eda_summary = compute_eda_summary(df)
    return df, cleaning_report, eda_summary

