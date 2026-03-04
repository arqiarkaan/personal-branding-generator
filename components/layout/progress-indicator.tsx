"use client";

import { CheckIcon } from "lucide-react";
import type { AppStep } from "@/types/brand";
import { cn } from "@/lib/utils";

interface ProgressIndicatorProps {
  currentStep: AppStep;
}

const steps: { key: AppStep; label: string }[] = [
  { key: "input", label: "Input Data" },
  { key: "generating", label: "Generating" },
  { key: "results", label: "Hasil" },
];

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  const currentIndex = steps.findIndex((s) => s.key === currentStep);

  return (
    <div className="flex items-center justify-center gap-2 py-4">
      {steps.map((step, index) => {
        const isActive = index === currentIndex;
        const isCompleted = index < currentIndex;

        return (
          <div key={step.key} className="flex items-center gap-2">
            {/* Step indicator */}
            <div
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                isActive && "bg-primary text-primary-foreground",
                isCompleted && "bg-primary/10 text-primary",
                !isActive && !isCompleted && "bg-muted text-muted-foreground"
              )}
            >
              {isCompleted ? (
                <CheckIcon className="size-4" />
              ) : (
                <span className="w-4 h-4 flex items-center justify-center text-xs">
                  {index + 1}
                </span>
              )}
              <span className="hidden sm:inline">{step.label}</span>
            </div>

            {/* Connector */}
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "w-8 h-0.5 transition-colors",
                  index < currentIndex ? "bg-primary" : "bg-muted"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
