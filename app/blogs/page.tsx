import Blogs from "@/components/blog/Blogs";
import Loader from "@/components/global/loader";
import { allBlogs } from "content-collections";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Read the latest articles, tutorials, and insights on web development, software engineering, and technology by Radhey Mugdal.",
  keywords: [
    "Radhey Mugdal",
    "Blog",
    "Web Development",
    "Software Engineering",
    "Tutorials",
    "Programming",
  ],
  openGraph: {
    title: "Blog | Radhey Mugdal",
    description:
      "Read the latest articles, tutorials, and insights on web development, software engineering, and technology by Radhey Mugdal.",
    type: "website",
  },
};

const BlogPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) => {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const blogs = [...allBlogs].sort(
    (a, b) => b.date.getTime() - a.date.getTime()
  );

  return (
    <Suspense fallback={<Loader />}>
      <Blogs blogs={blogs} currentPage={page} />
    </Suspense>
  );
};

export default BlogPage;
