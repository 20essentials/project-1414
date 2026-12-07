"use client";

import type React from "react";
import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export interface TypewriterTextProps {
  children: string;
  className?: string;
  loop?: boolean;
  speed?: number;
}

const LOOP_RESTART_DELAY_MS = 1000;

const TypewriterText: React.FC<TypewriterTextProps> = ({
  children,
  speed = 50,
  loop = false,
  className = "",
}) => {
  const [displayedLength, setDisplayedLength] = useState(0);
  const shouldReduceMotion = !!useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    let nextLength = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const type = () => {
      nextLength += 1;
      setDisplayedLength(nextLength);

      if (nextLength < children.length) {
        timeout = setTimeout(type, speed);
      } else if (loop) {
        timeout = setTimeout(() => {
          nextLength = 0;
          setDisplayedLength(0);
          timeout = setTimeout(type, speed);
        }, LOOP_RESTART_DELAY_MS);
      }
    };

    timeout = setTimeout(type, speed);

    return () => {
      clearTimeout(timeout);
    };
  }, [children, speed, loop, shouldReduceMotion]);

  return (
    <span className={className}>
      {shouldReduceMotion ? children : children.slice(0, displayedLength)}
    </span>
  );
};

export default TypewriterText;
