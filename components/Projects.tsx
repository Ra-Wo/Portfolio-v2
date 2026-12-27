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
    <section id="projects" className="py-20 sm:py-28 bg-background">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-10">
        {/* Luma-style Two-Tone Editorial Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <p className="luma-eyebrow">Projects</p>
          <h2 className="font-heading text-3xl sm:text-[3.25rem] font-bold tracking-[-0.04em] text-foreground leading-[1.06]">
            Featured work.
            <span className="block luma-faint font-semibold">
              Built to ship and scale.
            </span>
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 9).map((project, index) => {
            const imageUrl = getImageUrl(project.image);
            const technologies = project.technologies ?? [];
            return (
              <article
                key={project._id || index}
                className="group luma-card flex flex-col rounded-[22px] overflow-hidden hover:-translate-y-1 transition-all duration-200"
              >
                <Link
                  href={`/projects/${project.slug.current}`}
                  className="block relative aspect-[16/10] overflow-hidden luma-surface"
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
                      <h3 className="font-heading text-xl font-bold tracking-tight text-foreground group-hover:opacity-75 transition-opacity duration-200 leading-snug">
                        {project.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Tech Tags */}
                    {technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2 py-0.5 rounded border border-border bg-background text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                        {technologies.length > 3 && (
                          <span className="font-mono text-[11px] px-2 py-0.5 rounded border border-border bg-background text-muted-foreground">
                            +{technologies.length - 3}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Links */}
                    {(project.liveUrl || project.githubUrl) && (
                      <div className="flex items-center gap-4 pt-3 border-t border-border/70">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:opacity-70 transition-opacity duration-150"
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
            className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-[14px] luma-surface border border-border text-sm font-semibold text-foreground hover:border-foreground/30 transition-colors duration-200"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </section>
  );
}
