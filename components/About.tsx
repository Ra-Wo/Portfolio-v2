"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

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

export default function About() {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 border-t border-border bg-background"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 space-y-24">
        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">
              01 / About
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl tracking-[-0.02em] text-foreground leading-[1.08]">
              Background &amp; Story
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed font-light">
            <p>
              My journey into full-stack development began at{" "}
              <span className="text-foreground font-normal">
                1337 Coding School
              </span>
              , where I built a strong foundation in programming fundamentals.
              This intensive education, combined with professional experience,
              has given me a comprehensive understanding of both theoretical
              concepts and real-world application.
            </p>
            <p>
              I recently completed my role as a{" "}
              <span className="text-foreground font-normal">
                Full-Stack Developer
              </span>{" "}
              at{" "}
              <span className="text-foreground font-normal">
                Open Development and Education Ltd.
              </span>{" "}
              (May 2024 – Aug 2025), where I built and maintained robust web
              applications using{" "}
              <span className="text-foreground font-normal">Next.js</span> on
              the frontend and{" "}
              <span className="text-foreground font-normal">NestJS</span> for
              backend services.
            </p>
            <p>
              Across both internship and full-time roles, I&apos;ve focused on
              shipping reliable, maintainable software with thoughtful
              interfaces and clean architecture.
            </p>
          </div>
        </div>

        {/* 3-Step Approach (Tabletop-inspired) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              step: "1",
              title: "Architect clearly",
              body: "Break complex requirements into clean data models, API contracts, and reusable UI primitives.",
            },
            {
              step: "2",
              title: "Build with craft",
              body: "Deliver responsive web and cross-platform mobile interfaces with smooth state and accessibility.",
            },
            {
              step: "3",
              title: "Ship & iterate",
              body: "Deploy fast, measure real usage, and refine performance and UX with every release.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-2xl border border-border bg-card space-y-3"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-border bg-background font-mono text-xs text-accent-brand">
                {item.step}
              </span>
              <h3 className="font-serif text-2xl text-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-16 border-t border-border/70">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">
              Experience
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl tracking-[-0.02em] text-foreground">
              Where I&apos;ve Worked
            </h3>
          </div>

          <div className="lg:col-span-8 divide-y divide-border">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="py-8 first:pt-0 last:pb-0 space-y-5"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl border border-border bg-card flex items-center justify-center overflow-hidden flex-shrink-0 p-1.5">
                    {exp.logo ? (
                      <Image
                        src={exp.logo}
                        alt={exp.logoAlt || exp.company}
                        width={36}
                        height={36}
                        className="object-contain rounded"
                      />
                    ) : (
                      <span className="font-serif text-lg tracking-tight text-foreground">
                        {exp.monogram || exp.company.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-sans text-lg font-medium text-foreground">
                      {exp.url ? (
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-accent-brand transition-colors duration-150"
                        >
                          <span>{exp.company}</span>
                          <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                        </a>
                      ) : (
                        exp.company
                      )}
                    </h4>
                    <div className="mt-2 space-y-2">
                      {exp.positions.map((pos, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-sm"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-foreground/90 font-medium">
                              {pos.title}
                            </span>
                            <span className="text-muted-foreground">·</span>
                            <span className="text-muted-foreground">
                              {pos.type}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-muted-foreground">
                            {pos.duration}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {exp.highlights && exp.highlights.length > 0 ? (
                  <ul className="space-y-2 text-sm sm:text-base text-muted-foreground leading-relaxed list-disc pl-5 marker:text-muted-foreground/60">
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
                      className="font-mono text-xs px-2.5 py-1 rounded-md border border-border bg-card text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-16 border-t border-border/70">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">
              Education
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl tracking-[-0.02em] text-foreground">
              Foundations
            </h3>
          </div>

          <div className="lg:col-span-8">
            {education.map((edu) => (
              <article key={edu.id} className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl border border-border bg-white flex items-center justify-center overflow-hidden flex-shrink-0 p-1.5">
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
                      <h4 className="font-sans text-lg font-medium text-foreground">
                        {edu.institution}
                      </h4>
                      <span className="font-mono text-xs text-muted-foreground">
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
                      className="font-mono text-xs px-2.5 py-1 rounded-md border border-border bg-card text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
