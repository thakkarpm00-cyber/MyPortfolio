"use client";

import dynamic from "next/dynamic";

function SectionSkeleton({
  id,
  banded = false,
}: {
  id: string;
  banded?: boolean;
}) {
  return (
    <section
      id={id}
      aria-busy="true"
      className={`scroll-mt-20 border-b border-zinc-200/70 py-20 dark:border-white/10 sm:py-24 ${
        banded ? "bg-[var(--bg-band)]" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-6">
          <div className="h-4 w-32 rounded bg-zinc-200 dark:bg-white/10" />
          <div className="h-9 w-80 max-w-full rounded bg-zinc-200 dark:bg-white/10" />
          <div className="grid gap-6 pt-4 md:grid-cols-2">
            <div className="h-44 rounded-2xl bg-zinc-200/80 dark:bg-white/5" />
            <div className="h-44 rounded-2xl bg-zinc-200/80 dark:bg-white/5" />
          </div>
        </div>
      </div>
    </section>
  );
}

const SkillsSection = dynamic(
  () =>
    import("@/components/sections/SkillsSection").then(
      (mod) => mod.SkillsSection
    ),
  { loading: () => <SectionSkeleton id="skills" banded /> }
);

const ExperienceSection = dynamic(
  () =>
    import("@/components/sections/ExperienceSection").then(
      (mod) => mod.ExperienceSection
    ),
  { loading: () => <SectionSkeleton id="experience" /> }
);

const ProjectsSection = dynamic(
  () =>
    import("@/components/sections/ProjectsSection").then(
      (mod) => mod.ProjectsSection
    ),
  { loading: () => <SectionSkeleton id="projects" banded /> }
);

const EducationSection = dynamic(
  () =>
    import("@/components/sections/EducationSection").then(
      (mod) => mod.EducationSection
    ),
  { loading: () => <SectionSkeleton id="education" /> }
);

const ContactSection = dynamic(
  () =>
    import("@/components/sections/ContactSection").then(
      (mod) => mod.ContactSection
    ),
  { loading: () => <SectionSkeleton id="contact" banded /> }
);

export const DynamicBackToTop = dynamic(
  () =>
    import("@/components/ui/BackToTop").then((mod) => mod.BackToTop),
  { ssr: false }
);

export function DynamicBelowFoldSections() {
  return (
    <>
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </>
  );
}
