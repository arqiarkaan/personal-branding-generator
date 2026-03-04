"use client";

import { CheckIcon } from "lucide-react";
import type { AppStep } from "@/types/brand";
import { cn } from "@/lib/utils";

interface ProgressIndicatorProps {
  currentStep: AppStep;
}

const steps: { key: AppStep; label: string; description: string }[] = [
  { key: "input", label: "Input Data", description: "Lengkapi profil Anda" },
  { key: "generating", label: "Generating", description: "AI bekerja" },
  { key: "results", label: "Hasil", description: "Brand siap" },
];

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  const currentIndex = steps.findIndex((s) => s.key === currentStep);

  return (
    <div className="bg-gradient-to-r from-background via-muted/30 to-background py-6">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-3">
          {steps.map((step, index) => {
            const isActive = index === currentIndex;
            const isCompleted = index < currentIndex;

            return (
              <div key={step.key} className="flex items-center gap-3">
                {/* Step indicator */}
                <div
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                    isActive && "bg-primary text-primary-foreground shadow-lg scale-105",
                    isCompleted && "bg-primary/15 text-primary",
                    !isActive && !isCompleted && "bg-muted text-muted-foreground"
                  )}
                >
                  {isCompleted ? (
                    <CheckIcon className="size-5" />
                  ) : (
                    <span className="w-5 h-5 flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </span>
                  )}
                  <span className="hidden sm:inline font-medium">{step.label}</span>
                </div>

                {/* Connector */}
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "w-12 h-1 rounded-full transition-all duration-500",
                      index < currentIndex ? "bg-primary" : "bg-muted"
                    )}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
