"use client";

import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  Globe,
  Smartphone,
  Server,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { socialLinks, contactInfo, heroData } from "@/lib/data";

const rotatingItems = [
  {
    word: "build",
    bg: "bg-[#b8f25c]/35 dark:bg-[#b8f25c]/22",
    text: "text-[#3d5c0f] dark:text-[#b8f25c]",
  },
  {
    word: "design",
    bg: "bg-[#4285F4]/15 dark:bg-[#4285F4]/25",
    text: "text-[#1A56DB] dark:text-[#8AB4F8]",
  },
  {
    word: "ship",
    bg: "bg-[#E8710A]/15 dark:bg-[#E8710A]/25",
    text: "text-[#B45309] dark:text-[#FDBA74]",
  },
  {
    word: "scale",
    bg: "bg-[#8B5CF6]/15 dark:bg-[#8B5CF6]/25",
    text: "text-[#6D28D9] dark:text-[#C4B5FD]",
  },
  {
    word: "craft",
    bg: "bg-[#10B981]/15 dark:bg-[#10B981]/25",
    text: "text-[#047857] dark:text-[#6EE7B7]",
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
      <div className="max-w-[1120px] mx-auto px-6 sm:px-10">
        {/* Centered Luma-inspired Editorial Hero */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-4xl mx-auto space-y-7"
        >
          {/* Availability Micro Pill */}
          <div className="inline-flex items-center justify-center gap-2 pl-3 pr-3.5 py-1.5 rounded-full bg-background border border-border shadow-[0_1px_2px_rgba(0,0,0,0.04)] text-xs font-medium leading-none text-foreground/80">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#84cc16] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#65a30d] dark:bg-[#b8f25c]" />
            </span>
            <span className="leading-none">
              Available for new projects &amp; full-time roles
            </span>
          </div>

          {/* Massive Bricolage Grotesque Two-Tone Display Headline */}
          <h1 className="font-heading text-[2.65rem] sm:text-6xl md:text-[4.85rem] font-bold tracking-[-0.045em] leading-[1.04] text-foreground text-balance relative">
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
              className={`inline-flex items-center justify-center align-baseline relative mx-1 px-3.5 sm:px-5 rounded-[18px] transition-colors duration-350 ${active.bg}`}
            >
              <motion.span
                animate={wordWidth !== null ? { width: wordWidth } : undefined}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative inline-block overflow-hidden h-[1.18em] leading-[1.14]"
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
            modern products{" "}
            <span className="luma-faint font-semibold">that stand out.</span>
          </h1>

          {/* Luma-style Subtitle with Inline Micro-Icon Badges */}
          <p className="text-base sm:text-[19px] text-muted-foreground leading-[1.7] max-w-2xl mx-auto text-balance">
            Hi, I&apos;m{" "}
            <span className="text-foreground font-semibold">{heroData.name}</span>{" "}
            — crafting{" "}
            <span className="whitespace-nowrap">
              <span className="inline-flex items-center justify-center align-middle -translate-y-[1px] mr-1 ml-0.5 w-5 h-5 rounded-[6px] bg-[#4285F4]/15 text-[#1A56DB] dark:text-[#8AB4F8]">
                <Globe className="w-3 h-3" />
              </span>
              <span className="text-foreground font-medium">web apps</span>,
            </span>{" "}
            <span className="whitespace-nowrap">
              <span className="inline-flex items-center justify-center align-middle -translate-y-[1px] mr-1 ml-0.5 w-5 h-5 rounded-[6px] bg-[#E8710A]/15 text-[#B45309] dark:text-[#FDBA74]">
                <Smartphone className="w-3 h-3" />
              </span>
              <span className="text-foreground font-medium">mobile</span>,
            </span>{" "}
            <span className="whitespace-nowrap">
              <span className="inline-flex items-center justify-center align-middle -translate-y-[1px] mr-1 ml-0.5 w-5 h-5 rounded-[6px] bg-[#8B5CF6]/15 text-[#6D28D9] dark:text-[#C4B5FD]">
                <Server className="w-3 h-3" />
              </span>
              <span className="text-foreground font-medium">APIs</span>
            </span>{" "}
            and{" "}
            <span className="whitespace-nowrap">
              <span className="inline-flex items-center justify-center align-middle -translate-y-[1px] mr-1 ml-0.5 w-5 h-5 rounded-[6px] bg-[#10B981]/15 text-[#047857] dark:text-[#6EE7B7]">
                <Sparkles className="w-3 h-3" />
              </span>
              <span className="text-foreground font-medium">design systems</span>.
            </span>
          </p>

          {/* Tactile Rounded-XL CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              id="hero-contact-btn"
              type="button"
              onClick={() => scrollToSection(heroData.buttons.contact.href)}
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[14px] bg-[#131316] dark:bg-white text-white dark:text-[#131316] text-sm sm:text-[15px] font-semibold hover:opacity-90 active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-[0_8px_22px_rgba(19,19,22,0.16)] dark:shadow-none"
            >
              <span>{heroData.buttons.contact.text}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </button>

            <button
              id="hero-resume-btn"
              type="button"
              onClick={downloadResume}
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[14px] luma-surface border border-border text-foreground text-sm sm:text-[15px] font-semibold hover:border-foreground/25 active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <Download className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-200" />
              <span>{heroData.buttons.resume.text}</span>
            </button>
          </div>
        </motion.div>

        {/* Crisp Luma-style Profile Strip Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-16 max-w-2xl mx-auto luma-card rounded-[22px] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 sm:gap-5"
        >
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-[16px] overflow-hidden luma-surface flex-shrink-0 border border-border">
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
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#b8f25c] text-[#131316] font-mono text-[11px] font-semibold">
                Available
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {heroData.role} · Morocco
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
                  className="w-10 h-10 rounded-[12px] luma-surface border border-border text-muted-foreground hover:text-foreground hover:border-foreground/25 inline-flex items-center justify-center transition-colors duration-150"
                >
                  <IconComponent className="w-4 h-4" />
                </a>
              );
            })}
            <a
              href={contactInfo.emailHref}
              aria-label="Email"
              title="Email"
              className="w-10 h-10 rounded-[12px] luma-surface border border-border text-muted-foreground hover:text-foreground hover:border-foreground/25 inline-flex items-center justify-center transition-colors duration-150"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
