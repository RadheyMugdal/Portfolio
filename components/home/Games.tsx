"use client";

import { revealVariants, staggerVariants, VIEWPORT_ONCE } from "@/lib/motion";
import { IconArrowUpRight } from "@tabler/icons-react";
import { motion } from "motion/react";
import Link from "next/link";
import { SectionHeader } from "../layout/PageContainer";

const games = [
  {
    id: "angle",
    name: "Angle",
    hook: "Daily angle guessing game",
    domain: "angle.radheymugdal.com",
    playUrl: "https://angle.radheymugdal.com",
  },
  {
    id: "meowdoku",
    name: "Meowdoku",
    hook: "271-level cat logic puzzle",
    domain: "meowdoku.radheymugdal.com",
    playUrl: "https://meowdoku.radheymugdal.com",
  },
];

const Games = () => {
  return (
    <motion.section
      aria-label="Games"
      className="space-y-2"
      variants={staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <motion.div
        variants={revealVariants}
        className="flex items-baseline justify-between gap-4"
      >
        <SectionHeader title="Games" />
        <Link
          href="https://games.radheymugdal.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group/all inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <span>All games</span>
          <IconArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5" />
        </Link>
      </motion.div>

      <div className="divide-y divide-border/70">
        {games.map((game) => (
          <motion.div key={game.id} variants={revealVariants}>
            <Link
              href={game.playUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-3 first:pt-1.5 last:pb-1.5"
            >
              <div className="flex min-w-0 items-baseline gap-2.5 sm:gap-3">
                <span className="shrink-0 text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:text-foreground/80">
                  {game.name}
                </span>
                <span className="truncate text-sm text-muted-foreground">
                  {game.hook}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                <span className="hidden sm:inline">{game.domain}</span>
                <IconArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Games;
