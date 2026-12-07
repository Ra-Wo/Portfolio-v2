"use client";

import RichText from "@/components/ui/rich-text";
import { ThemeToggle } from "@/components/theme-toggle";
import { urlFor, type Project } from "@/lib/sanity";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

interface ProjectDetailProps {
  project: Project;
}

interface SanityImageAsset {
  _ref: string;
  _type: string;
}

interface SanityImage {
  asset?: SanityImageAsset;
  alt?: string;
  caption?: string;
  _type?: string;
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const getImageUrl = (image: SanityImage | unknown): string | null => {
    try {
      const sanityImage = image as SanityImage;
      if (
        sanityImage?.asset?._ref &&
        !sanityImage.asset._ref.startsWith("mock-image")
      ) {
        return urlFor(sanityImage).quality(100).auto("format").url();
      }
      return null;
    } catch (err) {
      console.error("Error generating image URL:", err);
      return null;
    }
  };

  const galleryImages = project.gallery || [];
  const allImages = project.image
    ? [project.image, ...galleryImages]
    : galleryImages;

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  }, [allImages.length]);

  const prevImage = useCallback(() => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + allImages.length) % allImages.length
    );
  }, [allImages.length]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (allImages.length > 1) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          prevImage();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          nextImage();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [allImages.length, nextImage, prevImage]);

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/projects"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
            >
              All Projects
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
        {/* Header Metadata & Title */}
        <div className="max-w-3xl space-y-6 mb-12">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            {project.category && (
              <span>{project.category.replace("-", " ")}</span>
            )}
            {project.category && project.status && <span>·</span>}
            {project.status && (
              <span className="text-accent-brand">
                {project.status.replace("-", " ")}
              </span>
            )}
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-[-0.025em] leading-[1.06] text-foreground">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed font-light">
            {project.description}
          </p>

          {/* Action Links */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity duration-200"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-card text-foreground text-sm font-medium hover:border-foreground/40 transition-colors duration-200"
                >
                  <Github className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* Main Image / Gallery */}
        {allImages.length > 0 && (
          <div className="mb-10 space-y-3">
            <div className="relative rounded-xl border border-border bg-card overflow-hidden">
              {(() => {
                const currentImage = allImages[currentImageIndex];
                const imageUrl = getImageUrl(currentImage);
                return imageUrl ? (
                  <div className="relative">
                    <Image
                      src={imageUrl}
                      alt={currentImage?.alt || project.title}
                      width={1600}
                      height={900}
                      unoptimized
                      quality={95}
                      className="w-full h-auto object-contain"
                      priority={true}
                      style={{ maxHeight: "700px" }}
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-80 bg-muted">
                    <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      No image available
                    </p>
                  </div>
                );
              })()}

              {allImages.length > 1 && (
                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous image"
                    className="w-9 h-9 rounded-full border border-border bg-background/90 backdrop-blur-sm text-foreground inline-flex items-center justify-center hover:bg-background transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next image"
                    className="w-9 h-9 rounded-full border border-border bg-background/90 backdrop-blur-sm text-foreground inline-flex items-center justify-center hover:bg-background transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {allImages.length > 1 && (
              <p className="font-mono text-xs text-muted-foreground text-right">
                {currentImageIndex + 1} / {allImages.length}
              </p>
            )}
          </div>
        )}

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 pb-10 border-b border-border">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-3 py-1 rounded-md border border-border bg-card text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Rich Text Content */}
        {project.content && project.content.length > 0 && (
          <div className="pt-10 max-w-3xl">
            <RichText value={project.content} />
          </div>
        )}
      </main>
    </div>
  );
}
