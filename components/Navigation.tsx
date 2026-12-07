"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 tabletop-header">
      <nav
        aria-label="Primary"
        className="max-w-5xl mx-auto px-6 sm:px-10 py-4 sm:py-5 flex items-center justify-between"
      >
        {/* Brand + Subtle Badge (Tabletop-inspired) */}
        <a
          id="nav-logo"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#home");
          }}
          className="inline-flex items-center gap-2.5 group"
        >
          <span className="font-heading text-lg sm:text-xl font-bold tracking-tight text-foreground">
            Rachid Oudouch
          </span>
          <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md border border-foreground/20 font-mono text-[11px] font-medium text-muted-foreground">
            Portfolio
          </span>
        </a>

        {/* Desktop Links + Theme Toggle */}
        <div className="hidden md:flex items-center gap-2">
          <div className="flex items-center gap-1 mr-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="px-3.5 py-1.5 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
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
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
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
