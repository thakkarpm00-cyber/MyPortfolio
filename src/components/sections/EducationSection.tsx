"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, GraduationCap, Sparkles } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import {
  RevealSection,
  SectionHeading,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export function EducationSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="scroll-mt-20 border-b border-zinc-200/70 py-20 dark:border-white/10 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Education & Learning"
            title="Academic foundation and continuous engineering growth."
            description="Combining formal computer engineering fundamentals with ongoing deliberate practice in modern web architecture, databases, and backend systems."
          />
        </RevealSection>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Education Card(s) */}
          <RevealSection className="min-w-0 lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-white/10 dark:bg-[#111116] sm:p-7">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-600 dark:text-cyan-400">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Education</span>
                </div>

                <div className="mt-5 space-y-6">
                  {portfolioConfig.education.map((edu) => (
                    <div key={edu.id}>
                      <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {edu.field}
                      </p>
                      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                        {edu.institution} · {edu.location}
                      </p>
                      {edu.period ? (
                        <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-500">
                          {edu.period}
                        </p>
                      ) : null}

                      <ul className="mt-4 space-y-2 border-t border-zinc-200/70 pt-4 dark:border-white/10">
                        {edu.focusAreas.map((area) => (
                          <li
                            key={area}
                            className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-violet-500 dark:bg-cyan-400" />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealSection>

          {/* Continuous Learning Grid */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <BookOpen className="h-4 w-4 text-violet-600 dark:text-cyan-400" aria-hidden="true" />
              <span>Continuous Learning Focus</span>
            </div>

            <StaggerContainer className="grid gap-4 sm:grid-cols-2">
              {portfolioConfig.continuousLearning.map((topic) => (
                <StaggerItem key={topic.title}>
                  <motion.div
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="group relative h-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-5 transition-colors duration-200 hover:border-violet-500/40 dark:border-white/10 dark:bg-[#111116] dark:hover:border-cyan-400/35"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-violet-500 to-cyan-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-violet-600 dark:text-cyan-400">
                        {topic.category}
                      </span>
                      <Sparkles
                        className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110 group-hover:text-violet-500 dark:group-hover:text-cyan-400"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-zinc-950 dark:text-white">
                      {topic.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">
                      {topic.focus}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
