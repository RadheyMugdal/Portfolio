"use client";

import { PageContainer, PageHeader } from "@/components/layout/PageContainer";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { revealVariants, staggerVariants } from "@/lib/motion";
import type { Blog } from "content-collections";
import { estimateReadingMinutes } from "@/lib/reading-time";
import { m } from "motion/react";
import { useQueryState } from "nuqs";
import BlogCard from "./BlogCard";
import { BlogHoverPreview } from "./BlogHoverPreview";

const BLOGS_PER_PAGE = 6;

const Blogs = ({
  blogs,
  currentPage,
}: {
  blogs: Blog[];
  currentPage: number;
}) => {
  const [page, setPage] = useQueryState("page", {
    defaultValue: currentPage,
    parse: Number,
  });

  const totalPages = Math.ceil(blogs.length / BLOGS_PER_PAGE);
  const startIndex = (page - 1) * BLOGS_PER_PAGE;
  const endIndex = startIndex + BLOGS_PER_PAGE;
  const currentBlogs = blogs.slice(startIndex, endIndex);

  const handlePageChange = (newPage: number) => {
    window.scrollTo({ behavior: "smooth", top: 0 });
    setPage(newPage);
  };

  return (
    <PageContainer className="flex-1" innerClassName="py-8 sm:py-10 space-y-8">
      <m.div
        variants={staggerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <m.div variants={revealVariants}>
          <PageHeader
            title="Blog"
            description="Thoughts, tutorials, and deep dives on software engineering."
          />
        </m.div>

        <BlogHoverPreview
          items={currentBlogs.map((blog) => ({
            id: blog._meta.path,
            image: blog.thumbnail,
            title: blog.title,
            tag: blog.keywords[0],
            minutes: estimateReadingMinutes(blog.content),
          }))}
        >
          <div className="divide-y divide-border/70">
            {currentBlogs.map((blog) => (
              <m.div key={blog._meta.path} variants={revealVariants}>
                <BlogCard
                  id={blog._meta.path}
                  date={blog.date.toISOString()}
                  name={blog.title}
                  description={blog.description}
                  keywords={blog.keywords}
                  thumbnailurl={blog.thumbnail}
                />
              </m.div>
            ))}
          </div>
        </BlogHoverPreview>

        {totalPages > 1 && (
          <m.div variants={revealVariants} className="flex justify-center pt-4">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href={page > 1 ? `/blogs?page=${page - 1}` : "/blogs"}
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
                        href={pageNum === 1 ? "/blogs" : `/blogs?page=${pageNum}`}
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
                        ? `/blogs?page=${page + 1}`
                        : `/blogs?page=${page}`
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
          </m.div>
        )}
      </m.div>
    </PageContainer>
  );
};

export default Blogs;
