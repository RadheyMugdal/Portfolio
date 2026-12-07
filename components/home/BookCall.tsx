"use client";

import { revealVariants, VIEWPORT_ONCE } from "@/lib/motion";
import {
  IconArrowUpRight,
  IconCalendar,
  IconCheck,
  IconCopy,
  IconSend,
} from "@tabler/icons-react";
import { m } from "motion/react";
import { useTheme } from "next-themes";
import Link from "next/link";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";

const EMAIL = "mugdalradhey@gmail.com";

const gridPattern = `
  repeating-linear-gradient(0deg, transparent, transparent 31px, currentColor 31px, currentColor 32px),
  repeating-linear-gradient(90deg, transparent, transparent 31px, currentColor 31px, currentColor 32px)
`;

const BookCall = () => {
  const { resolvedTheme } = useTheme();
  const calTheme = resolvedTheme === "light" ? "light" : "dark";
  const boxRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const [calReady, setCalReady] = useState(false);

  // Only pull in the Cal.com embed once this section is close to the viewport.
  useEffect(() => {
    const el = boxRef.current;
    if (!el || calReady) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setCalReady(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [calReady]);

  useEffect(() => {
    if (!calReady) return;
    (async function () {
      const { getCalApi } = await import("@calcom/embed-react");
      const cal = await getCalApi({ namespace: "quick-chat" });
      cal("ui", {
        theme: calTheme,
        cssVarsPerTheme: {
          light: { "cal-brand": "#171717" },
          dark: { "cal-brand": "#E5E5E5" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, [calReady, calTheme]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    toast.success("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <m.section
      aria-label="Get in touch"
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <div
        ref={boxRef}
        onPointerMove={handlePointerMove}
        className="group/cta relative overflow-hidden bg-background px-4 py-11 sm:px-8 sm:py-13"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 text-foreground/[0.045]"
          style={{
            backgroundImage: gridPattern,
            backgroundSize: "32px 32px",
            maskImage:
              "radial-gradient(ellipse 80% 75% at 50% 50%, black 45%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 75% at 50% 50%, black 45%, transparent 100%)",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 text-foreground/[0.11] opacity-0 transition-opacity duration-300 group-hover/cta:opacity-100"
          style={{
            backgroundImage: gridPattern,
            backgroundSize: "32px 32px",
            maskImage:
              "radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), black 0%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), black 0%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto flex max-w-md flex-col items-center text-center">
          <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
            Something to build, break, or ship?
          </h2>

          <p className="mt-1.5 text-sm text-muted-foreground">
            15 mins on my calendar, or just drop a line.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <Button
              size="sm"
              className="group/cal"
              data-cal-namespace="quick-chat"
              data-cal-link="radhey-mugdal-jddeix/quick-chat"
              data-cal-config={JSON.stringify({
                layout: "month_view",
                theme: calTheme,
              })}
            >
              <IconCalendar className="size-4" />
              <span>Book a call</span>
              <IconArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/cal:translate-x-0.5 group-hover/cal:-translate-y-0.5" />
            </Button>

            <Button asChild variant="outline" size="sm">
              <Link href="/contact">
                <IconSend className="size-3.5" />
                <span>Send a message</span>
              </Link>
            </Button>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none"
          >
            <span>{EMAIL}</span>
            {copied ? (
              <IconCheck className="size-3 text-emerald-500" />
            ) : (
              <IconCopy className="size-3" />
            )}
          </button>
        </div>
      </div>
    </m.section>
  );
};

export default BookCall;
