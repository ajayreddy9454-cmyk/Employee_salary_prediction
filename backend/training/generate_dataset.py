"""
Reproducible synthetic dataset generator for Project 3: Employee Salary Prediction.
Generates raw_salary_dataset.csv with realistic Indian tech/corporate salary patterns
plus intentional data-quality issues (missing values, duplicates, invalid salaries)
so that the preprocessing pipeline performs genuine data cleaning.
"""

from pathlib import Path
import numpy as np
import pandas as pd

RANDOM_SEED = 42

JOB_ROLE_BASE = {
    "Software Developer": 480_000,
    "Frontend Developer": 440_000,
    "Backend Developer": 510_000,
    "Full Stack Developer": 530_000,
    "Data Analyst": 430_000,
    "Data Scientist": 620_000,
    "ML Engineer": 650_000,
    "DevOps Engineer": 580_000,
    "Cloud Architect": 780_000,
    "QA Engineer": 390_000,
    "UI/UX Designer": 420_000,
    "Product Manager": 720_000,
}

EDUCATION_MULTIPLIER = {
    "High School / Diploma": 0.80,
    "B.Sc / BCA": 0.92,
    "B.Tech / B.E.": 1.05,
    "MCA / M.Sc": 1.08,
    "M.Tech / M.E.": 1.18,
    "MBA": 1.22,
    "Ph.D.": 1.32,
}

SKILLS_BONUS = {
    "Python & Machine Learning": 110_000,
    "Java & Spring Boot": 85_000,
    "React & Node.js": 80_000,
    "Cloud & DevOps (AWS/K8s)": 130_000,
    "SQL & Data Analytics": 60_000,
    "System Design & Microservices": 140_000,
    "UI/UX & Figma": 55_000,
    "Testing & Automation": 45_000,
}

EMPLOYMENT_MULTIPLIER = {
    "Full-Time": 1.00,
    "Remote Full-Time": 1.06,
    "Contract": 0.94,
    "Internship": 0.35,
}


def generate_raw_dataset(output_path: Path, n_samples: int = 1200) -> pd.DataFrame:
    rng = np.random.default_rng(RANDOM_SEED)

    job_roles = list(JOB_ROLE_BASE.keys())
    educations = list(EDUCATION_MULTIPLIER.keys())
    skills_list = list(SKILLS_BONUS.keys())
    emp_types = list(EMPLOYMENT_MULTIPLIER.keys())

    role_probs = [0.18, 0.08, 0.10, 0.12, 0.09, 0.09, 0.07, 0.07, 0.04, 0.06, 0.05, 0.05]
    edu_probs = [0.05, 0.12, 0.42, 0.13, 0.14, 0.10, 0.04]
    emp_probs = [0.68, 0.16, 0.10, 0.06]

    rows = []
    for _ in range(n_samples):
        emp_type = rng.choice(emp_types, p=emp_probs)
        if emp_type == "Internship":
            exp = round(float(rng.uniform(0.0, 1.0)), 1)
        else:
            exp = round(float(np.clip(rng.gamma(shape=2.2, scale=2.3), 0.0, 22.0)), 1)

        role = rng.choice(job_roles, p=role_probs)
        edu = rng.choice(educations, p=edu_probs)
        skill = rng.choice(skills_list)

        base = JOB_ROLE_BASE[role]
        edu_mult = EDUCATION_MULTIPLIER[edu]
        skill_bonus = SKILLS_BONUS[skill]
        emp_mult = EMPLOYMENT_MULTIPLIER[emp_type]

        # Non-linear experience growth (diminishing returns after ~12 yrs)
        exp_component = (exp * 115_000) + (min(exp, 10) ** 1.35) * 18_000

        # Previous salary (0 for freshers or ~20% missing/unreported)
        if exp < 1.0 or rng.random() < 0.18:
            prev_salary = 0.0
        else:
            prev_est = (base + max(exp - 1.5, 0) * 105_000 + skill_bonus * 0.7) * edu_mult
            prev_salary = round(float(max(180_000, prev_est * rng.uniform(0.85, 1.05))), -3)

        raw_salary = (base + exp_component + skill_bonus) * edu_mult * emp_mult
        if prev_salary > 0:
            # Realistic anchor to previous salary + hike
            raw_salary = 0.65 * raw_salary + 0.35 * (prev_salary * rng.uniform(1.12, 1.32))

        noise = rng.normal(loc=0.0, scale=raw_salary * 0.075)
        salary_inr = round(float(np.clip(raw_salary + noise, 150_000, 5_500_000)), -2)

        rows.append(
            {
                "years_of_experience": exp,
                "job_role": role,
                "education": edu,
                "skills": skill,
                "employment_type": emp_type,
                "previous_salary_inr": prev_salary,
                "salary_inr": salary_inr,
            }
        )

    df = pd.DataFrame(rows)

    # Inject realistic data quality issues for preprocessing to clean:
    # 1. Missing values (~2% in a few columns)
    missing_idx_exp = rng.choice(df.index, size=14, replace=False)
    df.loc[missing_idx_exp, "years_of_experience"] = np.nan

    missing_idx_edu = rng.choice(df.index, size=12, replace=False)
    df.loc[missing_idx_edu, "education"] = np.nan

    missing_idx_prev = rng.choice(df.index, size=18, replace=False)
    df.loc[missing_idx_prev, "previous_salary_inr"] = np.nan

    # 2. Invalid/corrupted salary rows
    df.loc[5, "salary_inr"] = -45_000
    df.loc[19, "salary_inr"] = 0
    df.loc[42, "salary_inr"] = 25_000_000  # Extreme outlier

    # 3. Duplicate rows (20 duplicates)
    dups = df.sample(n=20, random_state=RANDOM_SEED)
    df = pd.concat([df, dups], ignore_index=True)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    df.to_csv(output_path, index=False)
    return df


if __name__ == "__main__":
    raw_path = Path(__file__).resolve().parent.parent / "dataset" / "raw_salary_dataset.csv"
    df_raw = generate_raw_dataset(raw_path)
    print(f"Generated raw dataset at {raw_path} with shape {df_raw.shape}")

