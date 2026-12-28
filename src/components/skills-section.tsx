import type { ReactNode } from "react";
import { AiFillOpenAI } from "react-icons/ai";
import { FaAws } from "react-icons/fa6";
import {
  Bot,
  Database,
  DatabaseZap,
  FileSearch,
  Gauge,
  Search,
  TextSearch,
  ToggleRight,
  Users,
  Workflow,
} from "lucide-react";
import {
  type SimpleIcon,
  siCelery,
  siDocker,
  siFastapi,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siLanggraph,
  siLinux,
  siNextdotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siSqlalchemy,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";
import { PassionUnderline } from "./passion-underline";
import { SkillIcon, SkillsGrid, TiltCard } from "./skills-interactions";
import styles from "./skills-section.module.css";

function brand(icon: SimpleIcon, color = `#${icon.hex}`) {
  return (
    <svg viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

const logos = {
  HTML5: brand(siHtml5),
  JavaScript: brand(siJavascript),
  TypeScript: brand(siTypescript),
  "Next.js": brand(siNextdotjs, "#fff"),
  "Tailwind CSS": brand(siTailwindcss),
  React: brand(siReact),
  Python: brand(siPython, "#559bd3"),
  FastAPI: brand(siFastapi, "#1ac9b6"),
  Celery: brand(siCelery, "#78bd49"),
  SQLAlchemy: brand(siSqlalchemy, "#ee5140"),
  LangGraph: brand(siLanggraph),
  OpenAI: <AiFillOpenAI color="#61cdb2" />,
  Gemini: brand(siGooglegemini, "#a884ff"),
  "AI agents": <Bot color="#df81b0" />,
  "Agent workflows": <Workflow color="#3aa2c6" />,
  Embeddings: <DatabaseZap color="#ab83ee" />,
  pgvector: <Search color="#87c849" />,
  RAG: <TextSearch color="#18d0b2" />,
  Docker: brand(siDocker, "#159dcc"),
  Linux: brand(siLinux),
  "AWS basics": <FaAws color="#ffb343" />,
  GitHub: brand(siGithub, "#fff"),
  Vercel: brand(siVercel, "#fff"),
  "Feature toggles": <ToggleRight color="#ff834e" />,
  "User cohorts": <Users color="#c26486" />,
  "Rollout monitoring": <Gauge color="#ed4262" />,
  SQL: <Database color="#5eb2dc" />,
  PostgreSQL: brand(siPostgresql, "#588bb9"),
  Redis: brand(siRedis),
  Git: brand(siGit),
  "Document review": <FileSearch color="#97a7ff" />,
};

function LogoRow({ names }: { names: (keyof typeof logos)[] }) {
  return (
    <ul className={styles.logos}>
      {names.map((name) => (
        <li key={name}>
          <SkillIcon name={name}>{logos[name]}</SkillIcon>
        </li>
      ))}
    </ul>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className={styles.tags}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function SkillCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <TiltCard>
      <div className={styles.tools}>{children}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </TiltCard>
  );
}

export function SkillsSection() {
  return (
    <section
      id="stack"
      className={`surface-dark ${styles.section}`}
      aria-labelledby="stack-heading"
    >
      <div className={styles.inner}>
        <h2 id="stack-heading" className={styles.heading}>
          Skills that fuel my
          <br />
          <span className={styles.accent}>
            passion
            <PassionUnderline />
          </span>
        </h2>

        <SkillsGrid>
          <div className={styles.column}>
            <SkillCard
              title="Front-End Development"
              description="I build responsive interfaces with React and Next.js, using TypeScript to keep components predictable as the app grows."
            >
              <LogoRow names={["HTML5", "JavaScript", "TypeScript"]} />
              <LogoRow names={["Next.js", "Tailwind CSS", "React"]} />
            </SkillCard>
            <SkillCard
              title="Back-End Development"
              description="I build APIs with FastAPI and move slow tasks to background workers with Celery."
            >
              <LogoRow names={["Python", "FastAPI", "Celery", "SQLAlchemy"]} />
            </SkillCard>
            <SkillCard
              title="Core Computer Science Concepts"
              description="I use data structures, algorithms, and systems fundamentals to reason about how software behaves under load."
            >
              <Tags items={["Operating Systems", "Computer Networks", "Object-Oriented Programming", "DSA", "System Design"]} />
            </SkillCard>
            <SkillCard
              title="Current Interests"
              description="I’m exploring how AI agents can help developers automate repetitive work and how I can contribute to open source."
            >
              <Tags items={["AI Agents", "Developer Tools", "Open Source", "Automation"]} />
            </SkillCard>
          </div>

          <div className={styles.column}>
            <SkillCard
              title="AI Engineering"
              description="I connect language models to tools and use LangGraph to manage each step of an agent’s work."
            >
              <LogoRow names={["LangGraph", "OpenAI", "Gemini"]} />
              <LogoRow names={["AI agents", "Agent workflows"]} />
            </SkillCard>
            <SkillCard
              title="Vector Search"
              description="I use pgvector to find relevant passages and ground AI answers in source material."
            >
              <LogoRow names={["Embeddings", "pgvector", "RAG"]} />
            </SkillCard>
            <SkillCard
              title="Cloud & Deployment"
              description="I package services with Docker, run them on Linux, and deploy web apps to Vercel."
            >
              <LogoRow names={["Docker", "Linux", "AWS basics"]} />
              <LogoRow names={["GitHub", "Vercel"]} />
            </SkillCard>
            <SkillCard
              title="Feature Flags"
              description="In Flint, I built controls to roll out features gradually and pause releases without redeploying."
            >
              <LogoRow names={["Feature toggles", "User cohorts", "Rollout monitoring"]} />
            </SkillCard>
          </div>

          <div className={styles.column}>
            <SkillCard
              title="Programming Languages"
              description="I use Python for AI workflows and backend services, TypeScript and JavaScript for web apps, and SQL to query data."
            >
              <LogoRow names={["Python", "TypeScript", "JavaScript", "SQL"]} />
            </SkillCard>
            <SkillCard
              title="Database Management"
              description="I model relational data in PostgreSQL with SQLAlchemy and use Redis for caching."
            >
              <LogoRow names={["PostgreSQL", "SQLAlchemy", "pgvector", "Redis"]} />
            </SkillCard>
            <div className={styles.pair}>
              <SkillCard
                title="REST API Development"
                description="I design endpoints with clear requests, responses, and error messages."
              >
                <LogoRow names={["FastAPI"]} />
              </SkillCard>
              <SkillCard
                title="Version Control & Collaboration"
                description="I use Git and GitHub to track changes and review code."
              >
                <LogoRow names={["GitHub", "Git"]} />
              </SkillCard>
            </div>
            <SkillCard
              title="Document Analysis"
              description="In Clause, I check AI findings against the original PDF so readers can verify each quote."
            >
              <LogoRow names={["Document review"]} />
              <Tags items={["PDF Parsing", "Citations"]} />
            </SkillCard>
          </div>
        </SkillsGrid>
      </div>
    </section>
  );
}
