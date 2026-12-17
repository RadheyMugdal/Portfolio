"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * Tabby, the Desktop Pet character, living on the bottom edge of the window
 * the same way she lives on your taskbar. She wanders, yawns, stretches,
 * stalks and pounces on a cursor that comes near, and falls asleep when left
 * alone. Click-through: she never blocks the page underneath. Hover her (or
 * pat her) and she stops to point you at the Desktop Pet app.
 */

const PET_URL = "https://pet.radheymugdal.com";
const BUBBLE_WIDTH = 200; // room needed to open the bubble to her right
const BUBBLE_HIDE_DELAY = 350;
const BUBBLE_PAT_DURATION = 4500;

const SIZE = 88; // CSS px per frame on screen
const FOOT_INSET = 3; // transparent rows under her paws
const WALK_SPEED = 55;
const RUN_SPEED = 260;
const SLEEP_AFTER = 30_000;
const HUNT_RANGE_Y = 170; // how far above the bottom edge she notices the cursor

type Action =
  | "sit"
  | "walk"
  | "run"
  | "yawn"
  | "stretch"
  | "lie_down"
  | "lie"
  | "sleep"
  | "happy"
  | "hunt"
  | "bat"
  | "jump"
  | "land";

interface Anim {
  file: string;
  frames: number;
  fps: number;
  directional?: boolean;
}

const ANIMS: Record<Action, Anim> = {
  sit: { file: "sit", frames: 28, fps: 4 },
  walk: { file: "walk", frames: 8, fps: 8, directional: true },
  run: { file: "run", frames: 8, fps: 12, directional: true },
  yawn: { file: "yawn", frames: 8, fps: 6 },
  stretch: { file: "stretch", frames: 8, fps: 6, directional: true },
  lie_down: { file: "lie_down", frames: 4, fps: 6 },
  lie: { file: "lie", frames: 8, fps: 3 },
  sleep: { file: "sleep", frames: 8, fps: 3 },
  happy: { file: "happy", frames: 8, fps: 8 },
  hunt: { file: "hunt", frames: 8, fps: 8, directional: true },
  bat: { file: "bat", frames: 8, fps: 10, directional: true },
  jump: { file: "jump", frames: 3, fps: 8, directional: true },
  land: { file: "land", frames: 2, fps: 8, directional: true },
};

// One-shot actions and what follows them
const ONE_SHOT: Partial<Record<Action, Action>> = {
  yawn: "sit",
  stretch: "sit",
  lie_down: "lie",
  happy: "sit",
  bat: "sit",
  land: "bat",
};

const sheetUrl = (a: Anim, facing: 1 | -1) =>
  `/tabby/${a.file}${a.directional ? (facing === 1 ? "_right" : "_left") : ""}.webp`;

let heartSeq = 0;

export default function RoamingPet() {
  const [enabled, setEnabled] = useState(false);
  const [hearts, setHearts] = useState<number[]>([]);
  const [bubble, setBubble] = useState<null | "left" | "right">(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  // Only on wide screens with motion allowed
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 640px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(wide.matches && !calm.matches);
    update();
    wide.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const wrap = wrapRef.current;
    const sprite = spriteRef.current;
    if (!wrap || !sprite) return;

    // Warm the cache so switching animations never flashes: the entrance
    // sheets now, everything else once the page has settled.
    const warm = (actions: Action[]) => {
      for (const a of actions) {
        for (const f of [1, -1] as const) new Image().src = sheetUrl(ANIMS[a], f);
      }
    };
    warm(["run", "sit"]);
    const warmRest = setTimeout(() => warm(Object.keys(ANIMS) as Action[]), 2500);

    const width = () => document.documentElement.clientWidth;
    const groundY = () => window.innerHeight;
    const clampX = (x: number) => Math.min(width() - SIZE - 6, Math.max(6, x));

    // Entrance: she runs in from the right edge
    const s = {
      x: width() + 10,
      lift: 0, // px above the ground (pounces)
      facing: -1 as 1 | -1,
      action: "run" as Action,
      frame: 0,
      frameClock: 0,
      actionClock: 0,
      nextDecision: 2.5,
      walkTarget: width() * 0.8,
      hunting: false,
      huntCooldown: 0,
      lastActive: performance.now(),
      pounce: null as null | { fromX: number; toX: number; t: number },
      mouse: { x: -1, y: -1 },
      hovered: false, // cursor on her or on her bubble
      bubbleOpen: false,
    };

    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const openBubble = () => {
      clearTimeout(hideTimer);
      if (s.bubbleOpen) return;
      s.bubbleOpen = true;
      // Open toward whichever side has room
      setBubble(s.x + SIZE * 0.6 + BUBBLE_WIDTH > width() ? "left" : "right");
    };
    const closeBubble = (delay: number) => {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (s.hovered) return;
        s.bubbleOpen = false;
        setBubble(null);
      }, delay);
    };

    // Hit-test her body (the sprite has transparent padding around her)
    const isOnHer = (cx: number, cy: number) => {
      const top = groundY() - s.lift - SIZE * 0.75;
      return (
        cx > s.x + SIZE * 0.18 &&
        cx < s.x + SIZE * 0.82 &&
        cy > top &&
        cy < groundY() - s.lift
      );
    };

    const setAction = (a: Action) => {
      if (s.action === a) return;
      s.action = a;
      s.frame = 0;
      s.frameClock = 0;
      s.actionClock = 0;
    };

    const paint = () => {
      const anim = ANIMS[s.action];
      sprite.style.backgroundImage = `url(${sheetUrl(anim, s.facing)})`;
      sprite.style.backgroundSize = `${anim.frames * SIZE}px ${SIZE}px`;
      sprite.style.backgroundPosition = `-${s.frame * SIZE}px 0px`;
      const y = groundY() - SIZE + FOOT_INSET - s.lift;
      wrap.style.transform = `translate3d(${s.x}px, ${y}px, 0)`;
    };

    const decideIdle = () => {
      if (performance.now() - s.lastActive > SLEEP_AFTER) {
        setAction("lie_down");
        return;
      }
      const roll = Math.random();
      if (roll < 0.45) {
        s.walkTarget = clampX(Math.random() * width());
        if (Math.abs(s.walkTarget - s.x) > 40) {
          s.facing = s.walkTarget > s.x ? 1 : -1;
          setAction("walk");
        }
      } else if (roll < 0.6) setAction("yawn");
      else if (roll < 0.75) setAction("stretch");
      else if (roll < 0.88) setAction("lie_down");
      s.nextDecision = 3 + Math.random() * 5;
    };

    const startPounce = () => {
      const toX = clampX(s.mouse.x - SIZE / 2);
      s.facing = toX >= s.x ? 1 : -1;
      s.pounce = { fromX: s.x, toX, t: 0 };
      setAction("jump");
    };

    let raf = 0;
    let last = performance.now();
    let running = false;

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      s.huntCooldown = Math.max(0, s.huntCooldown - dt);
      s.actionClock += dt;

      // Advance animation frames (jump frames follow the arc instead)
      if (s.action !== "jump") {
        const anim = ANIMS[s.action];
        s.frameClock += dt;
        const step = 1 / anim.fps;
        while (s.frameClock >= step) {
          s.frameClock -= step;
          const next = s.frame + 1;
          const follow = ONE_SHOT[s.action];
          if (next >= anim.frames && follow) {
            setAction(follow);
            break;
          }
          s.frame = next % anim.frames;
        }
      }

      if (s.pounce) {
        const p = s.pounce;
        p.t = Math.min(1, p.t + dt / 0.5);
        s.x = p.fromX + (p.toX - p.fromX) * p.t;
        s.lift = Math.sin(Math.PI * p.t) * 70;
        s.frame = p.t < 0.3 ? 0 : p.t < 0.75 ? 1 : 2;
        if (p.t >= 1) {
          s.pounce = null;
          s.lift = 0;
          setAction("land");
        }
      } else if (s.action === "walk" || s.action === "run") {
        const speed = s.action === "run" ? RUN_SPEED : WALK_SPEED;
        const dir = Math.sign(s.walkTarget - s.x);
        s.x += dir * speed * dt;
        // Close enough to the cursor mid-chase? Pounce.
        if (s.hunting && Math.abs(s.mouse.x - SIZE / 2 - s.x) < 150) {
          s.hunting = false;
          startPounce();
        } else if (dir === 0 || Math.sign(s.walkTarget - s.x) !== dir) {
          s.x = s.walkTarget;
          s.hunting = false;
          setAction("sit");
        }
      } else if (s.action === "hunt" && s.actionClock > 1.1) {
        // Done wiggling: chase, then pounce from close range
        s.walkTarget = clampX(s.mouse.x - SIZE / 2);
        s.facing = s.walkTarget > s.x ? 1 : -1;
        if (Math.abs(s.walkTarget - s.x) < 150) {
          s.hunting = false;
          startPounce();
        } else {
          setAction("run");
        }
      } else if (s.action === "sit") {
        // Hold still while someone is reading her bubble
        if (!s.hovered) s.nextDecision -= dt;
        if (s.nextDecision <= 0) decideIdle();
      } else if (s.action === "lie") {
        if (now - s.lastActive > SLEEP_AFTER) setAction("sleep");
        else if (s.actionClock > 7) setAction("sit");
      }

      if (!s.pounce && s.action !== "run") s.x = clampX(s.x);
      paint();
      if (running) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      s.lastActive = performance.now();
      s.mouse = { x: e.clientX, y: e.clientY };
      const fromGround = groundY() - e.clientY;
      const dx = e.clientX - (s.x + SIZE / 2);

      // Hovering her (or her bubble): stop, sit, and show the bubble
      const onBubble =
        !!bubbleRef.current && bubbleRef.current.contains(e.target as Node);
      const hovered = onBubble || (!s.pounce && isOnHer(e.clientX, e.clientY));
      if (hovered) {
        if (!s.hovered) {
          s.hovered = true;
          s.hunting = false;
          if (s.action === "walk" || s.action === "run" || s.action === "hunt") {
            setAction("sit");
          }
          s.nextDecision = Math.max(s.nextDecision, 2.5);
        }
        openBubble();
        if (s.action !== "sleep" && s.action !== "lie") return;
      } else if (s.hovered) {
        s.hovered = false;
        closeBubble(BUBBLE_HIDE_DELAY);
      }

      // Cursor near her while she's resting: wake up
      if (
        (s.action === "sleep" || s.action === "lie") &&
        Math.abs(dx) < 220 &&
        fromGround < 260
      ) {
        setAction("yawn");
        return;
      }

      // Cursor drifting low on the screen: stalk it
      if (
        s.huntCooldown === 0 &&
        (s.action === "sit" || s.action === "walk") &&
        fromGround > 0 &&
        fromGround < HUNT_RANGE_Y &&
        Math.abs(dx) > SIZE * 0.7 &&
        Math.abs(dx) < 420
      ) {
        s.hunting = true;
        s.huntCooldown = 8;
        s.facing = dx > 0 ? 1 : -1;
        setAction("hunt");
      }
    };

    // Clicks pass through to the page; a click on her body is a pat
    const onDown = (e: PointerEvent) => {
      s.lastActive = performance.now();
      if (!isOnHer(e.clientX, e.clientY) || s.pounce) return;
      s.hunting = false;
      setAction("happy");
      // Touch has no hover, so a pat also shows the bubble for a while
      openBubble();
      if (!s.hovered) closeBubble(BUBBLE_PAT_DURATION);
      const id = ++heartSeq;
      setHearts((h) => [...h, id]);
      setTimeout(() => setHearts((h) => h.filter((v) => v !== id)), 1100);
    };

    const onActivity = () => {
      s.lastActive = performance.now();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("scroll", onActivity, { passive: true });
    window.addEventListener("keydown", onActivity);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    paint();
    start();

    return () => {
      stop();
      clearTimeout(warmRest);
      clearTimeout(hideTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onActivity);
      window.removeEventListener("keydown", onActivity);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed top-0 left-0 z-40 will-change-transform"
      style={{ width: SIZE, height: SIZE }}
    >
      <div ref={spriteRef} aria-hidden="true" className="size-full bg-no-repeat" />
      <AnimatePresence>
        {bubble && (
          <m.div
            ref={bubbleRef}
            key="bubble"
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="pointer-events-auto absolute w-max rounded-md border border-border bg-background/95 px-2.5 py-1.5 font-mono text-[11px] leading-snug text-muted-foreground shadow-sm backdrop-blur"
            style={{
              // Sits just above her ears, opening toward the roomier side
              bottom: SIZE - 14,
              ...(bubble === "right"
                ? { left: "60%", transformOrigin: "bottom left" }
                : { right: "60%", transformOrigin: "bottom right" }),
            }}
          >
            <span className="text-foreground">meow.</span> i live on desktops too
            <br />
            <a
              href={PET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-border underline-offset-2 hover:decoration-foreground"
            >
              adopt me ↗
            </a>
          </m.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {hearts.map((id) => (
          <m.span
            key={id}
            initial={{ opacity: 0, y: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 0], y: -40, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute top-3 left-1/2 -ml-1.5 text-sm text-rose-400"
          >
            ♥
          </m.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
