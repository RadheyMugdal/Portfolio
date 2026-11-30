"use client";

import {
  FrameCrosshair,
  PageContainer,
  SectionBand,
} from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { revealVariants, staggerVariants } from "@/lib/motion";
import { getCalApi } from "@calcom/embed-react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  IconArrowLeft,
  IconArrowUpRight,
  IconCalendar,
  IconCheck,
  IconCopy,
  IconSend,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import Link from "next/link";
import type React from "react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { toast } from "sonner";
import { z } from "zod";

const EMAIL = "mugdalradhey@gmail.com";

const socials = [
  { name: "X", href: "https://twitter.com/radheymugdal", icon: FaXTwitter },
  { name: "GitHub", href: "https://github.com/radheymugdal", icon: FaGithub },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/radheymugdal",
    icon: FaLinkedin,
  },
];

const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters long" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  message: z
    .string()
    .trim()
    .min(5, { message: "Please include a brief message" }),
});

type FormValues = z.infer<typeof formSchema>;

function LocalTime() {
  const [time, setTime] = useState("");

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
  return (
    <span className="font-mono text-[11px] text-muted-foreground">
      IN · IST {time}
    </span>
  );
}

const ContactPage = () => {
  const { resolvedTheme } = useTheme();
  const calTheme = resolvedTheme === "light" ? "light" : "dark";
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Contact | Radhey Mugdal";
  }, []);

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "quick-chat" });
      cal("ui", {
        theme: calTheme,
        cssVarsPerTheme: {
          light: { "cal-brand": "#171717" },
          dark: { "cal-brand": "#E5E5E5" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, [calTheme]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    toast.success("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const onSubmit = async (data: FormValues) => {
    try {
      setIsSubmitting(true);
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Request failed");

      toast.success("Message sent");
      form.reset();
    } catch {
      toast.error("Failed to send message. Try emailing directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTextareaKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && !isSubmitting) {
      e.preventDefault();
      form.handleSubmit(onSubmit)();
    }
  };

  return (
    <PageContainer
      className="flex-1"
      innerClassName="px-0 sm:px-0 divide-y divide-border/70"
    >
      {/* Header band */}
      <SectionBand className="py-8 sm:py-10">
        <motion.div
          variants={staggerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          <motion.div
            variants={revealVariants}
            className="flex items-center justify-between gap-4"
          >
            <Link
              href="/"
              className="group inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <IconArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>Home</span>
            </Link>
            <LocalTime />
          </motion.div>

          <motion.div variants={revealVariants} className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Contact
            </h1>
            <p className="text-sm text-muted-foreground">
              Say hi, pitch something weird to build, or send a role my way.
            </p>
          </motion.div>
        </motion.div>
      </SectionBand>

      {/* Edge-to-edge quick channels grid */}
      <motion.div
        variants={revealVariants}
        initial="hidden"
        animate="visible"
        className="relative grid grid-cols-1 divide-y divide-border/70 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label="Copy email address"
          className="group flex flex-col items-start justify-between gap-2 px-4 py-4 text-left transition-colors hover:bg-muted/30 sm:px-6"
        >
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Email
          </span>
          <span className="flex w-full items-center justify-between gap-2 text-xs font-medium text-foreground">
            <span className="truncate">{EMAIL}</span>
            {copied ? (
              <IconCheck className="size-3.5 shrink-0 text-emerald-500" />
            ) : (
              <IconCopy className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
            )}
          </span>
        </button>

        <button
          type="button"
          data-cal-namespace="quick-chat"
          data-cal-link="radhey-mugdal-jddeix/quick-chat"
          data-cal-config={JSON.stringify({
            layout: "month_view",
            theme: calTheme,
          })}
          className="group flex flex-col items-start justify-between gap-2 px-4 py-4 text-left transition-colors hover:bg-muted/30 sm:px-6"
        >
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Call
          </span>
          <span className="flex w-full items-center justify-between gap-2 text-xs font-medium text-foreground">
            <span className="inline-flex items-center gap-1.5">
              <IconCalendar className="size-3.5 text-muted-foreground" />
              <span>15-min chat</span>
            </span>
            <IconArrowUpRight className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
          </span>
        </button>

        <div className="flex flex-col justify-between gap-2 px-4 py-4 sm:px-6">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Elsewhere
          </span>
          <div className="flex items-center gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Icon className="size-4" />
                </Link>
              );
            })}
          </div>
        </div>

        <FrameCrosshair className="bottom-0 left-0 -translate-x-[calc(50%+0.5px)] translate-y-[calc(50%+0.5px)]" />
        <FrameCrosshair className="bottom-0 right-0 translate-x-[calc(50%+0.5px)] translate-y-[calc(50%+0.5px)]" />
      </motion.div>

      {/* Direct form band */}
      <SectionBand showBottomCrosshairs={false} className="py-8 sm:py-10">
        <motion.div variants={revealVariants} initial="hidden" animate="visible">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your name"
                          className="bg-muted/25 shadow-none focus-visible:border-foreground/40 focus-visible:ring-0"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        Email
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="you@domain.com"
                          className="bg-muted/25 shadow-none focus-visible:border-foreground/40 focus-visible:ring-0"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      Message
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        rows={6}
                        placeholder="What are we building or breaking?"
                        onKeyDown={handleTextareaKeyDown}
                        className="min-h-44 resize-y bg-muted/25 shadow-none focus-visible:border-foreground/40 focus-visible:ring-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex items-center justify-between gap-4 pt-1">
                <span className="hidden items-center gap-1 font-mono text-[11px] text-muted-foreground sm:inline-flex">
                  <kbd>⌘</kbd>
                  <kbd>↵</kbd>
                  <span className="ml-1">to send</span>
                </span>

                <Button type="submit" size="sm" disabled={isSubmitting}>
                  <IconSend className="size-3.5" />
                  <span>{isSubmitting ? "Sending..." : "Send message"}</span>
                </Button>
              </div>
            </form>
          </Form>
        </motion.div>
      </SectionBand>
    </PageContainer>
  );
};

export default ContactPage;
