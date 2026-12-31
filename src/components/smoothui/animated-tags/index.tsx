"use client";

import { cn } from "@/lib/utils";
import { CircleX, Plus } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  type MouseEvent,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { DURATION_INSTANT, spring } from "@/components/smoothui/lib/animation";
import { badgeStyles } from "../badge";

export interface AnimatedTagsProps {
  className?: string;
  initialTags?: string[];
  onChange?: (selected: string[]) => void;
  selectedTags?: string[];
}

function TagButton({
  tag,
  selected,
  onSelect,
}: {
  tag: string;
  selected: boolean;
  onSelect: (tag: string, event: MouseEvent<HTMLButtonElement>) => void;
}) {
  const reduced = useReducedMotion();
  const Icon = selected ? CircleX : Plus;

  return (
    <motion.button
      aria-label={`${selected ? "Remove" : "Add"} ${tag}`}
      className={cn(
        badgeStyles("md", selected ? "default" : "outline"),
        "relative max-w-full focus-ring state-transition outline-none hover:bg-muted [&_svg]:shrink-0",
        "after:absolute after:inset-x-0 after:top-1/2 after:h-6 after:-translate-y-1/2 pointer-coarse:after:h-(--sui-control)",
      )}
      data-selected={selected}
      data-tag={tag}
      initial={false}
      layout={reduced ? false : "position"}
      layoutId={reduced ? undefined : tag}
      onClick={(event) => onSelect(tag, event)}
      transition={reduced ? DURATION_INSTANT : spring.moderate}
      type="button"
    >
      <span className="truncate">{tag}</span>
      <Icon aria-hidden="true" size={14} />
    </motion.button>
  );
}

export default function AnimatedTags({
  initialTags = ["react", "tailwindcss", "javascript"],
  selectedTags: controlledSelectedTags,
  onChange,
  className,
}: AnimatedTagsProps) {
  const [internalSelected, setInternalSelected] = useState<string[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const layoutGroupId = useId();
  const pendingFocus = useRef<{ selected: boolean; tag: string }>(null);
  const selectedTags = controlledSelectedTags ?? internalSelected;
  const availableTags = initialTags.filter(
    (tag) => !selectedTags.includes(tag),
  );

  useLayoutEffect(() => {
    const next = pendingFocus.current;
    if (!next || selectedTags.includes(next.tag) !== next.selected) {
      return;
    }
    const buttons =
      rootRef.current?.querySelectorAll<HTMLButtonElement>("button[data-tag]");
    for (const button of buttons ?? []) {
      if (
        button.dataset.tag === next.tag &&
        button.dataset.selected === String(next.selected)
      ) {
        button.focus({ preventScroll: true });
        break;
      }
    }
    pendingFocus.current = null;
  }, [selectedTags]);

  const moveTag = (
    tag: string,
    selected: boolean,
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    pendingFocus.current = event.detail === 0 ? { selected, tag } : null;
    const updated = selected
      ? [...selectedTags, tag]
      : selectedTags.filter((value) => value !== tag);
    setInternalSelected(updated);
    onChange?.(updated);
  };

  return (
    <LayoutGroup id={layoutGroupId}>
      <div
        className={cn(
          "flex w-full max-w-80 min-w-0 flex-col gap-3 pointer-coarse:gap-y-[calc(var(--sui-control)-var(--sui-badge))]",
          className,
        )}
        ref={rootRef}
      >
        <fieldset aria-label="Selected tags" className="grid min-w-0 gap-1.5">
          <p className="text-sm font-medium">Selected tags</p>
          <div
            className="flex min-h-(--sui-control) w-full flex-wrap items-center gap-1.5 rounded-md border border-input bg-card p-[calc((var(--sui-control)-var(--sui-badge))/2-1px)] shadow-xs pointer-coarse:gap-y-[calc(var(--sui-control)-var(--sui-badge))]"
            data-slot="tag-field"
          >
            {selectedTags.length === 0 && (
              <span className="text-sm leading-(--sui-badge) text-muted-foreground">
                No tags selected
              </span>
            )}
            {selectedTags.map((tag) => (
              <TagButton
                key={tag}
                onSelect={(value, event) => moveTag(value, false, event)}
                selected
                tag={tag}
              />
            ))}
          </div>
        </fieldset>
        <fieldset
          aria-label="Available tags"
          className="flex min-w-0 flex-wrap gap-1.5 empty:hidden pointer-coarse:gap-y-[calc(var(--sui-control)-var(--sui-badge))]"
        >
          {availableTags.map((tag) => (
            <TagButton
              key={tag}
              onSelect={(value, event) => moveTag(value, true, event)}
              selected={false}
              tag={tag}
            />
          ))}
        </fieldset>
      </div>
    </LayoutGroup>
  );
}
