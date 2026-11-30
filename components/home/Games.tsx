"use client";

import { revealVariants, staggerVariants, VIEWPORT_ONCE } from "@/lib/motion";
import { IconPlayerPlay } from "@tabler/icons-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { SectionHeader } from "../layout/PageContainer";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

function AnglePreview() {
  const [angle, setAngle] = useState(38);
  const rad = (angle * Math.PI) / 180;
  const x2 = 42 + Math.cos(rad) * 105;
  const y2 = 104 - Math.sin(rad) * 105;
  const arcX = 42 + Math.cos(rad) * 34;
  const arcY = 104 - Math.sin(rad) * 34;

  return (
    <div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const dx = Math.max(12, e.clientX - rect.left - rect.width * 0.2);
        const dy = Math.max(12, rect.bottom - e.clientY - rect.height * 0.15);
        const deg = Math.round((Math.atan2(dy, dx) * 180) / Math.PI);
        setAngle(Math.max(12, Math.min(78, deg)));
      }}
      onPointerLeave={() => setAngle(38)}
      className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg border border-border/40 bg-muted/50"
    >
      <svg
        viewBox="0 0 200 125"
        className="pointer-events-none absolute inset-0 size-full text-foreground/20 transition-colors duration-200 group-hover:text-foreground/35"
        fill="none"
        aria-hidden="true"
      >
        <line
          x1="42"
          y1="104"
          x2="156"
          y2="104"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <line
          x1="42"
          y1="104"
          x2={x2}
          y2={y2}
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d={`M 76 104 A 34 34 0 0 0 ${arcX} ${arcY}`}
          stroke="currentColor"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />
        <circle cx="42" cy="104" r="2.5" fill="currentColor" />
      </svg>

      <span className="pointer-events-none absolute right-2.5 bottom-2 font-mono text-[10px] text-muted-foreground/70">
        {angle}°
      </span>

      <span
        aria-hidden="true"
        className="relative z-10 text-5xl transition-transform duration-300 ease-out group-hover:scale-110"
      >
        📐
      </span>
    </div>
  );
}

function MeowdokuPreview() {
  const [activeCell, setActiveCell] = useState<number>(4);

  return (
    <div
      onPointerLeave={() => setActiveCell(4)}
      className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg border border-border/40 bg-muted/50"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-3 grid-rows-3 p-4 gap-1.5 opacity-45 transition-opacity duration-200 group-hover:opacity-80"
      >
        {Array.from({ length: 9 }).map((_, idx) => {
          const active = idx === activeCell;
          return (
            <div
              key={idx}
              onPointerEnter={() => setActiveCell(idx)}
              className={`rounded-sm border transition-colors duration-150 ${
                active
                  ? "border-foreground/25 bg-foreground/10"
                  : "border-border/50 bg-transparent"
              }`}
            />
          );
        })}
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none relative z-10 text-5xl transition-transform duration-300 ease-out group-hover:scale-110"
      >
        🐱
      </span>
    </div>
  );
}

const games = [
  {
    id: "angle",
    name: "Angle",
    description:
      "A daily geometry guessing game — guess the angle in 4 tries, then construct it yourself.",
    playUrl: "https://angle.radheymugdal.com",
    Preview: AnglePreview,
  },
  {
    id: "meowdoku",
    name: "Meowdoku",
    description:
      "Cat logic puzzle with 271 levels — one cat per row, column and region, none touching.",
    playUrl: "https://meowdoku.radheymugdal.com",
    Preview: MeowdokuPreview,
  },
];

const Games = () => {
  return (
    <motion.section
      aria-label="Games"
      className="space-y-4"
      variants={staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <motion.div variants={revealVariants}>
        <SectionHeader title="Games" />
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {games.map((game) => {
          const Preview = game.Preview;
          return (
            <motion.div key={game.id} variants={revealVariants} className="h-full">
              <Card className="group h-full gap-4 overflow-hidden p-3 transition-colors duration-200 hover:border-foreground/20">
                <Preview />

                <div className="flex flex-1 flex-col justify-between gap-4 px-1 pb-1">
                  <CardHeader className="space-y-1.5 p-0">
                    <CardTitle className="text-lg font-bold tracking-tight">
                      {game.name}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {game.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-0">
                    <Button asChild size="sm" className="w-full">
                      <Link
                        href={game.playUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <IconPlayerPlay className="size-3.5" />
                        <span>Play</span>
                      </Link>
                    </Button>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <motion.div variants={revealVariants} className="flex justify-center pt-2">
        <Button asChild variant="outline" size="sm">
          <Link
            href="https://games.radheymugdal.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Browse all games
          </Link>
        </Button>
      </motion.div>
    </motion.section>
  );
};

export default Games;
