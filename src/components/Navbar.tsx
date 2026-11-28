"use client";

import React, { useState } from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-rule bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        {/* Monogram */}
        <Link
          href="#top"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="Aviral Awasthi — Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-ink font-serif text-sm font-semibold tracking-tight text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
            {portfolioData.meta.monogram}
          </span>
          <span className="hidden font-mono text-xs tracking-wider text-ink-muted sm:inline-block">
            AVIRAL AWASTHI
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {portfolioData.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="editorial-link font-mono text-xs tracking-wide text-ink-muted transition-colors hover:text-ink"
            >
              <span className="text-accent">{item.number}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Switch to warm charcoal mode" : "Switch to paper light mode"
            }
            className="flex items-center gap-2 border border-rule-strong px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span
              className="h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>{theme === "light" ? "Charcoal" : "Paper"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="flex h-8 w-8 items-center justify-center border border-rule-strong font-mono text-xs text-ink lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {menuOpen ? "×" : "≡"}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-rule bg-bg px-6 py-5 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-y-4 gap-x-6">
            {portfolioData.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 font-mono text-xs tracking-wide text-ink-muted hover:text-ink"
                >
                  <span className="text-accent">{item.number}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
