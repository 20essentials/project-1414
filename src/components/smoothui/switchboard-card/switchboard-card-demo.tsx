"use client";

import SwitchboardCard from "@/components/smoothui/switchboard-card";
import { cn } from "@/lib/utils";
import {
  defaultColumns,
  defaultNextPattern,
  defaultPatternSubtitle,
  defaultPatternTitle,
  defaultRandomSubtitle,
  defaultRandomTitle,
  defaultRows,
} from "./default-data";

export interface SwitchboardCardDemoProps {
  columns?: number;
  rows?: number;
  gridPattern?: number[] | number[][];
  randomTitle?: string;
  randomSubtitle?: string;
  patternTitle?: string;
  patternSubtitle?: string;
  showRandomLights?: boolean;
  className?: string;
}

export function SwitchboardCardDemo({
  columns = defaultColumns,
  rows = defaultRows,
  gridPattern = defaultNextPattern,
  randomTitle = defaultRandomTitle,
  randomSubtitle = defaultRandomSubtitle,
  patternTitle = defaultPatternTitle,
  patternSubtitle = defaultPatternSubtitle,
  showRandomLights = true,
  className,
}: SwitchboardCardDemoProps) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full flex-col items-center justify-center px-2 py-4 md:px-4 md:py-8",
        className,
      )}
    >
      <div className="grid w-full grid-cols-1 gap-2 md:grid-cols-2 md:gap-8">
        {showRandomLights && (
          <div className="hidden md:block">
            <SwitchboardCard
              columns={columns}
              randomLights
              rows={rows}
              subtitle={randomSubtitle}
              title={randomTitle}
              variant="default"
            />
          </div>
        )}

        <div className="flex justify-center md:col-span-1">
          <div className="origin-center scale-[0.6] md:scale-100">
            <SwitchboardCard
              columns={columns}
              gridPattern={gridPattern}
              rows={rows}
              subtitle={patternSubtitle}
              title={patternTitle}
              variant="default"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SwitchboardCardDemo;
