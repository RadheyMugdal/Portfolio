"use client";

import { projects as projectData } from "@/data/projects";
import { revealVariants, staggerVariants, VIEWPORT_ONCE } from "@/lib/motion";
import { motion } from "motion/react";
import Link from "next/link";
import { SectionHeader } from "../layout/PageContainer";
import ProjectCard from "../project/ProjectCard";
import { Button } from "../ui/button";

const featuredProjects = projectData.slice(0, 2);

const Projects = () => {
  return (
    <motion.section
      aria-label="Projects"
      className="space-y-4"
      variants={staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <motion.div variants={revealVariants}>
        <SectionHeader title="Projects" />
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {featuredProjects.map((project) => (
          <motion.div key={project.id} variants={revealVariants} className="h-full">
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </div>

      <motion.div variants={revealVariants} className="flex justify-center pt-2">
        <Button asChild variant="outline" size="sm">
          <Link href="/projects">Show all projects</Link>
        </Button>
      </motion.div>
    </motion.section>
  );
};

export default Projects;
