"use client";

import { THEME_STORAGE_KEY } from "@/lib/theme";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "About",    href: "#about"    },
  { label: "Skills",   href: "#skills"   },
  { label: "Contact",  href: "#contact"  },
];

/* ── Social icon SVGs ─────────────────────────────────────────────────── */
function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}
const navbarVariants: Variants = {
  hidden:  { opacity: 0, y: -16 },
  visible: { opacity: 1, y: 0,
    transition: { duration: 0.5, ease: "easeOut" } },
};

const linkContainerVariants: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
};

const linkItemVariants: Variants = {
  hidden:  { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0,
    transition: { duration: 0.4, ease: "easeOut" } },
};

function ThemeToggle() {
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
    } catch {
      // The toggle still works for this page when storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm font-medium text-muted hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4 dark:hidden" aria-hidden="true">
        <path d="M20.5 14.2A8.8 8.8 0 0 1 9.8 3.5a8.8 8.8 0 1 0 10.7 10.7Z" />
      </svg>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="hidden h-4 w-4 dark:block" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </svg>
      <span className="dark:hidden">Dark mode</span>
      <span className="hidden dark:inline">Light mode</span>
    </button>
  );
}

const quotes = [
  "There’s no magic in production. Just observation, logs and clean architecture.",
  "Most bugs announce themselves long before they crash. You just have to watch closely.",
  "Good architecture is a memory palace. Everything has an exact place.",
  "Two customers bought the last croissant. I’d question the transaction before the baker.",
];

function Tea() {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const timeout = window.setTimeout(() => setOpen(false), 6500);
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", escape);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("keydown", escape);
    };
  }, [open, count]);
  return (
    <>
      <button type="button" title="Tea & Logic" aria-label="Tea & Logic"
        onClick={() => { setCount(n => n + 1); setOpen(true); }}
        className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-accent hover:bg-[var(--wash)]">
        <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9h14v3a7 7 0 0 1-14 0ZM17 10h2a2.5 2.5 0 0 1 0 5h-2.7M2 21h17M8 6c2-2-2-2 0-4M12 6c2-2-2-2 0-4"/>
        </svg>
      </button>
      <div role="status" className="absolute top-full right-4 w-[min(22rem,90vw)]">
        <AnimatePresence>
          {open && <motion.div key={count} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }} transition={{ duration: 0.18 }}
            className="absolute w-full rounded-2xl border border-accent/40 bg-surface/90 p-5 pr-10 text-sm leading-6 shadow-xl backdrop-blur-xl">
            <p className="mb-1 font-mono text-xs text-accent">Tea &amp; Logic</p>
            {quotes[(count - 1) % quotes.length]}
            <button type="button" aria-label="Dismiss quote" className="absolute top-0 right-0 size-11 cursor-pointer text-xl" onClick={() => setOpen(false)}>×</button>
          </motion.div>}
        </AnimatePresence>
      </div>
    </>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <motion.header
      variants={navbarVariants}
      initial="hidden"
      animate="visible"
      className={[
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-line"
          : "bg-transparent",
      ].join(" ")}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">

        {/* ── Logo / brand ───────────────────────────────── */}
        <a
          href="#"
          className="group flex items-center gap-1 text-base font-semibold tracking-tight text-foreground"
        >
          <span
            className="font-mono text-lg transition-colors duration-200"
            style={{ color: "var(--gold)" }}
          >
            &lt;
          </span>
          <span className="transition-colors duration-200 group-hover:text-accent-hover">
            Hassan<span className="hidden lg:inline"> Samir Alloush</span>
          </span>
          <span
            className="font-mono text-lg transition-colors duration-200"
            style={{ color: "var(--gold)" }}
          >
            /&gt;
          </span>
        </a>

        {/* ── Desktop nav ────────────────────────────────── */}
        <motion.ul
          variants={linkContainerVariants}
          initial="hidden"
          animate="visible"
          className="hidden md:flex items-center gap-2 lg:gap-4"
        >
          {NAV_LINKS.map(({ label, href }) => (
            <motion.li key={label} variants={linkItemVariants}>
              <a
                href={href}
                className="relative text-sm font-medium text-muted transition-colors duration-200 hover:text-accent-hover group"
              >
                {label}
                <span
                  className="absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-300 group-hover:w-full"
                  style={{ background: "var(--gold)" }}
                />
              </a>
            </motion.li>
          ))}

          {/* Social icons */}
          <motion.li
            variants={linkItemVariants}
            className="hidden items-center gap-3 border-l border-line pl-2 lg:flex"
          >
            <a
              href="https://github.com/hassan-developer-7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-subtle transition-colors duration-200 hover:text-accent-hover"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/hassan-alloush-58417330b"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-subtle transition-colors duration-200 hover:text-accent-hover"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/hassan.developer"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-subtle transition-colors duration-200 hover:text-accent-hover"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
          </motion.li>

          <motion.li variants={linkItemVariants}><ThemeToggle /></motion.li>

          {/* Hire Me CTA */}
          <motion.li variants={linkItemVariants}>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="inline-block rounded-full px-5 py-2 text-sm font-semibold text-[#0a0a0a]"
              style={{
                background: "linear-gradient(135deg, #C5A46D, #D8BD8A)",
                boxShadow: "0 4px 20px rgba(197,164,109,0.25)",
              }}
            >
              Hire Me
            </motion.a>
          </motion.li>
        </motion.ul>

        <Tea />
        {/* ── Hamburger ──────────────────────────────────── */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? "mobile-navigation" : undefined}
          className="relative md:hidden flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-wash hover:text-accent-hover"
        >
          <div className="flex flex-col gap-1.5">
            <span className={["block h-px w-5 bg-current transition-all duration-300 origin-center", menuOpen ? "translate-y-[7px] rotate-45"  : ""].join(" ")} />
            <span className={["block h-px w-5 bg-current transition-all duration-300",               menuOpen ? "opacity-0 scale-x-0"           : ""].join(" ")} />
            <span className={["block h-px w-5 bg-current transition-all duration-300 origin-center", menuOpen ? "-translate-y-[7px] -rotate-45" : ""].join(" ")} />
          </div>
        </button>
      </nav>

      {/* ── Mobile drawer — height animated via CSS max-height trick ────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-drawer"
            id="mobile-navigation"
            initial={{ opacity: 0, scaleY: 0.95 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{    opacity: 0, scaleY: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
            className="md:hidden overflow-hidden"
          >
            <ul className="flex flex-col gap-1 border-t border-line bg-drawer px-6 py-4">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-11 items-center rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-wash hover:text-accent-hover"
                  >
                    {label}
                  </a>
                </li>
              ))}

              <li className="px-3 py-1"><ThemeToggle /></li>

              {/* Social icons row */}
              <li className="flex items-center gap-2 px-1">
                <a
                  href="https://github.com/hassan-developer-7"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full text-subtle transition-colors hover:text-accent-hover"
                  onClick={() => setMenuOpen(false)}
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/hassan-alloush-58417330b"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full text-subtle transition-colors hover:text-accent-hover"
                  onClick={() => setMenuOpen(false)}
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://www.instagram.com/hassan.developer"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full text-subtle transition-colors hover:text-accent-hover"
                  onClick={() => setMenuOpen(false)}
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
              </li>

              <li className="pt-1">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-[#0a0a0a]"
                  style={{ background: "linear-gradient(135deg, #C5A46D, #D8BD8A)" }}
                >
                  Hire Me
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
