"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Database, Code2, Wrench, CheckCircle2 } from "lucide-react";

const skillCategories = [
  {
    id: "frontend",
    label: "Frontend & Mobile",
    icon: Layers,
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
    icon: Database,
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
    icon: Code2,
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
    label: "Tools & More",
    icon: Wrench,
    accent: "#00ACC1",
    tint: "bg-[#00ACC1]/12 text-[#0E7490] dark:text-[#67E8F9]",
    title: "Modern workflows & specialized stacks.",
    description:
      "Everyday engineering tools alongside systems, 3D graphics, and AI workflows I build with.",
    skills: [
      { name: "Git & Docker", detail: "Version control & containers" },
      { name: "Figma & Vercel", detail: "Design handoff & edge deploy" },
      { name: "Zod", detail: "Runtime schema validation" },
      { name: "System Design", detail: "Scalable architecture & data flows" },
      { name: "WebGL & Unity", detail: "Real-time 3D & interactive graphics" },
      { name: "AI/ML & GraphQL", detail: "LLM integrations & typed APIs" },
    ],
  },
];

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = skillCategories[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section id="skills" className="py-20 sm:py-28 bg-background">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-10">
        {/* Luma-style Two-Tone Editorial Header */}
        <motion.div
          initial={{ opacity: 0.4, filter: "blur(6px)", y: 18 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto space-y-3 mb-10"
        >
          <p className="luma-eyebrow">Stack</p>
          <h2 className="font-heading text-3xl sm:text-[3.25rem] font-bold tracking-[-0.04em] text-foreground leading-[1.06]">
            Tools for every layer.
            <span className="block luma-faint font-semibold">
              From pixels to production.
            </span>
          </h2>
        </motion.div>

        {/* Luma-style Segmented Pill Tab Bar */}
        <div className="flex justify-center mb-10">
          <div
            role="tablist"
            aria-label="Skill categories"
            className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full luma-surface border border-border"
          >
            {skillCategories.map((cat, idx) => {
              const isActive = idx === activeIndex;
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer ${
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
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-card border border-border shadow-[0_2px_8px_rgba(19,19,22,0.06)] dark:shadow-none"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5" />
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Luma-style 2-Column Showcase Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
          >
            {/* Left: Category Summary Card */}
            <div className="lg:col-span-5 luma-card rounded-[22px] p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${active.tint}`}
                >
                  <ActiveIcon className="w-3.5 h-3.5" />
                  {active.label}
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-foreground leading-[1.12]">
                  {active.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                  {active.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-[#4a6e16] dark:text-[#b8f25c] shrink-0" />
                <span>Battle-tested in production web &amp; mobile products</span>
              </div>
            </div>

            {/* Right: Inset Soft-Surface Skill Tiles */}
            <div className="lg:col-span-7 luma-card rounded-[22px] p-4 sm:p-5">
              <div className="h-full rounded-[16px] luma-surface p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {active.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: skillIdx * 0.035,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="p-4 rounded-[14px] bg-card border border-border hover:border-foreground/20 transition-colors duration-200 flex flex-col justify-between gap-1.5"
                  >
                    <p className="font-heading font-bold text-[15px] text-foreground">
                      {skill.name}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground tabular-nums">
                      {skill.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
