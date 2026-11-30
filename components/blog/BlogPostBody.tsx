"use client";

import { MDXContent } from "@content-collections/mdx/react";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import React, { useRef, useState } from "react";

function CodeBlock({
  children,
  className,
  ...props
}: React.ComponentProps<"pre">) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = preRef.current?.innerText ?? "";
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="group/code relative my-6">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Code copied" : "Copy code"}
        className="absolute top-2.5 right-2.5 z-10 inline-flex size-7 items-center justify-center rounded-md border border-border/80 bg-background/85 text-muted-foreground opacity-0 backdrop-blur-sm transition-all duration-150 group-hover/code:opacity-100 focus-visible:opacity-100 hover:border-border hover:text-foreground"
      >
        {copied ? (
          <IconCheck className="size-3.5 text-emerald-500" />
        ) : (
          <IconCopy className="size-3.5" />
        )}
      </button>
      <pre ref={preRef} className={className} {...props}>
        {children}
      </pre>
    </div>
  );
}

export function BlogPostBody({ code }: { code: string }) {
  return <MDXContent code={code} components={{ pre: CodeBlock }} />;
}
