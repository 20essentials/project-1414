"use client";

import NumberFlow from "@/components/smoothui/number-flow";

export interface NumberFlowDemoProps {
  max?: number;
  min?: number;
  value?: number;
}

export function NumberFlowDemo({
  max = 999,
  min = 0,
  value,
}: NumberFlowDemoProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center py-8">
      <NumberFlow max={max} min={min} value={value} />
    </div>
  );
}
