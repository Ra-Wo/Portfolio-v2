"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass, Layers, MapPin, Rocket } from "lucide-react";

const experiences: Array<{
  id: number;
  company: string;
  url?: string;
  logo?: string;
  logoAlt?: string;
  monogram?: string;
  location: string;
  yearLabel: string;
  accent: string;
  tint: string;
  positions: Array<{
    title: string;
    type: string;
    duration: string;
  }>;
  highlights: string[];
  technologies: string[];
}> = [
  {
    id: 0,
    company: "DR Stone",
    url: "https://www.drstone.ma/",
    logo: "/drstone_logo.png",
    logoAlt: "DR Stone",
    location: "Casablanca, Morocco",
    yearLabel: "2026",
    accent: "#4285F4",
    tint: "bg-[#4285F4]/12 text-[#1A56DB] dark:text-[#8AB4F8]",
    positions: [
      {
        title: "Full Stack Developer",
        type: "Full-time",
        duration: "Apr 2026 — Oct 2026 · 7 mos",
      },
    ],
    highlights: [
      "Engineered cross-platform mobile interfaces in Expo / React Native and responsive web layouts using Next.js.",
      "Built reusable, accessible UI component libraries ensuring visual and state consistency across iOS, Android, and web.",
      "Integrated RESTful endpoints and optimized client-side state management for smooth rendering and data flow.",
    ],
    technologies: [
      "Expo",
      "React Native",
      "Next.js",
      "TypeScript",
      "REST APIs",
      "UI Architecture",
    ],
  },
  {
    id: 1,
    company: "Open Development and Education Ltd.",
    logo: "/opendeved_icon.png",
    logoAlt: "Open Development and Education Ltd.",
    location: "Remote",
    yearLabel: "2023 — 2025",
    accent: "#34A853",
    tint: "bg-[#34A853]/12 text-[#137333] dark:text-[#81C995]",
    positions: [
      {
        title: "Full-stack Developer",
        type: "Full-time",
        duration: "May 2024 — Aug 2025 · 1 yr 4 mos",
      },
      {
        title: "Full-stack Developer",
        type: "Internship",
        duration: "Nov 2023 — Apr 2024 · 6 mos",
      },
    ],
    highlights: [
      "Developed and maintained production full-stack web applications using Next.js on the frontend and NestJS for backend services.",
      "Promoted from Internship to Full-time Developer after consistently shipping reliable, high-impact features.",
      "Collaborated across engineering and product teams to improve user experience, API performance, and code maintainability.",
    ],
    technologies: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "React",
      "Full-Stack Development",
      "Team Collaboration",
    ],
  },
  {
    id: 2,
    company: "A-DigitArt",
    logo: "/a_digitart_logo.jpeg",
    logoAlt: "A-DigitArt",
    location: "Morocco",
    yearLabel: "2023",
    accent: "#E8710A",
    tint: "bg-[#E8710A]/12 text-[#B45309] dark:text-[#FDBA74]",
    positions: [
      {
        title: "Full-stack Developer",
        type: "Full-time",
        duration: "Apr 2023 — Jun 2023 · 3 mos",
      },
    ],
    highlights: [
      "Contributed to client-facing web applications built with Next.js and headless CMS workflows powered by Strapi.",
      "Configured and deployed production services behind Nginx while following modern full-stack engineering practices.",
    ],
    technologies: [
      "Next.js",
      "Strapi",
      "Nginx",
      "Web Development",
      "Full-Stack",
      "Team Collaboration",
    ],
  },
];

const education = [
  {
    id: 1,
    institution: "1337 Coding School",
    logo: "/1337_icon.png",
    logoAlt: "1337 Coding School",
    yearLabel: "2021",
    location: "Morocco",
    accent: "#00ACC1",
    startDate: "Nov 2021 — Present",
    subtitle: "42 Network · Peer-to-Peer Computer Science",
    description:
      "Intensive computer science education focused on programming fundamentals, algorithms, and modern web development technologies. Part of the prestigious 42 Network, known for its peer-to-peer learning methodology and rigorous curriculum.",
    technologies: [
      "C/C++",
      "Web Development",
      "Algorithms",
      "Data Structures",
      "Software Engineering",
    ],
  },
];

const steps = [
  {
    num: "1",
    title: "Architect clearly",
    body: "Break complex requirements into clean data models, API contracts, and reusable UI primitives.",
    icon: Compass,
    color: "#4285F4",
  },
  {
    num: "2",
    title: "Build with craft",
    body: "Deliver responsive web and cross-platform mobile interfaces with smooth state and accessibility.",
    icon: Layers,
    color: "#34A853",
  },
  {
    num: "3",
    title: "Ship & iterate",
    body: "Deploy fast, measure real usage, and refine performance and UX with every release.",
    icon: Rocket,
    color: "#E8710A",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-background">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 space-y-20 sm:space-y-28">
        {/* Tabletop-inspired 3-Step Card with Dashed Curved SVG Connector */}
        <motion.div
          initial={{ opacity: 0.4, filter: "blur(6px)", y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="tabletop-card rounded-[2rem] sm:rounded-[2.75rem] p-8 sm:p-12 md:pb-24 relative overflow-hidden"
        >
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.08]">
              How I bring ideas to life
            </h2>
            <p className="text-base sm:text-xl text-muted-foreground leading-relaxed text-balance">
              From system architecture at 1337 Coding School to shipping
              production web and mobile apps in three focused steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {steps.map((step) => (
              <div key={step.num} className="text-center space-y-3 px-2">
                <div
                  className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight"
                  style={{ color: step.color }}
                >
                  {step.num}
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>

          {/* Dashed Curved Connector Path + Circular Icon Badges (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute bottom-6 left-0 right-0 h-16 pointer-events-none"
          >
            <svg
              viewBox="0 0 900 70"
              fill="none"
              className="w-full h-full"
              preserveAspectRatio="none"
            >
              <path
                d="M150 38 Q 300 6, 450 38 T 750 38"
                stroke="#4285F4"
                strokeOpacity="0.28"
                strokeWidth="2.5"
                strokeDasharray="6 7"
                strokeLinecap="round"
              />
            </svg>
            {steps.map((step, i) => {
              const Icon = step.icon;
              const leftPos = i === 0 ? "18%" : i === 1 ? "50%" : "82%";
              return (
                <div
                  key={step.num}
                  style={{ left: leftPos }}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card border border-foreground/12 shadow-sm flex items-center justify-center"
                >
                  <Icon className="w-4 h-4" style={{ color: step.color }} />
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Experience — Visual Timeline + Elevated Role Cards */}
        <motion.div
          initial={{ opacity: 0.4, filter: "blur(6px)", y: 20 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-12"
        >
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.08]">
              Experience
            </h2>
            <p className="text-base sm:text-xl text-muted-foreground leading-relaxed text-balance">
              Teams and products I&apos;ve helped build across web and mobile.
            </p>
          </div>

          <div className="relative space-y-8">
            {/* Vertical dashed timeline rail (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-[12.25rem] -translate-x-1/2 top-7 bottom-7 w-0 border-l-2 border-dashed border-foreground/12"
            />

            {experiences.map((exp, expIdx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: expIdx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid grid-cols-1 md:grid-cols-[11rem_2.5rem_1fr] gap-4 md:gap-0 items-start"
              >
                {/* Left Rail: Year & Location */}
                <div className="md:pt-6 md:pr-4 md:text-right flex md:flex-col items-center md:items-end justify-between gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-card border border-foreground/10 font-mono text-xs font-semibold text-foreground tabular-nums shadow-xs">
                    {exp.yearLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                    <MapPin className="w-3 h-3 shrink-0" />
                    {exp.location}
                  </span>
                </div>

                {/* Center Rail: Color-coded Node */}
                <div className="hidden md:flex justify-center pt-7 relative z-10">
                  <span
                    className="w-4 h-4 rounded-full ring-4 ring-background shadow-sm"
                    style={{ backgroundColor: exp.accent }}
                  />
                </div>

                {/* Right: Elevated Tabletop Role Card */}
                <article className="tabletop-card rounded-[1.75rem] p-6 sm:p-8 space-y-6 hover:-translate-y-0.5 transition-transform duration-200">
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-13 h-13 rounded-2xl border border-foreground/10 bg-background flex items-center justify-center overflow-hidden flex-shrink-0 p-2">
                        {exp.logo ? (
                          <Image
                            src={exp.logo}
                            alt={exp.logoAlt || exp.company}
                            width={38}
                            height={38}
                            className="object-contain rounded-lg"
                          />
                        ) : (
                          <span className="font-heading font-bold text-base text-foreground">
                            {exp.monogram ||
                              exp.company.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                          {exp.url ? (
                            <a
                              href={exp.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 hover:text-[#4285F4] transition-colors duration-150"
                            >
                              <span>{exp.company}</span>
                              <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                            </a>
                          ) : (
                            exp.company
                          )}
                        </h3>
                        <p className="text-sm font-medium text-muted-foreground flex flex-wrap items-center gap-1.5">
                          <span>{exp.positions[0].title}</span>
                          {exp.positions.length === 1 && (
                            <>
                              <span className="text-foreground/25">·</span>
                              <span className="text-foreground/75">
                                {exp.positions[0].type}
                              </span>
                            </>
                          )}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`self-start inline-flex items-center gap-1 px-3 py-1 rounded-full font-mono text-xs font-medium tabular-nums whitespace-nowrap shrink-0 ${exp.tint}`}
                    >
                      {exp.positions.length === 1
                        ? exp.positions[0].duration
                        : "↑ Promoted"}
                    </span>
                  </div>

                  {/* Mini Vertical Role Track (multi-position roles) */}
                  {exp.positions.length > 1 && (
                    <div className="rounded-xl bg-foreground/[0.025] border border-foreground/6 px-4 py-3">
                      <div className="relative pl-5 space-y-2 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-foreground/15">
                        {exp.positions.map((pos, idx) => (
                          <div
                            key={idx}
                            className="relative flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-xs"
                          >
                            <span
                              className="absolute -left-5 top-1.5 w-[11px] h-[11px] rounded-full ring-2 ring-card"
                              style={{
                                backgroundColor:
                                  idx === 0 ? exp.accent : "transparent",
                                border:
                                  idx === 0
                                    ? "none"
                                    : `2px solid ${exp.accent}`,
                                opacity: idx === 0 ? 1 : 0.55,
                              }}
                            />
                            <span
                              className={
                                idx === 0
                                  ? "font-semibold text-foreground"
                                  : "text-muted-foreground"
                              }
                            >
                              {pos.type}
                            </span>
                            <span className="text-foreground/20">·</span>
                            <span className="font-mono text-muted-foreground tabular-nums">
                              {pos.duration}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Highlights */}
                  <div
                    className={`space-y-3 ${
                      exp.positions.length === 1
                        ? "border-t border-foreground/8 pt-5"
                        : ""
                    }`}
                  >
                    {exp.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-muted-foreground leading-relaxed"
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: exp.accent }}
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-foreground/[0.04] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0.4, filter: "blur(6px)", y: 20 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-12"
        >
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Education
            </h2>
            <p className="text-base sm:text-xl text-muted-foreground leading-relaxed text-balance">
              Where I built my computer science foundations through peer-to-peer engineering.
            </p>
          </div>

          <div className="space-y-8">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="grid grid-cols-1 md:grid-cols-[11rem_2.5rem_1fr] gap-4 md:gap-0 items-start"
              >
                {/* Left Rail: Year & Location */}
                <div className="md:pt-6 md:pr-4 md:text-right flex md:flex-col items-center md:items-end justify-between gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-card border border-foreground/10 font-mono text-xs font-semibold text-foreground tabular-nums shadow-xs">
                    {edu.yearLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                    <MapPin className="w-3 h-3 shrink-0" />
                    {edu.location}
                  </span>
                </div>

                {/* Center Rail: Color-coded Node */}
                <div className="hidden md:flex justify-center pt-7 relative z-10">
                  <span
                    className="w-4 h-4 rounded-full ring-4 ring-background shadow-sm"
                    style={{ backgroundColor: edu.accent }}
                  />
                </div>

                {/* Right: Education Card */}
                <article className="tabletop-card rounded-[1.75rem] p-6 sm:p-8 space-y-5 hover:-translate-y-0.5 transition-transform duration-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-13 h-13 rounded-2xl border border-foreground/10 bg-white/95 flex items-center justify-center overflow-hidden flex-shrink-0 p-2">
                        <Image
                          src={edu.logo}
                          alt={edu.logoAlt}
                          width={38}
                          height={38}
                          className="object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-bold text-foreground">
                          {edu.institution}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {edu.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="self-start sm:self-center inline-flex items-center px-3 py-1 rounded-full bg-[#00ACC1]/12 text-[#0E7490] dark:text-[#67E8F9] font-mono text-xs font-medium tabular-nums">
                      {edu.startDate}
                    </span>
                  </div>

                  <div className="border-t border-foreground/8 pt-5">
                    <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                      {edu.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {edu.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-foreground/[0.04] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
