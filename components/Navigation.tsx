"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      e.preventDefault();
      router.push(href === "#home" ? "/" : `/${href}`);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "px-4 sm:px-6 pt-3" : "px-0 pt-0"
      }`}
    >
      <nav
        aria-label="Primary"
        className={`mx-auto flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "max-w-4xl px-5 sm:px-6 py-2.5 rounded-full bg-card/80 backdrop-blur-xl border border-border/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.35)]"
            : "max-w-5xl px-6 sm:px-10 py-4 sm:py-5 rounded-none bg-transparent border border-transparent shadow-none"
        }`}
      >
        {/* Brand + Subtle Badge */}
        <Link
          id="nav-logo"
          href="/"
          onClick={(e) => handleNavClick(e, "#home")}
          className="inline-flex items-center gap-2.5 group"
        >
          <span className="font-heading text-lg sm:text-xl font-bold tracking-tight text-foreground">
            Rachid Oudouch
          </span>
          <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md border border-foreground/20 font-mono text-[11px] font-medium text-muted-foreground">
            Portfolio
          </span>
        </Link>

        {/* Desktop Links + Theme Toggle */}
        <div className="hidden md:flex items-center gap-2">
          <div className="flex items-center gap-1 mr-2">
            {navItems.map((item) => {
              const isProjectsActive =
                item.href === "#projects" && pathname.startsWith("/projects");
              return (
                <a
                  key={item.name}
                  href={pathname === "/" ? item.href : `/${item.href}`}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                    isProjectsActive
                      ? "bg-foreground/10 text-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-foreground/5"
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>
          <ThemeToggle />
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-border bg-card text-foreground shadow-xs hover:bg-muted transition-colors duration-200 cursor-pointer"
          >
            {isMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden px-6 pb-4">
          <div className="tabletop-card rounded-2xl p-2 flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={pathname === "/" ? item.href : `/${item.href}`}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
