"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Database,
  Layers,
  Layout,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import {
  RevealSection,
  SectionHeading,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import type { AboutHighlight } from "@/types/portfolio";

const ICON_MAP: Record<AboutHighlight["icon"], typeof Layers> = {
  layers: Layers,
  layout: Layout,
  server: Server,
  database: Database,
  shield: ShieldCheck,
  rocket: Rocket,
  sparkles: Sparkles,
};

export function AboutSection() {
  const { about } = portfolioConfig;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-zinc-200/70 py-20 dark:border-white/10 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Narrative Left Column */}
          <RevealSection className="min-w-0 lg:col-span-5">
            <SectionHeading eyebrow={about.eyebrow} title={about.title} />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {about.summary.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </RevealSection>

          {/* Engineering Pillars Right Column */}
          <div className="min-w-0 lg:col-span-7">
            <StaggerContainer className="grid gap-4 sm:grid-cols-2">
              {about.highlights.map((item) => {
                const Icon = ICON_MAP[item.icon];
                return (
                  <StaggerItem key={item.title}>
                    <motion.div
                      whileHover={
                        shouldReduceMotion ? undefined : { y: -4 }
                      }
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="group relative h-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-5 transition-colors duration-200 hover:border-violet-500/40 hover:shadow-md dark:border-white/10 dark:bg-[#111116] dark:hover:border-cyan-400/35"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-violet-500 to-cyan-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-violet-600 transition-transform duration-200 group-hover:scale-105 group-hover:border-violet-500/30 group-hover:bg-violet-500/10 dark:border-white/10 dark:bg-white/5 dark:text-cyan-400 dark:group-hover:border-cyan-400/30 dark:group-hover:bg-cyan-400/10">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="mt-3.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {item.description}
                      </p>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
