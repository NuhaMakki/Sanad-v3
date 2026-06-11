import { Check } from 'lucide-react';

interface ProgressStepsProps {
  steps: string[];
  current: number; // index يبدأ من 0
}

export function ProgressSteps({ steps, current }: ProgressStepsProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                i < current
                  ? 'bg-primary-600 text-white'
                  : i === current
                    ? 'border-2 border-primary-600 bg-primary-50 text-primary-700'
                    : 'border border-slate-200 bg-white text-slate-400'
              }`}
            >
              {i < current ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span className={`hidden text-sm sm:block ${i === current ? 'font-medium text-slate-800' : 'text-slate-400'}`}>
              {step}
            </span>
          </div>
          {i < steps.length - 1 && <div className={`h-px w-8 ${i < current ? 'bg-primary-400' : 'bg-slate-200'}`} />}
        </div>
      ))}
    </div>
  );
}
