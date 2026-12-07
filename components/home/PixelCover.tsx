"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  strength: number;
}

const CELL = 10;
const GAP = 2;

export default function PixelCover() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isDark = resolvedTheme !== "light";
    const pixelRgb = isDark ? "255, 255, 255" : "18, 18, 18";

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let offsetX = 0;
    let offsetY = 0;
    let grid = new Float32Array(0);
    let ripples: Ripple[] = [];
    let rafId = 0;
    let running = false;
    let lastAmbient = 0;

    const setupSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.max(1, Math.floor(width / CELL));
      rows = Math.max(1, Math.floor(height / CELL));
      offsetX = (width - cols * CELL) * 0.5;
      offsetY = (height - rows * CELL) * 0.5;
      grid = new Float32Array(cols * rows);

      const seedCount = Math.min(18, Math.floor((cols * rows) / 36));
      for (let i = 0; i < seedCount; i++) {
        const idx = Math.floor(Math.random() * grid.length);
        grid[idx] = 0.2 + Math.random() * 0.35;
      }

      drawFrame(performance.now());
    };

    const paintRadius = (
      px: number,
      py: number,
      radiusCells: number,
      intensity: number
    ) => {
      const cx = Math.floor((px - offsetX) / CELL);
      const cy = Math.floor((py - offsetY) / CELL);
      const r2 = radiusCells * radiusCells;

      for (let dy = -radiusCells; dy <= radiusCells; dy++) {
        const y = cy + dy;
        if (y < 0 || y >= rows) continue;
        for (let dx = -radiusCells; dx <= radiusCells; dx++) {
          const x = cx + dx;
          if (x < 0 || x >= cols) continue;
          const dist2 = dx * dx + dy * dy;
          if (dist2 > r2) continue;

          const falloff = 1 - Math.sqrt(dist2) / (radiusCells + 0.6);
          const idx = y * cols + x;
          grid[idx] = Math.min(1, Math.max(grid[idx], intensity * falloff));
        }
      }
    };

    const drawFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion && now - lastAmbient > 180 && grid.length > 0) {
        lastAmbient = now;
        const idx = Math.floor(Math.random() * grid.length);
        grid[idx] = Math.max(grid[idx], 0.22 + Math.random() * 0.28);
      }

      if (ripples.length > 0) {
        const nextRipples: Ripple[] = [];
        for (const ripple of ripples) {
          ripple.radius += 11;
          ripple.strength *= 0.94;
          if (ripple.radius < ripple.maxRadius && ripple.strength > 0.04) {
            const band = CELL * 1.4;
            for (let y = 0; y < rows; y++) {
              const py = offsetY + y * CELL + CELL * 0.5;
              for (let x = 0; x < cols; x++) {
                const px = offsetX + x * CELL + CELL * 0.5;
                const d = Math.hypot(px - ripple.x, py - ripple.y);
                if (Math.abs(d - ripple.radius) < band) {
                  const idx = y * cols + x;
                  const wave =
                    (1 - Math.abs(d - ripple.radius) / band) * ripple.strength;
                  grid[idx] = Math.min(1, Math.max(grid[idx], wave));
                }
              }
            }
            nextRipples.push(ripple);
          }
        }
        ripples = nextRipples;
      }

      const cxCenter = width * 0.5;
      const cyCenter = height * 0.5;
      const maxDist = Math.hypot(cxCenter, cyCenter) || 1;
      const size = CELL - GAP;

      for (let y = 0; y < rows; y++) {
        const py = offsetY + y * CELL;
        for (let x = 0; x < cols; x++) {
          const px = offsetX + x * CELL;
          const idx = y * cols + x;
          const energy = grid[idx];

          const radialFade =
            1 -
            Math.pow(
              Math.min(
                1,
                Math.hypot(px + CELL * 0.5 - cxCenter, py + CELL * 0.5 - cyCenter) /
                  maxDist
              ),
              1.6
            ) *
              0.7;

          const baseAlpha = (isDark ? 0.04 : 0.055) * radialFade;
          const activeAlpha = energy * (isDark ? 0.72 : 0.72);
          const alpha = Math.min(0.88, baseAlpha + activeAlpha);

          ctx.fillStyle = `rgba(${pixelRgb}, ${alpha})`;
          ctx.fillRect(px + GAP * 0.5, py + GAP * 0.5, size, size);

          if (!prefersReducedMotion) {
            grid[idx] = energy > 0.005 ? energy * 0.91 : 0;
          }
        }
      }
    };

    const loop = (now: number) => {
      if (!running) return;
      drawFrame(now);
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (prefersReducedMotion || running) return;
      running = true;
      rafId = requestAnimationFrame(loop);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      paintRadius(e.clientX - rect.left, e.clientY - rect.top, 3, 0.85);
      if (prefersReducedMotion) drawFrame(performance.now());
    };

    const handlePointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      paintRadius(x, y, 4, 0.95);
      if (!prefersReducedMotion) {
        ripples.push({
          x,
          y,
          radius: 4,
          maxRadius: Math.max(width, height) * 0.65,
          strength: 0.9,
        });
      } else {
        drawFrame(performance.now());
      }
    };

    setupSize();
    startLoop();

    const observer = new ResizeObserver(setupSize);
    observer.observe(canvas);

    // Stop redrawing while the hero is scrolled out of view (saves CPU, avoids scroll jank).
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        startLoop();
      } else {
        running = false;
        cancelAnimationFrame(rafId);
      }
    });
    visibility.observe(canvas);

    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerdown", handlePointerDown);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      visibility.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive pixel grid — move cursor or click"
      className="block size-full cursor-crosshair touch-none"
    />
  );
}
