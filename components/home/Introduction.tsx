"use client";

import { revealVariants, staggerVariants } from "@/lib/motion";
import { IconCheck, IconCopy, IconSend } from "@tabler/icons-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CgFileDocument } from "react-icons/cg";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { toast } from "sonner";
import { FrameCrosshair } from "../layout/PageContainer";
import { Button } from "../ui/button";
import PixelCover from "./PixelCover";

const EMAIL = "mugdalradhey@gmail.com";

const socials = [
  { name: "X (Twitter)", logo: FaXTwitter, href: "https://twitter.com/radheymugdal" },
  { name: "LinkedIn", logo: FaLinkedin, href: "https://linkedin.com/in/radheymugdal" },
  { name: "GitHub", logo: FaGithub, href: "https://github.com/radheymugdal" },
];

function LocalClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    const initial = setTimeout(update, 0);
    const id = setInterval(update, 30_000);
    return () => {
      clearTimeout(initial);
      clearInterval(id);
    };
  }, []);

  if (!time) return null;
  return <span>IST {time}</span>;
}

const Introduction = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    toast.success("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.section
      aria-label="Introduction"
      className="relative"
      variants={staggerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Interactive pixel cover band */}
      <div className="relative h-40 w-full border-b border-border/70 bg-muted/15 sm:h-48">
        <FrameCrosshair className="top-0 left-0 -translate-x-[calc(50%+0.5px)] -translate-y-[calc(50%+0.5px)]" />
        <FrameCrosshair className="top-0 right-0 translate-x-[calc(50%+0.5px)] -translate-y-[calc(50%+0.5px)]" />
        <FrameCrosshair className="bottom-0 left-0 -translate-x-[calc(50%+0.5px)] translate-y-[calc(50%+0.5px)]" />
        <FrameCrosshair className="bottom-0 right-0 translate-x-[calc(50%+0.5px)] translate-y-[calc(50%+0.5px)]" />

        <div className="relative size-full overflow-hidden">
          <PixelCover />

          <div className="pointer-events-none absolute right-4 bottom-3 flex items-center gap-2 font-mono text-[11px] text-muted-foreground sm:right-6">
            <span>BLR, IN</span>
            <span aria-hidden="true">·</span>
            <LocalClock />
          </div>
        </div>
      </div>

      {/* Profile & bio cleanly seated on the main canvas */}
      <div className="px-4 py-8 sm:px-6 sm:py-9">
        <motion.div variants={revealVariants} className="flex items-center gap-4">
          <div className="flex size-18 shrink-0 items-center justify-center rounded-2xl border border-border bg-muted/40 p-3 sm:size-20">
            <Image
              src="/logo.png"
              alt="Radhey Mugdal"
              width={64}
              height={64}
              priority
              className="size-full object-contain mix-blend-multiply dark:invert dark:mix-blend-screen"
            />
          </div>

          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              Radhey Mugdal
            </h1>
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm text-muted-foreground sm:text-base">
              <span>Full Stack Developer</span>
              <span>·</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none"
              >
                <span className="hidden sm:inline">{EMAIL}</span>
                <span className="inline sm:hidden">Email</span>
                <span className="relative inline-flex size-3.5 items-center justify-center">
                  <IconCopy
                    className={`size-3.5 transition-all duration-200 ${
                      copied ? "scale-50 opacity-0" : "scale-100 opacity-100"
                    }`}
                  />
                  <IconCheck
                    className={`absolute size-3.5 text-emerald-500 transition-all duration-200 ${
                      copied ? "scale-100 opacity-100" : "scale-50 opacity-0"
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        <motion.p
          variants={revealVariants}
          className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground"
        >
          tldr; learning by building, breaking, and shipping things. full-stack
          dev who loves turning ideas into real, working web apps—obsessed with
          how systems fit together and why they fall apart.
        </motion.p>

        <motion.div
          variants={revealVariants}
          className="mt-5 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            {socials.map((social) => {
              const Icon = social.logo;
              return (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Icon className="size-5" />
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Button asChild size="sm">
              <Link href="/resume">
                <CgFileDocument className="size-4" />
                <span>Resume</span>
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/contact">
                <IconSend className="size-3.5" />
                <span>Get in touch</span>
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Introduction;
