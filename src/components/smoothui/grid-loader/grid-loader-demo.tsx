"use client";

import GridLoader, {
  PATTERNS,
  type GridLoaderProps,
  type PresetPattern,
} from "@/components/smoothui/grid-loader";
import { useState } from "react";

export interface GridLoaderDemoProps {
  initialPattern?: PresetPattern;
  initialMode?: NonNullable<GridLoaderProps["mode"]>;
  initialColor?: string;
  initialSpeed?: NonNullable<GridLoaderProps["speed"]>;
  className?: string;
}

export function GridLoaderDemo({
  initialPattern = "sparkle",
  initialMode = "stagger",
  initialColor = "var(--color-brand)",
  initialSpeed = "normal",
  className,
}: GridLoaderDemoProps) {
  const [pattern, setPattern] = useState(initialPattern);
  const [mode, setMode] = useState(initialMode);
  const [color, setColor] = useState(initialColor);
  const [speed, setSpeed] = useState(initialSpeed);
  const [rounded, setRounded] = useState(false);
  const [paused, setPaused] = useState(false);

  const patterns = Object.keys(PATTERNS) as PresetPattern[];

  return (
    <div
      className={`flex w-full flex-col items-center justify-center gap-6 py-8 ${className ?? ""}`}
    >
      <div className="flex flex-col items-center gap-5">
        <GridLoader
          blur={0}
          color={color}
          gap={5}
          label="Searching files"
          mode={mode}
          pattern={pattern}
          rounded={rounded}
          sequence={["corners-only", "plus-hollow", "frame"]}
          size={54}
          speed={speed}
          static={paused}
        />
        <span aria-hidden="true" className="text-xs text-muted-foreground">
          Searching files
        </span>
      </div>

      <div className="grid w-full max-w-md grid-cols-2 gap-2 px-4 sm:grid-cols-3">
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Pattern
          <select
            className="rounded-md border bg-background px-2 py-1.5 text-sm text-foreground"
            disabled={mode === "sequence"}
            onChange={(event) =>
              setPattern(event.currentTarget.value as PresetPattern)
            }
            value={pattern}
          >
            {patterns.map((value) => (
              <option key={value} value={value}>
                {value.replaceAll("-", " ")}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Motion
          <select
            className="rounded-md border bg-background px-2 py-1.5 text-sm text-foreground"
            onChange={(event) =>
              setMode(
                event.currentTarget.value as NonNullable<
                  GridLoaderProps["mode"]
                >,
              )
            }
            value={mode}
          >
            <option value="stagger">Stagger</option>
            <option value="pulse">Pulse</option>
            <option value="sequence">Sequence</option>
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Color
          <select
            className="rounded-md border bg-background px-2 py-1.5 text-sm text-foreground"
            onChange={(event) => setColor(event.currentTarget.value)}
            value={color}
          >
            <option value="var(--color-brand)">Pink</option>
            <option value="var(--color-foreground)">Ink</option>
            <option value="var(--color-warning)">Amber</option>
            <option value="var(--color-success)">Green</option>
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Speed
          <select
            className="rounded-md border bg-background px-2 py-1.5 text-sm text-foreground"
            onChange={(event) =>
              setSpeed(
                event.currentTarget.value as NonNullable<
                  GridLoaderProps["speed"]
                >,
              )
            }
            value={speed}
          >
            <option value="slow">Slow</option>
            <option value="normal">Normal</option>
            <option value="fast">Fast</option>
          </select>
        </label>

        <button
          aria-pressed={rounded}
          className="self-end rounded-md border px-2 py-1.5 text-sm transition-colors hover:bg-muted"
          onClick={() => setRounded((value) => !value)}
          type="button"
        >
          Round pixels
        </button>
        <button
          className="self-end rounded-md border px-2 py-1.5 text-sm transition-colors hover:bg-muted"
          onClick={() => setPaused((value) => !value)}
          type="button"
        >
          {paused ? "Play animation" : "Pause animation"}
        </button>
      </div>
    </div>
  );
}

export default GridLoaderDemo;
