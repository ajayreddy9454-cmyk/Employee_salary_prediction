import { BookOpen, Cpu, Database, Layers, ShieldAlert, TrendingUp } from 'lucide-react';

export default function AboutPage({ modelInfo }) {
  const dataset = modelInfo?.dataset_info || {};

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <span className="inline-block rounded-full border border-purple-500/40 bg-purple-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-purple-300">
          Academic Documentation
        </span>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          About Project 3: Employee Salary Prediction
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-300">
          A beginner-friendly guide to the problem statement, machine learning regression
          algorithms, preprocessing pipeline, and full-stack architecture behind this BTech AI &amp;
          ML project.
        </p>
      </div>

      {/* Introduction, Problem, Objective, Usefulness */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-purple-500/40 bg-[#0f172a]/90 p-6">
          <div className="flex items-center gap-2 text-purple-300">
            <BookOpen className="h-5 w-5" />
            <h2 className="text-lg font-bold text-white">Introduction &amp; Problem Statement</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Determining fair and competitive compensation is challenging for both HR teams and job
            seekers. This project solves the <strong className="text-white">Employee Salary Prediction</strong>{' '}
            problem: estimating an employee&apos;s annual salary using their years of experience, job
            role, education qualification, technical skills, employment type, and past salary
            records.
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-500/40 bg-[#0f172a]/90 p-6">
          <div className="flex items-center gap-2 text-cyan-300">
            <TrendingUp className="h-5 w-5" />
            <h2 className="text-lg font-bold text-white">Objective &amp; Real-World Usefulness</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            The objective is to build an end-to-end supervised regression system that learns
            relationships from historical salary records and outputs transparent estimates in{' '}
            <strong className="text-white">INR</strong> and <strong className="text-white">LPA</strong>.
            It helps candidates benchmark offers, assists recruiters with compensation bands, and
            demonstrates production ML deployment.
          </p>
        </div>
      </div>

      {/* Regression Algorithms */}
      <section className="rounded-2xl border border-purple-500/40 bg-[#0f172a]/90 p-6">
        <div className="flex items-center gap-2 text-purple-300">
          <Cpu className="h-5 w-5" />
          <h2 className="text-lg font-bold text-white">Regression &amp; Algorithms Compared</h2>
        </div>
        <p className="mt-2 text-sm text-slate-300">
          Because salary is a continuous numerical value, this is a{' '}
          <strong className="text-white">Supervised Regression</strong> task. We start with Linear
          Regression as our baseline and compare it with two tree-based ensemble models:
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <h3 className="font-bold text-cyan-300">1. Linear Regression (Baseline)</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Models salary as a weighted linear combination of experience, encoded role/education/skill
              features, and previous salary. Fast, interpretable, and ideal as a baseline.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <h3 className="font-bold text-purple-300">2. Random Forest Regressor</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Builds an ensemble of decision trees on random data subsets and averages their
              predictions to capture non-linear feature interactions and reduce overfitting.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <h3 className="font-bold text-teal-300">3. Gradient Boosting Regressor</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Trains decision trees sequentially where each new tree corrects the residual errors of
              previous trees, often achieving strong predictive accuracy on tabular data.
            </p>
          </div>
        </div>
      </section>

      {/* Preprocessing, Training & Evaluation Metrics */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-cyan-500/40 bg-[#0f172a]/90 p-6">
          <div className="flex items-center gap-2 text-cyan-300">
            <Layers className="h-5 w-5" />
            <h2 className="text-lg font-bold text-white">Preprocessing &amp; Training Workflow</h2>
          </div>
          <ol className="mt-3 list-inside list-decimal space-y-1.5 text-sm text-slate-300">
            <li>Load raw CSV dataset and inspect missing values, duplicates, and outliers.</li>
            <li>Clean invalid salary rows and save the cleaned dataset separately.</li>
            <li>
              Use Scikit-learn <code className="text-cyan-300">ColumnTransformer</code>: median
              imputation + <code className="text-cyan-300">StandardScaler</code> for numbers, and
              mode imputation + <code className="text-cyan-300">OneHotEncoder</code> for categories.
            </li>
            <li>Split 80% training / 20% testing with fixed random seed (42).</li>
            <li>Train all 3 models inside identical Pipelines, evaluate, and save the best with Joblib.</li>
          </ol>
        </div>

        <div className="rounded-2xl border border-purple-500/40 bg-[#0f172a]/90 p-6">
          <h2 className="text-lg font-bold text-white">Evaluation Metrics Explained</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>
              <strong className="text-cyan-300">MAE (Mean Absolute Error):</strong> Average
              absolute rupee difference between predicted and actual salary.
            </li>
            <li>
              <strong className="text-purple-300">MSE (Mean Squared Error):</strong> Average squared
              error; penalizes large prediction mistakes more heavily.
            </li>
            <li>
              <strong className="text-orange-300">RMSE (Root Mean Squared Error):</strong> Square
              root of MSE, bringing error back into INR units.
            </li>
            <li>
              <strong className="text-teal-300">R² Score:</strong> Proportion of salary variance
              explained by the model (closer to 1.0 is better).
            </li>
          </ul>
        </div>
      </div>

      {/* Dataset Info, Tech Stack & Limitations */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-700 bg-[#0f172a]/90 p-6">
          <div className="flex items-center gap-2 text-cyan-300">
            <Database className="h-5 w-5" />
            <h2 className="text-lg font-bold text-white">Dataset &amp; Technology Stack</h2>
          </div>
          <p className="mt-2 text-sm text-slate-300">
            <strong className="text-white">Dataset:</strong>{' '}
            {dataset.dataset_name || 'Employee Salary Dataset (Synthetic Academic Dataset)'}
          </p>
          <p className="mt-1 text-xs text-slate-400">{dataset.source}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              'React.js',
              'Vite',
              'Tailwind CSS',
              'Recharts',
              'FastAPI',
              'Python',
              'Pandas',
              'NumPy',
              'Scikit-learn',
              'Joblib',
              'SQLite',
            ].map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-orange-500/50 bg-orange-500/10 p-6">
          <div className="flex items-center gap-2 text-orange-300">
            <ShieldAlert className="h-5 w-5" />
            <h2 className="text-lg font-bold text-white">Limitations &amp; Future Improvements</h2>
          </div>
          <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm text-slate-200">
            <li>Uses a clearly labelled synthetic academic dataset rather than confidential corporate HR payroll.</li>
            <li>Does not yet include city/cost-of-living tier, company size, or equity/bonus breakdown.</li>
            <li>
              <strong>Future Scope:</strong> Incorporate real-world anonymized survey datasets,
              hyperparameter tuning (GridSearchCV), and confidence intervals.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

