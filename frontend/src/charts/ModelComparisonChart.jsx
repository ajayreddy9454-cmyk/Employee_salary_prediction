import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export default function ModelComparisonChart({ algorithms = [] }) {
  if (!algorithms.length) return null;

  const chartData = algorithms.map((item) => ({
    name: item.model_name.replace(' Regressor', ''),
    'R² Score (%)': Number((item.r2 * 100).toFixed(2)),
    'RMSE (LPA)': item.rmse_lpa,
    'MAE (LPA)': item.mae_lpa,
  }));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-purple-500/40 bg-[#0f172a]/90 p-5">
        <h3 className="text-base font-bold text-white">R² Score Comparison (%)</h3>
        <p className="mb-4 text-xs text-slate-400">
          Higher R² indicates better variance explained on the held-out test set.
        </p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #38bdf8',
                  borderRadius: '0.75rem',
                  color: '#f8fafc',
                }}
              />
              <Legend />
              <Bar dataKey="R² Score (%)" fill="#22d3ee" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl border border-cyan-500/40 bg-[#0f172a]/90 p-5">
        <h3 className="text-base font-bold text-white">Error Comparison (MAE &amp; RMSE in LPA)</h3>
        <p className="mb-4 text-xs text-slate-400">
          Lower MAE and RMSE indicate smaller average prediction errors in Lakhs Per Annum.
        </p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #a855f7',
                  borderRadius: '0.75rem',
                  color: '#f8fafc',
                }}
              />
              <Legend />
              <Bar dataKey="MAE (LPA)" fill="#a855f7" radius={[8, 8, 0, 0]} />
              <Bar dataKey="RMSE (LPA)" fill="#f97316" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

