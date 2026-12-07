"use client";

import { projects as projectData } from "@/data/projects";
import { revealVariants, staggerVariants, VIEWPORT_ONCE } from "@/lib/motion";
import { m } from "motion/react";
import Link from "next/link";
import { SectionHeader } from "../layout/PageContainer";
import ProjectCard from "../project/ProjectCard";
import { Button } from "../ui/button";

const featuredProjects = projectData.slice(0, 3);

const Projects = () => {
  return (
    <m.section
      aria-label="Projects"
      className="space-y-2"
      variants={staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <m.div variants={revealVariants}>
        <SectionHeader title="Projects" />
      </m.div>

      <div className="divide-y divide-border/70">
        {featuredProjects.map((project) => (
          <m.div key={project.id} variants={revealVariants}>
            <ProjectCard {...project} />
          </m.div>
        ))}
      </div>

      <m.div variants={revealVariants} className="flex justify-center pt-2">
        <Button asChild variant="outline" size="sm">
          <Link href="/projects">Show all projects</Link>
        </Button>
      </m.div>
    </m.section>
  );
};

export default Projects;
