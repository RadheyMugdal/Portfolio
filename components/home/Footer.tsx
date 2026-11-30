"use client";

import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { PageContainer } from "../layout/PageContainer";

const socials = [
  { name: "X (Twitter)", logo: FaXTwitter, href: "https://twitter.com/radheymugdal" },
  { name: "LinkedIn", logo: FaLinkedin, href: "https://linkedin.com/in/radheymugdal" },
  { name: "GitHub", logo: FaGithub, href: "https://github.com/radheymugdal" },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Blogs", href: "/blogs" },
  { name: "Resume", href: "/resume" },
  { name: "Contact", href: "/contact" },
];

const Footer = () => {
  return (
    <footer className="border-t border-border/70 bg-muted/20">
      <PageContainer innerClassName="py-12 pb-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Navigate
            </p>
            <nav className="flex flex-wrap gap-x-6 gap-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Connect
            </p>
            <div className="flex flex-wrap gap-2">
              {socials.map((social) => {
                const Icon = social.logo;
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <Icon className="size-4" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border/70 pt-8 sm:flex-row sm:items-center sm:gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 Radhey Mugdal. All rights reserved.
          </p>
        </div>
      </PageContainer>
    </footer>
  );
};

export default Footer;
