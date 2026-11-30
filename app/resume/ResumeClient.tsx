"use client";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  IconChevronLeft,
  IconChevronRight,
  IconDownload,
  IconExternalLink,
  IconLoader2,
  IconZoomIn,
  IconZoomOut,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function ResumeClient() {
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState<number>(680);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        const inner = containerRef.current.clientWidth - 32;
        setContainerWidth(Math.max(280, Math.min(inner, 760)));
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 bg-secondary/30 px-4 py-3">
        <div className="flex items-center gap-2">
          <ButtonGroup>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setPageNumber((p) => Math.max(p - 1, 1))}
              disabled={pageNumber <= 1}
              aria-label="Previous page"
            >
              <IconChevronLeft className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() =>
                setPageNumber((p) => Math.min(p + 1, numPages ?? 1))
              }
              disabled={pageNumber >= (numPages ?? 1)}
              aria-label="Next page"
            >
              <IconChevronRight className="size-4" />
            </Button>
          </ButtonGroup>

          <span className="font-mono text-xs text-muted-foreground">
            {pageNumber} / {numPages ?? "–"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <ButtonGroup>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.1).toFixed(2)))}
              aria-label="Zoom out"
            >
              <IconZoomOut className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(2)))}
              aria-label="Zoom in"
            >
              <IconZoomIn className="size-4" />
            </Button>
          </ButtonGroup>

          <Button asChild size="sm">
            <a href="/ResumeRadheyMugdal.pdf" download>
              <IconDownload className="size-3.5" />
              <span>Download</span>
            </a>
          </Button>

          <Button asChild variant="outline" size="icon-sm">
            <a
              href="/ResumeRadheyMugdal.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open PDF in new tab"
            >
              <IconExternalLink className="size-4" />
            </a>
          </Button>
        </div>
      </div>

      <div
        ref={containerRef}
        className="flex min-h-[70vh] justify-center overflow-auto bg-muted/20 p-4"
      >
        <Document
          file="/ResumeRadheyMugdal.pdf"
          onLoadSuccess={({ numPages }) => setNumPages(numPages)}
          loading={
            <div className="flex h-[65vh] flex-col items-center justify-center gap-2 text-muted-foreground">
              <IconLoader2 className="size-5 animate-spin" />
              <span className="font-mono text-xs">Loading resume...</span>
            </div>
          }
        >
          <Page
            pageNumber={pageNumber}
            width={Math.round(containerWidth * zoom)}
            className="overflow-hidden rounded-md shadow-sm"
          />
        </Document>
      </div>
    </div>
  );
}
