import Blogs from "@/components/home/Blog";
import BookCall from "@/components/home/BookCall";
import Games from "@/components/home/Games";
import GithubActivity from "@/components/home/GithubActivity";
import Introduction from "@/components/home/Introduction";
import Projects from "@/components/home/Projects";
import Stack from "@/components/home/Stack";
import WorkExperience from "@/components/home/WorkExperience";
import {
  FrameCrosshair,
  PageContainer,
  SectionBand,
} from "@/components/layout/PageContainer";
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
  const blogs = [...allBlogs]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 3);

  const sections: Array<{ node: React.ReactNode; bleed?: boolean }> = [
    { node: <WorkExperience key="experience" /> },
    { node: <Stack key="stack" /> },
    { node: <Projects key="projects" /> },
    { node: <Games key="games" /> },
    { node: <GithubActivity key="github" /> },
    { node: <Blogs key="blogs" blogs={blogs} /> },
    { node: <BookCall key="bookcall" />, bleed: true },
  ];

  return (
    <PageContainer
      className="flex-1"
      innerClassName="px-0 sm:px-0 divide-y divide-border/70"
    >
      <div className="relative">
        <Introduction />
        <FrameCrosshair className="bottom-0 left-0 -translate-x-[calc(50%+0.5px)] translate-y-[calc(50%+0.5px)]" />
        <FrameCrosshair className="bottom-0 right-0 translate-x-[calc(50%+0.5px)] translate-y-[calc(50%+0.5px)]" />
      </div>
      {sections.map((section, idx) => (
        <SectionBand
          key={idx}
          className={section.bleed ? "p-0 sm:p-0" : undefined}
          showBottomCrosshairs={idx < sections.length - 1}
        >
          {section.node}
        </SectionBand>
      ))}
    </PageContainer>
  );
}
