import type { Project } from "../types";

/** 영어판 프로젝트 카드. slug · 순서 · 이미지 · 링크는 한국어판(src/content/projects.ts)과 같게 유지한다. */
export const projects: Project[] = [
  {
    slug: "capteam",
    number: "01",
    name: "CapTeam",
    tag: "Spring Boot",
    oneLiner: "A platform that puts team building, notices, chat, and activity logs for school capstone projects in one place",
    period: "2026.03 ~ 2026.07",
    teamType: "Team project",
    role: "Backend",
    stack: ["Java 21", "Spring Boot 3", "MySQL", "STOMP", "Docker", "AWS EC2", "Nginx"],
    link: { label: "capteam.choies.kr", href: "https://capteam.choies.kr/" },
    imageSrc: "/images/project-capteam-thumb.webp",
    category: "main",
  },
  {
    slug: "focuson",
    number: "02",
    name: "FocusOn",
    tag: "Spring Boot",
    oneLiner: "A Chrome extension and desktop dashboard that compares your study goal with what you are browsing to track focus",
    period: "2026.09 ~ now",
    teamType: "Team project",
    role: "Backend",
    stack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Spring Data JPA", "Flyway", "Swagger", "Docker"],
    link: { label: "FocusOn GitHub", href: "https://github.com/What-a-move/FocusOn" },
    imageSrc: "/images/project-focuson-thumb.webp",
    category: "main",
  },
  {
    slug: "ttl-advisor",
    number: "03",
    name: "TTL Advisor",
    tag: "Spring Boot",
    oneLiner: "Upload API access logs and get a simulated Redis cache TTL for each endpoint",
    period: "2026.11 ~ 2026.12",
    teamType: "Solo project",
    role: "Planning · design · backend · frontend · deployment setup",
    stack: ["Java 21", "Spring Boot 4", "MySQL 8.4", "Flyway", "React", "Docker"],
    link: { label: "TTL Advisor GitHub", href: "https://github.com/TTL-ADVISOR" },
    imageSrc: "/images/project-ttl-advisor-thumb.webp",
    category: "other",
  },
  {
    slug: "ai-todo",
    number: "04",
    name: "AI Todo Assistant",
    tag: "FastAPI",
    oneLiner: "A personal AI assistant that adds, edits, and completes to-dos from a sentence. Runs on a local model on my Mac, with no outside API key",
    period: "2026.11",
    teamType: "Solo project",
    role: "Planning · decisions · verification",
    stack: ["FastAPI", "PostgreSQL", "Redis", "Ollama", "React", "Swift"],
    link: { label: "AI Todo Assistant GitHub", href: "https://github.com/parkjinuk09/ai-todo-assistant" },
    imageSrc: "/images/project-ai-todo-thumb.webp",
    category: "other",
  },
  {
    slug: "anythingisee",
    number: "05",
    name: "AnyThingISee Web",
    tag: "Next.js",
    oneLiner: "The official site for AnyThingISee, a Windows disassembler and decompiler. I also run the download counting and admin stats",
    period: "2026.11",
    teamType: "Solo project",
    role: "Planning · design · frontend · backend · DB · deployment",
    stack: ["Next.js", "TypeScript", "Supabase(PostgreSQL)", "Vercel"],
    link: { label: "AnyThingISee Web", href: "https://kkinomalo.com" },
    imageSrc: "/images/project-anythingisee-thumb.webp",
    category: "other",
  },
];

export const projectsDescription =
  "In Spring Boot team projects, I worked on ERDs, API specs, JWT auth, chat, and deployment.";

export const mainProjects = projects.filter((project) => project.category === "main");
export const otherProjects = projects.filter((project) => project.category === "other");
