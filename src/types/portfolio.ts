export interface AvailabilityStatus {
  isAvailable: boolean;
  label: string;
  location: string;
}

export interface SocialLinks {
  github?: string;
  linkedin: string;
  email: string;
}

export interface HeroConfig {
  name: string;
  role: string;
  headline: string;
  description: string;
  resumePath: string;
  resumeFileName: string;
  availability: AvailabilityStatus;
  cta: {
    projectsLabel: string;
    resumeLabel: string;
    contactLabel: string;
  };
}

export interface AboutHighlight {
  title: string;
  description: string;
  icon:
    | "layers"
    | "layout"
    | "server"
    | "database"
    | "shield"
    | "rocket"
    | "sparkles";
}

export interface AboutConfig {
  eyebrow: string;
  title: string;
  summary: string[];
  highlights: AboutHighlight[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: "code" | "server" | "database" | "wrench";
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  location: string;
  employmentType: string;
  /** ISO date string (YYYY-MM-DD) used to dynamically compute duration. */
  joiningDate: string;
  /** Leave undefined or null for current role. */
  endDate?: string | null;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  screenshot: string;
  screenshotAlt: string;
  githubUrl?: string;
  demoUrl?: string;
  architectureSummary: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period?: string;
  focusAreas: string[];
}

export interface LearningTopic {
  title: string;
  focus: string;
  category: string;
}

export interface ContactConfig {
  eyebrow: string;
  headline: string;
  description: string;
  emailPlaceholderNote: string;
  submitLabel: string;
}

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface SeoConfig {
  siteUrl: string;
  title: string;
  description: string;
  keywords: string[];
  author: string;
}

export interface PortfolioConfig {
  seo: SeoConfig;
  nav: NavItem[];
  social: SocialLinks;
  hero: HeroConfig;
  about: AboutConfig;
  skills: SkillCategory[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  continuousLearning: LearningTopic[];
  contact: ContactConfig;
}
