import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export default function EdaCharts({ edaSummary }) {
  if (!edaSummary) return null;

  const {
    salary_distribution = [],
    experience_vs_salary = [],
    job_role_vs_salary = [],
    education_vs_salary = [],
    experience_groups = [],
  } = edaSummary;

  const tooltipStyle = {
    backgroundColor: '#0f172a',
    border: '1px solid #38bdf8',
    borderRadius: '0.75rem',
    color: '#f8fafc',
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Salary Distribution */}
      <div className="rounded-2xl border border-purple-500/40 bg-[#0f172a]/90 p-5">
        <h3 className="text-base font-bold text-white">Salary Distribution (Cleaned Dataset)</h3>
        <p className="mb-4 text-xs text-slate-400">Employee count across annual LPA ranges.</p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salary_distribution} margin={{ top: 5, right: 12, left: 0, bottom: 24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="range" stroke="#94a3b8" fontSize={10} angle={-25} textAnchor="end" interval={0} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="count" name="Employees" fill="#a855f7" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Experience vs Salary */}
      <div className="rounded-2xl border border-cyan-500/40 bg-[#0f172a]/90 p-5">
        <h3 className="text-base font-bold text-white">Experience vs Salary</h3>
        <p className="mb-4 text-xs text-slate-400">Scatter plot of years of experience vs LPA.</p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 5, right: 12, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis type="number" dataKey="experience" name="Experience" unit=" yrs" stroke="#94a3b8" fontSize={12} />
              <YAxis type="number" dataKey="salary_lpa" name="Salary" unit=" L" stroke="#94a3b8" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Scatter name="Employee" data={experience_vs_salary} fill="#22d3ee" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Job Role vs Salary */}
      <div className="rounded-2xl border border-cyan-500/40 bg-[#0f172a]/90 p-5">
        <h3 className="text-base font-bold text-white">Average Salary by Job Role (LPA)</h3>
        <p className="mb-4 text-xs text-slate-400">Mean annual compensation per role.</p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={job_role_vs_salary} layout="vertical" margin={{ top: 5, right: 16, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis type="number" stroke="#94a3b8" fontSize={12} unit=" L" />
              <YAxis type="category" dataKey="role" stroke="#94a3b8" fontSize={11} width={130} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="avg_lpa" name="Avg Salary (LPA)" fill="#14b8a6" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Education & Experience Groups */}
      <div className="rounded-2xl border border-purple-500/40 bg-[#0f172a]/90 p-5">
        <h3 className="text-base font-bold text-white">Average Salary by Education &amp; Experience Group</h3>
        <p className="mb-4 text-xs text-slate-400">Mean LPA by highest qualification.</p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={education_vs_salary} margin={{ top: 5, right: 12, left: 0, bottom: 28 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="education" stroke="#94a3b8" fontSize={10} angle={-20} textAnchor="end" interval={0} />
              <YAxis stroke="#94a3b8" fontSize={12} unit=" L" />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="avg_lpa" name="Avg Salary (LPA)" fill="#f97316" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Experience Groups */}
      {experience_groups.length > 0 && (
        <div className="rounded-2xl border border-orange-500/40 bg-[#0f172a]/90 p-5 lg:col-span-2">
          <h3 className="text-base font-bold text-white">Salary Progression Across Experience Groups</h3>
          <p className="mb-4 text-xs text-slate-400">Average LPA across career stages in the cleaned dataset.</p>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={experience_groups} margin={{ top: 5, right: 16, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="group" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} unit=" L" />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="avg_lpa" name="Average (LPA)" fill="#22d3ee" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}

