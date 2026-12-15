"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Calendar, Check, MapPin } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import {
  calculateExperienceDuration,
  formatMonthYear,
} from "@/lib/experience";
import { RevealSection, SectionHeading } from "@/components/ui/MotionPrimitives";

const noopSubscribe = () => () => { };

export function ExperienceSection() {
  const shouldReduceMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-zinc-200/70 py-20 dark:border-white/10 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Professional Experience"
            title="Where I've contributed in production."
            description="Delivering full-stack web features, RESTful integrations, and database-backed business workflows in collaborative engineering teams."
          />
        </RevealSection>

          <div className="relative mt-12 pl-5 sm:pl-10">
            {/* Vertical timeline line */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-2 left-2 top-2 w-px origin-top bg-gradient-to-b from-violet-500/75 via-cyan-400/50 to-transparent sm:left-4"
            />

            <div className="space-y-8">
              {portfolioConfig.experience.map((item) => {
                const startLabel = formatMonthYear(item.joiningDate);
                const endLabel = item.endDate
                  ? formatMonthYear(item.endDate)
                  : "Present";
                const dynamicDuration = isClient
                  ? calculateExperienceDuration(
                    item.joiningDate,
                    item.endDate,
                    new Date()
                  )
                  : null;

                return (
                    <RevealSection key={item.id} className="relative min-w-0">
                      {/* Timeline node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[18px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-violet-500 bg-white dark:border-cyan-400 dark:bg-[#09090b] sm:-left-[32px]"
                      >
                        {!item.endDate ? (
                          <span className="absolute inline-flex h-4 w-4 animate-ping rounded-full bg-violet-400/50 dark:bg-cyan-400/40" />
                        ) : null}
                        <span className="relative h-1.5 w-1.5 rounded-full bg-violet-500 dark:bg-cyan-400" />
                      </span>

                        <article className="rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-xs transition-colors hover:border-violet-500/35 dark:border-white/10 dark:bg-[#111116] dark:hover:border-cyan-400/35 sm:p-8">
                          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200/80 pb-6 dark:border-white/10 md:flex-row md:items-start">
                            <div>
                              <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-700 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
                                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{item.employmentType}</span>
                              </div>
                              <h3 className="mt-3 text-xl font-semibold text-zinc-950 dark:text-white sm:text-2xl">
                                {item.position}
                              </h3>
                              <p className="mt-1 text-base font-medium text-violet-600 dark:text-cyan-400">
                                {item.company}
                              </p>
                            </div>

                            <div className="flex flex-col gap-2 text-sm text-zinc-600 dark:text-zinc-400 md:items-end">
                                <div className="inline-flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
                                  <Calendar className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                                  <span>
                                    {startLabel} – {endLabel}
                                  </span>
                                  {dynamicDuration ? (
                                    <span className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-800 dark:border-white/10 dark:bg-white/10 dark:text-zinc-200">
                                      {dynamicDuration}
                                    </span>
                                  ) : null}
                                </div>

                                <div className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{item.location}</span>
                                </div>
                              </div>
                            </div>

                            <div className="mt-6">
                              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                Key Responsibilities
                              </h4>
                              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                {item.responsibilities.map((resp, idx) => (
                                  <motion.li
                                    key={resp}
                                    initial={
                                      shouldReduceMotion
                                        ? false
                                        : { opacity: 0, x: -8 }
                                    }
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                      duration: 0.3,
                                      delay: idx * 0.04,
                                      ease: "easeOut",
                                    }}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                                  >
                                    <Check
                                      className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-cyan-400"
                                      aria-hidden="true"
                                    />
                                    <span>{resp}</span>
                                  </motion.li>
                                ))}
                              </ul>
                            </div>

                            <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-200/70 pt-5 dark:border-white/10">
                              {item.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                        </article>
                    </RevealSection>
                    );
            })}
                  </div>
        </div>
          </div>
        </section>
        );
}
