import { useEffect, useState } from 'react';
import { AlertCircle, Loader2, Sparkles } from 'lucide-react';

const DEFAULT_OPTIONS = {
  job_role: [
    'Software Developer',
    'Full Stack Developer',
    'Backend Developer',
    'Frontend Developer',
    'Data Scientist',
    'ML Engineer',
    'Data Analyst',
    'DevOps Engineer',
    'Cloud Architect',
    'Product Manager',
    'QA Engineer',
    'UI/UX Designer',
  ],
  education: [
    'High School / Diploma',
    'B.Sc / BCA',
    'B.Tech / B.E.',
    'MCA / M.Sc',
    'M.Tech / M.E.',
    'MBA',
    'Ph.D.',
  ],
  skills: [
    'Python & Machine Learning',
    'Java & Spring Boot',
    'React & Node.js',
    'Cloud & DevOps (AWS/K8s)',
    'SQL & Data Analytics',
    'System Design & Microservices',
    'UI/UX & Figma',
    'Testing & Automation',
  ],
  employment_type: ['Full-Time', 'Remote Full-Time', 'Contract', 'Internship'],
};

export default function PredictionForm({
  featureOptions,
  initialValues,
  onSubmit,
  isLoading,
  apiError,
}) {
  const options = {
    job_role: featureOptions?.job_role?.length ? featureOptions.job_role : DEFAULT_OPTIONS.job_role,
    education: featureOptions?.education?.length ? featureOptions.education : DEFAULT_OPTIONS.education,
    skills: featureOptions?.skills?.length ? featureOptions.skills : DEFAULT_OPTIONS.skills,
    employment_type: featureOptions?.employment_type?.length
      ? featureOptions.employment_type
      : DEFAULT_OPTIONS.employment_type,
  };

  const [formState, setFormState] = useState({
    years_of_experience: initialValues?.years_of_experience ?? '3',
    job_role: initialValues?.job_role ?? 'Software Developer',
    education: initialValues?.education ?? 'B.Tech / B.E.',
    skills: initialValues?.skills ?? 'React & Node.js',
    employment_type: initialValues?.employment_type ?? 'Full-Time',
    previous_salary_inr: initialValues?.previous_salary_inr ?? '0',
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setFormState((prev) => ({
        ...prev,
        ...initialValues,
        years_of_experience: String(initialValues.years_of_experience ?? prev.years_of_experience),
        previous_salary_inr: String(initialValues.previous_salary_inr ?? prev.previous_salary_inr),
      }));
    }
  }, [initialValues]);

  const validateField = (name, value) => {
    if (name === 'years_of_experience') {
      if (value === '' || value === null) return 'Please enter years of experience.';
      const num = Number(value);
      if (Number.isNaN(num) || num < 0 || num > 35) {
        return 'Experience must be between 0 and 35 years.';
      }
    }
    if (name === 'previous_salary_inr') {
      if (value === '' || value === null) return '';
      const num = Number(value);
      if (Number.isNaN(num) || num < 0 || num > 10000000) {
        return 'Previous salary must be between ₹0 and ₹1,00,00,000.';
      }
    }
    if (['job_role', 'education', 'skills', 'employment_type'].includes(name)) {
      if (!value || !String(value).trim()) return 'Please select an option.';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const nextError = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: nextError }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    Object.keys(formState).forEach((key) => {
      const msg = validateField(key, formState[key]);
      if (msg) nextErrors[key] = msg;
    });

    setTouched({
      years_of_experience: true,
      job_role: true,
      education: true,
      skills: true,
      employment_type: true,
      previous_salary_inr: true,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidKey = Object.keys(nextErrors)[0];
      const el = document.getElementById(`field-${firstInvalidKey}`);
      if (el) el.focus();
      return;
    }

    onSubmit({
      years_of_experience: Number(formState.years_of_experience),
      job_role: formState.job_role,
      education: formState.education,
      skills: formState.skills,
      employment_type: formState.employment_type,
      previous_salary_inr:
        formState.previous_salary_inr === '' ? 0 : Number(formState.previous_salary_inr),
      save_to_history: true,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="prediction-form-title"
      className="rounded-2xl border-2 border-purple-500/40 bg-[#0f172a]/95 p-6 shadow-xl shadow-purple-950/20 sm:p-8"
    >
      <div className="mb-6 flex flex-col gap-2 border-b border-slate-800 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="prediction-form-title" className="text-xl font-bold text-white sm:text-2xl">
            Employee Details Input
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Enter dataset-supported employee attributes to compute a live regression estimate.
          </p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
          6 ML Features
        </span>
      </div>

      {apiError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-rose-500/50 bg-rose-500/10 p-4 text-sm text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
          <div>
            <p className="font-semibold text-rose-100">Prediction Request Failed</p>
            <p className="mt-0.5">{apiError}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Years of Experience */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="field-years_of_experience" className="text-sm font-semibold text-slate-200">
            Years of Experience <span className="text-rose-400" aria-hidden="true">*</span>
          </label>
          <span id="hint-exp" className="text-xs text-slate-400">
            Total relevant experience (0 to 35 years, e.g. 3 or 4.5)
          </span>
          <input
            id="field-years_of_experience"
            name="years_of_experience"
            type="number"
            step="0.5"
            min="0"
            max="35"
            required
            value={formState.years_of_experience}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.years_of_experience && errors.years_of_experience)}
            aria-describedby={
              touched.years_of_experience && errors.years_of_experience
                ? 'hint-exp err-exp'
                : 'hint-exp'
            }
            className="form-control min-h-[48px] rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-white transition focus:border-cyan-400"
          />
          {touched.years_of_experience && errors.years_of_experience && (
            <p id="err-exp" className="flex items-center gap-1.5 text-xs font-medium text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.years_of_experience}</span>
            </p>
          )}
        </div>

        {/* Job Role */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="field-job_role" className="text-sm font-semibold text-slate-200">
            Job Role <span className="text-rose-400" aria-hidden="true">*</span>
          </label>
          <span id="hint-role" className="text-xs text-slate-400">
            Primary role or title in the organization
          </span>
          <select
            id="field-job_role"
            name="job_role"
            required
            value={formState.job_role}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.job_role && errors.job_role)}
            aria-describedby="hint-role"
            className="form-control min-h-[48px] rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-white transition focus:border-cyan-400"
          >
            {options.job_role.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        {/* Education */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="field-education" className="text-sm font-semibold text-slate-200">
            Education Qualification <span className="text-rose-400" aria-hidden="true">*</span>
          </label>
          <span id="hint-edu" className="text-xs text-slate-400">
            Highest completed degree or diploma
          </span>
          <select
            id="field-education"
            name="education"
            required
            value={formState.education}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.education && errors.education)}
            aria-describedby="hint-edu"
            className="form-control min-h-[48px] rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-white transition focus:border-cyan-400"
          >
            {options.education.map((edu) => (
              <option key={edu} value={edu}>
                {edu}
              </option>
            ))}
          </select>
        </div>

        {/* Technical Skills */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="field-skills" className="text-sm font-semibold text-slate-200">
            Technical Skills <span className="text-rose-400" aria-hidden="true">*</span>
          </label>
          <span id="hint-skills" className="text-xs text-slate-400">
            Primary technical stack supported by the dataset
          </span>
          <select
            id="field-skills"
            name="skills"
            required
            value={formState.skills}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.skills && errors.skills)}
            aria-describedby="hint-skills"
            className="form-control min-h-[48px] rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-white transition focus:border-cyan-400"
          >
            {options.skills.map((skill) => (
              <option key={skill} value={skill}>
                {skill}
              </option>
            ))}
          </select>
        </div>

        {/* Employment Type */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="field-employment_type" className="text-sm font-semibold text-slate-200">
            Employment Type
          </label>
          <span id="hint-emp" className="text-xs text-slate-400">
            Work arrangement supported in the training dataset
          </span>
          <select
            id="field-employment_type"
            name="employment_type"
            required
            value={formState.employment_type}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-describedby="hint-emp"
            className="form-control min-h-[48px] rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-white transition focus:border-cyan-400"
          >
            {options.employment_type.map((emp) => (
              <option key={emp} value={emp}>
                {emp}
              </option>
            ))}
          </select>
        </div>

        {/* Previous Salary */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="field-previous_salary_inr" className="text-sm font-semibold text-slate-200">
            Previous Annual Salary (INR)
          </label>
          <span id="hint-prev" className="text-xs text-slate-400">
            Optional — enter 0 if fresher or no prior salary record
          </span>
          <input
            id="field-previous_salary_inr"
            name="previous_salary_inr"
            type="number"
            min="0"
            max="10000000"
            step="10000"
            value={formState.previous_salary_inr}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.previous_salary_inr && errors.previous_salary_inr)}
            aria-describedby={
              touched.previous_salary_inr && errors.previous_salary_inr
                ? 'hint-prev err-prev'
                : 'hint-prev'
            }
            className="form-control min-h-[48px] rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-white transition focus:border-cyan-400"
          />
          {touched.previous_salary_inr && errors.previous_salary_inr && (
            <p id="err-prev" className="flex items-center gap-1.5 text-xs font-medium text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.previous_salary_inr}</span>
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-400">
          Predictions are generated by the FastAPI backend and saved to SQLite history.
        </p>
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-cyan-500 to-teal-500 px-7 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Predicting Salary...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Predict Salary</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

