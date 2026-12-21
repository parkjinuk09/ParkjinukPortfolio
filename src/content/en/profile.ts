import type { Profile } from "../types";

/** 영어판 프로필. 수치 · 링크는 한국어판(src/content/profile.ts)과 같게 유지한다. */
export const profile: Profile = {
  name: "Park Jinuk",
  englishName: "Park Jinuk",
  role: "Backend · Software Engineer",
  heroEyebrow: "I own the judgment and the checks",
  heroTitle: "Back-end Developer",
  aiWorkflow: {
    summary: "I use AI to build faster, but I own the design and the checks.",
    steps: [
      { title: "Set the rules", detail: "Architecture · API contract · test criteria" },
      { title: "AI builds", detail: "Code that follows the rules · automated tests" },
      { title: "I verify", detail: "Code review · API checks · DB consistency" },
    ],
    case: {
      project: "AI Todo Assistant",
      metricLabel: "Failed requests under load",
      before: "0.2%",
      after: "0%",
      condition: "k6 · 50 users · 30 s",
      title: "Fixed a race condition",
      cause: "Two requests both saw “no saved row” at the same time (check-then-act)",
      fix: "One UPSERT (ON CONFLICT) that checks and saves in a single statement",
      verification: "Ran the same load test again: 0 failures",
      link: { label: "See the troubleshooting", href: "/projects/ai-todo#troubleshooting" },
    },
  },
  motto: "I use AI as a tool, but I take responsibility for technical decisions and checks.",
  summary: {
    before: "When I turn requirements into APIs, I think about",
    keywords: ["data consistency", "authentication and authorization", "concurrency"],
    after: ".",
  },
  socials: [
    { kind: "github", label: "GitHub", href: "https://github.com/parkjinuk09" },
    { kind: "blog", label: "Blog", href: "https://parkjinuk09.tistory.com/" },
    { kind: "instagram", label: "Instagram", href: "https://www.instagram.com/parkjinuk09/" },
    { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/parkjinuk/" },
    { kind: "email", label: "Email", href: "mailto:parkjinuk09@gmail.com" },
  ],
  contacts: [
    { label: "Edu", value: "Gyeongbuk Software Meister High School, Software Department" },
    { label: "GitHub", value: "github.com/parkjinuk09", href: "https://github.com/parkjinuk09" },
    { label: "Blog", value: "parkjinuk09.tistory.com", href: "https://parkjinuk09.tistory.com/" },
    { label: "Instagram", value: "@parkjinuk09", href: "https://www.instagram.com/parkjinuk09/" },
    { label: "LinkedIn", value: "linkedin.com/in/parkjinuk", href: "https://www.linkedin.com/in/parkjinuk/" },
    { label: "Email", value: "parkjinuk09@gmail.com", href: "mailto:parkjinuk09@gmail.com" },
    { label: "TEL", value: "010-7673-1674", href: "tel:01076731674" },
  ],
  github: { label: "github.com/parkjinuk09", href: "https://github.com/parkjinuk09" },
  githubContributionsLastYear: 1900,
  email: "parkjinuk09@gmail.com",
  primaryStack: [
    { name: "Java", level: "Object-oriented design and error handling" },
    { name: "Spring Boot", level: "REST API servers with auth" },
    { name: "MySQL", level: "Table design and constraints" },
    { name: "PostgreSQL", level: "Migrations and constraint-based consistency" },
    { name: "Redis", level: "Caching and data that expires" },
    { name: "Docker", level: "Server and DB setup with Compose" },
  ],
  alsoUsed: [
    { name: "AWS EC2", level: "Nginx, HTTPS and auto deploy" },
    { name: "React", level: "API calls and basic screens" },
    { name: "NestJS", level: "Module-based CRUD APIs" },
  ],
  closing: {
    headline:
      "I want to be more than a developer who ships features — I want to reproduce the cause when a service breaks and make the system more stable.",
    body: "With Spring Boot, I keep working on problems that connect data consistency, concurrency, performance checks, and deployment. I will keep writing code whose design I can explain, with results anyone can check.",
  },
};
