"use client";

import { revealVariants, staggerVariants, VIEWPORT_ONCE } from "@/lib/motion";
import type { Blog } from "content-collections";
import { motion } from "motion/react";
import Link from "next/link";
import BlogCard from "../blog/BlogCard";
import { SectionHeader } from "../layout/PageContainer";
import { Button } from "../ui/button";

const Blogs = ({ blogs }: { blogs: Blog[] }) => {
  return (
    <motion.section
      aria-label="Blog"
      className="space-y-2"
      variants={staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <motion.div variants={revealVariants}>
        <SectionHeader title="Blog" />
      </motion.div>

      <div className="divide-y divide-border/70">
        {blogs.map((blog) => (
          <motion.div key={blog._meta.path} variants={revealVariants}>
            <BlogCard
              id={blog._meta.path}
              name={blog.title}
              description={blog.description}
              keywords={blog.keywords}
              date={blog.date.toISOString()}
              thumbnailurl={blog.thumbnail}
            />
          </motion.div>
        ))}
      </div>

      <motion.div variants={revealVariants} className="flex justify-center pt-2">
        <Button asChild variant="outline" size="sm">
          <Link href="/blogs">Show all blogs</Link>
        </Button>
      </motion.div>
    </motion.section>
  );
};

export default Blogs;
