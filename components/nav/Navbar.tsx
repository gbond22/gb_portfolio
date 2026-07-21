"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { navItems, site } from "@/content/site";
import { MobileMenu } from "./MobileMenu";

/** Sticky top navigation. Collapses to a hamburger menu on mobile. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Add a subtle background/blur once the user scrolls past the hero top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled
          ? "border-b border-cream-200 bg-cream/90 backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 sm:px-8"
      >
        <Link
          href="/#top"
          className="font-serif text-xl font-semibold text-forest"
        >
          {site.name}
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group relative text-sm font-medium text-ink transition-colors hover:text-brass-600"
              >
                {item.label}
                {item.todo && (
                  <span className="ml-1 align-super text-[9px] uppercase tracking-wide text-brass-600">
                    soon
                  </span>
                )}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-brass transition-all group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <MobileMenu />
      </nav>
    </header>
  );
}
