import type { TechKey } from "@/lib/tech-icons";

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  githubUrl: string;
  webUrl: string;
  thumbnailUrl?: string;
  // Known keys get autocomplete; extra labels (e.g. "Rust") render as plain text.
  tech_stack: (TechKey | (string & {}))[];
}

export const projects: ProjectItem[] = [
  {
    id: "desktop-pet",
    name: "Desktop Pet",
    description:
      "Cross-platform pixel pet that lives on your desktop: it roams the taskbar, naps when you're away, chases yarn, and nudges you to take breaks with a built-in Pomodoro timer.",
    githubUrl: "https://github.com/RadheyMugdal/desktop-pet",
    webUrl: "https://desktop-pet-eta.vercel.app",
    tech_stack: ["Tauri", "Rust", "JavaScript"],
  },
  {
    id: "switchboard",
    name: "Switchboard",
    description:
      "VS Code extension to sign in to multiple Claude Code accounts and switch between them in one click, with separate logins and history, shared setup, and per-workspace accounts.",
    githubUrl: "https://github.com/RadheyMugdal/switchboard",
    webUrl: "https://switchboard-blue.vercel.app",
    tech_stack: ["TypeScript", "VS Code API", "Node.js"],
  },
  {
    id: "1",
    name: "Mergewise",
    description:
      "AI-driven GitHub code review system that analyzes pull requests and delivers automated insights on bugs, code quality, and best practices.",
    githubUrl: "https://github.com/RadheyMugdal/mergewise",
    webUrl: "https://mergewise-ebon.vercel.app/",
    thumbnailUrl: "/projects/mergewise-preview.png",
    tech_stack: ["Next.js", "TypeScript", "PostgreSQL", "Kubernetes", "Redis", "RabbitMQ"],
  },
  {
    id: "2",
    name: "Wavely",
    description:
      "AI-powered website builder that lets you generate Next.js sites from natural language prompts and export clean, production-ready code.",
    githubUrl: "https://github.com/RadheyMugdal/ai-website-builder",
    thumbnailUrl: "/projects/wavely.png",
    webUrl: "https://wavelybuilder.vercel.app",
    tech_stack: ["Next.js", "TypeScript", "PostgreSQL", "tRPC"],
  },
  {
    id: "3",
    name: "Uptime Watch",
    description:
      "Real-time uptime monitoring system that tracks service availability, triggers instant outage alerts, and serves public status pages.",
    githubUrl: "https://github.com/RadheyMugdal/uptime-watch",
    webUrl: "https://uptime-watch.vercel.app",
    thumbnailUrl: "/projects/uptimewatch.png",
    tech_stack: ["Next.js", "TypeScript", "PostgreSQL", "Kubernetes", "Redis", "tRPC"],
  },
  {
    id: "4",
    name: "Invoxa",
    description:
      "Modern invoice generator that lets users create, manage, and export clean, professional PDF invoices in seconds.",
    githubUrl: "https://github.com/RadheyMugdal/invoxa",
    thumbnailUrl: "/projects/invoxa.png",
    webUrl: "https://invoxa-qwjm.vercel.app",
    tech_stack: ["Next.js", "TypeScript", "PostgreSQL", "tRPC"],
  },
  {
    id: "5",
    name: "Markflow",
    description:
      "Notion-style markdown editor built for fast, structured, and distraction-free technical writing.",
    githubUrl: "https://github.com/RadheyMugdal/markflow",
    thumbnailUrl: "/projects/markflow.png",
    webUrl: "https://markflow-qe2b.vercel.app",
    tech_stack: ["Next.js", "TypeScript"],
  },
];
