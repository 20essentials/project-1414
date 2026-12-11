"use client";

import AnimatedStepper, {
  type StepItem,
} from "@/components/smoothui/animated-stepper";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { defaultAnimatedStepperSteps } from "./default-data";

export interface AnimatedStepperDemoProps {
  allowClickNavigation?: boolean;
  className?: string;
  defaultStep?: number;
  onStepChange?: (step: number) => void;
  steps?: StepItem[];
}

export function AnimatedStepperDemo({
  allowClickNavigation = true,
  className,
  defaultStep = 0,
  onStepChange,
  steps = defaultAnimatedStepperSteps,
}: AnimatedStepperDemoProps) {
  const [currentStep, setCurrentStep] = useState(defaultStep);

  const handleStepChange = (step: number) => {
    setCurrentStep(step);
    onStepChange?.(step);
  };

  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center",
        className,
      )}
    >
      <div className="w-full max-w-md p-8">
        <AnimatedStepper
          allowClickNavigation={allowClickNavigation}
          currentStep={currentStep}
          onStepChange={handleStepChange}
          steps={steps}
        />
      </div>
    </div>
  );
}

export default AnimatedStepperDemo;
