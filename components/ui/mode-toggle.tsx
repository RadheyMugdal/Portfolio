"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import type React from "react";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

type AnimationVariant = "circle" | "circle-blur" | "gif" | "polygon";

type StartPosition =
  | "center"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export interface ThemeToggleButtonProps {
  theme?: "light" | "dark";
  showLabel?: boolean;
  variant?: AnimationVariant;
  start?: StartPosition;
  url?: string;
  className?: string;
  onClick?: () => void;
}

const emptySubscribe = () => () => {};

function getFallbackCoords(start: StartPosition) {
  if (typeof window === "undefined") return { x: 0, y: 0 };
  const w = window.innerWidth;
  const h = window.innerHeight;
  switch (start) {
    case "top-left":
      return { x: 0, y: 0 };
    case "top-right":
      return { x: w, y: 0 };
    case "bottom-left":
      return { x: 0, y: h };
    case "bottom-right":
      return { x: w, y: h };
    default:
      return { x: w / 2, y: h / 2 };
  }
}

export function useThemeTransition() {
  const { resolvedTheme, setTheme } = useTheme();
  const styleCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      styleCleanupRef.current?.();
      styleCleanupRef.current = null;
    };
  }, []);

  const toggleTheme = useCallback(
    (options?: {
      nextTheme?: "light" | "dark";
      variant?: AnimationVariant;
      start?: StartPosition;
      url?: string;
      origin?: { x: number; y: number };
    }) => {
      const current = resolvedTheme === "light" ? "light" : "dark";
      const nextTheme =
        options?.nextTheme ?? (current === "light" ? "dark" : "light");
      const variant = options?.variant ?? "circle";
      const start = options?.start ?? "top-right";

      const applySynchronously = () => {
        flushSync(() => {
          setTheme(nextTheme);
        });
        const root = document.documentElement;
        root.classList.remove("light", "dark");
        root.classList.add(nextTheme);
        root.style.colorScheme = nextTheme;
      };

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const supportsViewTransition =
        typeof document !== "undefined" &&
        "startViewTransition" in document &&
        !prefersReducedMotion;

      if (!supportsViewTransition) {
        applySynchronously();
        return;
      }

      styleCleanupRef.current?.();
      styleCleanupRef.current = null;

      const styleId = `theme-transition-${Date.now()}`;
      const style = document.createElement("style");
      style.id = styleId;

      const origin = options?.origin ?? getFallbackCoords(start);
      const maxRadius = Math.hypot(
        Math.max(origin.x, window.innerWidth - origin.x),
        Math.max(origin.y, window.innerHeight - origin.y)
      );

      let css = "";
      if (variant === "circle" || variant === "circle-blur") {
        const blurStart = variant === "circle-blur" ? "filter: blur(4px);" : "";
        const blurEnd = variant === "circle-blur" ? "filter: blur(0);" : "";
        css = `
          @supports (view-transition-name: root) {
            ::view-transition-old(root),
            ::view-transition-new(root) {
              animation: none;
              mix-blend-mode: normal;
            }
            ::view-transition-old(root) {
              z-index: 1;
            }
            ::view-transition-new(root) {
              z-index: 2147483646;
              animation: theme-circle-reveal 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
            }
            @keyframes theme-circle-reveal {
              from {
                clip-path: circle(0px at ${origin.x}px ${origin.y}px);
                ${blurStart}
              }
              to {
                clip-path: circle(${maxRadius}px at ${origin.x}px ${origin.y}px);
                ${blurEnd}
              }
            }
          }
        `;
      } else if (variant === "gif" && options?.url) {
        css = `
          @supports (view-transition-name: root) {
            ::view-transition-old(root) {
              animation: fade-out 0.4s ease-out;
            }
            ::view-transition-new(root) {
              animation: gif-reveal 2.5s cubic-bezier(0.4, 0, 0.2, 1);
              mask-image: url('${options.url}');
              mask-size: 0%;
              mask-repeat: no-repeat;
              mask-position: center;
            }
            @keyframes fade-out {
              to { opacity: 0; }
            }
            @keyframes gif-reveal {
              0% { mask-size: 0%; }
              20%, 60% { mask-size: 35%; }
              100% { mask-size: 300%; }
            }
          }
        `;
      } else if (variant === "polygon") {
        const animName =
          current === "light" ? "theme-wipe-dark" : "theme-wipe-light";
        css = `
          @supports (view-transition-name: root) {
            ::view-transition-old(root),
            ::view-transition-new(root) {
              animation: none;
              mix-blend-mode: normal;
            }
            ::view-transition-old(root) {
              z-index: 1;
            }
            ::view-transition-new(root) {
              z-index: 2147483646;
              animation: ${animName} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
            }
            @keyframes theme-wipe-dark {
              from { clip-path: polygon(0 0, 0 0, 0 100%, 0 100%); }
              to { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }
            }
            @keyframes theme-wipe-light {
              from { clip-path: polygon(100% 0, 100% 0, 100% 100%, 100% 100%); }
              to { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }
            }
          }
        `;
      }

      if (css) {
        style.textContent = css;
        document.head.appendChild(style);
        const cleanup = () => {
          document.getElementById(styleId)?.remove();
        };
        const cleanupDelay = variant === "gif" ? 3000 : 650;
        const timeoutId = window.setTimeout(() => {
          cleanup();
          styleCleanupRef.current = null;
        }, cleanupDelay);
        styleCleanupRef.current = () => {
          window.clearTimeout(timeoutId);
          cleanup();
        };
      }

      const vt = (
        document as Document & {
          startViewTransition: (callback: () => void) => { finished: Promise<void> };
        }
      ).startViewTransition(applySynchronously);

      vt.finished.finally(() => {
        styleCleanupRef.current?.();
        styleCleanupRef.current = null;
      });
    },
    [resolvedTheme, setTheme]
  );

  return { resolvedTheme, toggleTheme };
}

export const ThemeToggleButton = ({
  theme: themeProp,
  showLabel = false,
  variant = "circle",
  start = "top-right",
  url,
  className,
  onClick,
}: ThemeToggleButtonProps) => {
  const { resolvedTheme, toggleTheme } = useThemeTransition();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const activeTheme =
    themeProp ?? (mounted && resolvedTheme === "light" ? "light" : "dark");

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const hasPointerOrigin = e.clientX !== 0 || e.clientY !== 0;
    const origin = hasPointerOrigin
      ? { x: e.clientX, y: e.clientY }
      : { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };

    toggleTheme({
      nextTheme: activeTheme === "light" ? "dark" : "light",
      variant,
      start,
      url,
      origin,
    });
    onClick?.();
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size={showLabel ? "default" : "icon"}
      onClick={handleClick}
      className={cn(
        "relative overflow-hidden transition-colors",
        showLabel && "gap-2",
        className
      )}
      aria-label={
        mounted
          ? `Switch to ${activeTheme === "light" ? "dark" : "light"} theme`
          : "Toggle theme"
      }
    >
      <Sun className="size-4 dark:hidden" />
      <Moon className="hidden size-4 dark:block" />
      {showLabel && (
        <span className="text-sm">
          <span className="dark:hidden">Light</span>
          <span className="hidden dark:inline">Dark</span>
        </span>
      )}
    </Button>
  );
};
