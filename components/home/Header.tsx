"use client";

import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { IconMenu2, IconSearch, IconX } from "@tabler/icons-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  CommandPalette,
  OPEN_COMMAND_PALETTE_EVENT,
  type SearchBlogEntry,
} from "../global/CommandPalette";
import { PageContainer } from "../layout/PageContainer";
import { ThemeToggleButton } from "../ui/mode-toggle";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Blogs", href: "/blogs" },
  { name: "Resume", href: "/resume" },
  { name: "Contact", href: "/contact" },
];

const Header = ({ blogs = [] }: { blogs?: SearchBlogEntry[] }) => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const openPalette = () => {
    window.dispatchEvent(new CustomEvent(OPEN_COMMAND_PALETTE_EVENT));
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <PageContainer innerClassName="flex h-14 items-center justify-between gap-4">
        <nav
          aria-label="Primary"
          className="hidden sm:flex items-center gap-6 text-sm font-medium"
        >
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "transition-colors",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-foreground sm:hidden"
        >
          Radhey Mugdal
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open search (Ctrl+K)"
            className="hidden sm:inline-flex h-8 items-center gap-2 rounded-full border border-border/80 bg-muted/30 px-3 text-xs text-muted-foreground transition-colors hover:border-border hover:bg-muted/60 hover:text-foreground"
          >
            <IconSearch className="size-3.5" />
            <kbd className="inline-flex h-4 items-center rounded bg-background/80 px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={openPalette}
            aria-label="Open search"
            className="inline-flex sm:hidden size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <IconSearch className="size-4" />
          </button>

          <ThemeToggleButton variant="circle" className="size-8" />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex sm:hidden size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {mobileOpen ? (
              <IconX className="size-4" />
            ) : (
              <IconMenu2 className="size-4" />
            )}
          </button>
        </div>
      </PageContainer>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
            className="overflow-hidden border-t border-border/70 bg-background/95 backdrop-blur sm:hidden"
          >
            <PageContainer innerClassName="flex flex-col py-3 gap-1">
              {navItems.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    )}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </PageContainer>
          </motion.nav>
        )}
      </AnimatePresence>

      <CommandPalette blogs={blogs} />
    </header>
  );
};

export default Header;
