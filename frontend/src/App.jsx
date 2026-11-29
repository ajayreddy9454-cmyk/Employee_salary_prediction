import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import PredictPage from './pages/PredictPage';
import HistoryPage from './pages/HistoryPage';
import PerformancePage from './pages/PerformancePage';
import AboutPage from './pages/AboutPage';
import { api } from './services/api';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [backendStatus, setBackendStatus] = useState('connecting');
  const [modelInfo, setModelInfo] = useState(null);
  const [modelError, setModelError] = useState('');

  const [prefillValues, setPrefillValues] = useState(null);
  const [predictionResult, setPredictionResult] = useState(null);
  const [predictLoading, setPredictLoading] = useState(false);
  const [predictError, setPredictError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadInitialData() {
      try {
        const health = await api.getHealth();
        if (cancelled) return;
        setBackendStatus(health.model_ready ? 'ready' : 'error');

        const info = await api.getModelInfo();
        if (cancelled) return;
        setModelInfo(info);
        setModelError('');
      } catch (err) {
        if (cancelled) return;
        setBackendStatus('error');
        setModelError(
          err.message || 'Could not reach FastAPI backend. Ensure Uvicorn is running on port 8000.'
        );
      }
    }

    loadInitialData();
    return () => {
      cancelled = true;
    };
  }, []);

  const handlePredictSubmit = async (payload) => {
    setPredictLoading(true);
    setPredictError('');
    try {
      const response = await api.predictSalary(payload);
      setPredictionResult(response);
    } catch (err) {
      setPredictError(err.message || 'Prediction failed.');
    } finally {
      setPredictLoading(false);
    }
  };

  const handleTryExample = () => {
    setPrefillValues({
      years_of_experience: '3',
      job_role: 'Software Developer',
      education: 'B.Tech / B.E.',
      skills: 'React & Node.js',
      employment_type: 'Full-Time',
      previous_salary_inr: '0',
    });
    setPredictionResult(null);
    setPredictError('');
    setActivePage('predict');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#080d1a] text-slate-100">
      <Navbar
        activePage={activePage}
        onNavigate={(page) => {
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        backendStatus={backendStatus}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {activePage === 'home' && (
          <HomePage
            modelInfo={modelInfo}
            onNavigate={setActivePage}
            onTryExample={handleTryExample}
          />
        )}

        {activePage === 'predict' && (
          <PredictPage
            featureOptions={modelInfo?.feature_options}
            initialValues={prefillValues}
            result={predictionResult}
            isLoading={predictLoading}
            apiError={predictError}
            onSubmit={handlePredictSubmit}
            onClearResult={() => setPredictionResult(null)}
          />
        )}

        {activePage === 'performance' && (
          <PerformancePage modelInfo={modelInfo} error={modelError} />
        )}

        {activePage === 'history' && (
          <HistoryPage onNavigatePredict={() => setActivePage('predict')} />
        )}

        {activePage === 'about' && <AboutPage modelInfo={modelInfo} />}
      </main>

      <footer className="border-t border-slate-800/80 bg-[#060a14] py-6 text-center text-xs text-slate-400">
        <p>
          Project 3: Employee Salary Prediction • React + Vite + Tailwind + FastAPI + Scikit-learn
          + SQLite
        </p>
      </footer>
    </div>
  );
}

