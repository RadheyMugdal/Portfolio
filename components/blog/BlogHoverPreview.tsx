"use client";

import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { IconClock } from "@tabler/icons-react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

export type BlogPreviewItem = {
  id: string;
  image: string;
  title: string;
  tag?: string;
  minutes: number;
};

const MAX_WIDTH = 300;
const MIN_WIDTH = 200;
/** Space between the page frame and the card. */
const SIDE_GAP = 24;
/** Keeps the card clear of the sticky header and the bottom edge. */
const TOP_SAFE = 80;
const BOTTOM_SAFE = 16;
const FRAME_PADDING = 12; // p-1.5 on both sides
const CAPTION_HEIGHT = 30;

const cardHeight = (width: number) =>
  FRAME_PADDING + ((width - FRAME_PADDING) * 9) / 16 + CAPTION_HEIGHT;

/**
 * Wraps a blog list and shows a thumbnail card in the empty gutter beside
 * the page frame, level with the cursor, so it never covers the list text.
 * Rows opt in with `data-preview-id`. Fine pointers only; hidden when the
 * gutter is too narrow to fit the card.
 */
export function BlogHoverPreview({
  items,
  children,
}: {
  items: BlogPreviewItem[];
  children: ReactNode;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  // Keeps the last image visible while the card fades out.
  const [shownId, setShownId] = useState<string | null>(null);
  const [width, setWidth] = useState(MAX_WIDTH);
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springY = useSpring(
    y,
    reduceMotion
      ? { stiffness: 2000, damping: 120 }
      : { stiffness: 380, damping: 34, mass: 0.6 },
  );
  const velocityY = useVelocity(springY);
  const rotate = useTransform(
    velocityY,
    [-1400, 0, 1400],
    reduceMotion ? [0, 0, 0] : [3, 0, -3],
    { clamp: true },
  );

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Rows move under a still cursor while scrolling; hide rather than lie.
  useEffect(() => {
    if (!activeId) return;
    const hide = () => setActiveId(null);
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("resize", hide);
    return () => {
      window.removeEventListener("scroll", hide);
      window.removeEventListener("resize", hide);
    };
  }, [activeId]);

  /** Returns false when there is no room beside the page frame. */
  const place = (clientY: number, jump: boolean) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return false;
    const frame = (wrapper.closest("main > *") ?? wrapper).getBoundingClientRect();
    const gutter = window.innerWidth - frame.right;
    const nextWidth = Math.min(MAX_WIDTH, gutter - SIDE_GAP * 2);
    if (nextWidth < MIN_WIDTH) return false;

    const height = cardHeight(nextWidth);
    const top = Math.min(
      Math.max(clientY - height / 2, TOP_SAFE),
      window.innerHeight - height - BOTTOM_SAFE,
    );

    if (nextWidth !== width) setWidth(nextWidth);
    x.set(frame.right + SIDE_GAP);
    if (jump) springY.jump(top);
    y.set(top);
    return true;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled || event.pointerType !== "mouse") return;
    const row = (event.target as HTMLElement).closest<HTMLElement>(
      "[data-preview-id]",
    );
    const id = row?.dataset.previewId ?? null;

    if (!id || !place(event.clientY, activeId === null)) {
      if (activeId) setActiveId(null);
      return;
    }

    if (id !== activeId) {
      setActiveId(id);
      setShownId(id);
    }
  };

  const shownItem = items.find((item) => item.id === shownId);

  return (
    <div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setActiveId(null)}
    >
      {children}

      {enabled &&
        createPortal(
          <m.div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-40"
            style={{
              x,
              y: springY,
              rotate,
              width,
              originX: 0,
              originY: 0.5,
            }}
            initial={false}
            animate={
              activeId
                ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                : { opacity: 0, scale: 0.94, filter: "blur(2px)" }
            }
            transition={{
              duration: activeId ? 0.22 : 0.16,
              ease: MOTION_EASE,
            }}
          >
            <div className="flex flex-col rounded-xl border border-border/70 bg-popover p-1.5 shadow-2xl shadow-black/40">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
                {items.map((item) => (
                  <Image
                    key={item.id}
                    src={item.image}
                    alt=""
                    fill
                    sizes={`${MAX_WIDTH}px`}
                    className={cn(
                      "object-cover transition-[opacity,scale] duration-300 ease-out",
                      item.id === shownId
                        ? "scale-100 opacity-100"
                        : "scale-105 opacity-0",
                    )}
                  />
                ))}
              </div>
              {shownItem && (
                <div
                  className="flex items-center justify-between gap-3 px-1.5 font-mono text-[11px] text-muted-foreground"
                  style={{ height: CAPTION_HEIGHT }}
                >
                  <span className="truncate">{shownItem.tag}</span>
                  <span className="inline-flex shrink-0 items-center gap-1">
                    <IconClock className="size-3" />
                    {shownItem.minutes} min read
                  </span>
                </div>
              )}
            </div>
          </m.div>,
          document.body,
        )}
    </div>
  );
}
