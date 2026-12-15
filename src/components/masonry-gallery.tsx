"use client";

import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { WrapperComponent } from "@/components/wrapper-component";
import { components } from "@/lib/data-components";

const GAP = 16;
const PADDING = 32;
const MIN_COLUMN_WIDTH = 360;
const MAX_COLUMN_WIDTH = 600;
const ESTIMATED_ITEM_HEIGHT = 400;
const OVERSCAN_RATIO = 0.5;

type Placement = {
  left: number;
  top: number;
  width: number;
};

type Assignment = {
  item: (typeof components)[number];
  columnStart: number;
};

type MasonryPlan = {
  assignments: Assignment[];
  columnCount: number;
  columnWidth: number;
  viewportWidth: number;
  visualOrder: Assignment[];
  width: number;
};

type GalleryState = {
  itemHeights: Record<string, number>;
  masonryPlan: MasonryPlan | null;
  viewportWidth: number;
  viewportHeight: number;
};

const ComponentPreview = memo(function ComponentPreview({
  item,
}: {
  item: (typeof components)[number];
}) {
  return (
    <WrapperComponent title={item.title} url={item.url}>
      <item.Component />
    </WrapperComponent>
  );
});

function createMasonryPlan(
  viewportWidth: number,
  itemHeights: Record<string, number>,
): MasonryPlan {
  const columnCount = Math.max(
    3,
    Math.min(8, Math.ceil(viewportWidth / 560) + 2),
  );
  const columnWidth = Math.max(
    MIN_COLUMN_WIDTH,
    Math.min(MAX_COLUMN_WIDTH, viewportWidth / columnCount),
  );
  const columnHeights = Array.from({ length: columnCount }, () => 0);
  const assignments: Assignment[] = [];
  const initialPlacements: {
    assignment: Assignment;
    left: number;
    top: number;
  }[] = [];
  const itemsByHeight = components
    .map((item, index) => ({
      height: itemHeights[item.title] ?? ESTIMATED_ITEM_HEIGHT,
      index,
      item,
    }))
    .sort(
      (first, second) =>
        second.height - first.height ||
        (second.item.columnSpan ?? 1) - (first.item.columnSpan ?? 1) ||
        first.index - second.index,
    );

  for (const { item, height } of itemsByHeight) {
    const span = item.columnSpan ?? 1;
    let bestStart = 0;
    let bestTop = Number.POSITIVE_INFINITY;
    let bestScore = Number.POSITIVE_INFINITY;

    for (let start = 0; start <= columnCount - span; start += 1) {
      const coveredHeights = columnHeights.slice(start, start + span);
      const top = Math.max(...coveredHeights);
      const score = top + top - Math.min(...coveredHeights);

      if (score < bestScore) {
        bestStart = start;
        bestTop = top;
        bestScore = score;
      }
    }

    const assignment = { item, columnStart: bestStart };
    assignments.push(assignment);
    initialPlacements.push({
      assignment,
      left: bestStart * (columnWidth + GAP),
      top: bestTop,
    });

    for (let column = bestStart; column < bestStart + span; column += 1) {
      columnHeights[column] = bestTop + height + GAP;
    }
  }

  const visualOrder = initialPlacements
    .sort((first, second) => first.top - second.top || first.left - second.left)
    .map(({ assignment }) => assignment);

  return {
    assignments,
    columnCount,
    columnWidth,
    viewportWidth,
    visualOrder,
    width: columnCount * columnWidth + (columnCount - 1) * GAP,
  };
}

function calculateLayout(
  plan: MasonryPlan,
  itemHeights: Record<string, number>,
) {
  const columnHeights = Array.from({ length: plan.columnCount }, () => 0);
  const placementsByTitle = new Map<string, Placement>();

  for (const { item, columnStart } of plan.assignments) {
    const span = item.columnSpan ?? 1;
    const top = Math.max(
      ...columnHeights.slice(columnStart, columnStart + span),
    );
    const height = itemHeights[item.title] ?? ESTIMATED_ITEM_HEIGHT;

    placementsByTitle.set(item.title, {
      left: columnStart * (plan.columnWidth + GAP),
      top,
      width: span * plan.columnWidth + (span - 1) * GAP,
    });

    for (let column = columnStart; column < columnStart + span; column += 1) {
      columnHeights[column] = top + height + GAP;
    }
  }

  return {
    height: Math.max(0, ...columnHeights) - GAP,
    placements: plan.visualOrder.flatMap((assignment) => {
      const placement = placementsByTitle.get(assignment.item.title);

      return placement ? [{ item: assignment.item, placement }] : [];
    }),
    width: plan.width,
  };
}

const MasonryItem = memo(function MasonryItem({
  isMounted,
  item,
  onMeasure,
  onNode,
  placement,
  placeholderHeight,
}: {
  isMounted: boolean;
  item: (typeof components)[number];
  onMeasure: (title: string, height: number) => void;
  onNode: (title: string, node: HTMLDivElement | null) => void;
  placement: Placement;
  placeholderHeight: number;
}) {
  const itemRef = useRef<HTMLDivElement>(null);
  const { title } = item;
  const registerNode = useCallback(
    (node: HTMLDivElement | null) => {
      itemRef.current = node;
      onNode(title, node);
    },
    [onNode, title],
  );

  useEffect(() => {
    if (!isMounted) {
      return;
    }

    const item = itemRef.current;

    if (!item) {
      return;
    }

    const measure = () => {
      const height = item.getBoundingClientRect().height;

      if (height > 0) {
        onMeasure(title, height);
      }
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(item);

    return () => observer.disconnect();
  }, [isMounted, onMeasure, title]);

  return (
    <div
      ref={registerNode}
      className="masonry-item"
      data-item-title={title}
      aria-hidden={!isMounted}
      style={{
        height: isMounted ? undefined : placeholderHeight,
        left: PADDING + placement.left,
        top: PADDING + placement.top,
        width: placement.width,
      }}
    >
      {isMounted ? <ComponentPreview item={item} /> : null}
    </div>
  );
});

type DragState = {
  pointerId: number;
  startX: number;
  startY: number;
  scrollLeft: number;
  scrollTop: number;
  moved: boolean;
};

export function MasonryGallery() {
  const viewportRef = useRef<HTMLElement>(null);
  const itemNodesRef = useRef(new Map<string, HTMLDivElement>());
  const intersectionObserverRef = useRef<IntersectionObserver | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);
  const hasCenteredRef = useRef(false);
  const [galleryState, setGalleryState] = useState<GalleryState>({
    itemHeights: {},
    masonryPlan: null,
    viewportWidth: 0,
    viewportHeight: 0,
  });
  const [mountedItems, setMountedItems] = useState<Set<string>>(
    () => new Set(),
  );
  const [isDragging, setIsDragging] = useState(false);
  const [isPositioned, setIsPositioned] = useState(false);
  const { itemHeights, masonryPlan, viewportHeight, viewportWidth } =
    galleryState;

  const provisionalPlan = useMemo(
    () => createMasonryPlan(viewportWidth, itemHeights),
    [itemHeights, viewportWidth],
  );
  const activePlan =
    masonryPlan?.viewportWidth === viewportWidth
      ? masonryPlan
      : provisionalPlan;
  const layout = useMemo(
    () => calculateLayout(activePlan, itemHeights),
    [activePlan, itemHeights],
  );

  const handleMeasure = useCallback((title: string, height: number) => {
    setGalleryState((current) => {
      if (
        current.itemHeights[title] !== undefined &&
        Math.abs(current.itemHeights[title] - height) < 1
      ) {
        return current;
      }

      const nextItemHeights = { ...current.itemHeights, [title]: height };
      const masonryPlan =
        current.viewportWidth > 0
          ? current.masonryPlan?.viewportWidth === current.viewportWidth
            ? current.masonryPlan
            : createMasonryPlan(current.viewportWidth, nextItemHeights)
          : current.masonryPlan;

      return {
        ...current,
        itemHeights: nextItemHeights,
        masonryPlan,
      };
    });
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) {
      return;
    }

    const updateViewportWidth = () => {
      const nextViewportWidth = viewport.clientWidth;
      const nextViewportHeight = viewport.clientHeight;

      setGalleryState((current) => {
        if (
          current.viewportWidth === nextViewportWidth &&
          current.viewportHeight === nextViewportHeight
        ) {
          return current;
        }

        const widthChanged = current.viewportWidth !== nextViewportWidth;

        return {
          ...current,
          masonryPlan:
            nextViewportWidth > 0
              ? widthChanged ||
                current.masonryPlan?.viewportWidth !== nextViewportWidth
                ? createMasonryPlan(nextViewportWidth, current.itemHeights)
                : current.masonryPlan
              : null,
          viewportHeight: nextViewportHeight,
          viewportWidth: nextViewportWidth,
        };
      });
    };

    updateViewportWidth();

    const observer = new ResizeObserver(updateViewportWidth);
    observer.observe(viewport);

    return () => observer.disconnect();
  }, []);

  const registerItemNode = useCallback(
    (title: string, node: HTMLDivElement | null) => {
      const existingNode = itemNodesRef.current.get(title);

      if (existingNode === node) {
        return;
      }

      if (existingNode) {
        intersectionObserverRef.current?.unobserve(existingNode);
        itemNodesRef.current.delete(title);
      }

      if (node) {
        itemNodesRef.current.set(title, node);
        intersectionObserverRef.current?.observe(node);
      }
    },
    [],
  );

  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setMountedItems((current) => {
          let next = current;

          for (const entry of entries) {
            const title = (entry.target as HTMLElement).dataset.itemTitle;

            if (!title || current.has(title) === entry.isIntersecting) {
              continue;
            }

            if (next === current) {
              next = new Set(current);
            }

            if (entry.isIntersecting) {
              next.add(title);
            } else {
              next.delete(title);
            }
          }

          return next;
        });
      },
      {
        root: viewport,
        rootMargin: `${Math.max(1, Math.round(viewportHeight * OVERSCAN_RATIO))}px ${Math.max(1, Math.round(viewportWidth * OVERSCAN_RATIO))}px`,
      },
    );

    intersectionObserverRef.current = observer;

    for (const node of itemNodesRef.current.values()) {
      observer.observe(node);
    }

    return () => {
      observer.disconnect();

      if (intersectionObserverRef.current === observer) {
        intersectionObserverRef.current = null;
      }
    };
  }, [viewportHeight, viewportWidth]);

  useEffect(() => {
    const viewport = viewportRef.current;

    if (
      !viewport ||
      viewportWidth === 0 ||
      masonryPlan?.viewportWidth !== viewportWidth ||
      hasCenteredRef.current
    ) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
      viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
      hasCenteredRef.current = true;
      setIsPositioned(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [layout.height, layout.width, masonryPlan, viewportWidth]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch" || event.button !== 0) {
      return;
    }

    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    if (
      target.closest(
        "a, button, input, select, textarea, summary, [role='button'], [role='tab'], [role='slider'], [contenteditable='true']",
      )
    ) {
      return;
    }

    if (
      target.closest(".masonry-item") &&
      !target.closest("[data-pan-handle]")
    ) {
      return;
    }

    const viewport = event.currentTarget;
    dragRef.current = {
      moved: false,
      pointerId: event.pointerId,
      scrollLeft: viewport.scrollLeft,
      scrollTop: viewport.scrollTop,
      startX: event.clientX,
      startY: event.clientY,
    };
    suppressClickRef.current = false;
    viewport.setPointerCapture(event.pointerId);
    setIsDragging(true);
    event.preventDefault();
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;

    if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
      drag.moved = true;
      suppressClickRef.current = true;
      event.preventDefault();
    }

    if (drag.moved) {
      event.currentTarget.scrollLeft = drag.scrollLeft - deltaX;
      event.currentTarget.scrollTop = drag.scrollTop - deltaY;
    }
  };

  const finishDrag = (event: ReactPointerEvent<HTMLElement>) => {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    dragRef.current = null;
    setIsDragging(false);

    if (drag.moved) {
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLElement>) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      event.preventDefault();
      event.stopPropagation();
    }
  };

  return (
    <main
      ref={viewportRef}
      aria-label="Component gallery. Drag the background or a card header to move in any direction."
      className="masonry-viewport"
      data-dragging={isDragging}
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onClickCapture={handleClickCapture}
    >
      <section
        aria-label="SmoothUI components"
        className="masonry-canvas"
        style={{
          height: layout.height + PADDING * 2,
          visibility: isPositioned ? "visible" : "hidden",
          width: layout.width + PADDING * 2,
        }}
      >
        {layout.placements.map(({ item, placement }) => {
          const { title } = item;
          return (
            <MasonryItem
              key={title}
              isMounted={mountedItems.has(title)}
              item={item}
              onMeasure={handleMeasure}
              onNode={registerItemNode}
              placement={placement}
              placeholderHeight={itemHeights[title] ?? ESTIMATED_ITEM_HEIGHT}
            />
          );
        })}
      </section>
    </main>
  );
}
