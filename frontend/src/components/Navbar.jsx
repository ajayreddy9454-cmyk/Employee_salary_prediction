import { useState } from 'react';
import { BarChart3, BrainCircuit, History, Home, Info, Menu, Sparkles, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home Overview', icon: Home },
  { id: 'predict', label: 'Predict Salary', icon: Sparkles },
  { id: 'performance', label: 'Model Performance', icon: BarChart3 },
  { id: 'history', label: 'History', icon: History },
  { id: 'about', label: 'About Project', icon: Info },
];

export default function Navbar({ activePage, onNavigate, backendStatus }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-purple-500/25 bg-[#080d1a]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 rounded-xl text-left transition hover:opacity-90"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/40 bg-gradient-to-br from-purple-600/30 to-cyan-500/20 text-cyan-300 shadow-lg shadow-cyan-500/10">
            <BrainCircuit className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Project 3 • AI &amp; ML
            </span>
            <span className="block text-base font-bold text-white sm:text-lg">
              Employee Salary Prediction
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1.5 md:flex">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activePage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'border border-cyan-400/50 bg-cyan-500/15 text-cyan-200 shadow-sm shadow-cyan-500/20'
                    : 'border border-transparent text-slate-300 hover:border-purple-500/30 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className={`hidden items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium sm:flex ${
              backendStatus === 'ready'
                ? 'border-teal-500/40 bg-teal-500/10 text-teal-300'
                : backendStatus === 'error'
                ? 'border-rose-500/40 bg-rose-500/10 text-rose-300'
                : 'border-amber-500/40 bg-amber-500/10 text-amber-300'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                backendStatus === 'ready'
                  ? 'bg-teal-400 animate-pulse'
                  : backendStatus === 'error'
                  ? 'bg-rose-400'
                  : 'bg-amber-400 animate-pulse'
              }`}
            />
            <span>
              {backendStatus === 'ready'
                ? 'ML Model Online'
                : backendStatus === 'error'
                ? 'API Offline'
                : 'Connecting...'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-slate-900 text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-purple-500/20 bg-[#0b1224] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activePage === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNav(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'border border-cyan-400/50 bg-cyan-500/15 text-cyan-200'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

