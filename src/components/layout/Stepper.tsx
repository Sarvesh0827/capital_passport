import { CheckCircle2, Circle } from "lucide-react";
import type { WorkspaceStep } from "../../hooks/useCapitalPassport";

interface StepDef {
  id: WorkspaceStep;
  label: string;
  shortLabel: string;
}

const STEPS: StepDef[] = [
  { id: "profile", label: "Business Profile", shortLabel: "Profile" },
  { id: "data", label: "Financial Data", shortLabel: "Data" },
  { id: "analysis", label: "Private Analysis", shortLabel: "Analysis" },
  { id: "disclosure", label: "Disclosure Builder", shortLabel: "Disclose" },
  { id: "memo", label: "Lender Memo", shortLabel: "Memo" },
  { id: "receipt", label: "Privacy Receipt", shortLabel: "Receipt" },
];

interface StepperProps {
  currentStep: WorkspaceStep;
  onStepClick: (step: WorkspaceStep) => void;
  completedSteps: Set<WorkspaceStep>;
}

export function Stepper({ currentStep, onStepClick, completedSteps }: StepperProps) {
  return (
    <nav className="bg-white border-b border-slate-200 overflow-x-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <ol className="flex items-center min-w-max">
          {STEPS.map((step, index) => {
            const isCompleted = completedSteps.has(step.id);
            const isCurrent = step.id === currentStep;
            return (
              <li key={step.id} className="flex items-center">
                <button
                  onClick={() => onStepClick(step.id)}
                  className={`flex items-center gap-1.5 py-3 px-2 text-xs font-medium transition-colors ${
                    isCurrent
                      ? "text-navy-900 border-b-2 border-navy-900"
                      : isCompleted
                      ? "text-emerald-700 hover:text-emerald-800"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <Circle className="w-3.5 h-3.5" />
                  )}
                  <span className="hidden sm:inline">{step.label}</span>
                  <span className="sm:hidden">{step.shortLabel}</span>
                </button>
                {index < STEPS.length - 1 && (
                  <span className="text-slate-300 mx-1 text-xs">›</span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
