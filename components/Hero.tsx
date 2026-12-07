"use client";

import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import Image from "next/image";
import { socialLinks, contactInfo, heroData } from "@/lib/data";

const rotatingItems = [
  {
    word: "build",
    bg: "bg-[#4285F4]/18 dark:bg-[#4285F4]/25",
    text: "text-[#1A56DB] dark:text-[#8AB4F8]",
  },
  {
    word: "design",
    bg: "bg-[#34A853]/18 dark:bg-[#34A853]/25",
    text: "text-[#137333] dark:text-[#81C995]",
  },
  {
    word: "ship",
    bg: "bg-[#E8710A]/18 dark:bg-[#E8710A]/25",
    text: "text-[#B45309] dark:text-[#FDBA74]",
  },
  {
    word: "scale",
    bg: "bg-[#00ACC1]/18 dark:bg-[#00ACC1]/25",
    text: "text-[#0E7490] dark:text-[#67E8F9]",
  },
  {
    word: "craft",
    bg: "bg-[#FBBC04]/25 dark:bg-[#FBBC04]/25",
    text: "text-[#92400E] dark:text-[#FDE047]",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [wordWidth, setWordWidth] = useState<number | null>(null);
  const measureRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % rotatingItems.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const active = rotatingItems[index];

  useLayoutEffect(() => {
    const updateWidth = () => {
      if (measureRef.current) {
        setWordWidth(Math.ceil(measureRef.current.getBoundingClientRect().width));
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [active.word]);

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
    <section id="home" className="pt-32 pb-20 sm:pt-44 sm:pb-28 bg-background">
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        {/* Centered Tabletop-style Hero */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-4xl mx-auto space-y-8"
        >
          {/* Bold Rounded Geometric Headline with Tilted Squircle + Drawn SVG Underline */}
          <h1 className="font-heading text-[2.35rem] sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] text-foreground text-balance relative">
            {/* Hidden offscreen measurer matching exact H1 typography */}
            <span
              ref={measureRef}
              aria-hidden="true"
              className="invisible pointer-events-none fixed -top-[9999px] left-0 whitespace-nowrap font-bold"
            >
              {active.word}
            </span>
            Let&apos;s{" "}
            <span
              className={`inline-flex items-center justify-center align-baseline relative mx-1 px-4 sm:px-5 rounded-2xl -rotate-[1.5deg] transition-colors duration-350 ${active.bg}`}
            >
              <motion.span
                animate={wordWidth !== null ? { width: wordWidth } : undefined}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative inline-block overflow-hidden h-[1.32em] leading-[1.28] rotate-[1.5deg]"
                style={wordWidth === null ? { width: "auto" } : undefined}
              >
                {wordWidth === null && (
                  <span className="invisible font-bold whitespace-nowrap">
                    {active.word}
                  </span>
                )}
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={active.word}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`absolute inset-0 flex items-center justify-center font-bold whitespace-nowrap ${active.text}`}
                  >
                    {active.word}
                  </motion.span>
                </AnimatePresence>
              </motion.span>
            </span>{" "}
            modern products that{" "}
            <span className="relative inline-block">
              stand out
              <svg
                viewBox="0 0 220 14"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 w-full h-3 overflow-visible"
              >
                <motion.path
                  d="M3 10.5C58 3.2 156 2.5 217 9.5"
                  stroke="#34A853"
                  strokeOpacity="0.65"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </svg>
            </span>
            .
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-balance">
            Hi, I&apos;m{" "}
            <span className="text-foreground font-medium">{heroData.name}</span>{" "}
            — I combine clean engineering and sharp product design to create
            software that works seamlessly.
          </p>

          {/* Pill CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              id="hero-contact-btn"
              type="button"
              onClick={() => scrollToSection(heroData.buttons.contact.href)}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-foreground text-background text-sm sm:text-base font-medium hover:bg-foreground/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-sm"
            >
              <span>{heroData.buttons.contact.text}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </button>

            <button
              id="hero-resume-btn"
              type="button"
              onClick={downloadResume}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-foreground/15 bg-card text-foreground text-sm sm:text-base font-medium hover:border-foreground/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-xs"
            >
              <Download className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-200" />
              <span>{heroData.buttons.resume.text}</span>
            </button>
          </div>
        </motion.div>

        {/* Elevated Tabletop Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-16 max-w-2xl mx-auto tabletop-card rounded-[1.75rem] sm:rounded-[2rem] p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5 sm:gap-6"
        >
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-muted flex-shrink-0 border border-foreground/10">
            <Image
              src={heroData.avatar}
              alt={heroData.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="flex-1 text-center sm:text-left space-y-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="font-heading font-bold text-base sm:text-lg text-foreground">
                {heroData.name}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#34A853]/15 text-[#137333] dark:text-[#81C995] font-mono text-[11px] font-medium">
                Available
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {heroData.role} · Casablanca, Morocco
            </p>
          </div>

          <div className="flex items-center gap-2">
            {socialLinks.slice(0, 2).map((social) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="w-10 h-10 rounded-full border border-foreground/12 bg-background text-muted-foreground hover:text-foreground hover:border-foreground/30 inline-flex items-center justify-center transition-colors duration-150"
                >
                  <IconComponent className="w-4 h-4" />
                </a>
              );
            })}
            <a
              href={contactInfo.emailHref}
              aria-label="Email"
              title="Email"
              className="w-10 h-10 rounded-full border border-foreground/12 bg-background text-muted-foreground hover:text-foreground hover:border-foreground/30 inline-flex items-center justify-center transition-colors duration-150"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
