import type { Metadata } from "next";
import ProjectsPage from './ProjectsPage';
import { Suspense } from 'react';
import Loader from "@/components/global/loader";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore the portfolio projects of Radhey Mugdal. Browse through web applications, tools, and innovative software solutions built with modern technologies.",
  keywords: ["Radhey Mugdal", "Projects", "Portfolio", "Web Applications", "Software Solutions", "React", "Next.js", "TypeScript"],
  openGraph: {
    title: "Projects | Radhey Mugdal",
    description: "Explore the portfolio projects of Radhey Mugdal. Browse through web applications, tools, and innovative software solutions built with modern technologies.",
    type: "website",
  },
}

// Static: the ?page= param is read on the client (nuqs), so this page can be
// prerendered and prefetched instead of server-rendered on every visit.
const Projects = () => {
    return (
        <Suspense fallback={<Loader/>}>
            <ProjectsPage currentPage={1} />
        </Suspense>
    )
}

export default Projects
