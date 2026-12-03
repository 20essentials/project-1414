"use client";

import RichTooltip from "@/components/smoothui/rich-popover";

export interface RichPopoverDemoProps {
  description?: string;
  href?: string;
  title?: string;
  triggerLabel?: string;
}

export function RichPopoverDemo({
  description = "A polished collection of animated React components for modern interfaces.",
  href = "https://smoothui.dev",
  title = "SmoothUI",
  triggerLabel = "smoothui.dev",
}: RichPopoverDemoProps = {}) {
  return (
    <div className="flex w-full flex-col items-center justify-center py-8">
      <RichTooltip
        description={description}
        href={href}
        preview={
          <div className="relative flex size-full flex-col overflow-hidden bg-[#f6f5f2] p-3 text-zinc-950">
            <div className="mb-3 flex items-center gap-1.5 border-b border-zinc-200 pb-2">
              <span className="size-2 rounded-full bg-[#ff645d]" />
              <span className="size-2 rounded-full bg-[#ffbd2e]" />
              <span className="size-2 rounded-full bg-[#28c840]" />
              <span className="ml-2 h-1.5 w-20 rounded-full bg-zinc-300" />
            </div>
            <div className="grid flex-1 grid-cols-[1fr_0.65fr] gap-2">
              <div className="flex items-end rounded-md bg-gradient-to-br from-violet-500 to-fuchsia-400 p-2">
                <span className="h-2 w-16 rounded-full bg-white/90" />
              </div>
              <div className="grid grid-rows-2 gap-2">
                <div className="rounded-md bg-gradient-to-br from-amber-300 to-orange-400" />
                <div className="rounded-md bg-zinc-900" />
              </div>
            </div>
          </div>
        }
        side="bottom"
        title={title}
        trigger={
          <button
            className="cursor-pointer rounded-lg border border-border px-3 py-2 text-sm transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            type="button"
          >
            {triggerLabel}
          </button>
        }
      />
    </div>
  );
}
