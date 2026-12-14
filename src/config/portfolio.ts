import type { PortfolioConfig } from "@/types/portfolio";

/**
 * Centralized portfolio configuration.
 * Update personal details, links, joining dates, resume path, and projects here.
 */
export const portfolioConfig: PortfolioConfig = {
  seo: {
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL || "https://piyushthakkar.vercel.app",
    title: "Piyush Thakkar | Associate Software Developer",
    description:
      "Personal developer portfolio of Piyush Thakkar, an Associate Software Developer building scalable full-stack web applications with Next.js, React, TypeScript, Node.js, and PostgreSQL.",
    keywords: [
      "Piyush Thakkar",
      "Associate Software Developer",
      "Full Stack Developer",
      "Next.js Developer",
      "React Developer",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Ahmedabad",
      "Tridhya Tech",
    ],
    author: "Piyush Thakkar",
  },
  nav: [
    { label: "About", href: "#about", sectionId: "about" },
    { label: "Skills", href: "#skills", sectionId: "skills" },
    { label: "Experience", href: "#experience", sectionId: "experience" },
    { label: "Projects", href: "#projects", sectionId: "projects" },
    { label: "Education", href: "#education", sectionId: "education" },
    { label: "Contact", href: "#contact", sectionId: "contact" },
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/piyush-thakkar-b23110222/",
    email: "pmthakkar177@gmail.com",
  },
  hero: {
    name: "Piyush Thakkar",
    role: "Associate Software Developer",
    headline:
      "Building Scalable Web Applications & Meaningful Digital Experiences.",
    description:
      "I am a software developer passionate about building modern, scalable, and user-focused web applications. I work with JavaScript technologies and enjoy developing complete solutions from frontend interfaces to backend APIs.",
    resumePath: "/resume/Piyush_Thakkar_Resume.pdf",
    resumeFileName: "Piyush_Thakkar_Resume.pdf",
    availability: {
      isAvailable: true,
      label: "Open to Software Developer Opportunities",
      location: "Ahmedabad, Gujarat",
    },
    cta: {
      projectsLabel: "View My Projects",
      resumeLabel: "Download Resume",
      contactLabel: "Contact Me",
    },
  },
  about: {
    eyebrow: "About Me",
    title: "Engineering reliable web software from interface to database.",
    summary: [
      "I am an Associate Software Developer with 1–2 years of professional experience delivering production web applications across event management, healthcare, and accreditation management domains.",
      "My work spans the full stack—crafting clean, responsive interfaces with React and Next.js while designing REST APIs, relational and document schemas, and role-based authentication systems on the backend.",
      "I care deeply about readable TypeScript, maintainable component architecture, and continuously sharpening my engineering fundamentals.",
    ],
    highlights: [
      {
        title: "Full-Stack Web Development",
        description:
          "Delivering cohesive end-to-end features spanning browser UI, server routes, and data persistence.",
        icon: "layers",
      },
      {
        title: "Responsive User Interfaces",
        description:
          "Building accessible, adaptive layouts and reusable component systems with React, Next.js, and Tailwind CSS.",
        icon: "layout",
      },
      {
        title: "Backend API Development",
        description:
          "Structuring clean REST endpoints, validation layers, and business workflows in Node.js and Express.js.",
        icon: "server",
      },
      {
        title: "Database Design & Integration",
        description:
          "Modeling schemas, queries, and migrations using PostgreSQL, MySQL, MongoDB, and Prisma ORM.",
        icon: "database",
      },
      {
        title: "Authentication & Authorization",
        description:
          "Implementing secure session flows, protected routes, and role-based access control across multi-role apps.",
        icon: "shield",
      },
      {
        title: "Real-World Application Delivery",
        description:
          "Translating business requirements into maintainable features, debugging issues, and collaborating in agile teams.",
        icon: "rocket",
      },
      {
        title: "Continuous Engineering Growth",
        description:
          "Actively advancing in system design, algorithms, backend architecture, and modern web tooling.",
        icon: "sparkles",
      },
    ],
  },
  skills: [
    {
      id: "frontend",
      title: "Frontend",
      subtitle: "Component architecture, responsive UI & interactive states",
      icon: "code",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React.js",
        "Next.js",
        "Tailwind CSS",
      ],
    },
    {
      id: "backend",
      title: "Backend",
      subtitle: "RESTful services, business logic & ORM modeling",
      icon: "server",
      skills: ["Node.js", "Express.js", "REST APIs", "Prisma ORM"],
    },
    {
      id: "database",
      title: "Database",
      subtitle: "Relational & document storage design",
      icon: "database",
      skills: ["MongoDB", "PostgreSQL", "MySQL"],
    },
    {
      id: "tools",
      title: "Tools",
      subtitle: "Version control, API documentation & containers",
      icon: "wrench",
      skills: ["Git", "GitHub", "Postman", "Swagger", "Docker", "VS Code"],
    },
  ],
  experience: [
    {
      id: "tridhya-tech-associate",
      position: "Associate Software Developer",
      company: "Tridhya Tech",
      location: "Ahmedabad, Gujarat",
      employmentType: "Full-time",
      // Joining date for Associate Software Developer role (YYYY-MM-DD)
      joiningDate: "2026-01-01",
      endDate: null,
      responsibilities: [
        "Develop full-stack applications using Next.js, React.js, TypeScript, Node.js, Express.js, PostgreSQL, and Prisma.",
        "Build REST APIs, authentication, authorization, middleware, and role-based access control.",
        "Develop Admin/Super Admin dashboards and modules for event, user, moderation, analytics, and platform management.",
        "Design relational database models, migrations, and queries using PostgreSQL & Prisma.",
        "Work with Swagger, Docker, Git/GitHub, GitLab, and API testing/debugging.",
        "Troubleshoot production issues involving APIs, databases, authentication, CORS, uploads, and deployment.",
      ],
      technologies: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Node.js",
        "Express.js",
        "Prisma ORM",
        "PostgreSQL",
        "Docker",
      ],
    },
    {
      id: "tridhya-tech-internship",
      position: "Software Developer Intern",
      company: "Tridhya Tech",
      location: "Ahmedabad, Gujarat",
      employmentType: "Internship",
      joiningDate: "2025-07-01",
      endDate: "2025-12-31",
      responsibilities: [
        "Developed and maintained web application features using JavaScript, React.js, and Node.js.",
        "Integrated REST APIs with frontend components to fetch, process, and display dynamic data.",
        "Created reusable React components to improve code maintainability and consistency across modules.",
        "Implemented state management for application data, user interactions, and dynamic UI updates.",
        "Developed responsive user interfaces using HTML, CSS, JavaScript, and React.js across screen sizes.",
      ],
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "React.js",
        "Node.js",
        "REST APIs",
      ],
    },
  ],
  projects: [
    {
      id: "gaytherings",
      title: "Gaytherings",
      subtitle: "Event Management Platform",
      category: "Full-Stack Web Platform",
      description:
        "A web-based event management platform with super-admin functionality, enabling centralized event operations and role-scoped administration.",
      features: [
        "Event management and administration.",
        "Authentication and role-based access control.",
        "Backend API development.",
        "Database integration.",
        "Admin dashboard and management workflows.",
      ],
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Express.js",
        "Prisma",
        "PostgreSQL",
      ],
      screenshot: "/images/projects/gaytherings.jpg",
      screenshotAlt:
        "Gaytherings Event Management Platform live web application screenshot",
      demoUrl: "https://gaytherings.com",
      architectureSummary:
        "Built with a Next.js and TypeScript frontend paired with an Express.js REST API layer and PostgreSQL managed via Prisma ORM, enforcing role-based permissions across super-admin and event workflows.",
    },
    {
      id: "e-hospital",
      title: "E-Hospital",
      subtitle: "Healthcare Management Platform",
      category: "Multi-Role Healthcare System",
      description:
        "A healthcare management platform designed to connect doctors, hospitals, laboratories, and patients within a unified digital workflow.",
      features: [
        "Doctor administration.",
        "Hospital and clinic management.",
        "Laboratory management.",
        "Appointment management.",
        "Role-based dashboards.",
        "API integration.",
      ],
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Prisma",
      ],
      screenshot: "/images/projects/e-hospital.png",
      screenshotAlt:
        "E-Hospital Healthcare Management Platform doctor availability dashboard screenshot",
      demoUrl: "https://ehospital.devhostserver.com",
      architectureSummary:
        "Structured around isolated role-based dashboards for doctors, clinics, laboratories, and patients, backed by relational PostgreSQL models through Prisma and typed API contracts.",
    },
    {
      id: "badgesix",
      title: "BadgeSix",
      subtitle: "Accreditation Management Platform",
      category: "Web Application · Accreditation Management",
      description:
        "Accreditation management platform for managing accreditation manuals, policies, compliance requirements, and supporting documentation.",
      features: [
        "Developed backend APIs using NestJS and TypeScript.",
        "Worked with MongoDB and Mongoose for application data management.",
        "Implemented authentication and role-based access control.",
        "Worked on accreditation, policies, proof of compliance, and notification modules.",
      ],
      technologies: [
        "NestJS",
        "TypeScript",
        "MongoDB",
        "Mongoose",
        "REST APIs",
        "RBAC",
      ],
      screenshot: "/images/projects/badgesix.jpg",
      screenshotAlt:
        "BadgeSix Accreditation Management Platform accreditation module screenshot",
      demoUrl: "",
      architectureSummary:
        "Built modular NestJS and TypeScript backend APIs backed by MongoDB and Mongoose, implementing authentication, role-based access control, and workflows across accreditation manuals, policies, proof of compliance, and notifications.",
    },
  ],
  education: [
    {
      id: "bachelors",
      degree: "Bachelor of Engineering",
      field: "Information Technology",
      institution: "Gujarat Technological University",
      location: "Gujarat, India",

      focusAreas: [
        "Software Engineering & Web Technologies",
        "Database Management Systems",
        "Object-Oriented Programming",
        "Data Structures & Algorithms",
      ],
    },
  ],
  continuousLearning: [
    {
      title: "Next.js",
      focus: "App Router patterns, Server Components, caching & performance",
      category: "Frontend & Full-Stack",
    },
    {
      title: "Advanced JavaScript",
      focus: "Asynchronous concurrency, closures, memory model & runtime internals",
      category: "Language Mastery",
    },
    {
      title: "Data Structures & Algorithms",
      focus: "Problem solving, complexity analysis, trees, graphs & dynamic programming",
      category: "CS Fundamentals",
    },
    {
      title: "PostgreSQL & Prisma",
      focus: "Relational indexing, query optimization, transactions & schema design",
      category: "Data Layer",
    },
    {
      title: "System Design",
      focus: "Scalable API architecture, caching strategies & service reliability",
      category: "Architecture",
    },
    {
      title: "Python & FastAPI",
      focus: "Typed async Python APIs, Pydantic validation & backend services",
      category: "Backend Expansion",
    },
  ],
  contact: {
    eyebrow: "Get In Touch",
    headline: "Have a project or opportunity in mind?",
    description:
      "I'm always interested in connecting with developers, recruiters, and teams building meaningful products.",
    emailPlaceholderNote:
      "Replace the email placeholder in src/config/portfolio.ts with your preferred inbox.",
    submitLabel: "Send Message",
  },
};
