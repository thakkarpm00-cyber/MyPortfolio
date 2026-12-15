"use client";

import { useState, useTransition } from "react";
import { motion, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import { CheckCircle2, ExternalLink, Layers } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { Tilt3D } from "@/components/ui/Tilt3D";
import {
  RevealSection,
  SectionHeading,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import type { ProjectItem } from "@/types/portfolio";

// Shared loader enables preloading on hover/focus and code-splitting on interaction
const loadArchitectureModal = () => import("./ProjectArchitectureModal");
const ProjectArchitectureModal = dynamic(loadArchitectureModal);

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [isPending, startTransition] = useTransition();

  const handleOpenModal = (project: ProjectItem) => {
    startTransition(() => {
      setSelectedProject(project);
    });
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-zinc-200/70 bg-[var(--bg-band)] py-20 dark:border-white/10 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Featured Projects"
            title="Real-world platforms built for scale and clarity."
            description="Production-oriented applications spanning event administration, multi-role healthcare coordination, and accreditation management workflows."
          />
        </RevealSection>

        <StaggerContainer className="mt-12 space-y-8">
          {portfolioConfig.projects.map((project, index) => (
            <StaggerItem key={project.id}>
              <motion.article
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-colors duration-300 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/5 dark:border-white/10 dark:bg-[#111116] dark:hover:border-cyan-400/35"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  {/* Visual Preview */}
                  <div
                    className={`group/preview relative flex min-w-0 items-center justify-center border-b border-zinc-200/80 bg-zinc-950 p-3 sm:p-6 lg:col-span-6 lg:border-b-0 ${
                      index % 2 === 1
                        ? "lg:order-2 lg:border-l"
                        : "lg:border-r"
                    } dark:border-white/10`}
                  >
                    <Tilt3D
                      maxTilt={7}
                      glare
                      className="w-full rounded-xl"
                    >
                      <div className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#08080b] shadow-xl">
                        <Image
                          src={project.screenshot}
                          alt={project.screenshotAlt}
                          width={1200}
                          height={750}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          loading="lazy"
                          unoptimized={project.screenshot.endsWith(".svg")}
                          className="h-auto w-full object-contain transition-transform duration-500 ease-out group-hover/preview:scale-105"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-violet-500/10 via-transparent to-cyan-400/10 opacity-0 transition-opacity duration-300 group-hover/preview:opacity-100"
                        />
                      </div>
                    </Tilt3D>
                  </div>

                  {/* Project Details */}
                  <div
                    className={`flex min-w-0 flex-col justify-between p-5 sm:p-8 lg:col-span-6 ${
                      index % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-medium text-violet-600 dark:text-cyan-400">
                          0{index + 1} / {project.subtitle}
                        </span>
                        <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                        {project.description}
                      </p>

                      {/* Key Features */}
                      <div className="mt-5">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
                          Implemented Capabilities
                        </h4>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {project.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-sm"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-cyan-400"
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Badges */}
                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links & On-Intent Dynamic Modal Trigger */}
                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-5 dark:border-white/10">
                      {project.demoUrl ? (
                        <motion.a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                          aria-label={`${project.title} live site`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:bg-violet-600 dark:hover:bg-violet-500"
                        >
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          </span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Site</span>
                        </motion.a>
                      ) : null}

                      <motion.button
                        type="button"
                        disabled={isPending}
                        whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                        onMouseEnter={() => {
                          void loadArchitectureModal();
                        }}
                        onFocus={() => {
                          void loadArchitectureModal();
                        }}
                        onClick={() => handleOpenModal(project)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:opacity-70 ${
                          project.demoUrl
                            ? "border border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 dark:hover:border-white/25 dark:hover:bg-white/10"
                            : "bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-violet-600 dark:hover:bg-violet-500"
                        }`}
                      >
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {isPending ? "Loading..." : "Architecture Overview"}
                        </span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {selectedProject ? (
        <ProjectArchitectureModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      ) : null}
    </section>
  );
}
