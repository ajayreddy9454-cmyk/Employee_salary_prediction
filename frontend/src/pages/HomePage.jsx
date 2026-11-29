import { ArrowRight, BarChart3, Cpu, Database, Sparkles } from 'lucide-react';
import OverviewCards from '../components/OverviewCards';

export default function HomePage({ modelInfo, onNavigate, onTryExample }) {
  const metrics = modelInfo?.selected_model_metrics;
  const trainInfo = modelInfo?.training_info;

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border-2 border-purple-500/40 bg-gradient-to-br from-[#0f172a] via-[#131d36] to-[#091122] p-6 shadow-2xl shadow-purple-950/30 sm:p-10">
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-purple-600/15 blur-3xl" />

        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI &amp; ML Academic Project • Project 3</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Employee Salary{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-teal-300 to-purple-400 bg-clip-text text-transparent">
              Prediction System
            </span>
          </h1>

          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            A full-stack Machine Learning web application that estimates annual employee
            compensation in <strong className="text-white">INR</strong> and{' '}
            <strong className="text-white">LPA</strong> using Scikit-learn regression pipelines,
            FastAPI, React, and SQLite persistence.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('predict')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              <span>Predict Employee Salary</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('performance')}
              className="inline-flex items-center gap-2 rounded-xl border border-purple-400/50 bg-purple-500/15 px-5 py-3 text-sm font-semibold text-purple-200 transition hover:bg-purple-500/25"
            >
              <BarChart3 className="h-4 w-4" />
              <span>View Model Performance</span>
            </button>
          </div>
        </div>

        {/* Live Model Status Strip */}
        {modelInfo && (
          <div className="relative z-10 mt-8 grid grid-cols-2 gap-3 border-t border-slate-800/90 pt-6 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
              <span className="flex items-center gap-1.5 text-xs text-slate-400">
                <Cpu className="h-3.5 w-3.5 text-purple-400" /> Active Model
              </span>
              <p className="mt-1 text-sm font-bold text-white">{modelInfo.model_name}</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
              <span className="text-xs text-slate-400">Test R² Score</span>
              <p className="mt-1 text-sm font-bold text-cyan-300">
                {metrics ? `${(metrics.r2 * 100).toFixed(2)}% (${metrics.r2})` : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
              <span className="text-xs text-slate-400">Test MAE</span>
              <p className="mt-1 text-sm font-bold text-teal-300">
                {metrics ? `₹${Number(metrics.mae).toLocaleString('en-IN')}` : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
              <span className="flex items-center gap-1.5 text-xs text-slate-400">
                <Database className="h-3.5 w-3.5 text-cyan-400" /> Cleaned Records
              </span>
              <p className="mt-1 text-sm font-bold text-white">
                {trainInfo?.total_cleaned_samples ?? '—'} rows
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Dedicated Project Overview Slide Section */}
      <OverviewCards onTryExample={onTryExample} />
    </div>
  );
}

