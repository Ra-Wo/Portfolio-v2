"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const skillCategories = [
  {
    id: "frontend",
    label: "Frontend & Mobile",
    accent: "#4285F4",
    tint: "bg-[#4285F4]/12 text-[#1A56DB] dark:text-[#8AB4F8]",
    title: "Responsive web & cross-platform mobile.",
    description:
      "Building accessible, fluid interfaces across iOS, Android, and modern browsers.",
    skills: [
      { name: "Next.js", detail: "App Router, SSR & RSC" },
      { name: "React", detail: "Component architecture" },
      { name: "React Native & Expo", detail: "iOS & Android apps" },
      { name: "Tailwind CSS", detail: "Design systems & tokens" },
      { name: "Zustand & Redux", detail: "Client state management" },
      { name: "HTML5 & CSS3", detail: "Semantic & accessible UI" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Data",
    accent: "#34A853",
    tint: "bg-[#34A853]/12 text-[#137333] dark:text-[#81C995]",
    title: "Scalable APIs & structured data.",
    description:
      "Designing clean backend services, REST contracts, and reliable database schemas.",
    skills: [
      { name: "Node.js", detail: "Async server runtime" },
      { name: "NestJS", detail: "Modular backend services" },
      { name: "Express.js", detail: "RESTful API routing" },
      { name: "PostgreSQL", detail: "Relational modeling" },
      { name: "MongoDB", detail: "Document databases" },
      { name: "REST APIs & SQL", detail: "Clean contracts & queries" },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    accent: "#E8710A",
    tint: "bg-[#E8710A]/12 text-[#B45309] dark:text-[#FDBA74]",
    title: "From low-level systems to full-stack.",
    description:
      "Strong computer science fundamentals paired with modern typed languages.",
    skills: [
      { name: "TypeScript", detail: "End-to-end type safety" },
      { name: "JavaScript", detail: "Modern ES2024+ runtime" },
      { name: "Go (Golang)", detail: "Concurrent services & CLI tools" },
      { name: "C", detail: "Systems & memory management" },
      { name: "C++", detail: "Performance & OOP" },
      { name: "Kotlin", detail: "Android & JVM tooling" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Exploring",
    accent: "#00ACC1",
    tint: "bg-[#00ACC1]/12 text-[#0E7490] dark:text-[#67E8F9]",
    title: "Modern workflows & what's next.",
    description:
      "Everyday engineering tools alongside areas I'm actively exploring.",
    skills: [
      { name: "Git & Docker", detail: "Version control & containers" },
      { name: "Figma & Vercel", detail: "Design handoff & edge deploy" },
      { name: "Zod", detail: "Runtime schema validation" },
      { name: "System Design", detail: "Currently exploring" },
      { name: "WebGL & Unity", detail: "Currently exploring" },
      { name: "AI/ML & GraphQL", detail: "Currently exploring" },
    ],
  },
];

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="skills" className="py-20 sm:py-28 bg-background overflow-x-clip">
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0.4, filter: "blur(6px)", y: 18 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-10"
        >
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.08]">
            Tools for every layer of the stack
          </h2>
          <p className="text-base sm:text-xl text-muted-foreground leading-relaxed text-balance">
            Switch between categories to explore the technologies I use to build
            and ship products.
          </p>
        </motion.div>

        {/* Sliding Pill Tab Bar (Tabletop-inspired) */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap items-center justify-center gap-1.5 mb-12"
        >
          {skillCategories.map((cat, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative px-4 sm:px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-active-pill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-full bg-foreground/10 dark:bg-foreground/15"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: cat.accent }}
                  />
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Fanned 3D Card Deck (Tabletop-inspired) */}
        <div
          className="grid grid-cols-1 items-center relative max-w-4xl mx-auto"
          style={{ perspective: 1200 }}
        >
          {skillCategories.map((cat, idx) => {
            const offset = idx - activeIndex;
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const rotate = isActive ? 0 : offset * 3.2;
            const rotateY = isActive ? 0 : Math.max(-10, Math.min(10, offset * -4.5));
            const x = isActive ? 0 : offset * 26;
            const y = isActive ? 0 : absOffset * 14;
            const scale = isActive ? 1 : Math.max(0.86, 1 - absOffset * 0.055);
            const opacity = isActive ? 1 : Math.max(0.22, 0.72 - absOffset * 0.22);

            return (
              <motion.div
                key={cat.id}
                role="tabpanel"
                aria-hidden={!isActive}
                onClick={() => !isActive && setActiveIndex(idx)}
                animate={{
                  x,
                  y,
                  rotate,
                  rotateY,
                  scale,
                  opacity,
                }}
                whileHover={
                  !isActive
                    ? {
                        y: y - 6,
                        opacity: Math.min(0.9, opacity + 0.2),
                      }
                    : undefined
                }
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 25,
                  mass: 0.9,
                }}
                style={{
                  gridArea: "1 / 1 / 2 / 2",
                  zIndex: isActive ? 30 : 20 - absOffset,
                  transformStyle: "preserve-3d",
                }}
                className={`tabletop-card rounded-[1.75rem] sm:rounded-[2rem] p-6 sm:p-10 ${
                  !isActive ? "cursor-pointer select-none" : ""
                }`}
              >
                <div className="space-y-6">
                  <div className="space-y-2.5">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${cat.tint}`}
                    >
                      {cat.label}
                    </span>
                    <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-[1.12]">
                      {cat.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
                      {cat.description}
                    </p>
                  </div>

                  {/* Nested Warm Inner Container (Tabletop signature) */}
                  <div className="rounded-2xl bg-background p-4 sm:p-5 border border-foreground/8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {cat.skills.map((skill, skillIdx) => (
                        <motion.div
                          key={skill.name}
                          animate={
                            isActive
                              ? { opacity: 1, y: 0, scale: 1 }
                              : { opacity: 0.4, y: 6, scale: 0.97 }
                          }
                          transition={{
                            duration: 0.32,
                            delay: isActive ? 0.06 + skillIdx * 0.035 : 0,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="p-4 rounded-xl bg-card border border-foreground/8 hover:border-foreground/20 hover:-translate-y-0.5 transition-colors duration-200"
                        >
                          <p className="font-heading font-semibold text-sm text-foreground">
                            {skill.name}
                          </p>
                          <p className="mt-1 font-mono text-xs text-muted-foreground tabular-nums">
                            {skill.detail}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
