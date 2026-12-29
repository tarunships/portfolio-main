export type ProjectCategory = "All" | "AI Agents" | "Full-Stack" | "Systems";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  role: string;
  year: string;
  summary: string;
  details: string;
  stack: string[];
  liveUrl: string;
  sourceUrl: string;
  /** Optional real screenshot path (e.g. "/images/projects/agent.png") */
  imageSrc?: string;
  accentTone: "stone" | "charcoal" | "mist" | "slate";
}

export interface CapabilityGroup {
  title: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  highlights: string[];
}

export const siteConfig = {
  brandLabel: "Tarunships",
  fullName: "Tarun Khadiya",
  primaryTitle: "AI Solutions Engineer",
  secondaryTitle: "Software Engineer",
  roleLines: ["Hey, I'm Tarun.", "I build AI products."] as const,
  heroBio:
    "AI Solutions Engineer combining software engineering and artificial intelligence to build useful, intelligent, and scalable products.",
  marqueeText: "AI Solutions Engineer & Developer",
  tagline: "Building intelligent systems. Engineering practical solutions.",
  motto: "Think beyond code. Build beyond ideas.",
  location: "Rajasthan, India",
  timezone: "Asia/Kolkata",
  domain: "tarunkhadiya.site",
  /** Add your professional email here (e.g. "you@tarunkhadiya.site") */
  email: "devbytarun@gmail.com",
  availability: "Open to internships and full-time roles",
  portraitSrc: "/images/portrait.webp?v=2",
  portraitAlt: "Studio portrait of Tarun Khadiya",
  dockAvatarSrc: "/images/dock-avatar.jpg",
  dockVideoSrc: "/videos/dock-avatar.mp4?v=4",
  /** Set a real form backend URL (e.g. Formspree or a Resend API route) to enable submissions */
  contactEndpoint: "",
  /** Add your real profile URLs here */
  socials: {
    github: "https://github.com/tarunships",
    linkedin: "https://www.linkedin.com/in/tarunkhadiya",
    x: "https://x.com/devbytarun",
  },
};

export const aboutContent = {
  statement: "Building intelligent systems. Engineering practical solutions.",
  paragraphs: [
    "I'm Tarun Khadiya, an AI Solutions Engineer passionate about combining software engineering and artificial intelligence to build useful, intelligent, and scalable products.",
    "From designing backend architectures and integrating LLMs to building agentic workflows and complete applications, I enjoy working across the entire development lifecycle.",
  ],
  philosophy:
    "I value understanding over abstraction, engineering over shortcuts, and practical solutions over unnecessary complexity.",
};

/** Featured projects followed by sample slots for future work. */
export const projects: ProjectItem[] = [
  {
    id: "flint",
    title: "Flint",
    category: "Systems",
    role: "Feature Flag & Release Platform",
    year: "Live",
    summary:
      "Toggle features per environment, ramp rollouts to deterministic user cohorts, and halt broken releases in one click without redeploying.",
    details:
      "Flint is a feature flag and progressive delivery platform built for controlled releases. It supports multi-environment flags, SHA-256 deterministic rollout rings, API keys, audit logs, and live production coverage tracking.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "REST APIs"],
    liveUrl: "https://devflint.vercel.app",
    sourceUrl: "https://github.com/tarunships/Flint",
    imageSrc: "/images/projects/flint-grid-cover.png",
    accentTone: "charcoal",
  },
  {
    id: "clause",
    title: "Clause",
    category: "Full-Stack",
    role: "Evidence-first Contract Review",
    year: "Live",
    summary:
      "Turn dense contracts into a clear review workspace with cited findings, key questions, and document-grounded Q&A.",
    details:
      "Clause helps people understand offer letters, NDAs, and agreements before signing. It extracts page-level PDF text, generates a structured review of provisions and concerns, validates supporting quotes against source pages, and lets readers ask questions grounded in the document.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Gemini"],
    liveUrl: "https://clause-bice.vercel.app",
    sourceUrl: "https://github.com/tarunships/Clause",
    imageSrc: "/images/projects/clause.webp",
    accentTone: "slate",
  },
  {
    id: "halo",
    title: "HALO",
    category: "AI Agents",
    role: "Desktop AI Assistant",
    year: "Building",
    summary: "Building a desktop AI assistant that turns everyday requests into guided actions, with a compact activity pill and a dedicated AI cursor.",
    details:
      "HALO is currently being built. The concept brings multi-step desktop tasks into a small floating activity pill, with a beaver mascot and a separate pixel-style AI cursor that shows where the assistant is acting. Live access and source links are not available yet.",
    stack: ["Python", "FastAPI", "React", "TypeScript", "Ollama", "SQLite", "Faster-Whisper", "Silero VAD"],
    liveUrl: "",
    sourceUrl: "",
    imageSrc: "/images/projects/halo.png",
    accentTone: "mist",
  },
  {
    id: "developer-tool-slot",
    title: "Developer Automation Tool",
    category: "Systems",
    role: "System Design & Tooling",
    year: "Slot",
    summary: "Sample slot for a practical CLI, API service, or developer-focused automation system.",
    details:
      "Replace this entry in src/data/portfolio.ts with your real backend service, open-source package, or CI/CD automation tool.",
    stack: ["Docker", "CI/CD", "REST APIs", "Git"],
    liveUrl: "",
    sourceUrl: "",
    accentTone: "stone",
  },
];

export const featuredProjects = projects.slice(0, 3);

export const capabilities: CapabilityGroup[] = [
  {
    title: "Backend",
    description:
      "Building reliable APIs, async workers, and relational database architectures.",
    items: ["Python", "FastAPI", "PostgreSQL", "Redis", "Celery", "SQLAlchemy"],
  },
  {
    title: "Frontend",
    description:
      "Crafting fast, responsive web interfaces with strict TypeScript and modern React.",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "AI",
    description:
      "Engineering agentic workflows, LLM integrations, and grounded vector retrieval.",
    items: ["LangGraph", "OpenAI", "Gemini", "pgvector / RAG"],
  },
  {
    title: "Tools & Deployment",
    description:
      "Containerizing, versioning, and shipping services reliably on Linux and cloud platforms.",
    items: ["Docker", "Git", "GitHub", "Vercel", "AWS basics", "Linux"],
  },
  {
    title: "Core Concepts",
    description:
      "Strong computer science fundamentals behind every system I design and ship.",
    items: [
      "DSA",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "REST APIs",
      "System Design basics",
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    period: "July 2026 - Nov 2026",
    role: "Front-End AI Engineering Intern",
    organization: "Flyrank Corp.",
    highlights: [
      "Engineered performant, responsive web interfaces tailored for AI-driven customer workflows.",
      "Integrated backend APIs and state management pipelines to deliver real-time AI responses and low-latency interaction.",
    ],
  },
  {
    period: "2024 - 2025",
    role: "2× Hackathon Finalist",
    organization: "Hackathons & Competitions",
    highlights: [
      "Spearheaded rapid product prototyping and full-stack implementation under intense 24-36 hour deadlines.",
      "Collaborated closely across cross-functional sprint teams, presenting functional web MVPs to industry juries.",
    ],
  },
];

export const education = {
  role: "Bachelor of Computer Applications (BCA)",
  organization: "RIET Jaipur - Rajasthan Technical University",
  note: "Building a grounded foundation in software engineering, system architecture, databases, and applied computing.",
};

export const currentInterests = [
  "Building intelligent AI agents",
  "Exploring modern AI architectures",
  "Developing developer-focused tools",
  "Contributing to open-source software",
  "Exploring emerging technologies",
  "Turning complex ideas into working products",
];
