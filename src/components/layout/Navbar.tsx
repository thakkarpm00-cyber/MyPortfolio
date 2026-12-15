"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio";
import { useTheme } from "@/components/providers/ThemeProvider";

export function Navbar() {
  const { theme, mounted, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollTimerRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
      if (window.scrollY < 160) {
        setActiveSection("");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = portfolioConfig.nav.map((item) => item.sectionId);
    const observed = new Set<HTMLElement>();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.25],
      }
    );

    const syncObservedSections = () => {
      for (const el of Array.from(observed)) {
        if (!el.isConnected) {
          intersectionObserver.unobserve(el);
          observed.delete(el);
        }
      }

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observed.add(el);
          intersectionObserver.observe(el);
        }
      }
    };

    syncObservedSections();

    const mainEl = document.getElementById("main-content") ?? document.body;
    const mutationObserver = new MutationObserver(syncObservedSections);
    mutationObserver.observe(mainEl, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      intersectionObserver.disconnect();
      observed.clear();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleSectionNavigate = (
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    href: string,
    fromMobileDrawer: boolean
  ) => {
    e.preventDefault();
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = null;
    }

    if (fromMobileDrawer) {
      setMobileMenuOpen(false);
    }

    const performScroll = () => {
      if (sectionId === "top") {
        window.scrollTo({
          top: 0,
          behavior: shouldReduceMotion ? "auto" : "smooth",
        });
        window.history.replaceState(null, "", href);
        return;
      }

      const target = document.getElementById(sectionId);
      if (!target) return;

      const headerOffset = 72;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
      setActiveSection(sectionId);
      window.history.replaceState(null, "", href);
    };

    if (fromMobileDrawer) {
      // Wait for mobile drawer collapse animation before computing target Y
      scrollTimerRef.current = window.setTimeout(performScroll, 230);
    } else {
      performScroll();
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled
        ? "border-b border-zinc-200/80 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#09090b]/80"
        : "border-b border-transparent bg-transparent"
        }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="#top"
          onClick={(e) => handleSectionNavigate(e, "top", "#top", mobileMenuOpen)}
          className="group flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          aria-label={`${portfolioConfig.hero.name} - Back to top`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300/80 bg-zinc-100 font-mono text-xs font-semibold text-zinc-900 transition-colors group-hover:border-violet-500/60 dark:border-white/15 dark:bg-white/5 dark:text-zinc-100 dark:group-hover:border-cyan-400/50">
            PT
          </span>
          <span className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {portfolioConfig.hero.name}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {portfolioConfig.nav.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <li key={item.sectionId}>
                <a
                  href={item.href}
                  onClick={(e) =>
                    handleSectionNavigate(e, item.sectionId, item.href, false)
                  }
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${isActive
                    ? "text-zinc-950 dark:text-white"
                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                    }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg bg-zinc-200/75 dark:bg-white/10"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "light"
                ? "Switch to dark theme"
                : "Switch to light theme"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-white/20 dark:hover:bg-white/10"
          >
            {mounted && theme === "light" ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={portfolioConfig.hero.resumePath}
            download={portfolioConfig.hero.resumeFileName}
            className="hidden items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/15 dark:bg-white/10 dark:text-zinc-100 dark:hover:bg-white/15 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-zinc-200 bg-white/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#111116]/95 md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {portfolioConfig.nav.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <a
                    key={item.sectionId}
                    href={item.href}
                    onClick={(e) =>
                      handleSectionNavigate(e, item.sectionId, item.href, true)
                    }
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
                      ? "bg-violet-500/10 text-violet-700 dark:bg-white/10 dark:text-cyan-400"
                      : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/5"
                      }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={portfolioConfig.hero.resumePath}
                download={portfolioConfig.hero.resumeFileName}
                onClick={handleNavClick}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white dark:bg-violet-600"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Scroll progress bar */}
      {!shouldReduceMotion ? (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-violet-500 via-cyan-400 to-violet-500"
        />
      ) : null}
    </header>
  );
}
