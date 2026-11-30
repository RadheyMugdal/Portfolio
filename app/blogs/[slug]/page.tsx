import { BlogPostBody } from "@/components/blog/BlogPostBody";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { PageContainer } from "@/components/layout/PageContainer";
import { IconArrowLeft, IconClock } from "@tabler/icons-react";
import { allBlogs } from "content-collections";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const generateStaticParams = async () =>
  allBlogs.map((blog) => ({ slug: blog._meta.path }));

interface BlogPageParams {
  params: Promise<{ slug: string }>;
}

function estimateReadingMinutes(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export const generateMetadata = async ({ params }: BlogPageParams) => {
  const { slug } = await params;
  const blog = allBlogs.find((item) => item._meta.path === slug);
  if (!blog) return {};

  return {
    title: blog.title,
    description:
      blog.description ||
      `Read ${blog.title} by Radhey Mugdal. Insights on web development and software engineering.`,
    openGraph: {
      title: blog.title,
      description: blog.description || `Read ${blog.title} by Radhey Mugdal.`,
      images: [
        {
          url: blog.thumbnail,
          width: 1000,
          height: 1000,
          alt: blog.title,
        },
      ],
      type: "article",
      publishedTime: blog.date,
      authors: ["Radhey Mugdal"],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.description || `Read ${blog.title} by Radhey Mugdal.`,
      images: [blog.thumbnail],
    },
  };
};

const BlogPage = async ({ params }: BlogPageParams) => {
  const { slug } = await params;
  const post = allBlogs.find((blog) => blog._meta.path === slug);
  if (!post) notFound();

  const readingMinutes = estimateReadingMinutes(post.content);

  return (
    <>
      <ReadingProgress />
      <PageContainer className="flex-1" innerClassName="py-8 sm:py-10">
        <article className="space-y-8">
          <header className="space-y-5 border-b border-border/70 pb-8">
            <Link
              href="/blogs"
              className="group inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <IconArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>All posts</span>
            </Link>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                <time dateTime={post.date.toISOString()}>
                  {format(post.date, "MMMM d, yyyy")}
                </time>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <IconClock className="size-3.5" />
                  <span>{readingMinutes} min read</span>
                </span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {post.title}
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {post.description}
              </p>
            </div>

            {post.keywords.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {post.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-md border border-border/70 bg-secondary/40 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            )}
          </header>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border/60 bg-muted/30">
            <Image
              src={post.thumbnail}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-cover"
            />
          </div>

          <div className="prose prose-neutral dark:prose-invert max-w-none [&_pre]:my-0 [&_pre]:text-left [&_code]:text-left">
            <BlogPostBody code={post.mdx} />
          </div>
        </article>
      </PageContainer>
    </>
  );
};

export default BlogPage;
