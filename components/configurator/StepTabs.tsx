"use client";

import { Step, BRAND_RED } from "../types/configurator";

interface StepTabsProps {
  currentStep: Step;
  onStepChange: (step: Step) => void;
}

const STEPS: { id: Step; label: string; number: string }[] = [
  { id: "structure", label: "STRUCTURE", number: "1" },
  { id: "elements", label: "ELEMENTS", number: "2" },
  { id: "finish", label: "FINALIZE", number: "3" },
];

export default function StepTabs({ currentStep, onStepChange }: StepTabsProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 flex border-t border-stone-300 bg-white/80 backdrop-blur-sm z-20">
      {STEPS.map((step) => {
        const isActive = currentStep === step.id;
        return (
          <button
            key={step.id}
            onClick={() => onStepChange(step.id)}
            className="flex-1 py-4 text-center transition-colors relative"
            style={{
              color: isActive ? BRAND_RED : "#8A8580",
            }}
          >
            <span className="text-xs tracking-widest font-medium">
              {step.number}. {step.label}
            </span>
            {isActive && (
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5"
                style={{ backgroundColor: BRAND_RED }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
