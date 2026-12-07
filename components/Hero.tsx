"use client";

import { ArrowRight, Download, Mail } from "lucide-react";
import Image from "next/image";
import { socialLinks, contactInfo, heroData } from "@/lib/data";

export default function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = heroData.buttons.resume.file;
    link.download = heroData.buttons.resume.downloadName;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="pt-32 pb-24 sm:pt-40 sm:pb-32 bg-background"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {heroData.role}
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.04] tracking-[-0.025em] text-foreground">
                {heroData.greeting}{" "}
                <span className="italic text-accent-brand">{heroData.name}</span>
              </h1>
            </div>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl font-light">
              {heroData.tagline} {heroData.description}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-contact-btn"
                type="button"
                onClick={() => scrollToSection(heroData.buttons.contact.href)}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity duration-200 cursor-pointer"
              >
                <span>{heroData.buttons.contact.text}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </button>

              <button
                id="hero-resume-btn"
                type="button"
                onClick={downloadResume}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-border bg-card text-foreground text-sm font-medium hover:border-foreground/40 transition-colors duration-200 cursor-pointer"
              >
                <Download className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-200" />
                <span>{heroData.buttons.resume.text}</span>
              </button>
            </div>

            {/* Understated Social Row */}
            <div className="flex items-center gap-6 pt-4 border-t border-border/70 max-w-md">
              {socialLinks.slice(0, 2).map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    <IconComponent className="w-4 h-4" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
              <a
                href={contactInfo.emailHref}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Editorial Portrait */}
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="relative">
              <div className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-2xl overflow-hidden border border-border bg-card p-1.5 shadow-sm">
                <div className="relative w-full h-full rounded-xl overflow-hidden">
                  <Image
                    src={heroData.avatar}
                    alt={heroData.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground text-left lg:text-right">
                Based in Morocco
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
