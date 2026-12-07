import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { client, projectsQuery, urlFor, type Project } from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Projects | Rachid Oudouch",
  description: "Browse all projects in Rachid Oudouch's portfolio",
};

export default async function ProjectsPage() {
  let projects: Project[] = [];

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

  try {
    projects = await client.fetch(projectsQuery);
  } catch (error) {
    console.error("Error fetching projects:", error);
  }

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      suppressHydrationWarning
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
        {/* Page Header */}
        <div className="max-w-2xl space-y-4 mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Archive
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-[-0.025em] leading-[1.06] text-foreground">
            All Projects
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-light">
            A complete archive of my work across full-stack web applications,
            systems programming, and interactive experiments.
          </p>
        </div>

        {/* Projects Grid */}
        {projects.length === 0 ? (
          <div className="py-20 text-center border border-border rounded-xl bg-card">
            <p className="text-sm text-muted-foreground">
              No projects found at the moment.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => {
              const imageUrl = getImageUrl(project.image);
              return (
                <Link
                  key={project._id}
                  href={`/projects/${project.slug.current}`}
                  className="group flex flex-col rounded-xl border border-border bg-card overflow-hidden hover:border-foreground/30 transition-colors duration-200"
                >
                  <div className="aspect-[16/10] relative overflow-hidden bg-muted border-b border-border">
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
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div className="space-y-2.5">
                      {(project.category || project.featured) && (
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                          {project.category && (
                            <span>{project.category.replace("-", " ")}</span>
                          )}
                          {project.category && project.featured && (
                            <span>·</span>
                          )}
                          {project.featured && (
                            <span className="text-accent-brand">Featured</span>
                          )}
                        </div>
                      )}

                      <h2 className="font-serif text-2xl text-foreground group-hover:text-accent-brand transition-colors duration-200 leading-snug">
                        {project.title}
                      </h2>

                      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.slice(0, 3).map((tech, index) => (
                        <span
                          key={`${project._id}-tech-${index}`}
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
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-24 pt-16 border-t border-border text-center space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
            Interested in working together?
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mx-auto font-light">
            I&apos;m always open to discussing new opportunities and exciting
            projects.
          </p>
          <div className="pt-2">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity duration-200"
            >
              <span>Get In Touch</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
