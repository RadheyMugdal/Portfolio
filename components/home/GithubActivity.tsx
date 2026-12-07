"use client";

import { revealVariants, VIEWPORT_ONCE } from "@/lib/motion";
import { m } from "motion/react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { SectionHeader } from "../layout/PageContainer";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="h-[112px] w-full animate-pulse rounded-md bg-muted/40" />
    ),
  }
);

const emptySubscribe = () => () => {};

const GithubActivity = () => {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <m.section
      aria-label="GitHub Activity"
      className="space-y-3"
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <SectionHeader title="GitHub Activity" />

      <div className="overflow-x-auto pb-1">
        {mounted ? (
          <GitHubCalendar
            username="radheymugdal"
            blockSize={9.2}
            blockMargin={3}
            colorScheme={resolvedTheme === "light" ? "light" : "dark"}
          />
        ) : (
          <div className="h-[112px] w-full animate-pulse rounded-md bg-muted/40" />
        )}
      </div>
    </m.section>
  );
};

export default GithubActivity;
