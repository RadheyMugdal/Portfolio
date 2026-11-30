import type { ProjectItem } from "@/data/projects";
import { TECH_ICONS } from "@/lib/tech-icons";
import { IconArrowUpRight, IconBrandGithub, IconWorld } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

const ProjectCard = ({
  description,
  githubUrl,
  name,
  tech_stack,
  webUrl,
  thumbnailUrl,
}: ProjectItem) => {
  return (
    <Card className="group h-full gap-4 overflow-hidden p-3 transition-colors duration-200 hover:border-foreground/20">
      <Link
        href={webUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border/40 bg-muted/30"
      >
        <Image
          src={thumbnailUrl}
          fill
          sizes="(max-width: 768px) 100vw, 340px"
          alt={`${name} preview`}
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-4 px-1 pb-1">
        <CardHeader className="space-y-1.5 p-0">
          <CardTitle className="text-lg font-semibold tracking-tight">
            {name}
          </CardTitle>
          <CardDescription className="line-clamp-3 text-sm leading-relaxed">
            {description}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4 p-0">
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              Tech stack
            </p>
            <div className="flex flex-wrap gap-1.5">
              {tech_stack.map((tech) => {
                const renderIcon = TECH_ICONS[tech];
                return (
                  <Tooltip key={tech}>
                    <TooltipTrigger asChild>
                      <span className="inline-flex size-8 items-center justify-center rounded-md border border-border/60 bg-muted/50 transition-colors hover:border-border hover:bg-muted">
                        {renderIcon?.({ className: "size-4" })}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">{tech}</TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button asChild variant="secondary" size="sm" className="w-full">
              <Link href={githubUrl} target="_blank" rel="noopener noreferrer">
                <IconBrandGithub className="size-4" />
                <span>Github</span>
              </Link>
            </Button>

            <Button asChild size="sm" className="group/btn w-full">
              <Link href={webUrl} target="_blank" rel="noopener noreferrer">
                <IconWorld className="size-4" />
                <span>Visit</span>
                <IconArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </div>
    </Card>
  );
};

export default ProjectCard;
