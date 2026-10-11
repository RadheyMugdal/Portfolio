import Blogs from "@/components/home/Blog";
import BookCall from "@/components/home/BookCall";
import Games from "@/components/home/Games";
import GithubActivity from "@/components/home/GithubActivity";
import Introduction from "@/components/home/Introduction";
import Projects from "@/components/home/Projects";
import Stack from "@/components/home/Stack";
import WorkExperience from "@/components/home/WorkExperience";
import { allBlogs } from "content-collections";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Radhey Mugdal - Software Engineer",
  description:
    "Welcome to the portfolio of Radhey Mugdal, a Software Engineer. Explore my work experience, tech stack, projects, and latest blog posts.",
  keywords: [
    "Radhey Mugdal",
    "Software Engineer",
    "Portfolio",
    "Web Developer",
    "Full Stack",
  ],
  openGraph: {
    title: "Radhey Mugdal | Software Engineer",
    description:
      "Welcome to the portfolio of Radhey Mugdal, a Software Engineer. Explore my work experience, tech stack, projects, and latest blog posts.",
    type: "website",
  },
};

export default async function HomePage() {
  const blogs = await allBlogs
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 2);

  return (
    <div className="relative space-y-12 max-w-3xl  mx-auto ">
      <Introduction />
      <Stack />
      <WorkExperience />
      <Projects />
      <Games />
      <GithubActivity />
      <Blogs blogs={blogs} />
      <BookCall />
      {/* <NavBar /> */}
    </div>
  );
}
