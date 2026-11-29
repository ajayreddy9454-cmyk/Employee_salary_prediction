import { Calendar, CheckCircle2, Cpu, RotateCcw, Trash2 } from 'lucide-react';

export default function PredictionResult({ result, onPredictAgain, onClear }) {
  if (!result) return null;

  const formattedDate = new Date(result.timestamp).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const summary = result.input_summary || {};

  return (
    <section
      aria-live="polite"
      aria-labelledby="prediction-result-heading"
      className="rounded-2xl border-2 border-cyan-400/60 bg-gradient-to-br from-[#0f172a] via-[#111c33] to-[#0b1325] p-6 shadow-2xl shadow-cyan-950/30 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="h-6 w-6 text-teal-400" />
          <h2 id="prediction-result-heading" className="text-xl font-bold text-white sm:text-2xl">
            Estimated Salary Output
          </h2>
        </div>
        {result.prediction_id && (
          <span className="rounded-full border border-teal-500/40 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-300">
            Saved to SQLite • ID #{result.prediction_id}
          </span>
        )}
      </div>

      {/* Main Salary Display */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-cyan-500/40 bg-cyan-500/10 p-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Annual Compensation (INR)
          </span>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {result.predicted_salary_formatted}
            <span className="ml-2 text-sm font-normal text-slate-300">per year</span>
          </p>
        </div>

        <div className="rounded-2xl border border-purple-500/40 bg-purple-500/10 p-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-purple-300">
            Lakhs Per Annum (LPA)
          </span>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-teal-300 sm:text-4xl">
            {result.predicted_salary_lpa} <span className="text-xl font-bold">LPA</span>
          </p>
        </div>
      </div>

      {/* Model & Timestamp Metadata */}
      <div className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
        <div className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-slate-300">
          <Cpu className="h-4 w-4 shrink-0 text-purple-400" />
          <span>
            Model: <strong className="text-white">{result.model_name}</strong>
          </span>
        </div>
        <div className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-slate-300">
          <Calendar className="h-4 w-4 shrink-0 text-cyan-400" />
          <span>
            Predicted: <strong className="text-white">{formattedDate}</strong>
          </span>
        </div>
      </div>

      {/* Input Summary */}
      <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Employee Input Summary
        </h3>
        <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-slate-400">Experience</dt>
            <dd className="font-semibold text-white">{summary.years_of_experience} years</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Job Role</dt>
            <dd className="font-semibold text-white">{summary.job_role}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Education</dt>
            <dd className="font-semibold text-white">{summary.education}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Skills</dt>
            <dd className="font-semibold text-white">{summary.skills}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Employment Type</dt>
            <dd className="font-semibold text-white">{summary.employment_type}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Previous Salary</dt>
            <dd className="font-semibold text-white">
              {Number(summary.previous_salary_inr) > 0
                ? `₹${Number(summary.previous_salary_inr).toLocaleString('en-IN')}`
                : 'Not specified (0)'}
            </dd>
          </div>
        </dl>
      </div>

      {/* Explanation */}
      <p className="mt-4 text-sm leading-relaxed text-slate-300">{result.explanation}</p>

      {/* Actions */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onPredictAgain}
          className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/50 bg-cyan-500/15 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Predict Again</span>
        </button>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          <Trash2 className="h-4 w-4" />
          <span>Clear Results</span>
        </button>
      </div>
    </section>
  );
}

