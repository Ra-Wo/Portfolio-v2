"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Loader2 } from "lucide-react";
import { client, urlFor, projectsQuery, type Project } from "@/lib/sanity";

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getImageUrl = (image: Project["image"]): string | null => {
    try {
      if (image?.asset?._ref && !image.asset._ref.startsWith("mock-image")) {
        return urlFor(image).width(800).height(500).url();
      }
      return null;
    } catch (err) {
      console.error("Error generating image URL:", err);
      return null;
    }
  };

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const data = await client.fetch(projectsQuery);
        setProjects(data);
      } catch (err) {
        console.error("Error fetching projects:", err);
        setError("Failed to load projects");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <section
        id="projects"
        className="py-24 sm:py-32 border-t border-border bg-background"
      >
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          <div className="flex items-center justify-center min-h-[40vh]">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        </div>
      </section>
    );
  }

  if (error && projects.length === 0) {
    return (
      <section
        id="projects"
        className="py-24 sm:py-32 border-t border-border bg-background"
      >
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          <div className="flex items-center justify-center min-h-[30vh]">
            <p className="text-sm text-destructive">
              Error loading projects: {error}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 border-t border-border bg-background"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-16">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">
              03 / Selected Work
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl tracking-[-0.02em] text-foreground leading-[1.08]">
              Featured Projects
            </h2>
          </div>
          <div className="lg:col-span-8 flex items-end justify-between gap-6">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-light max-w-xl">
              A curated selection of recent applications and experiments built
              with modern web technologies.
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.slice(0, 9).map((project, index) => {
            const imageUrl = getImageUrl(project.image);
            return (
              <article
                key={project._id || index}
                className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:border-foreground/30 hover:-translate-y-1 transition-all duration-200 shadow-xs"
              >
                <Link
                  href={`/projects/${project.slug.current}`}
                  className="block relative aspect-[16/10] overflow-hidden bg-muted border-b border-border"
                >
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={project.image?.alt || project.title}
                      fill
                      unoptimized
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        Preview
                      </span>
                    </div>
                  )}
                </Link>

                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-3">
                    <Link
                      href={`/projects/${project.slug.current}`}
                      className="block"
                    >
                      <h3 className="font-serif text-2xl text-foreground group-hover:text-accent-brand transition-colors duration-200 leading-snug">
                        {project.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2 py-0.5 rounded border border-border bg-background text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded border border-border bg-background text-muted-foreground">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Links */}
                    {(project.liveUrl || project.githubUrl) && (
                      <div className="flex items-center gap-4 pt-3 border-t border-border/70">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-accent-brand transition-colors duration-150"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors duration-150"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>Source</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All Projects Link */}
        <div className="mt-14 flex justify-center">
          <Link
            id="view-all-projects-link"
            href="/projects"
            className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-border bg-card text-sm font-medium text-foreground hover:border-foreground/40 transition-colors duration-200"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </section>
  );
}
