"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass, Layers, Rocket } from "lucide-react";

const experiences: Array<{
  id: number;
  company: string;
  url?: string;
  logo?: string;
  logoAlt?: string;
  monogram?: string;
  location?: string;
  positions: Array<{
    title: string;
    type: string;
    duration: string;
  }>;
  description?: string;
  highlights?: string[];
  technologies: string[];
}> = [
  {
    id: 0,
    company: "DR Stone",
    url: "https://www.drstone.ma/",
    logo: "/drstone_logo.png",
    logoAlt: "DR Stone",
    location: "Casablanca, Morocco",
    positions: [
      {
        title: "Full Stack Developer",
        type: "Full-time",
        duration: "Apr 2026 — Oct 2026 · Casablanca, Morocco",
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
    description:
      "Developed and maintained full-stack web applications using modern technologies. Worked extensively with Next.js for frontend development and NestJS for backend services, delivering complete solutions that enhanced user experience and system performance.",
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
    positions: [
      {
        title: "Full-stack Developer",
        type: "Full-time",
        duration: "Apr 2023 — Jun 2023 · 3 mos",
      },
    ],
    description:
      "Contributed to full-stack development projects, gaining valuable experience in web application development and modern development practices.",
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

        {/* Experience */}
        <motion.div
          initial={{ opacity: 0.4, filter: "blur(6px)", y: 20 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-10"
        >
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.08]">
              Experience
            </h2>
            <p className="text-base sm:text-xl text-muted-foreground leading-relaxed text-balance">
              Teams and products I&apos;ve helped build across web and mobile.
            </p>
          </div>

          <div className="space-y-5 max-w-4xl mx-auto">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="tabletop-card rounded-[1.75rem] p-6 sm:p-8 space-y-5 hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl border border-foreground/10 bg-background flex items-center justify-center overflow-hidden flex-shrink-0 p-1.5">
                    {exp.logo ? (
                      <Image
                        src={exp.logo}
                        alt={exp.logoAlt || exp.company}
                        width={36}
                        height={36}
                        className="object-contain rounded-lg"
                      />
                    ) : (
                      <span className="font-heading font-bold text-base text-foreground">
                        {exp.monogram || exp.company.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-foreground">
                      {exp.url ? (
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[#4285F4] transition-colors duration-150"
                        >
                          <span>{exp.company}</span>
                          <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                        </a>
                      ) : (
                        exp.company
                      )}
                    </h3>
                    <div className="mt-1.5 space-y-1.5">
                      {exp.positions.map((pos, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-sm"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-foreground font-medium">
                              {pos.title}
                            </span>
                            <span className="text-muted-foreground">·</span>
                            <span className="text-muted-foreground">
                              {pos.type}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-muted-foreground tabular-nums">
                            {pos.duration}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {exp.highlights && exp.highlights.length > 0 ? (
                  <ul className="space-y-2 text-sm sm:text-base text-muted-foreground leading-relaxed list-disc pl-5 marker:text-[#4285F4]/70">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                ) : exp.description ? (
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                ) : null}

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-3 py-1 rounded-full bg-background border border-foreground/10 text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0.4, filter: "blur(6px)", y: 20 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto"
        >
          {education.map((edu) => (
            <article
              key={edu.id}
              className="tabletop-card rounded-[1.75rem] p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl border border-foreground/10 bg-white flex items-center justify-center overflow-hidden flex-shrink-0 p-1.5">
                  <Image
                    src={edu.logo}
                    alt={edu.logoAlt}
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-foreground">
                      {edu.institution}
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {edu.startDate}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {edu.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {edu.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {edu.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-3 py-1 rounded-full bg-background border border-foreground/10 text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
