"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Code2, Database, Server, Wrench } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { Tilt3D } from "@/components/ui/Tilt3D";
import {
  RevealSection,
  SectionHeading,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import type { SkillCategory } from "@/types/portfolio";

const CATEGORY_ICONS: Record<SkillCategory["icon"], typeof Code2> = {
  code: Code2,
  server: Server,
  database: Database,
  wrench: Wrench,
};

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-zinc-200/70 bg-[var(--bg-band)] py-20 dark:border-white/10 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Core technologies and tools I build with."
            description="A practical full-stack toolkit spanning modern frontend frameworks, typed REST backends, relational and document databases, and containerized developer workflows."
          />
        </RevealSection>

        <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2">
          {portfolioConfig.skills.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon];
            return (
              <StaggerItem key={category.id}>
                <Tilt3D maxTilt={5} glare className="h-full rounded-2xl">
                  <article
                    style={
                      shouldReduceMotion
                        ? undefined
                        : { transformStyle: "preserve-3d" }
                    }
                    className="group flex h-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 transition-colors duration-200 hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-500/5 dark:border-white/10 dark:bg-[#111116] dark:hover:border-cyan-400/35"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                            {category.title}
                          </h3>
                          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                            {category.subtitle}
                          </p>
                        </div>
                        <div
                          style={
                            shouldReduceMotion
                              ? undefined
                              : { transform: "translateZ(18px)" }
                          }
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-violet-600 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 group-hover:border-violet-500/30 group-hover:bg-violet-500/10 dark:border-white/10 dark:bg-white/5 dark:text-cyan-400"
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>

                      <ul
                        aria-label={`${category.title} technologies`}
                        style={
                          shouldReduceMotion
                            ? undefined
                            : { transform: "translateZ(12px)" }
                        }
                        className="mt-6 flex flex-wrap gap-2"
                      >
                        {category.skills.map((skill, idx) => (
                          <motion.li
                            key={skill}
                            initial={
                              shouldReduceMotion
                                ? false
                                : { opacity: 0, scale: 0.9 }
                            }
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                              duration: 0.25,
                              delay: idx * 0.04,
                              ease: "easeOut",
                            }}
                            whileHover={
                              shouldReduceMotion
                                ? undefined
                                : { y: -2, scale: 1.04 }
                            }
                            whileTap={
                              shouldReduceMotion ? undefined : { scale: 0.97 }
                            }
                            className="cursor-default rounded-lg border border-zinc-200/90 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-violet-500/40 group-hover:border-zinc-300 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-cyan-400/40 dark:group-hover:border-white/20"
                          >
                            {skill}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Tilt3D>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
