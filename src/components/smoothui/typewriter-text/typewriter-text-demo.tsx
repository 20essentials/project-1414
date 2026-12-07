"use client";

import TypewriterText from "@/components/smoothui/typewriter-text";
import { cn } from "@/lib/utils";
import { defaultTypewriterTexts } from "./default-data";

export interface TypewriterTextDemoProps {
  primaryText?: string;
  loopingText?: string;
  detailText?: string;
  className?: string;
}

export function TypewriterTextDemo({
  primaryText = defaultTypewriterTexts.primary,
  loopingText = defaultTypewriterTexts.looping,
  detailText = defaultTypewriterTexts.detail,
  className,
}: TypewriterTextDemoProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center px-4 py-8",
        className,
      )}
    >
      <div className="text-center">
        <div className="space-y-4">
          <div className="text-lg">
            <TypewriterText speed={100}>{primaryText}</TypewriterText>
          </div>
          <div className="text-lg">
            <TypewriterText loop speed={50}>
              {loopingText}
            </TypewriterText>
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            <TypewriterText speed={30}>{detailText}</TypewriterText>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TypewriterTextDemo;
