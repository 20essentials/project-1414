"use client";

import { useState } from "react";
import AnimatedTags from "./index";

export interface AnimatedTagsDemoProps {
  initialTags?: string[];
}

export function AnimatedTagsDemo({
  initialTags = [
    "react",
    "typescript",
    "tailwindcss",
    "nextjs",
    "framer-motion",
    "shadcn",
  ],
}: AnimatedTagsDemoProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  return (
    <div className="flex w-full items-center justify-center px-4">
      <AnimatedTags
        initialTags={initialTags}
        onChange={setSelectedTags}
        selectedTags={selectedTags}
      />
    </div>
  );
}
