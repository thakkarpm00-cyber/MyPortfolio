"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  Download,
  Layers,
  Mail,
  MapPin,
  Server,
  Terminal,
} from "lucide-react";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { portfolioConfig } from "@/config/portfolio";
import { Tilt3D } from "@/components/ui/Tilt3D";

type StackLayerKey = "frontend" | "backend" | "database";

const STACK_LAYERS: Record<
  StackLayerKey,
  {
    label: string;
    file: string;
    code: string[];
    badges: string[];
  }
> = {
  frontend: {
    label: "Frontend",
    file: "src/app/dashboard/page.tsx",
    code: [
      "export default async function Workspace() {",
      "  const session = await requireAuth();",
      "  return <RoleDashboard role={session.role} />;",
      "}",
    ],
    badges: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  backend: {
    label: "REST API",
    file: "src/routes/events.controller.ts",
    code: [
      "router.post('/events', authorize('ADMIN'),",
      "  validate(CreateEventSchema),",
      "  async (req, res) => res.status(201).json(await createEvent(req.body))",
      ");",
    ],
    badges: ["Node.js", "Express.js", "RBAC", "Swagger"],
  },
  database: {
    label: "Data Layer",
    file: "prisma/schema.prisma",
    code: [
      "model Appointment {",
      "  id       String   @id @default(cuid())",
      "  doctor   Doctor   @relation(fields: [doctorId], references: [id])",
      "  status   Status   @default(SCHEDULED)",
      "}",
    ],
    badges: ["Prisma ORM", "PostgreSQL", "MongoDB", "MySQL"],
  },
};

export function HeroSection() {
  const { hero, social } = portfolioConfig;
  const shouldReduceMotion = useReducedMotion();
  const [activeLayer, setActiveLayer] = useState<StackLayerKey>("frontend");
  const currentLayer = STACK_LAYERS[activeLayer];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200/70 pb-20 pt-14 dark:border-white/10 sm:pb-28 sm:pt-20"
    >
      {/* Subtle architectural grid & dual-phase atmospheric glow */}
      <div
        aria-hidden="true"
        className="subtle-grid-bg pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center overflow-hidden"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                scale: [1, 1.06, 1],
                x: [0, 18, 0],
                opacity: [0.7, 1, 0.7],
              }
          }
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-[420px] w-[780px] rounded-full bg-gradient-to-tr from-violet-500/20 via-cyan-500/12 to-fuchsia-500/12 blur-3xl dark:from-violet-500/24 dark:via-cyan-500/14 dark:to-transparent"
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                scale: [1.04, 0.96, 1.04],
                x: [0, -24, 0],
                opacity: [0.45, 0.8, 0.45],
              }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-10 top-12 h-[260px] w-[360px] rounded-full bg-cyan-400/12 blur-3xl dark:bg-cyan-400/14"
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Content Column */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.07 },
            },
          }}
          className="min-w-0 lg:col-span-7"
        >
          {/* Availability + Location Pill */}
          <motion.div
            variants={
              shouldReduceMotion
                ? undefined
                : {
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  },
                }
            }
            className="mb-6 flex flex-wrap items-center gap-2.5 sm:gap-3"
          >
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3 py-1.5 text-xs font-medium leading-snug text-zinc-700 shadow-xs backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 sm:px-3.5">
              <span className="relative flex h-2 w-2 shrink-0">
                {hero.availability.isAvailable ? (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                ) : null}
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${hero.availability.isAvailable
                    ? "bg-emerald-500"
                    : "bg-zinc-400"
                    }`}
                />
              </span>
              <span>{hero.availability.label}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{hero.availability.location}</span>
            </span>
          </motion.div>

          <motion.p
            variants={
              shouldReduceMotion
                ? undefined
                : {
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  },
                }
            }
            className="break-words font-mono text-xs font-medium tracking-wide text-violet-600 dark:text-cyan-400 sm:text-sm"
          >
            {hero.name} · {hero.role}
          </motion.p>

          <motion.h1
            variants={
              shouldReduceMotion
                ? undefined
                : {
                  hidden: { opacity: 0, y: 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  },
                }
            }
            className="mt-3 text-[1.95rem] font-semibold leading-[1.15] tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            variants={
              shouldReduceMotion
                ? undefined
                : {
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  },
                }
            }
            className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
          >
            {hero.description}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            variants={
              shouldReduceMotion
                ? undefined
                : {
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  },
                }
            }
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              href="#projects"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:bg-violet-600 dark:hover:bg-violet-500"
            >
              <span>{hero.cta.projectsLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.a>

            <motion.a
              href={hero.resumePath}
              download={hero.resumeFileName}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/15 dark:bg-white/5 dark:text-zinc-100 dark:hover:border-white/25 dark:hover:bg-white/10"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{hero.cta.resumeLabel}</span>
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{hero.cta.contactLabel}</span>
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={
              shouldReduceMotion
                ? undefined
                : {
                  hidden: { opacity: 0, y: 10 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  },
                }
            }
            className="mt-8 flex items-center gap-5 border-t border-zinc-200/80 pt-6 dark:border-white/10"
          >
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
              Connect
            </span>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Piyush Thakkar on LinkedIn"
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Interactive Developer Visual */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-5"
        >
            <Tilt3D maxTilt={8} glare className="rounded-2xl">
              <div
                style={
                  shouldReduceMotion
                    ? undefined
                    : { transformStyle: "preserve-3d" }
                }
                className="relative max-w-full rounded-2xl border border-zinc-200 bg-white/90 p-4 shadow-xl shadow-zinc-950/5 backdrop-blur-md dark:border-white/10 dark:bg-[#111116]/95 dark:shadow-black/50 sm:p-5"
              >
                {/* Terminal Window Header */}
                <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3.5 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                    <span className="ml-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      architecture.ts
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-violet-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-violet-700 dark:bg-cyan-400/10 dark:text-cyan-400">
                    <Terminal className="h-3 w-3" aria-hidden="true" />
                    <span>Full-Stack</span>
                  </span>
                </div>

                {/* Interactive Layer Switcher */}
                <div
                  role="tablist"
                  aria-label="Architecture Stack Layers"
                  className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl bg-zinc-100 p-1 dark:bg-white/5"
                >
                  {(
                    [
                      { key: "frontend", icon: Layers, label: "Frontend" },
                      { key: "backend", icon: Server, label: "REST API" },
                      { key: "database", icon: Database, label: "Database" },
                    ] as const
                  ).map(({ key, icon: Icon, label }) => {
                    const selected = activeLayer === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveLayer(key)}
                        className={`relative z-10 inline-flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium transition-colors sm:gap-1.5 sm:px-2.5 sm:text-xs ${selected
                          ? "text-zinc-950 dark:text-white"
                          : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                          }`}
                      >
                        {selected ? (
                          <motion.span
                            layoutId="hero-stack-tab"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-0 -z-10 rounded-lg bg-white shadow-xs dark:bg-[#1b1b24]"
                          />
                        ) : null}
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Code Preview Block */}
                  <div
                    style={
                      shouldReduceMotion
                        ? undefined
                        : { transform: "translateZ(24px)" }
                    }
                    className="mt-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-zinc-950 p-4 text-left shadow-lg dark:border-white/10 dark:bg-[#08080b]"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeLayer}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                      >
                        <div className="mb-2.5 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                          <span>{currentLayer.file}</span>
                          <span className="text-emerald-400">type-checked</span>
                        </div>
                        <pre className="max-w-full overflow-x-auto font-mono text-[11px] leading-5 text-zinc-200 sm:text-xs sm:leading-6">
                          <code>
                            {currentLayer.code.map((line, index) => (
                              <motion.span
                                key={`${activeLayer}-${index}`}
                                initial={
                                  shouldReduceMotion
                                    ? false
                                    : { opacity: 0, x: -6 }
                                }
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: 0.2,
                                  delay: index * 0.045,
                                  ease: "easeOut",
                                }}
                                className="block"
                              >
                                <span className="mr-3 select-none text-zinc-600">
                                  {index + 1}
                                </span>
                                {line}
                              </motion.span>
                            ))}
                          </code>
                        </pre>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Active Layer Capabilities */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeLayer}
                      style={
                        shouldReduceMotion
                          ? undefined
                          : { transform: "translateZ(16px)" }
                      }
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="mt-4 flex flex-wrap gap-1.5"
                    >
                      {currentLayer.badges.map((badge, index) => (
                        <motion.span
                          key={`${activeLayer}-${badge}`}
                          initial={
                            shouldReduceMotion
                              ? false
                              : { opacity: 0, scale: 0.92 }
                          }
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.2,
                            delay: index * 0.04,
                            ease: "easeOut",
                          }}
                          className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                        >
                          <CheckCircle2
                            className="h-3 w-3 text-violet-600 dark:text-cyan-400"
                            aria-hidden="true"
                          />
                          {badge}
                        </motion.span>
                      ))}
                    </motion.div>
                  </AnimatePresence>
              </div>
            </Tilt3D>
          </motion.div>
      </div>
    </section>
  );
}
