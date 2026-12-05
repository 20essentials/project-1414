"use client";

import {
  type AIState,
  useSimulatedAmplitude,
} from "@/components/smoothui/ai-core";
import SiriOrb from "@/components/smoothui/siri-orb";

export interface SiriOrbDemoProps {
  size?: string;
  state?: AIState;
}

export function SiriOrbDemo({
  size = "176px",
  state = "idle",
}: SiriOrbDemoProps = {}) {
  const amplitude = useSimulatedAmplitude(state);

  return (
    <div className="flex w-full flex-col items-center justify-center p-8">
      <SiriOrb amplitude={amplitude} size={size} state={state} />
    </div>
  );
}
