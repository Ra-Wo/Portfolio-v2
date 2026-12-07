"use client";

import { useState } from "react";

const skillCategories = [
  {
    id: "languages",
    label: "Languages",
    title: "Programming Languages",
    description: "Core languages for system-level and web engineering.",
    skills: [
      { name: "TypeScript", detail: "Type-safe full-stack apps" },
      { name: "JavaScript", detail: "Modern ES2024+ runtime" },
      { name: "C", detail: "Low-level systems & memory" },
      { name: "C++", detail: "Performance & OOP" },
      { name: "Kotlin", detail: "Android & JVM tooling" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    title: "Frontend & Mobile",
    description: "Responsive web layouts and cross-platform mobile interfaces.",
    skills: [
      { name: "Next.js", detail: "App Router, SSR & RSC" },
      { name: "React", detail: "Component architecture" },
      { name: "React Native & Expo", detail: "iOS & Android apps" },
      { name: "Tailwind CSS", detail: "Design systems & tokens" },
      { name: "Zustand", detail: "Lightweight client state" },
      { name: "Redux", detail: "Predictable state containers" },
      { name: "HTML5 & CSS3", detail: "Semantic & accessible UI" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Data",
    title: "Backend & Databases",
    description: "Reliable APIs, authentication, and structured data modeling.",
    skills: [
      { name: "Node.js", detail: "Async server runtime" },
      { name: "NestJS", detail: "Modular backend services" },
      { name: "Express.js", detail: "RESTful API routing" },
      { name: "PostgreSQL", detail: "Relational data modeling" },
      { name: "MongoDB", detail: "Document databases" },
      { name: "SQL", detail: "Query optimization" },
      { name: "REST APIs", detail: "Clean contract design" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Exploring",
    title: "Tooling & Currently Exploring",
    description: "Everyday workflow tools alongside areas I'm actively diving into.",
    skills: [
      { name: "Git & GitHub", detail: "Version control & CI" },
      { name: "Docker", detail: "Containerized environments" },
      { name: "Figma", detail: "UI handoff & prototyping" },
      { name: "Vercel", detail: "Edge deployments" },
      { name: "Zod", detail: "Schema validation" },
      { name: "System Design", detail: "Currently exploring" },
      { name: "WebGL & Unity", detail: "Currently exploring" },
      { name: "AI/ML & GraphQL", detail: "Currently exploring" },
    ],
  },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[1].id);
  const current =
    skillCategories.find((cat) => cat.id === activeTab) || skillCategories[0];

  return (
    <section
      id="skills"
      className="py-24 sm:py-32 border-t border-border bg-background"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">
              02 / Skills
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl tracking-[-0.02em] text-foreground leading-[1.08]">
              Technical Toolkit
            </h2>
          </div>
          <div className="lg:col-span-8 flex items-end">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-light max-w-2xl">
              Explore the languages, frameworks, and tools I use across web,
              mobile, and backend systems.
            </p>
          </div>
        </div>

        {/* Interactive Pill Tabs (Tabletop-inspired) */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {skillCategories.map((category) => {
            const isActive = category.id === activeTab;
            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveTab(category.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground hover:border-foreground/30"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Active Category Surface */}
        <div
          role="tabpanel"
          className="p-6 sm:p-10 rounded-3xl border border-border bg-card space-y-8 transition-all duration-200"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-6 border-b border-border/70">
            <h3 className="font-serif text-3xl text-foreground">
              {current.title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {current.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {current.skills.map((skill) => (
              <div
                key={skill.name}
                className="p-4 rounded-2xl border border-border bg-background hover:border-foreground/30 hover:-translate-y-0.5 transition-all duration-200"
              >
                <p className="font-sans text-sm font-medium text-foreground">
                  {skill.name}
                </p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {skill.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
