import { cn } from "@/lib/utils";
import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import React from "react";

const hatchedRailClass =
  "hidden sm:block w-6 md:w-7 shrink-0 bg-hatched";

export function FrameCrosshair({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 9 9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={cn(
        "pointer-events-none absolute z-20 size-[9px] text-foreground/25",
        className
      )}
    >
      <path d="M4.5 0v9M0 4.5h9" />
    </svg>
  );
}

export function PageContainer({
  children,
  className,
  innerClassName,
  bordered = true,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  bordered?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-[calc(45rem+3.5rem)] justify-center",
        className
      )}
    >
      <div
        aria-hidden="true"
        className={cn(hatchedRailClass, bordered && "border-l border-border/70")}
      />
      <div
        className={cn(
          "w-full max-w-[45rem] px-4 sm:px-6",
          bordered && "border-x border-border/70",
          innerClassName
        )}
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className={cn(hatchedRailClass, bordered && "border-r border-border/70")}
      />
    </div>
  );
}

export function SectionBand({
  children,
  className,
  showBottomCrosshairs = true,
}: {
  children: React.ReactNode;
  className?: string;
  showBottomCrosshairs?: boolean;
}) {
  return (
    <div className={cn("relative px-4 py-8 sm:px-6 sm:py-10", className)}>
      {children}
      {showBottomCrosshairs && (
        <>
          <FrameCrosshair className="bottom-0 left-0 -translate-x-[calc(50%+0.5px)] translate-y-[calc(50%+0.5px)]" />
          <FrameCrosshair className="bottom-0 right-0 translate-x-[calc(50%+0.5px)] translate-y-[calc(50%+0.5px)]" />
        </>
      )}
    </div>
  );
}

export function SectionHeader({ title }: { title: string }) {
  return (
    <h2 className="text-xl font-bold tracking-tight text-foreground">
      {title}
    </h2>
  );
}

export function PageHeader({
  title,
  description,
  backHref = "/",
  backLabel = "Home",
}: {
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <header className="space-y-3 border-b border-border/70 pb-6">
      <Link
        href={backHref}
        className="group inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <IconArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
        <span>{backLabel}</span>
      </Link>
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
    </header>
  );
}
