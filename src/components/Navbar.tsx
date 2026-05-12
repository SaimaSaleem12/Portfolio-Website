"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/data/portfolio";

export function Navbar() {
  const [isScrolled, setIsScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]     = useState(false);
  const [progress,   setProgress]     = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const doc    = document.documentElement;
      const scrolled = doc.scrollTop;
      const total    = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress */}
      <div
        id="scroll-progress"
        style={{ width: `${progress}%` }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "border-b border-white/8 bg-ink/80 shadow-[0_8px_40px_rgba(5,4,15,0.6)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-8">
          {/* Brand */}
          <a href="#home" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-accent via-violetGlow to-fuchsia font-display text-base font-black text-white shadow-glow">
              SS
            </span>
            <span className="hidden font-display text-lg font-bold text-white sm:block">
              Saima <span className="text-accent">Saleem</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 backdrop-blur md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-accent/15 hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Resume CTA */}
            <a
              href="/Saima-Saleem-Resume.pdf"
              className="rounded-full bg-gradient-to-r from-accent to-fuchsia px-5 py-2.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(167,139,250,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(167,139,250,0.5)]"
            >
              Resume
            </a>

            {/* Hamburger */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 transition hover:border-accent/40 hover:text-accent md:hidden"
            >
              {menuOpen ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2" strokeLinecap="round">
                  <path d="M6 6l12 12M6 18L18 6" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2" strokeLinecap="round">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="border-t border-white/8 bg-ink/95 px-5 pb-6 pt-4 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-accent/10 hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
