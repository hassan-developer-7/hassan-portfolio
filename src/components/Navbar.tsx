"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "About",    href: "#about"    },
  { label: "Projects", href: "#projects" },
  { label: "Contact",  href: "#contact"  },
];

export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false);
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [linkVisible,  setLinkVisible]  = useState(false);

  /* Backdrop blur / border appear after first scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Fade-in links once mounted */
  useEffect(() => {
    const t = setTimeout(() => setLinkVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  /* Close drawer on resize to desktop */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/[0.06]"
          : "bg-transparent",
      ].join(" ")}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">

        {/* ── Logo ──────────────────────────────────────────── */}
        <a
          href="#"
          className={[
            "text-lg font-semibold tracking-tight text-white transition-opacity duration-500",
            linkVisible ? "opacity-100" : "opacity-0",
          ].join(" ")}
        >
          <span className="text-indigo-400">&lt;</span>
          Hassan
          <span className="text-indigo-400"> /&gt;</span>
        </a>

        {/* ── Desktop links ─────────────────────────────────── */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }, i) => (
            <li
              key={label}
              className={[
                "opacity-0-init animate-fade-in",
                `delay-${(i + 2) * 100}`,
              ].join(" ")}
            >
              <a
                href={href}
                className="text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-white relative group"
              >
                {label}
                {/* underline slide-in on hover */}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-indigo-400 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}

          {/* CTA pill */}
          <li
            className={[
              "opacity-0-init animate-fade-in delay-500",
            ].join(" ")}
          >
            <a
              href="#contact"
              className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-900/40 transition-all duration-200 hover:bg-indigo-500 hover:shadow-indigo-800/50 hover:-translate-y-0.5 active:translate-y-0"
            >
              Hire Me
            </a>
          </li>
        </ul>

        {/* ── Hamburger ─────────────────────────────────────── */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="relative md:hidden flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          {/* Three bars → X morphing purely with CSS */}
          <span className="sr-only">{menuOpen ? "Close" : "Menu"}</span>
          <div className="flex flex-col gap-1.5">
            <span
              className={[
                "block h-px w-5 bg-current transition-all duration-300 origin-center",
                menuOpen ? "translate-y-[7px] rotate-45" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block h-px w-5 bg-current transition-all duration-300",
                menuOpen ? "opacity-0 scale-x-0" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block h-px w-5 bg-current transition-all duration-300 origin-center",
                menuOpen ? "-translate-y-[7px] -rotate-45" : "",
              ].join(" ")}
            />
          </div>
        </button>
      </nav>

      {/* ── Mobile drawer ───────────────────────────────────── */}
      <div
        className={[
          "overflow-hidden transition-all duration-300 md:hidden",
          menuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <ul className="flex flex-col gap-1 border-t border-white/[0.06] bg-[#0d0d0d] px-6 py-4">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                {label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="block rounded-full bg-indigo-600 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-indigo-500"
            >
              Hire Me
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
