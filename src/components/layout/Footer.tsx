import Link from "next/link";
import { Inbox, Mail } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { portfolioConfig } from "@/config/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 bg-[var(--bg-band)] dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-300 bg-white font-mono text-xs font-semibold text-zinc-900 dark:border-white/15 dark:bg-white/5 dark:text-zinc-100">
              PT
            </span>
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {portfolioConfig.hero.name}
            </span>
            <span className="text-xs text-zinc-400">·</span>
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              {portfolioConfig.hero.role}
            </span>
          </div>

        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={portfolioConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${portfolioConfig.social.email}`}
            aria-label="Send Email"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email</span>
          </a>

        </div>
      </div>
    </footer>
  );
}
