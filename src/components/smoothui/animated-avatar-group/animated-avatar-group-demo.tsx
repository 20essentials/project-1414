"use client";

import AnimatedAvatarGroup from "@/components/smoothui/animated-avatar-group";
import { cn } from "@/lib/utils";
import type { AvatarData } from "./index";
import { defaultAvatarData } from "./default-data";

export interface AnimatedAvatarGroupDemoProps {
  avatars?: AvatarData[];
  className?: string;
}

export function AnimatedAvatarGroupDemo({
  avatars = defaultAvatarData,
  className,
}: AnimatedAvatarGroupDemoProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center gap-8 px-4 py-8",
        className,
      )}
    >
      <AnimatedAvatarGroup avatars={avatars} />
      <AnimatedAvatarGroup avatars={avatars} maxVisible={6} size={48} />
    </div>
  );
}

export default AnimatedAvatarGroupDemo;
