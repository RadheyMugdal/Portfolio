"use client";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import { projects } from "@/data/projects";
import {
  IconArrowUpRight,
  IconBoxMultiple,
  IconBrandGithub,
  IconBrandLinkedin,
  IconCopy,
  IconFile,
  IconFileText,
  IconHome,
  IconMail,
  IconMoon,
  IconSun,
} from "@tabler/icons-react";
import { useThemeTransition } from "@/components/ui/mode-toggle";
import { useRouter } from "next/navigation";
import * as React from "react";
import { toast } from "sonner";

export const OPEN_COMMAND_PALETTE_EVENT = "open-command-palette";

export interface SearchBlogEntry {
  title: string;
  url: string;
  keywords: string[];
}

interface NavCommandItem {
  id: string;
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  chord: string;
}

const commandItems: NavCommandItem[] = [
  { id: "home", name: "Home", href: "/", icon: IconHome, chord: "H" },
  {
    id: "projects",
    name: "Projects",
    href: "/projects",
    icon: IconBoxMultiple,
    chord: "P",
  },
  { id: "blogs", name: "Blogs", href: "/blogs", icon: IconFileText, chord: "B" },
  { id: "resume", name: "Resume", href: "/resume", icon: IconFile, chord: "R" },
  {
    id: "contact",
    name: "Contact",
    href: "/contact",
    icon: IconMail,
    chord: "C",
  },
];

const socialItems = [
  {
    id: "github",
    name: "GitHub",
    href: "https://github.com/radheymugdal",
    icon: IconBrandGithub,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://linkedin.com/in/radheymugdal",
    icon: IconBrandLinkedin,
  },
];

export function CommandPalette({
  blogs = [],
}: {
  blogs?: SearchBlogEntry[];
}) {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { resolvedTheme, toggleTheme } = useThemeTransition();
  const chordRef = React.useRef<{ pending: boolean; timer?: number }>({
    pending: false,
  });

  React.useEffect(() => {
    const handleOpenEvent = () => setOpen(true);

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
        return;
      }

      if (e.key === "/" && !isEditable && !open) {
        e.preventDefault();
        setOpen(true);
        return;
      }

      if (open && (e.metaKey || e.ctrlKey)) {
        const match = commandItems.find(
          (item) => item.chord.toLowerCase() === e.key.toLowerCase()
        );
        if (match) {
          e.preventDefault();
          router.push(match.href);
          setOpen(false);
        }
        return;
      }

      // Global G + <key> chord navigation when not typing in an input
      if (!isEditable && !open && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const key = e.key.toLowerCase();
        if (chordRef.current.pending) {
          window.clearTimeout(chordRef.current.timer);
          chordRef.current.pending = false;
          const match = commandItems.find(
            (item) => item.chord.toLowerCase() === key
          );
          if (match) {
            e.preventDefault();
            router.push(match.href);
          }
          return;
        }

        if (key === "g") {
          chordRef.current.pending = true;
          chordRef.current.timer = window.setTimeout(() => {
            chordRef.current.pending = false;
          }, 800);
        }
      }
    };

    const chord = chordRef.current;

    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, handleOpenEvent);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(chord.timer);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, handleOpenEvent);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, router]);

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false);
    command();
  }, []);

  return (
    <CommandDialog open={open} onOpenChange={setOpen} className="max-w-lg">
      <CommandInput placeholder="Search pages, projects, blog posts..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          {commandItems.map((item) => {
            const Icon = item.icon;
            return (
              <CommandItem
                key={item.id}
                value={`nav ${item.name}`}
                onSelect={() => runCommand(() => router.push(item.href))}
              >
                <Icon className="mr-2 size-4 text-muted-foreground" />
                <span>{item.name}</span>
                <CommandShortcut>G {item.chord}</CommandShortcut>
              </CommandItem>
            );
          })}
        </CommandGroup>

        {blogs.length > 0 && (
          <CommandGroup heading="Blog Posts">
            {blogs.map((blog) => (
              <CommandItem
                key={blog.url}
                value={`blog ${blog.title} ${blog.keywords.join(" ")}`}
                onSelect={() => runCommand(() => router.push(blog.url))}
              >
                <IconFileText className="mr-2 size-4 text-muted-foreground" />
                <span className="truncate">{blog.title}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        <CommandGroup heading="Projects">
          {projects.map((project) => (
            <CommandItem
              key={project.id}
              value={`project ${project.name} ${project.tech_stack.join(" ")}`}
              onSelect={() =>
                runCommand(() =>
                  window.open(project.webUrl, "_blank", "noopener,noreferrer")
                )
              }
            >
              <IconBoxMultiple className="mr-2 size-4 text-muted-foreground" />
              <span className="flex-1 truncate">{project.name}</span>
              <IconArrowUpRight className="size-3.5 text-muted-foreground" />
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Actions">
          <CommandItem
            onSelect={() =>
              runCommand(() => {
                navigator.clipboard.writeText("mugdalradhey@gmail.com");
                toast.success("Email copied to clipboard");
              })
            }
          >
            <IconCopy className="mr-2 size-4 text-muted-foreground" />
            <span>Copy email address</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => toggleTheme())}
          >
            {resolvedTheme === "dark" ? (
              <IconSun className="mr-2 size-4 text-muted-foreground" />
            ) : (
              <IconMoon className="mr-2 size-4 text-muted-foreground" />
            )}
            <span>
              Switch to {resolvedTheme === "dark" ? "light" : "dark"} theme
            </span>
          </CommandItem>
        </CommandGroup>

        <CommandGroup heading="Social">
          {socialItems.map((item) => {
            const Icon = item.icon;
            return (
              <CommandItem
                key={item.id}
                onSelect={() =>
                  runCommand(() =>
                    window.open(item.href, "_blank", "noopener,noreferrer")
                  )
                }
              >
                <Icon className="mr-2 size-4 text-muted-foreground" />
                <span>{item.name}</span>
              </CommandItem>
            );
          })}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
