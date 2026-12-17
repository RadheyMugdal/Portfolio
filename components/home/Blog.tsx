"use client";

import { revealVariants, staggerVariants, VIEWPORT_ONCE } from "@/lib/motion";
import type { Blog } from "content-collections";
import { estimateReadingMinutes } from "@/lib/reading-time";
import { m } from "motion/react";
import Link from "next/link";
import BlogCard from "../blog/BlogCard";
import { BlogHoverPreview } from "../blog/BlogHoverPreview";
import { SectionHeader } from "../layout/PageContainer";
import { Button } from "../ui/button";

const Blogs = ({ blogs }: { blogs: Blog[] }) => {
  return (
    <m.section
      aria-label="Blog"
      className="space-y-2"
      variants={staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <m.div variants={revealVariants}>
        <SectionHeader title="Blog" />
      </m.div>

      <BlogHoverPreview
        items={blogs.map((blog) => ({
          id: blog._meta.path,
          image: blog.thumbnail,
          title: blog.title,
          tag: blog.keywords[0],
          minutes: estimateReadingMinutes(blog.content),
        }))}
      >
        <div className="divide-y divide-border/70">
          {blogs.map((blog) => (
            <m.div key={blog._meta.path} variants={revealVariants}>
              <BlogCard
                id={blog._meta.path}
                name={blog.title}
                description={blog.description}
                keywords={blog.keywords}
                date={blog.date.toISOString()}
                thumbnailurl={blog.thumbnail}
              />
            </m.div>
          ))}
        </div>
      </BlogHoverPreview>

      <m.div variants={revealVariants} className="flex justify-center pt-2">
        <Button asChild variant="outline" size="sm">
          <Link href="/blogs">Show all blogs</Link>
        </Button>
      </m.div>
    </m.section>
  );
};

export default Blogs;
