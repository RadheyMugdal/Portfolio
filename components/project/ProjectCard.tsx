import type { ProjectItem } from "@/data/projects";
import { IconArrowUpRight, IconBrandGithub } from "@tabler/icons-react";
import Link from "next/link";

const ProjectCard = ({
  description,
  githubUrl,
  name,
  tech_stack,
  webUrl,
}: ProjectItem) => {
  return (
    <article className="group py-4 first:pt-2 last:pb-2">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0 flex-1 space-y-1.5">
          <Link
            href={webUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-base font-semibold tracking-tight text-foreground transition-colors hover:text-foreground/80"
          >
            <span>{name}</span>
            <IconArrowUpRight className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
          </Link>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {tech_stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border/60 bg-secondary/40 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 pt-0.5 text-xs font-medium text-muted-foreground">
          <Link
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} source code on GitHub`}
            className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-background px-2.5 py-1 transition-colors hover:border-border hover:bg-muted/60 hover:text-foreground"
          >
            <IconBrandGithub className="size-3.5" />
            <span>Code</span>
          </Link>

          <Link
            href={webUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${name}`}
            className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-background px-2.5 py-1 transition-colors hover:border-border hover:bg-muted/60 hover:text-foreground"
          >
            <span>Live</span>
            <IconArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
