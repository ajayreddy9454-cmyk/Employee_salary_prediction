import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export default function ActualVsPredictedChart({ points = [] }) {
  if (!points.length) return null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-cyan-500/40 bg-[#0f172a]/90 p-5">
        <h3 className="text-base font-bold text-white">Actual vs Predicted Salary (Test Set)</h3>
        <p className="mb-4 text-xs text-slate-400">
          Comparison across {points.length} held-out test samples (values in LPA).
        </p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={points.slice(0, 40)} margin={{ top: 10, right: 16, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="index" stroke="#94a3b8" fontSize={12} label={{ value: 'Sample #', position: 'insideBottom', offset: -4, fill: '#94a3b8', fontSize: 11 }} />
              <YAxis stroke="#94a3b8" fontSize={12} unit=" L" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #22d3ee',
                  borderRadius: '0.75rem',
                  color: '#f8fafc',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="actual_lpa" name="Actual (LPA)" stroke="#22d3ee" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="predicted_lpa" name="Predicted (LPA)" stroke="#f97316" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl border border-purple-500/40 bg-[#0f172a]/90 p-5">
        <h3 className="text-base font-bold text-white">Residual Analysis (Actual − Predicted)</h3>
        <p className="mb-4 text-xs text-slate-400">
          Residuals centered around 0 LPA indicate unbiased regression predictions.
        </p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 10, right: 16, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis type="number" dataKey="predicted_lpa" name="Predicted" unit=" L" stroke="#94a3b8" fontSize={12} />
              <YAxis type="number" dataKey="residual_lpa" name="Residual" unit=" L" stroke="#94a3b8" fontSize={12} />
              <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #a855f7',
                  borderRadius: '0.75rem',
                  color: '#f8fafc',
                }}
              />
              <Scatter name="Test Residuals" data={points} fill="#a855f7" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

