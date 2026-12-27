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
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsMenuOpen(false);
    if (!href.startsWith("#")) {
      return;
    }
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
            ? "max-w-[720px] pl-5 pr-2.5 sm:pl-5 sm:pr-3 py-2 rounded-[20px] bg-[#0e0f0e]/95 dark:bg-[#1a1b1a]/95 text-white backdrop-blur-xl border border-white/10 shadow-[0_14px_38px_rgba(0,0,0,0.22)]"
            : "max-w-[1120px] px-6 sm:px-10 py-5 rounded-none bg-transparent text-foreground border border-transparent shadow-none"
        }`}
      >
        {/* Brand */}
        <Link
          id="nav-logo"
          href="/"
          onClick={(e) => handleNavClick(e, "#home")}
          className="inline-flex items-center group shrink-0"
        >
          <span
            className={`font-heading text-[16px] sm:text-[17px] font-bold tracking-tight transition-colors ${
              scrolled ? "text-white" : "text-foreground"
            }`}
          >
            Rachid Oudouch
          </span>
        </Link>

        {/* Centered Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isProjectsActive =
              item.href === "/projects" && pathname.startsWith("/projects");
            const linkHref = item.href.startsWith("#")
              ? pathname === "/"
                ? item.href
                : `/${item.href}`
              : item.href;
            const linkClass = `px-3.5 py-1.5 rounded-full text-[14px] font-medium transition-colors duration-200 ${
              scrolled
                ? isProjectsActive
                  ? "bg-white/14 text-white"
                  : "text-white/75 hover:text-white hover:bg-white/10"
                : isProjectsActive
                  ? "bg-foreground/8 text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-foreground/5"
            }`;
            return item.href.startsWith("#") ? (
              <a
                key={item.name}
                href={linkHref}
                onClick={(e) => handleNavClick(e, item.href)}
                className={linkClass}
              >
                {item.name}
              </a>
            ) : (
              <Link
                key={item.name}
                href={linkHref}
                onClick={() => setIsMenuOpen(false)}
                className={linkClass}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Right Controls: Theme Toggle + Primary CTA */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <div className={scrolled ? "[&_button]:border-white/15 [&_button]:bg-white/10 [&_button]:text-white [&_button]:hover:bg-white/20" : ""}>
            <ThemeToggle />
          </div>
          <a
            href={pathname === "/" ? "#contact" : "/#contact"}
            onClick={(e) => handleNavClick(e, "#contact")}
            className={`inline-flex items-center justify-center px-4 py-2 rounded-[12px] text-[14px] font-semibold transition-all duration-200 active:scale-[0.98] ${
              scrolled
                ? "bg-white text-[#131316] hover:bg-[#b8f25c] shadow-xs"
                : "bg-[#131316] dark:bg-white text-white dark:text-[#131316] hover:opacity-90 shadow-[0_6px_18px_rgba(19,19,22,0.16)] dark:shadow-none"
            }`}
          >
            Get in touch
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <div className={scrolled ? "[&_button]:border-white/15 [&_button]:bg-white/10 [&_button]:text-white" : ""}>
            <ThemeToggle />
          </div>
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            className={`w-9 h-9 inline-flex items-center justify-center rounded-full border transition-colors duration-200 cursor-pointer ${
              scrolled
                ? "border-white/15 bg-white/10 text-white hover:bg-white/20"
                : "border-border bg-card text-foreground hover:bg-muted"
            }`}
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
        <div className="md:hidden px-4 sm:px-6 pt-2 pb-4 max-w-[720px] mx-auto">
          <div className="luma-card rounded-[22px] p-2 flex flex-col gap-1">
            {navItems.map((item) => {
              const linkHref = item.href.startsWith("#")
                ? pathname === "/"
                  ? item.href
                  : `/${item.href}`
                : item.href;
              const isProjectsActive =
                item.href === "/projects" && pathname.startsWith("/projects");
              const mobileLinkClass = `px-4 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
                isProjectsActive
                  ? "bg-foreground/8 text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-foreground/5"
              }`;
              return item.href.startsWith("#") ? (
                <a
                  key={item.name}
                  href={linkHref}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={mobileLinkClass}
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  href={linkHref}
                  onClick={() => setIsMenuOpen(false)}
                  className={mobileLinkClass}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
