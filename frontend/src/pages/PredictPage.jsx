import { useRef } from 'react';
import PredictionForm from '../components/PredictionForm';
import PredictionResult from '../components/PredictionResult';

export default function PredictPage({
  featureOptions,
  initialValues,
  result,
  isLoading,
  apiError,
  onSubmit,
  onClearResult,
}) {
  const formWrapperRef = useRef(null);

  const handlePredictAgain = () => {
    onClearResult();
    formWrapperRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const firstInput = document.getElementById('field-years_of_experience');
    if (firstInput) firstInput.focus();
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <span className="inline-block rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
          Live ML Inference
        </span>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Predict Employee Salary
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          Fill in the employee&apos;s experience, job role, education, skills, employment type,
          and optional previous salary. The trained Scikit-learn pipeline returns a real-time
          estimate in INR and LPA.
        </p>
      </div>

      <div ref={formWrapperRef}>
        <PredictionForm
          featureOptions={featureOptions}
          initialValues={initialValues}
          onSubmit={onSubmit}
          isLoading={isLoading}
          apiError={apiError}
        />
      </div>

      <PredictionResult
        result={result}
        onPredictAgain={handlePredictAgain}
        onClear={onClearResult}
      />
    </div>
  );
}

