"use client";

import ScrambleHover from "@/components/smoothui/scramble-hover";

export interface ScrambleHoverDemoProps {
  text?: string;
  duration?: number;
  speed?: number;
  className?: string;
}

export function ScrambleHoverDemo({
  text = "SmoothUI",
  duration = 800,
  speed = 50,
  className,
}: ScrambleHoverDemoProps) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center px-4 py-8 ${className ?? ""}`}
    >
      <div className="text-4xl font-medium tracking-tight">
        <ScrambleHover duration={duration} speed={speed}>
          {text}
        </ScrambleHover>
      </div>
    </div>
  );
}

export default ScrambleHoverDemo;
