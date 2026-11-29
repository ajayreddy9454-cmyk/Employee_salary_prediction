import { AlertTriangle, Award, BarChart3, CheckCircle2, Database } from 'lucide-react';
import ModelComparisonChart from '../charts/ModelComparisonChart';
import ActualVsPredictedChart from '../charts/ActualVsPredictedChart';
import EdaCharts from '../charts/EdaCharts';

export default function PerformancePage({ modelInfo, error }) {
  if (error) {
    return (
      <div role="alert" className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-6 text-rose-200">
        <p className="font-bold">Unable to load model performance data</p>
        <p className="mt-1 text-sm">{error}</p>
      </div>
    );
  }

  if (!modelInfo) {
    return (
      <div className="rounded-2xl border border-purple-500/30 bg-[#0f172a] p-10 text-center text-slate-300">
        Loading real model metrics from FastAPI...
      </div>
    );
  }

  const metrics = modelInfo.selected_model_metrics || {};
  const algorithms = modelInfo.available_algorithms || [];
  const trainInfo = modelInfo.training_info || {};
  const cleaning = modelInfo.cleaning_report || {};
  const correlations = modelInfo.eda_summary?.correlations || {};

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <BarChart3 className="h-3.5 w-3.5" /> Real Training Metrics
          </span>
          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Model Evaluation &amp; EDA Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Metrics calculated directly during Scikit-learn training on the held-out test set.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-teal-500/40 bg-teal-500/10 px-4 py-2 text-sm font-semibold text-teal-300">
          <Award className="h-4 w-4" />
          <span>Selected: {modelInfo.model_name}</span>
        </div>
      </div>

      {/* Key Metric Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <div className="rounded-2xl border border-cyan-500/40 bg-[#0f172a]/90 p-4">
          <span className="text-xs text-slate-400">R² Score</span>
          <p className="mt-1 text-2xl font-extrabold text-cyan-300">{metrics.r2 ?? '—'}</p>
        </div>
        <div className="rounded-2xl border border-purple-500/40 bg-[#0f172a]/90 p-4">
          <span className="text-xs text-slate-400">MAE (INR)</span>
          <p className="mt-1 text-2xl font-extrabold text-white">
            {metrics.mae ? `₹${Number(metrics.mae).toLocaleString('en-IN')}` : '—'}
          </p>
        </div>
        <div className="rounded-2xl border border-purple-500/40 bg-[#0f172a]/90 p-4">
          <span className="text-xs text-slate-400">RMSE (INR)</span>
          <p className="mt-1 text-2xl font-extrabold text-orange-300">
            {metrics.rmse ? `₹${Number(metrics.rmse).toLocaleString('en-IN')}` : '—'}
          </p>
        </div>
        <div className="rounded-2xl border border-cyan-500/40 bg-[#0f172a]/90 p-4">
          <span className="text-xs text-slate-400">MSE</span>
          <p className="mt-1 text-lg font-bold text-slate-200">
            {metrics.mse ? Number(metrics.mse).toExponential(2) : '—'}
          </p>
        </div>
        <div className="col-span-2 rounded-2xl border border-teal-500/40 bg-[#0f172a]/90 p-4 lg:col-span-1">
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <Database className="h-3.5 w-3.5" /> Train / Test Split
          </span>
          <p className="mt-1 text-lg font-bold text-teal-300">
            {trainInfo.train_samples} / {trainInfo.test_samples}
          </p>
          <span className="text-[11px] text-slate-400">
            ({cleaning.cleaned_rows} cleaned of {cleaning.raw_rows} raw)
          </span>
        </div>
      </div>

      {/* Model Comparison Table */}
      <div className="overflow-x-auto rounded-2xl border border-purple-500/40 bg-[#0f172a]/90 p-5">
        <h2 className="mb-4 text-lg font-bold text-white">Regression Model Comparison</h2>
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th className="py-3 pr-4">Algorithm</th>
              <th className="px-4 py-3">MAE (INR)</th>
              <th className="px-4 py-3">RMSE (INR)</th>
              <th className="px-4 py-3">MSE</th>
              <th className="px-4 py-3">R² Score</th>
              <th className="pl-4 py-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {algorithms.map((alg) => {
              const isSelected = alg.model_name === modelInfo.model_name;
              return (
                <tr key={alg.model_name} className={isSelected ? 'bg-cyan-500/10' : ''}>
                  <td className="py-3.5 pr-4 font-semibold text-white">
                    {alg.model_name}
                    {alg.is_baseline && (
                      <span className="ml-2 rounded bg-purple-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase text-purple-300">
                        Baseline
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-slate-200">
                    ₹{Number(alg.mae).toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-3.5 text-slate-200">
                    ₹{Number(alg.rmse).toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-slate-400">
                    {Number(alg.mse).toExponential(2)}
                  </td>
                  <td className="px-4 py-3.5 font-bold text-cyan-300">{alg.r2}</td>
                  <td className="pl-4 py-3.5 text-right">
                    {isSelected ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-500/20 px-2.5 py-1 text-xs font-semibold text-teal-300">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Selected
                      </span>
                    ) : (
                      <span className="text-xs text-slate-500">Evaluated</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Model Comparison & Actual vs Predicted Charts */}
      <ModelComparisonChart algorithms={algorithms} />
      <ActualVsPredictedChart points={modelInfo.actual_vs_predicted} />

      {/* EDA Visualizations */}
      <div className="space-y-4 pt-2">
        <div>
          <h2 className="text-xl font-bold text-white">Exploratory Data Analysis (EDA)</h2>
          <p className="text-sm text-slate-400">
            Visualizations generated from {cleaning.cleaned_rows} cleaned dataset records (
            {cleaning.duplicates_removed} duplicates &amp; {cleaning.invalid_salaries_removed}{' '}
            invalid salary rows removed).
          </p>
        </div>
        <EdaCharts edaSummary={modelInfo.eda_summary} />
      </div>

      {/* Numerical Correlation Matrix */}
      {Object.keys(correlations).length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-cyan-500/30 bg-[#0f172a]/90 p-5">
          <h3 className="mb-3 text-base font-bold text-white">Numerical Feature Correlations</h3>
          <table className="w-full min-w-[420px] text-left text-xs sm:text-sm">
            <thead className="border-b border-slate-800 text-slate-400">
              <tr>
                <th className="py-2 pr-4">Feature</th>
                {Object.keys(correlations).map((col) => (
                  <th key={col} className="px-3 py-2 font-mono">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {Object.entries(correlations).map(([rowKey, rowVals]) => (
                <tr key={rowKey}>
                  <td className="py-2.5 pr-4 font-mono text-slate-300">{rowKey}</td>
                  {Object.keys(correlations).map((colKey) => (
                    <td key={colKey} className="px-3 py-2.5 font-semibold text-cyan-300">
                      {rowVals[colKey]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-orange-500/50 bg-orange-500/10 p-5 text-sm text-orange-200">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" />
        <p>
          <strong>Important Note:</strong> Model predictions are statistical estimates learned from
          the synthetic academic dataset. Real-world compensation depends on company tier, location,
          negotiation, equity, and market conditions not represented in this dataset.
        </p>
      </div>
    </div>
  );
}

