"use client";

import { PageContainer, PageHeader } from "@/components/layout/PageContainer";
import { revealVariants, staggerVariants } from "@/lib/motion";
import { m } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect } from "react";

const ResumeClient = dynamic(() => import("./ResumeClient"), {
  ssr: false,
});

export default function ResumePage() {
  useEffect(() => {
    document.title = "Resume | Radhey Mugdal";
  }, []);

  return (
    <PageContainer className="flex-1" innerClassName="py-8 sm:py-10">
      <m.div
        variants={staggerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        <m.div variants={revealVariants}>
          <PageHeader
            title="Resume"
            description="Experience, skills, and background."
          />
        </m.div>

        <m.div
          variants={revealVariants}
          className="overflow-hidden rounded-xl border border-border/60 bg-card/40"
        >
          <ResumeClient />
        </m.div>
      </m.div>
    </PageContainer>
  );
}
