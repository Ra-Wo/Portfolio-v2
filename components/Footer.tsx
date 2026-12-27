"use client";

import { ArrowUp } from "lucide-react";
import { socialLinksWithEmail, footerData } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Tagline */}
          <div className="md:col-span-7 space-y-5">
            <h3 className="font-heading text-3xl font-bold text-foreground tracking-[-0.03em]">
              {footerData.brandName}
              <span className="inline-block w-2 h-2 rounded-full bg-[#b8f25c] ml-1 align-baseline" />
            </h3>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              {footerData.tagline}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {footerData.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] px-2.5 py-1 rounded border border-border bg-card text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div className="md:col-span-5 md:flex md:flex-col md:items-end">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Connect
              </p>
              <div className="space-y-2.5">
                {socialLinksWithEmail.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
                  >
                    <social.icon className="w-4 h-4" />
                    <span>{social.username}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted-foreground">
            © {currentYear} {footerData.copyright.owner}. All rights reserved.
          </p>

          <button
            id="footer-back-to-top"
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors duration-150 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
          </button>
        </div>
      </div>
    </footer>
  );
}
