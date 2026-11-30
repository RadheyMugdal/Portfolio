"use client";

import { revealVariants, VIEWPORT_ONCE } from "@/lib/motion";
import { getCalApi } from "@calcom/embed-react";
import { IconCalendar } from "@tabler/icons-react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import { Button } from "../ui/button";

const BookCall = () => {
  const { resolvedTheme } = useTheme();
  const calTheme = resolvedTheme === "light" ? "light" : "dark";

  useEffect(() => {
    (async function () {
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
  }, [calTheme]);

  return (
    <motion.section
      aria-label="Book a call"
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-background">
        <div
          className="pointer-events-none absolute inset-0 z-0 text-foreground/[0.07]"
          style={{
            backgroundImage: `
              repeating-linear-gradient(0deg, transparent, transparent 19px, currentColor 19px, currentColor 20px, transparent 20px, transparent 39px, currentColor 39px, currentColor 40px),
              repeating-linear-gradient(90deg, transparent, transparent 19px, currentColor 19px, currentColor 20px, transparent 20px, transparent 39px, currentColor 39px, currentColor 40px),
              radial-gradient(circle at 20px 20px, currentColor 1.5px, transparent 1.5px),
              radial-gradient(circle at 40px 40px, currentColor 1.5px, transparent 1.5px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 flex min-h-[180px] flex-col items-center justify-center gap-6 px-6 py-10 text-center">
          <p className="text-sm font-medium italic text-foreground/85 sm:text-base">
            &ldquo;You scrolled all the way down… might as well say hi.&rdquo;
          </p>
          <Button
            data-cal-namespace="quick-chat"
            data-cal-link="radhey-mugdal-jddeix/quick-chat"
            data-cal-config={JSON.stringify({ layout: "month_view", theme: calTheme })}
          >
            <IconCalendar className="size-4" />
            <span>Book a quick call</span>
          </Button>
        </div>
      </div>
    </motion.section>
  );
};

export default BookCall;
