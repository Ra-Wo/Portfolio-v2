"use client";

const skillCategories = [
  {
    index: "01",
    title: "Programming Languages",
    description: "Core languages for system and web development",
    skills: ["C", "C++", "JavaScript", "TypeScript", "Kotlin"],
  },
  {
    index: "02",
    title: "Frontend Development",
    description: "Modern web and mobile interfaces",
    skills: [
      "React",
      "Next.js",
      "React Native",
      "Redux",
      "Zustand",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    index: "03",
    title: "Backend & Databases",
    description: "Server-side architecture and data management",
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "MongoDB",
      "PostgreSQL",
      "SQL",
      "REST APIs",
    ],
  },
  {
    index: "04",
    title: "Tools & Workflows",
    description: "Development tooling, design, and deployment",
    skills: [
      "Git",
      "Docker",
      "Zod",
      "VS Code",
      "Figma",
      "Unity Engine",
      "Blender",
      "Vercel",
    ],
  },
];

const exploring = [
  "Unity",
  "System Design",
  "WebGL",
  "AI/ML Integration",
  "GraphQL",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 sm:py-32 border-t border-border bg-background"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-16">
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
              A versatile set of languages, frameworks, and tools spanning
              system-level programming to full-stack web applications.
            </p>
          </div>
        </div>

        {/* 2x2 Editorial Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border">
          {skillCategories.map((category) => (
            <div
              key={category.index}
              className="p-8 border-r border-b border-border bg-card/40 hover:bg-card transition-colors duration-200 space-y-6"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-sans text-lg font-medium text-foreground">
                    {category.title}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {category.index}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {category.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-3 py-1.5 rounded-md border border-border bg-background text-foreground/90 hover:border-foreground/40 transition-colors duration-150"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Currently Exploring Strip */}
        <div className="mt-10 p-6 sm:p-8 rounded-xl border border-border bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-brand">
              Currently Exploring
            </p>
            <p className="text-sm text-muted-foreground max-w-lg">
              Continuously deepening my understanding of distributed systems,
              interactive graphics, and modern AI workflows.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {exploring.map((item) => (
              <span
                key={item}
                className="font-mono text-xs px-3 py-1.5 rounded-full border border-border bg-background text-foreground/85"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
