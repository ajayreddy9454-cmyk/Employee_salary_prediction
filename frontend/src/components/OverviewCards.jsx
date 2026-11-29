import { ArrowRight, Cpu, Database, IndianRupee, Lightbulb, Target } from 'lucide-react';

export default function OverviewCards({ onTryExample }) {
  return (
    <section aria-labelledby="project-overview-heading" className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/40 bg-purple-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-purple-300">
            Project Overview • Presentation Slide
          </span>
          <h2
            id="project-overview-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            4-Stage Regression Architecture
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-400">
          Following the Project 3 framework from problem definition through trained regression
          inference in INR and LPA.
        </p>
      </div>

      {/* Four Main Presentation Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* CARD 1 - PROBLEM */}
        <article className="group rounded-2xl border-2 border-purple-500/50 bg-[#0f172a]/90 p-6 shadow-lg shadow-purple-950/20 transition duration-300 hover:border-purple-400 hover:-translate-y-0.5">
          <div className="flex items-center justify-between">
            <span className="rounded-lg bg-purple-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-purple-300">
              1. Problem
            </span>
            <Target className="h-5 w-5 text-purple-400" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-white">Salary Estimation Objective</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Estimate an employee&apos;s salary using experience and job-related details.
          </p>
        </article>

        {/* CARD 2 - POSSIBLE INPUT DATA */}
        <article className="group rounded-2xl border-2 border-cyan-500/50 bg-[#0f172a]/90 p-6 shadow-lg shadow-cyan-950/20 transition duration-300 hover:border-cyan-400 hover:-translate-y-0.5">
          <div className="flex items-center justify-between">
            <span className="rounded-lg bg-cyan-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
              2. Possible Input Data
            </span>
            <Database className="h-5 w-5 text-cyan-400" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-white">Employee &amp; Role Features</h3>
          <ul className="mt-2 grid grid-cols-1 gap-1.5 text-sm text-slate-300 sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Years of experience
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Job role
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Education
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Skills
            </li>
            <li className="flex items-center gap-2 sm:col-span-2">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
              Past salary records (when available in dataset)
            </li>
          </ul>
        </article>

        {/* CARD 3 - ALGORITHM */}
        <article className="group rounded-2xl border-2 border-purple-500/50 bg-[#0f172a]/90 p-6 shadow-lg shadow-purple-950/20 transition duration-300 hover:border-purple-400 hover:-translate-y-0.5">
          <div className="flex items-center justify-between">
            <span className="rounded-lg bg-purple-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-purple-300">
              3. Algorithm
            </span>
            <Cpu className="h-5 w-5 text-purple-400" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-white">Regression Model Comparison</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Implements regression starting with <strong className="text-white">Linear Regression</strong>{' '}
            as the baseline, and compares it against <strong className="text-white">Random Forest Regression</strong>{' '}
            and <strong className="text-white">Gradient Boosting Regression</strong>.
          </p>
        </article>

        {/* CARD 4 - OUTPUT */}
        <article className="group rounded-2xl border-2 border-cyan-500/50 bg-[#0f172a]/90 p-6 shadow-lg shadow-cyan-950/20 transition duration-300 hover:border-cyan-400 hover:-translate-y-0.5">
          <div className="flex items-center justify-between">
            <span className="rounded-lg bg-cyan-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
              4. Output
            </span>
            <IndianRupee className="h-5 w-5 text-teal-400" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-white">Estimated Annual Salary</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Generates a real-time estimated employee salary from the trained ML pipeline and
            displays it in both <strong className="text-teal-300">INR (₹)</strong> and{' '}
            <strong className="text-cyan-300">LPA</strong>.
          </p>
        </article>
      </div>

      {/* Orange Illustrative Example Card */}
      <div className="rounded-2xl border-2 border-orange-500/70 bg-gradient-to-r from-orange-500/15 via-amber-500/10 to-[#0f172a] p-6 shadow-lg shadow-orange-950/20">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
                <Lightbulb className="h-3.5 w-3.5" />
                Illustrative Example (Concept Demo)
              </span>
              <span className="rounded-full border border-orange-400/30 px-2.5 py-0.5 text-[11px] font-medium text-orange-200/90">
                Example only — live predictions come from the trained model
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              An employee has <strong className="text-orange-300">3 years of experience</strong> and
              works as a <strong className="text-orange-300">Software Developer</strong>. The model
              learns from previous salary records in the dataset (along with education, skills, and
              employment type) to estimate a possible annual salary in INR and LPA.
            </p>
          </div>
          {onTryExample && (
            <button
              type="button"
              onClick={onTryExample}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-orange-400/60 bg-orange-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-orange-500/20 transition hover:bg-orange-400"
            >
              <span>Run This Case in Model</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

