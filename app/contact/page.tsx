"use client";

import { PageContainer, PageHeader } from "@/components/layout/PageContainer";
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
import { zodResolver } from "@hookform/resolvers/zod";
import { IconCheck, IconCopy, IconSend } from "@tabler/icons-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const EMAIL = "mugdalradhey@gmail.com";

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

const ContactPage = () => {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Contact | Radhey Mugdal";
  }, []);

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

      toast.success("Message sent successfully");
      form.reset();
    } catch {
      toast.error("Failed to send message. Please try emailing directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageContainer className="flex-1" innerClassName="py-8 sm:py-10">
      <motion.div
        variants={staggerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-10"
      >
        <motion.div variants={revealVariants}>
          <PageHeader
            title="Contact"
            description="I will get back to you as soon as possible."
          />
        </motion.div>

        <motion.div
          variants={revealVariants}
          className="flex flex-col justify-between gap-4 rounded-xl border border-border/60 bg-card/40 p-5 sm:flex-row sm:items-center"
        >
          <div className="space-y-0.5">
            <p className="font-mono text-xs text-muted-foreground">
              Direct email
            </p>
            <p className="text-sm font-medium text-foreground">{EMAIL}</p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopyEmail}
          >
            {copied ? (
              <IconCheck className="size-3.5 text-emerald-500" />
            ) : (
              <IconCopy className="size-3.5" />
            )}
            <span>{copied ? "Copied" : "Copy email"}</span>
          </Button>
        </motion.div>

        <motion.div
          variants={revealVariants}
          className="rounded-xl border border-border/60 bg-card/40 p-5 sm:p-7"
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-medium text-foreground/85">
                        Name
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Jane Doe" {...field} />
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
                      <FormLabel className="text-xs font-medium text-foreground/85">
                        Email
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="jane@company.com" {...field} />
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
                    <FormLabel className="text-xs font-medium text-foreground/85">
                      Message
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        rows={6}
                        placeholder="Tell me a bit about what you're building..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end pt-1">
                <Button type="submit" disabled={isSubmitting}>
                  <IconSend className="size-4" />
                  <span>{isSubmitting ? "Sending..." : "Send message"}</span>
                </Button>
              </div>
            </form>
          </Form>
        </motion.div>
      </motion.div>
    </PageContainer>
  );
};

export default ContactPage;
