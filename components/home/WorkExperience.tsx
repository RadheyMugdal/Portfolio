"use client";

import { MOTION_EASE, revealVariants, VIEWPORT_ONCE } from "@/lib/motion";
import { IconChevronRight } from "@tabler/icons-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { SectionHeader } from "../layout/PageContainer";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";

const experiences = [
  {
    company: "Practiskills Pvt. Ltd.",
    role: "Full Stack Developer",
    isCurrent: true,
    duration: "August 2024 – Present",
    shortDuration: "Aug 24 – Present",
    logo: "/experience/practiskills_logo.jpg",
    location: "Bengaluru, India (Remote)",
    shortLocation: "BLR, Remote",
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "TypeScript",
      "JavaScript",
      "MongoDB",
      "PostgreSQL",
      "Docker",
      "CI/CD",
      "RabbitMQ",
      "AWS",
    ],
    points: [
      "Owned the design and deployment of scalable backend APIs, integrating AI features that enhanced system efficiency and enriched product capabilities.",
      "Developed responsive dashboards, landing pages, and reusable frontend components, accelerating feature delivery by 30% and improving user experience.",
      "Implemented authentication flows, streamlined onboarding, and executed payment integrations, boosting user activation and retention by 15%.",
      "Diagnosed and resolved bugs while shipping new features, reducing production issues by 25% and ensuring platform reliability.",
    ],
  },
];

const WorkExperience = () => {
  const [openCompany, setOpenCompany] = useState<string | null>(
    experiences[0]?.company ?? null
  );

  return (
    <motion.section
      aria-label="Work experience"
      className="space-y-4"
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <SectionHeader title="Experience" />

      <div className="space-y-4">
        {experiences.map((experience) => {
          const isOpen = openCompany === experience.company;

          return (
            <Collapsible
              key={experience.company}
              open={isOpen}
              onOpenChange={(open) =>
                setOpenCompany(open ? experience.company : null)
              }
            >
              <CollapsibleTrigger asChild>
                <button
                  type="button"
                  className="group/exp flex w-full items-start justify-between gap-3 text-left focus-visible:outline-none"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="relative size-10 shrink-0 overflow-hidden rounded-lg border border-border/70 bg-background">
                      <Image
                        src={experience.logo}
                        alt={experience.company}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold leading-snug text-foreground sm:text-lg">
                          {experience.company}
                        </h3>
                        {experience.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Working
                          </span>
                        )}
                        <IconChevronRight
                          className={`size-4 text-muted-foreground transition-all duration-200 ${
                            isOpen
                              ? "rotate-90 opacity-80"
                              : "opacity-40 group-hover/exp:opacity-100"
                          }`}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {experience.role}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 pt-0.5 text-right text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    <p className="hidden sm:block">{experience.duration}</p>
                    <p className="sm:hidden">{experience.shortDuration}</p>
                    <p className="hidden text-muted-foreground/80 sm:block">
                      {experience.location}
                    </p>
                    <p className="text-muted-foreground/80 sm:hidden">
                      {experience.shortLocation}
                    </p>
                  </div>
                </button>
              </CollapsibleTrigger>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <CollapsibleContent forceMount asChild>
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: MOTION_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="ml-5 mt-3 space-y-3.5 border-l border-border/70 pl-7 pb-1">
                        <ul className="space-y-2 list-disc list-outside pl-4 text-sm leading-relaxed text-muted-foreground">
                          {experience.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-1.5">
                          {experience.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md bg-secondary/60 px-2 py-0.5 text-xs text-muted-foreground"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </CollapsibleContent>
                )}
              </AnimatePresence>
            </Collapsible>
          );
        })}
      </div>
    </motion.section>
  );
};

export default WorkExperience;
