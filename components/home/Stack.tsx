"use client";

import { revealVariants, VIEWPORT_ONCE } from "@/lib/motion";
import { TECH_ICONS, type TechKey } from "@/lib/tech-icons";
import { motion } from "motion/react";
import { SectionHeader } from "../layout/PageContainer";

const skills: TechKey[] = [
  "TypeScript",
  "JavaScript",
  "Go",
  "Next.js",
  "React",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Tailwind CSS",
  "Docker",
  "Kubernetes",
  "Redis",
  "GraphQL",
  "React Query",
  "Redux",
  "RabbitMQ",
  "Kafka",
  "Git",
];

const Stack = () => {
  return (
    <motion.section
      aria-label="Tech stack"
      className="space-y-3"
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <SectionHeader title="Stack" />

      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => {
          const renderIcon = TECH_ICONS[skill];
          return (
            <div
              key={skill}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-muted/40 px-2.5 py-1.5 text-xs font-medium text-foreground/85 transition-colors hover:border-foreground/20 hover:bg-muted/80 hover:text-foreground"
            >
              {renderIcon?.({ className: "size-3.5 shrink-0" })}
              <span>{skill}</span>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default Stack;
