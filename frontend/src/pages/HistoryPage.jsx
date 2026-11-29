import { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, History, RefreshCw, Search, Trash2, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

export default function HistoryPage({ onNavigatePredict }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState('id');
  const [sortAsc, setSortAsc] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const loadHistory = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getHistory();
      setRecords(data.records || []);
    } catch (err) {
      setError(err.message || 'Failed to load prediction history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleDelete = async (id) => {
    setDeletingId(id);
    setError('');
    try {
      await api.deleteHistory(id);
      setRecords((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete prediction record.');
    } finally {
      setDeletingId(null);
    }
  };

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? records.filter(
          (r) =>
            r.job_role.toLowerCase().includes(q) ||
            r.education.toLowerCase().includes(q) ||
            r.skills.toLowerCase().includes(q) ||
            r.model_name.toLowerCase().includes(q) ||
            String(r.id).includes(q)
        )
      : records;

    return [...filtered].sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = String(valB).toLowerCase();
      }
      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [records, searchQuery, sortField, sortAsc]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full border border-purple-500/40 bg-purple-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-purple-300">
            SQLite Persistence
          </span>
          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Prediction History</h1>
          <p className="mt-1 text-sm text-slate-400">
            All saved salary estimates stored in SQLite via the FastAPI backend.
          </p>
        </div>

        <button
          type="button"
          onClick={loadHistory}
          disabled={loading}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20 disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh History</span>
        </button>
      </div>

      {/* Search & Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <search className="relative w-full sm:max-w-md">
          <label htmlFor="history-search" className="visually-hidden">
            Search prediction history
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="history-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by role, education, skills, or ID..."
            className="min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-900/90 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400"
          />
        </search>

        <p className="text-xs text-slate-400">
          Showing <strong className="text-white">{filteredAndSorted.length}</strong> of{' '}
          <strong className="text-white">{records.length}</strong> records
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl border border-rose-500/50 bg-rose-500/10 p-4 text-sm text-rose-200"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {!loading && filteredAndSorted.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-purple-500/30 bg-[#0f172a]/70 p-12 text-center">
          <History className="mx-auto h-10 w-10 text-purple-400/70" />
          <h2 className="mt-4 text-lg font-bold text-white">No Prediction Records Found</h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-slate-400">
            {records.length === 0
              ? 'Run your first salary prediction to see it stored here in SQLite.'
              : 'No records match your search query. Try clearing the search filter.'}
          </p>
          {records.length === 0 && (
            <button
              type="button"
              onClick={onNavigatePredict}
              className="mt-5 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              Make a Prediction
            </button>
          )}
        </div>
      ) : (
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="history-table-caption"
          className="history-table-wrapper rounded-2xl border border-purple-500/30 bg-[#0f172a]/90 shadow-xl"
        >
          <table className="history-table text-left text-sm">
            <caption id="history-table-caption" className="visually-hidden">
              Saved employee salary predictions from SQLite database
            </caption>
            <thead className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort('id')}
                    className="inline-flex items-center gap-1 font-semibold hover:text-white"
                  >
                    ID <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort('years_of_experience')}
                    className="inline-flex items-center gap-1 font-semibold hover:text-white"
                  >
                    Experience <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3.5">Job Role</th>
                <th className="px-4 py-3.5">Education</th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort('predicted_salary_inr')}
                    className="inline-flex items-center gap-1 font-semibold hover:text-white"
                  >
                    Predicted Salary <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort('timestamp')}
                    className="inline-flex items-center gap-1 font-semibold hover:text-white"
                  >
                    Date <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {filteredAndSorted.map((row) => (
                <tr key={row.id} className="transition hover:bg-slate-800/40">
                  <td data-label="ID" className="px-4 py-3.5 font-mono text-xs text-slate-400">
                    #{row.id}
                  </td>
                  <td data-label="Experience" className="px-4 py-3.5 font-medium text-white">
                    {row.years_of_experience} yrs
                  </td>
                  <td data-label="Job Role" className="px-4 py-3.5 text-cyan-200">
                    <div>{row.job_role}</div>
                    <div className="text-xs text-slate-400">{row.skills}</div>
                  </td>
                  <td data-label="Education" className="px-4 py-3.5 text-slate-300">
                    {row.education}
                  </td>
                  <td data-label="Predicted Salary" className="px-4 py-3.5">
                    <div className="font-bold text-teal-300">{row.predicted_salary_formatted}</div>
                    <div className="text-xs text-slate-400">{row.predicted_salary_lpa} LPA</div>
                  </td>
                  <td data-label="Date" className="px-4 py-3.5 text-xs text-slate-400">
                    {new Date(row.timestamp).toLocaleString('en-IN', {
                      dateStyle: 'short',
                      timeStyle: 'short',
                    })}
                  </td>
                  <td data-label="Action" className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(row.id)}
                      disabled={deletingId === row.id}
                      aria-label={`Delete prediction #${row.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>{deletingId === row.id ? 'Deleting...' : 'Delete'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

