import type { Metadata, Viewport } from "next";
import { Geist_Mono, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import RoamingPet from "@/components/global/RoamingPet";
import { Toaster } from "@/components/ui/sonner";
import { GoogleTagManager } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { cn } from "@/lib/utils";
import { allBlogs } from "content-collections";
import { NuqsAdapter } from "nuqs/adapters/next/app";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfc" },
    { media: "(prefers-color-scheme: dark)", color: "#181818" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Radhey Mugdal | Software Engineer",
    template: "%s | Radhey Mugdal",
  },
  description:
    "Portfolio of Radhey Mugdal, a Software Engineer specializing in modern web development. Explore my projects, blog posts, and get in touch for collaborations.",
  keywords: [
    "Radhey Mugdal",
    "Software Engineer",
    "Web Developer",
    "Full Stack Developer",
    "Portfolio",
    "React",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "Radhey Mugdal" }],
  creator: "Radhey Mugdal",
  metadataBase: new URL("https://radheymugdal.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://radheymugdal.com",
    title: "Radhey Mugdal | Software Engineer",
    description:
      "Portfolio of Radhey Mugdal, a Software Engineer specializing in modern web development. Explore my projects, blog posts, and get in touch for collaborations.",
    siteName: "Radhey Mugdal",
  },
  twitter: {
    card: "summary_large_image",
    title: "Radhey Mugdal | Software Engineer",
    description:
      "Portfolio of Radhey Mugdal, a Software Engineer specializing in modern web development. Explore my projects, blog posts, and get in touch for collaborations.",
    creator: "@radheymugdal",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
  appleWebApp: {
    title: "RadheyMugdal",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchBlogs = [...allBlogs]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .map((blog) => ({
      title: blog.title,
      url: blog.url,
      keywords: blog.keywords,
    }));

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(hankenGrotesk.variable, geistMono.variable)}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans antialiased">
        <Analytics />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <NuqsAdapter>
            <Header blogs={searchBlogs} />
            <main className="flex-1 flex flex-col">{children}</main>
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-14 select-none bg-gradient-to-t from-background to-transparent"
            />
            <Footer />
            <Toaster />
            <RoamingPet />
          </NuqsAdapter>
        </ThemeProvider>
        <GoogleTagManager gtmId="GTM-NM4664BQ" />
      </body>
    </html>
  );
}
