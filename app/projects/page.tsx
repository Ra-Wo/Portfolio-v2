import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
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
      <Navigation />

      <main className="max-w-5xl mx-auto px-6 sm:px-10 pt-28 sm:pt-36 pb-20 sm:pb-24">
        {/* Page Header */}
        <div className="max-w-2xl space-y-4 mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Archive
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-[-0.025em] leading-[1.06] text-foreground">
            All Projects
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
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
              const technologies = project.technologies ?? [];
              return (
                <Link
                  key={project._id}
                  href={`/projects/${project.slug.current}`}
                  className="group luma-card flex flex-col rounded-[22px] overflow-hidden hover:-translate-y-1 transition-all duration-200"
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
                            <span className="text-[#4a6e16] dark:text-[#b8f25c] font-semibold">
                              Featured
                            </span>
                          )}
                        </div>
                      )}

                      <h2 className="font-heading text-xl font-bold tracking-tight text-foreground group-hover:opacity-70 transition-opacity duration-200 leading-snug">
                        {project.title}
                      </h2>

                      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {technologies.slice(0, 3).map((tech, index) => (
                          <span
                            key={`${project._id}-tech-${index}`}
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
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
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
