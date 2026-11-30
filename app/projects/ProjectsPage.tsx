"use client";

import { PageContainer, PageHeader } from "@/components/layout/PageContainer";
import ProjectCard from "@/components/project/ProjectCard";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { projects } from "@/data/projects";
import { revealVariants, staggerVariants } from "@/lib/motion";
import { motion } from "motion/react";
import { useQueryState } from "nuqs";
import { useEffect } from "react";

const PROJECTS_PER_PAGE = 4;

const ProjectsPage = ({ currentPage }: { currentPage: number }) => {
  useEffect(() => {
    document.title = "Projects | Radhey Mugdal";
  }, []);

  const [page, setPage] = useQueryState("page", {
    defaultValue: currentPage,
    parse: Number,
  });

  const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);
  const startIndex = (page - 1) * PROJECTS_PER_PAGE;
  const endIndex = startIndex + PROJECTS_PER_PAGE;
  const currentProjects = projects.slice(startIndex, endIndex);

  const handlePageChange = (newPage: number) => {
    window.scrollTo({ behavior: "smooth", top: 0 });
    setPage(newPage);
  };

  return (
    <PageContainer className="flex-1" innerClassName="py-8 sm:py-10 space-y-8">
      <motion.div
        variants={staggerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-10"
      >
        <motion.div variants={revealVariants}>
          <PageHeader
            title="Projects"
            description="Web apps, developer tools, and full-stack projects I've built."
          />
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {currentProjects.map((project) => (
            <motion.div key={project.id} variants={revealVariants} className="h-full">
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>

        {totalPages > 1 && (
          <motion.div variants={revealVariants} className="flex justify-center pt-4">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href={page > 1 ? `/projects?page=${page - 1}` : "/projects"}
                    onClick={(e) => {
                      e.preventDefault();
                      if (page > 1) handlePageChange(page - 1);
                    }}
                    className={
                      page === 1
                        ? "pointer-events-none opacity-40"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (pageNum) => (
                    <PaginationItem key={pageNum}>
                      <PaginationLink
                        href={
                          pageNum === 1 ? "/projects" : `/projects?page=${pageNum}`
                        }
                        onClick={(e) => {
                          e.preventDefault();
                          handlePageChange(pageNum);
                        }}
                        isActive={page === pageNum}
                        className="cursor-pointer"
                      >
                        {pageNum}
                      </PaginationLink>
                    </PaginationItem>
                  )
                )}
                <PaginationItem>
                  <PaginationNext
                    href={
                      page < totalPages
                        ? `/projects?page=${page + 1}`
                        : `/projects?page=${page}`
                    }
                    onClick={(e) => {
                      e.preventDefault();
                      if (page < totalPages) handlePageChange(page + 1);
                    }}
                    className={
                      page === totalPages
                        ? "pointer-events-none opacity-40"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </motion.div>
        )}
      </motion.div>
    </PageContainer>
  );
};

export default ProjectsPage;
