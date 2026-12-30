import type { CaseStudy } from "../case-study-types";

/**
 * 영어판 프로젝트 상세. 한국어판(src/content/case-studies.ts)을 옮긴 것이며
 * slug · 순서 · 이미지 · 링크 · 구성도 좌표는 같게 유지한다(case-studies.test.ts가 짝을 검사한다).
 */
const capTeam: CaseStudy = {
  slug: "capteam",
  order: "02",
  name: "CapTeam",
  summary: "A school collaboration platform that puts scattered capstone work (teams, notices, chat, activity logs) into one domain",
  screenshotLabel: "CapTeam home — survey-based capstone team building",
  screenshotSrc: "/images/project-capteam-screen.webp",
  screenshotWidth: 1048,
  screenshotHeight: 524,
  service: {
    title: "School capstone collaboration platform",
    description:
      "Students and teachers see the same information but do different things with it. Team management, notices, activity logs, and messages live in one place, with role-based access.",
    link: { label: "capteam.choies.kr", href: "https://capteam.choies.kr" },
  },
  period: "2026.03 ~ 2026.07",
  periodNote: "Grand prize, school capstone",
  stack: [
    { title: "Backend", items: [{ name: "Java 21" }, { name: "Spring Boot 3" }, { name: "Spring Security" }, { name: "MySQL" }] },
    { title: "Messaging · tools", items: [{ name: "STOMP" }] },
    { title: "Infra", items: [{ name: "Docker" }, { name: "AWS EC2" }, { name: "Nginx" }, { name: "GitHub Actions" }] },
  ],
  team: { type: "Team project", role: "Backend developer" },
  roles: [
    {
      title: "Backend",
      items: [
        "Separate access / refresh tokens, Spring Security authorization rules",
        "Login with pre-registered school accounts, first password saved as a hash",
        "Notice and activity log CRUD (DTO · service · JPA layers kept apart)",
        "Real-time team channel messages over STOMP + a separate history entity",
      ],
    },
    {
      title: "Infra",
      items: ["EC2 · Nginx · Docker, HTTPS domain", "Auto deploy from GitHub Actions to EC2"],
    },
  ],
  architecture: {
    description:
      "CapTeam system architecture: a React client talks to Spring Boot on AWS EC2. Spring Boot connects to a Python analysis server and MySQL. The Python server uses the OpenAI API to suggest team matches, and files and logs go to Amazon S3.",
    viewBox: [1000, 540],
    groups: [{ label: "AWS EC2", icon: "aws", at: [220, 40], size: [480, 470] }],
    nodes: [
      { id: "react", at: [100, 230], icon: "react", label: "React Client", caption: "Web app" },
      { id: "spring", at: [340, 230], icon: "spring", label: "Core server (Spring Boot)", caption: "Survey · teams · chat" },
      { id: "python", at: [590, 230], icon: "python", label: "Analysis server (Python)", caption: "Team match suggestions" },
      { id: "mysql", at: [465, 410], icon: "mysql", label: "Main DB (MySQL)" },
      { id: "s3", at: [880, 80], icon: "aws", label: "Amazon S3", caption: "Files · logs" },
      { id: "openai", at: [880, 230], icon: "ai", label: "LLM (OpenAI API)" },
    ],
    edges: [
      { from: "react", to: "spring" },
      { from: "spring", to: "python" },
      { from: "python", to: "openai" },
      { from: "spring", to: "mysql" },
      { from: "spring", to: "s3", oneWay: true },
    ],
    notes: [
      ["Users log in, fill out surveys, build teams, chat, and write notices and logs in the ", { strong: "React web app" }, "."],
      [
        { strong: "Spring Boot" },
        " handles the survey and team logic, saves user data in ",
        { strong: "MySQL" },
        ", and stores files and logs in ",
        { strong: "S3" },
        ".",
      ],
      [
        "The ",
        { strong: "Python analysis server" },
        " uses OpenAI to analyze students, builds team match suggestions with reasons, and sends them back to Spring Boot.",
      ],
      ["Team chat uses ", { strong: "STOMP channel subscriptions" }, ", and messages are kept as a separate entity for history."],
    ],
  },
  designDecision: {
    title: "Design decision — a UserTeam join entity for team membership",
    background: ["User and Team look like many-to-many, but I had to tell leaders from members and check permissions by membership."],
    choice: ["Instead of @ManyToMany, I modeled ", { strong: "UserTeam as its own entity" }, " and stored the role (teamRole)."],
    diagramCode: "User (1) ── (N) UserTeam (N) ── (1) Team\n                   └─ teamRole: LEADER / MEMBER",
    benefits: [
      "The relationship can hold more fields, like role and join date.",
      "Team leader rights stay separate from global user rights.",
      "Leaving a team or ending a semester is easy to manage.",
    ],
    notes: ["Next check: the rule “one leader per team” will be tested not only in service logic but also under concurrent requests."],
  },
  troubleshooting: [
    {
      number: "01",
      title: "HTTP API calls were blocked on an HTTPS site",
      paragraphs: [
        [
          "The HTTPS frontend could not call the HTTP API on EC2. I first thought it was CORS, but ",
          { strong: "Spring Boot logged no request at all" },
          ", and the browser console showed a Mixed Content error.",
        ],
        [
          "Mixed Content means ",
          { strong: "the browser blocks the request" },
          " before it reaches the server. CORS is a server policy about which origins to allow, so CORS settings alone could not fix it.",
        ],
        [
          { strong: "I put HTTPS on Nginx" },
          " as a reverse proxy to Spring Boot and changed the frontend API address to the HTTPS domain. I also reset the allowed CORS origin to the real frontend address, and checked that both public and logged-in APIs worked.",
        ],
      ],
      beforeAfter: {
        before: "HTTPS frontend → http://EC2:8080 (blocked by the browser)",
        after: "HTTPS frontend → https://domain → Nginx → Spring Boot",
      },
    },
    {
      number: "02",
      title: "SSH login failed during GitHub Actions deploy",
      paragraphs: [
        [
          "The deploy step from Actions to EC2 failed with ",
          { strong: "ssh: handshake failed" },
          ". I suspected the security group, but the connection itself worked — it failed at ",
          { strong: "authentication" },
          ".",
        ],
        [
          "The private key in Secrets was not loaded as a valid key. Also, because EC2 ran git pull itself, the deploy ",
          { strong: "depended on both SSH auth and GitHub repo auth" },
          ".",
        ],
        [
          "On the runner, I set the key file to 600 and ",
          { strong: "checked the key format first with ssh-keygen -y -f" },
          ". Actions now packs the source with tar and sends it, and EC2 only unpacks, runs docker build, and restarts the container.",
        ],
      ],
      code: "ssh: handshake failed\nunable to authenticate, attempted methods [none]",
      beforeAfter: {
        before: "EC2 runs git pull on a private repo (GitHub credentials stored on EC2)",
        after: "Actions: checkout → check key → send tar / EC2: only build and run",
      },
    },
  ],
  lesson: [
    "For deploy problems, check ",
    { strong: "network, SSH auth, source transfer, and container start as separate steps" },
    " instead of just retrying. Letting CI decide what to deploy and the server just run it was better for both security and maintenance.",
  ],
};

const focusOn: CaseStudy = {
  slug: "focuson",
  order: "03",
  name: "FocusOn",
  summary: "Set one goal and Poki helps you stay focused — a study helper (macOS app + Chrome extension)",
  screenshotLabel: "FocusOn home — today's goal, focus calendar and past goals",
  screenshotSrc: "/images/project-focuson-home.webp",
  screenshotWidth: 1313,
  screenshotHeight: 679,
  service: {
    title: "Study focus tracking service",
    description:
      "It links the study goals users set with what they are doing. On the backend I built the user settings, goal and session, and report and pattern APIs, and handled input checks and consistency under concurrent requests.",
    link: { label: "focuson-landing-page.vercel.app", href: "https://focuson-landing-page.vercel.app" },
    repository: { label: "github.com/What-a-move/FocusOn", href: "https://github.com/What-a-move/FocusOn" },
  },
  period: "2026.09 ~ now",
  stack: [
    {
      title: "Backend",
      items: [{ name: "Java 25" }, { name: "Spring Boot 4.1" }, { name: "Spring Security" }, { name: "Spring Data JPA" }, { name: "PostgreSQL 17" }],
    },
    { title: "Messaging · tools", items: [{ name: "Flyway" }, { name: "Swagger" }] },
    { title: "Infra", items: [{ name: "Docker" }] },
  ],
  team: { type: "Team project", role: "Backend developer" },
  roles: [
    {
      title: "User settings",
      items: ["APIs for profile, consent, focus settings, and excluded domains", "Domain normalizing, de-duplication, and a count limit"],
    },
    {
      title: "Study goals · sessions",
      items: [
        "Goal CRUD + input and ownership checks, soft delete",
        "Start session and get the active session, one active session per user",
        "Idempotency keys to stop duplicate sessions",
      ],
    },
    {
      title: "DB · checks",
      items: ["PostgreSQL constraints + Flyway migration history", "Manual checks in Swagger, automated tests, concurrent-request tests on an isolated PostgreSQL"],
    },
    {
      title: "Running · cleaning up sessions",
      items: [
        "Pause, resume, extend, and end APIs",
        "Clean up dropped sessions with heartbeats",
        "Save the waiting time after a goal is reached and leave it out of reports",
        "Record retention policy (1 year, 90 days for judgment evidence)",
      ],
    },
    {
      title: "Reports · patterns",
      items: [
        "Session summary API: time per verdict, focus flow, time per task",
        "Pattern API: best focus hours, focus rate per task type",
        "Daily record and focus calendar APIs",
      ],
    },
    {
      title: "Study notes · AI",
      items: ["Async AI study summaries, stopped when consent is withdrawn", "Goal refining API", "Part of Poki's alert policy (with a teammate)"],
    },
    {
      title: "Deploy",
      items: ["Auto deploy to EC2", "DB backup and restore check before each deploy"],
    },
  ],
  intro: {
    title: "Set one goal, and Poki stays by your side to help you focus",
    description: "A macOS app and a Chrome extension watch your study flow, and the character ‘Poki’ tells you when you drift away from your goal.",
    flow: [
      { title: "Pick a task", detail: "AI organizes the scope and asks questions to make it concrete. Up to 3 tasks at a time." },
      { title: "Focus", detail: "Choose 5 minutes to 12 hours. You can pause, resume, and extend." },
      { title: "Check · alert", detail: "Poki checks whether the active app and Chrome page match the goal and alerts you. 3 strength levels, break suggestions." },
      { title: "Focus report", detail: "Shows time on the goal, other activities, undecided, and excluded time along the timeline." },
    ],
    screens: [
      { src: "/images/project-focuson-flow-scope.webp", width: 1328, height: 864, label: "AI organizes the study scope of a task" },
      { src: "/images/project-focuson-flow-alert.webp", width: 1328, height: 864, label: "Poki speaks up when you keep drifting" },
      { src: "/images/project-focuson-flow-report.webp", width: 1328, height: 864, label: "A report of time per activity at the end" },
    ],
    points: [
      {
        english: "Record",
        label: "What builds up",
        items: [
          "Study notes — an overview, key ideas, and next steps for each session",
          "Focus records — by date, with patterns by time of day and task type",
          "Focus calendar — today's focus time and streak",
        ],
      },
      {
        english: "Privacy",
        label: "Privacy rules",
        items: [
          "The camera is processed on the device, and only with consent. Screen captures and camera video are never stored, and you can choose apps and sites to leave out of analysis.",
        ],
      },
    ],
  },
  architecture: {
    description:
      "FocusOn system architecture: the macOS app (Electron) and the Chrome extension call Spring Boot over HTTPS · REST. Spring Boot runs with Docker Compose on one AWS EC2 server provided by the school, and connects to a Python (FastAPI) analysis server and PostgreSQL. Login uses Google OAuth 2.0.",
    viewBox: [1000, 540],
    groups: [{ label: "AWS EC2 · Docker Compose (1 school server)", icon: "aws", at: [230, 40], size: [480, 470] }],
    nodes: [
      { id: "electron", at: [100, 130], icon: "electron", label: "macOS app (Electron)", caption: "Session control · camera analysis" },
      { id: "chrome", at: [100, 340], icon: "chrome", label: "Chrome extension", caption: "Collects tab movement" },
      { id: "spring", at: [360, 230], icon: "spring", label: "Core server (Spring Boot)", caption: "Auth · requests" },
      { id: "python", at: [600, 230], icon: "python", label: "Analysis server (Python)", caption: "Screen classifying · outside AI" },
      { id: "postgresql", at: [360, 420], icon: "postgresql", label: "Main DB (PostgreSQL)" },
      { id: "google", at: [880, 80], icon: "google", label: "Google OAuth", caption: "Social login" },
    ],
    edges: [
      { from: "electron", to: "spring", label: "HTTPS · REST" },
      { from: "chrome", to: "spring", label: "HTTPS · REST" },
      { from: "spring", to: "python", label: "HTTP · REST" },
      { from: "spring", to: "postgresql", label: "JDBC" },
      { from: "spring", to: "google", label: "OAuth 2.0" },
    ],
    notes: [
      ["The macOS app (session control, camera analysis) and the Chrome extension (collects movement) call Spring Boot over ", { strong: "HTTPS · REST" }, "."],
      [
        "Spring Boot handles auth and asks the ",
        { strong: "Python (FastAPI) analysis server" },
        " for a judgment. The analysis server classifies screens with E5, and an outside AI judges the goal and writes study summaries. Records are saved in PostgreSQL.",
      ],
      ["Login uses ", { strong: "Google OAuth 2.0" }, ", and the whole server runs with Docker Compose on one AWS EC2 server from the school."],
      [
        "With only one EC2 server, the DB stops when the server goes down. Data should be protected separately from server failures, so if resources allow, ",
        { strong: "the DB should move to its own environment" },
        ".",
      ],
    ],
  },
  designDecision: {
    title: "Design decision — keeping goal edits and session start consistent",
    description: "If a goal is edited or deleted while a study session starts, the goal text saved in the session can be wrong.",
    flowInputs: [
      { title: "Start session", lines: ["POST /sessions", "with an idempotency key"] },
      { title: "Edit · delete goal", lines: ["PATCH · DELETE", "/goals/{id}"] },
    ],
    flowConnectorLabel: "At the same time",
    flow: [
      { title: "Lock the user row", lines: ["Both requests take the", "user row lock in the same order"], highlighted: true },
      { title: "Check references", lines: ["Block changes to a goal", "an active session uses"] },
      { title: "Keep a snapshot", lines: ["Ended sessions keep", "the goal text as it was"] },
    ],
    notes: [
      "Each user can have only one active session (DB constraint), and idempotency keys stop the same request from creating duplicates.",
      "Deleting a goal is a soft delete, so ended sessions keep their goal snapshot.",
      "Check: on an isolated PostgreSQL, I forced concurrent starts and lock waits, and confirmed the allowed responses and snapshot consistency.",
    ],
  },
  troubleshooting: [
    {
      number: "01",
      title: "Saving the excluded domains again caused a 500",
      paragraphs: [
        ["When a user saved the same excluded-domain list again, ", { strong: "the second request failed with a 500" }, "."],
        [
          "The code deleted the old list and saved the same domains again, but ",
          { strong: "the delete SQL was not flushed first" },
          ", so it hit PostgreSQL's unique (user, domain) constraint.",
        ],
        [
          "I locked the user row so one user's list changes run in order, and ",
          { strong: "flushed the delete before" },
          " saving the new list. A regression test replaces the same 50 domains twice on both H2 and an isolated PostgreSQL.",
        ],
      ],
      beforeAfter: {
        before: "Delete old list → save new list (on flush, INSERT ran first → unique violation)",
        after: "Lock user row → delete old list → flush → save new list",
      },
    },
  ],
  lesson: [
    "In JPA, the order of method calls and the time SQL actually runs can differ. I learned to check ",
    { strong: "database constraints and flush timing together" },
    ".",
  ],
};

const ttlAdvisor: CaseStudy = {
  slug: "ttl-advisor",
  order: "04",
  name: "TTL Advisor",
  summary: "Upload API access logs and get a simulated Redis cache TTL for each endpoint",
  screenshotLabel: "Home — sample data with a recommended TTL per endpoint and the hit-rate curve",
  screenshotSrc: "/images/project-ttl-advisor-landing.webp",
  screenshotWidth: 1600,
  screenshotHeight: 960,
  extraScreenshots: [
    {
      src: "/images/project-ttl-advisor-analysis.webp",
      width: 1600,
      height: 960,
      label: "Analysis — verdict and TTL per endpoint, YAML · JSON export",
    },
    {
      src: "/images/project-ttl-advisor-project.webp",
      width: 1600,
      height: 960,
      label: "Project — uploaded log summary and recent uploads",
    },
    {
      src: "/images/project-ttl-advisor-login.webp",
      width: 1600,
      height: 960,
      label: "Login — session-based email login",
    },
  ],
  logoSrc: "/images/project-ttl-advisor-logo.webp",
  service: {
    title: "Pick cache TTLs from real logs, not by feel",
    description:
      "Too short a TTL means few cache hits; too long means old (stale) data. The service replays the log for 12 TTL options (1 second to 1 day), measures hit rate, stale rate, time saved, and memory, and recommends one. There is no public deployment — one docker compose command runs it.",
    link: { label: "github.com/TTL-ADVISOR", href: "https://github.com/TTL-ADVISOR" },
  },
  period: "2026.11.23 ~ 12.16",
  periodNote: "v1 release (dev → main merge)",
  stack: [
    {
      title: "Backend",
      items: [
        { name: "Java 21" },
        { name: "Spring Boot 4.1" },
        { name: "Spring Data JPA + JdbcTemplate" },
        { name: "Flyway" },
        { name: "Spring Security (session)" },
        { name: "Spring Session JDBC" },
        { name: "OAuth2 (Google · GitHub)" },
        { name: "MySQL 8.4" },
      ],
    },
    {
      title: "Frontend",
      items: [{ name: "React 19" }, { name: "TypeScript" }, { name: "Vite" }, { name: "TanStack Query" }],
    },
    {
      title: "Tests · infra",
      items: [
        { name: "JUnit" },
        { name: "MockMvc" },
        { name: "Testcontainers (MySQL)" },
        { name: "Vitest · MSW" },
        { name: "Docker multi-stage" },
        { name: "docker compose" },
        { name: "nginx" },
      ],
    },
  ],
  team: { type: "Solo project", role: "Planning · design · backend · frontend · deployment setup" },
  roles: [
    {
      title: "Design",
      items: [
        "Wrote the ERD, API spec, and design docs (DESIGN · API · ROADMAP) first",
        "Fixed 11 design flaws in a self-review before coding",
        "Flyway V1–V5; added ownership in 3 steps to keep existing data",
      ],
    },
    {
      title: "Backend",
      items: [
        "Upload → JSON Lines parsing → 1,000-row batch insert (async)",
        "Log-replay TTL simulator and recommender (plain classes, no DB or Spring)",
        "Session login · CSRF · Google · GitHub OAuth2, 404 for other users' resources",
        "Path normalizing (/users/123 → /users/:id), custom patterns first",
      ],
    },
    {
      title: "How I worked",
      items: [
        "Issue by issue (backend B1–B18 · frontend F1–F9), milestones M1–M5",
        "Merged 16 stacked PRs through a dev branch after checking them together",
        "Claude Code · Codex for coding and review; I made the rule decisions and the checks",
      ],
    },
    {
      title: "APIs · results",
      items: ["Project, upload, analysis, and policy APIs", "Viewing results and yaml · json export"],
    },
  ],
  intro: {
    flow: [
      { title: "Upload logs", detail: "Upload a JSON Lines access log and it is parsed in the background." },
      { title: "Run analysis", detail: "Replays 12 TTL options (1 s ~ 1 day) and computes hit rate and stale rate." },
      { title: "Check verdicts", detail: "See CACHE · DONT_CACHE · INSUFFICIENT_DATA verdicts and the curve per TTL." },
      { title: "Export settings", detail: "Download the recommended TTLs as a yaml · json file." },
    ],
    screens: [
      { src: "/images/project-ttl-advisor-flow-upload.webp", width: 1328, height: 864, label: "Upload a request log" },
      { src: "/images/project-ttl-advisor-flow-result.webp", width: 1328, height: 864, label: "Recommended TTL per endpoint" },
      { src: "/images/project-ttl-advisor-flow-curve.webp", width: 1328, height: 864, label: "Hit rate and stale rate per TTL" },
    ],
    points: [
      {
        english: "Rules",
        label: "Recommendation rules",
        items: [
          "With fewer than 100 requests there is not enough evidence, so no TTL is given",
          "Each endpoint can have its own allowed staleness (seconds) as a policy",
          "Paths like /users/123 are grouped as /users/:id",
        ],
      },
    ],
  },
  results: {
    condition: "Logs from my own generator (loggen) · integration setup · at the v1 merge",
    metrics: [
      { label: "200k lines (24.7MB) upload", after: "Accepted in 0.2 s · saved in about 6 s", change: "~33k lines/s" },
      { label: "650k lines (92MB)", after: "Upload + parse 8.7 s, analysis 2.1 s" },
      { label: "1M-line analysis", after: "3–6 s", change: "512MB heap · no DB time" },
      { label: "Known-answer scenarios", after: "All 4 verdicts and TTLs matched" },
      { label: "Tests", after: "Backend 320 · frontend 154 · generator 31" },
    ],
  },
  architecture: {
    description:
      "TTL Advisor system architecture: the browser (React) calls the Spring Boot API through nginx. Spring Boot saves logs and results in MySQL and handles social login with Google · GitHub OAuth2. nginx, Spring Boot, and MySQL run together with one docker compose command.",
    viewBox: [1000, 540],
    groups: [{ label: "docker compose", icon: "docker", at: [220, 40], size: [540, 470] }],
    nodes: [
      { id: "browser", at: [100, 200], icon: "react", label: "Browser (React)", caption: "Polls long jobs every 1 s" },
      { id: "nginx", at: [360, 200], icon: "nginx", label: "nginx", caption: "Static files · /api proxy" },
      { id: "spring", at: [620, 200], icon: "spring", label: "API server (Spring Boot)", caption: "auth · ingest · analysis" },
      { id: "mysql", at: [620, 420], icon: "mysql", label: "MySQL 8.4", caption: "Logs · results · sessions" },
      { id: "oauth", at: [890, 200], icon: "github", label: "OAuth2", caption: "Google · GitHub" },
    ],
    edges: [
      { from: "browser", to: "nginx", label: "HTTP · REST" },
      { from: "nginx", to: "spring", label: "HTTP proxy /api" },
      { from: "spring", to: "mysql", label: "JDBC" },
      { from: "spring", to: "oauth", label: "OAuth 2.0" },
    ],
    notes: [
      ["Long jobs like upload and analysis ", { strong: "answer 202 right away" }, ", and the frontend checks the status every second."],
      [
        "The core logic (",
        { strong: "PathNormalizer · TtlSimulator · TtlRecommender · LogAnalyzer" },
        ") is plain classes with no DB or Spring, so unit tests check it on its own.",
      ],
      [
        "To keep millions of rows from being deleted in one transaction when a project is removed, request_log has no CASCADE and is ",
        { strong: "deleted 10,000 rows at a time" },
        ".",
      ],
    ],
  },
  architectureDecisions: [
    {
      title: "Auth — HttpOnly cookie sessions instead of JWT",
      flowLabel: "Auth flow",
      flow: [
        { title: "Log in", lines: ["Email · Google · GitHub", "(OAuth 2.0)"] },
        { title: "Create session", lines: ["Saved in Spring Session JDBC", "sent as an HttpOnly cookie"], highlighted: true },
        { title: "Check request", lines: ["Session cookie + CSRF header", "404 without ownership"] },
        { title: "Log out · force expire", lines: ["Delete the session row", "invalid right away"] },
      ],
      notesLabel: "Why I chose this",
      notes: [
        "The frontend and API share one domain through the nginx proxy, so a cookie session works as is.",
        "A JWT is hard for the server to take back before it expires; a session is gone as soon as its row is deleted.",
        "Cookies are weak against CSRF, so the token from the cookie must also be sent back in a header.",
        "Asking for someone else's project returns 404 instead of 403, so you cannot even tell it exists.",
      ],
    },
  ],
  designDecision: {
    title: "Design decision — read the log once, replay 12 options at the same time",
    description: "Running 12 TTL options on a 1M-line log one by one would read the DB 12 times.",
    flowInputs: [{ title: "Access log", lines: ["Reads and writes", "per endpoint"] }],
    flowConnectorLabel: "Read once",
    flow: [
      { title: "Replay 12 options", lines: ["Update the cache state", "for 1 s ~ 1 day together"], highlighted: true },
      { title: "Lazy delete", lines: ["Entries removed by writes are", "dropped when popped from the queue"] },
      { title: "Recommend", lines: ["Among options with ≤1% stale, the smallest", "TTL reaching 90% of the max hit rate"] },
    ],
    notes: [
      "If the max hit rate came from all options, long TTLs that are too stale to use would set the bar and skew the result. So I filter first and set the bar among what is left.",
      "Checks: a test that compares 2,000 random requests with a simple version, and 4 known-answer scenarios with a fixed seed.",
      "Result: product-detail 300 s (71%), cart not cached (7%), categories 6 h (94%), search not enough data — all within the expected range.",
    ],
  },
  troubleshooting: [
    {
      number: "01",
      title: "Saving policies at the same time caused 500 errors",
      paragraphs: [
        ["Saving endpoint policies ", { strong: "16 times at once" }, " with no lock caused deadlocks and duplicate-key errors (500)."],
        ["Requests changing the same project's policies ", { strong: "ran at the same time and overlapped" }, "."],
        [
          "Before saving, ",
          { strong: "I lock the project row with SELECT ... FOR UPDATE" },
          ", so saves for one project run one at a time (serialized).",
        ],
      ],
      beforeAfter: {
        before: "Concurrent saves with no lock → deadlock · duplicate key, 500",
        after: "Lock the project row with SELECT ... FOR UPDATE to serialize saves",
      },
    },
    {
      number: "02",
      title: "Only times written with JdbcTemplate were 9 hours off",
      paragraphs: [
        ["For the same moment, ", { strong: "only values written with JdbcTemplate were +9 hours" }, "; values from Hibernate were fine."],
        [
          "Testcontainers ",
          { strong: "@ServiceConnection did not use the URL parameter in yml (serverTimezone=UTC)" },
          ", so the driver converted to KST. Hibernate was fine because of jdbc.time_zone=UTC.",
        ],
        ["If the same time is written in two ways, ", { strong: "it needs settings in two places" }, ", and test connection settings must match production."],
      ],
      beforeAfter: {
        before: "UTC set only for Hibernate, no serverTimezone in tests → JdbcTemplate values +9 h",
        after: "Both write paths in UTC, test connection settings same as production",
      },
    },
    {
      number: "03",
      title: "13 tests failed depending on run order",
      paragraphs: [
        ["Depending on ", { strong: "the run order, 13 tests failed" }, "."],
        [
          "spring-security-test's ",
          { strong: "csrf() changed the CSRF repository in the cached context" },
          ", so later tests did not get the XSRF cookie.",
        ],
        ["I changed the tests to ", { strong: "send the token by cookie and header" }, " like a real browser, and forced the class order to check again."],
      ],
      beforeAfter: {
        before: "The csrf() helper changed the shared context's CSRF repository, later tests failed",
        after: "Send the token by cookie and header like a browser, re-checked with forced class order",
      },
    },
  ],
  lesson: [
    "A test that fails now and then is not bad luck — it is a ",
    { strong: "hidden dependency" },
    ". I wrote down “problem → decision → reason → result” for every task, and even checked that the tested commit and the merged commit were the same.",
  ],
};

const aiTodo: CaseStudy = {
  slug: "ai-todo",
  order: "05",
  name: "AI Todo Assistant",
  summary: "A personal AI assistant that adds, edits, and completes to-dos from a sentence. It runs on a local model on my Mac with no outside API key",
  screenshotLabel: "AI Todo Assistant — today and upcoming to-dos sorted automatically",
  screenshotSrc: "/images/project-ai-todo-screen.webp",
  screenshotWidth: 1600,
  screenshotHeight: 1034,
  logoSrc: "/images/project-ai-todo-logo.webp",
  service: {
    title: "A personal AI to-do assistant you talk to",
    description:
      "Say “add presentation prep next Tuesday at 7” and it adds, edits, completes, or deletes to-dos. Claude Code (an AI coding tool) wrote the code; I did the planning, decisions, finding problems, and checking results. The deployed version has no local model, so only the assistant feature is off.",
    link: { label: "ai-todo-web-rho.vercel.app", href: "https://ai-todo-web-rho.vercel.app" },
    repository: { label: "github.com/parkjinuk09/ai-todo-assistant", href: "https://github.com/parkjinuk09/ai-todo-assistant" },
  },
  period: "2026.11.15 ~ 11.16",
  periodNote: "Voice input added 12.29",
  stack: [
    {
      title: "Backend",
      items: [{ name: "FastAPI" }, { name: "SQLAlchemy 2.0" }, { name: "Pydantic v2" }, { name: "PostgreSQL 16" }, { name: "Redis 7" }],
    },
    { title: "AI", items: [{ name: "Ollama (qwen2.5:7b)" }, { name: "Tool calling" }] },
    {
      title: "Frontend · app",
      items: [{ name: "React 19" }, { name: "Vite" }, { name: "Tailwind CSS v4" }, { name: "PWA" }, { name: "Swift (AppKit)" }],
    },
    {
      title: "Tests · deploy",
      items: [{ name: "pytest" }, { name: "k6" }, { name: "GitHub Actions" }, { name: "Vercel" }, { name: "Neon" }, { name: "Upstash" }],
    },
  ],
  team: { type: "Solo project", role: "Planning · decisions · verification" },
  roles: [
    {
      title: "Planning · decisions",
      items: [
        "Planned to-dos, calendar, monthly records, and Mac quick add (⌘⇧D)",
        "Switched to a local model (Ollama) when outside AI APIs were no longer an option",
        "Limited the AI to 5 functions; code does the math and lookups",
        "Planned repeat, undo, search, deadline alerts, and voice input (⌘⇧S)",
      ],
    },
    {
      title: "Finding problems · checks",
      items: [
        "Found the bottleneck, race condition, and cache stampede with k6 load tests",
        "Measured each step to find the real bottleneck (response conversion and validation)",
        "37 pytest tests · GitHub Actions for regression checks",
      ],
    },
    {
      title: "How it was built",
      items: ["Built with Claude Code, issue → PR (17 commits)"],
    },
  ],
  intro: {
    flow: [
      { title: "Type as you talk", detail: "Write “add presentation prep next Tuesday at 7” and the assistant handles it." },
      { title: "Manage to-dos", detail: "Sorted by deadline, with repeat, undo, postpone, and search." },
      { title: "Quick on the Mac", detail: "⌘⇧D input, ⌘⇧S voice input, an alert 10 minutes before a deadline." },
      { title: "Look back", detail: "Check completion and deadlines met in the calendar and monthly record." },
    ],
    screens: [
      { src: "/images/project-ai-todo-flow-chat.webp", width: 1328, height: 864, label: "Ask about and add to-dos by talking" },
      { src: "/images/project-ai-todo-flow-calendar.webp", width: 1328, height: 864, label: "See plans in the calendar" },
      { src: "/images/project-ai-todo-flow-month.webp", width: 1328, height: 864, label: "Monthly completion rate and AI review" },
    ],
    points: [
      {
        english: "Feature",
        label: "Features",
        items: [
          "Runs on a local model (Ollama) on my Mac, with no outside AI API key",
          "Looks at what is left and suggests what to do first",
          "Installs as a PWA and runs from the Dock like an app",
        ],
      },
    ],
  },
  results: {
    condition: "k6 · 50 users · 30 s · 3,000 to-dos",
    metrics: [
      { label: "Throughput", before: "85.9 RPS", after: "372.6 RPS", change: "4.3×" },
      { label: "p95 response time", before: "1,072ms", after: "252ms", change: "76% less" },
      { label: "Read-only throughput", before: "92.0 RPS", after: "864.3 RPS", change: "9.4×" },
      { label: "Failure rate under load", before: "0.2%", after: "0%" },
      { label: "AI calls for last month's report", before: "Every request", after: "Once a month" },
    ],
  },
  architecture: {
    description:
      "AI Todo Assistant system architecture: the React web app (PWA) and the Mac app call a FastAPI server. FastAPI uses a local Ollama model to understand intent, keeps to-dos in PostgreSQL, and keeps the response cache and locks in Redis.",
    viewBox: [1000, 520],
    groups: [],
    nodes: [
      { id: "react", at: [120, 140], icon: "react", label: "React web (PWA)", caption: "To-dos · calendar · monthly records" },
      { id: "mac", at: [120, 370], icon: "apple", label: "Mac app (Swift)", caption: "⌘⇧D quick add" },
      { id: "fastapi", at: [470, 250], icon: "fastapi", label: "API server (FastAPI)", caption: "Checks and cache rules in one place" },
      { id: "ollama", at: [840, 80], icon: "ai", label: "LLM (Ollama)", caption: "qwen2.5:7b · intent" },
      { id: "postgresql", at: [840, 250], icon: "postgresql", label: "Main DB (PostgreSQL)", caption: "To-dos · stats" },
      { id: "redis", at: [840, 420], icon: "redis", label: "Cache (Redis)", caption: "Response cache · locks" },
    ],
    edges: [
      { from: "react", to: "fastapi", label: "HTTP(S) · REST" },
      { from: "mac", to: "fastapi", label: "HTTP(S) · REST" },
      { from: "fastapi", to: "ollama", label: "HTTP · Ollama API" },
      { from: "fastapi", to: "postgresql", label: "SQL" },
      { from: "fastapi", to: "redis", label: "RESP" },
    ],
    notes: [
      [
        "Users use the ",
        { strong: "React web app (PWA)" },
        " and a ",
        { strong: "Mac menu bar app" },
        ". In any app, ⌘⇧D opens a one-line input, and the result comes back as a Mac notification.",
      ],
      ["The AI path and the normal API use ", { strong: "the same service code" }, ", so checks and cache rules live in one place."],
      [
        "The AI is an ",
        { strong: "Ollama local model" },
        " on my Mac and only finds the intent. ",
        { strong: "PostgreSQL" },
        " does the math and lookups, and ",
        { strong: "Redis" },
        " holds the response cache and recompute locks.",
      ],
      ["The deployed version runs on Vercel · Neon (Postgres) · Upstash (Redis); with no local model, only the assistant is off."],
    ],
  },
  designDecision: {
    title: "Design decision — code does the math and lookups, AI only finds intent",
    description: "The small local model sometimes turned “next Tuesday” into a Sunday, or said “added it” without actually doing it.",
    flowInputs: [{ title: "User sentence", lines: ["Next Tuesday at 7", "add presentation prep"] }],
    flowConnectorLabel: "Request",
    flow: [
      { title: "Compute the date first", lines: ["The server turns “next Tuesday”", "into a real date"] },
      { title: "AI finds intent only", lines: ["Picks one of", "5 allowed functions"], highlighted: true },
      { title: "Confirm it ran", lines: ["Checks the change was saved;", "if not, retries or says so honestly"] },
    ],
    notes: [
      "The AI never gets the DB directly — only 5 functions: add, list, edit, complete, delete.",
      "Questions are answered straight from the DB without AI, and monthly numbers are computed by the DB; the AI only writes the review text (no made-up numbers).",
      "Result: on the same set of sentences, changes actually saved went from 1/6 to 6/6.",
    ],
  },
  troubleshooting: [
    {
      number: "01",
      title: "I added a Redis cache, but it did not get faster",
      paragraphs: [
        ["The cache hit rate was 44%, but ", { strong: "p95 response time did not change" }, " (1,667 → 1,677ms)."],
        [
          "Measuring each step showed the DB took only 47ms. The real bottleneck was the ",
          { strong: "JSON conversion and validation (CPU work)" },
          " that still ran after reading from the cache. Python runs CPU work one at a time (GIL), which capped throughput.",
        ],
        ["I ", { strong: "cached the finished response bytes" }, " and sent them as they were: 55 → 372 RPS."],
      ],
      beforeAfter: {
        before: "JSON conversion and validation on every cache hit (55 RPS)",
        after: "Cache the finished response bytes and send them as is (372 RPS)",
      },
    },
    {
      number: "02",
      title: "500 errors only under load",
      paragraphs: [
        ["Under concurrent requests, ", { strong: "0.2% failed with duplicate-key errors" }, "."],
        ["Two requests both checked “no saved row” and both tried to save — a ", { strong: "check-then-act race condition" }, "."],
        [
          "I combined the check and save into one ",
          { strong: "UPSERT (INSERT … ON CONFLICT DO UPDATE)" },
          ". The failure rate went to 0%, and I added a test that the same request gives the same result when repeated.",
        ],
      ],
      beforeAfter: {
        before: "Check if a saved row exists → save if not (two requests save at once)",
        after: "One INSERT … ON CONFLICT DO UPDATE does the check and the save",
      },
    },
    {
      number: "03",
      title: "When the cache emptied, the same heavy query piled up",
      paragraphs: [
        ["Right after adding a to-do cleared the cache, ", { strong: "50 requests started the same heavy query at once" }, " (cache stampede)."],
        [{ strong: "A Redis SET NX lock" }, " lets only one request recompute; the others wait and then use the cache."],
        ["The lock has a TTL, and a request that waits too long computes it itself — ", { strong: "availability comes first" }, "."],
      ],
      beforeAfter: {
        before: "All 50 requests run the same query on the DB right after the cache is cleared",
        after: "SET NX lock: one request computes, others wait and use the cache (lock TTL · compute if waiting too long)",
      },
    },
  ],
  lesson: [
    "When outside AI APIs were no longer an option, ",
    { strong: "keeping the AI calls separate from the start" },
    " let me switch to a local model by changing 3 lines of config. For cache invalidation, I kept it simple: bumping a version number by 1 clears all related caches at once.",
  ],
  featureDetails: [
    {
      title: "Voice input — press ⌘⇧S, speak, and it becomes a to-do",
      description: "From any app, one shortcut sends what you say straight to the assistant. The goal was to make it work with no extra cost or install.",
      flow: [
        { title: "Press ⌘⇧S", detail: "A global shortcut opens the input from any app." },
        { title: "Live transcript", detail: "Words appear while you speak." },
        { title: "Auto send", detail: "If nothing changes for 1.6 seconds, you are done speaking." },
        { title: "Assistant handles it", detail: "Sent to the same /chat as keyboard input." },
      ],
      options: [
        { name: "Web Speech API", reason: "Works only inside a browser, so it cannot be used with a Mac app's global shortcut" },
        { name: "Whisper (local)", reason: "Accurate, but the model must be installed and run separately, and no words show while speaking" },
        { name: "Free STT API", reason: "Needs key management and has usage limits, and the voice leaves the device" },
        { name: "Apple Speech", reason: "Built into macOS, free with no install. Live partial results in Korean, processed on the device on supported Macs", chosen: true },
      ],
      lists: [
        {
          title: "Implementation",
          items: [
            "Two Carbon global hotkeys (⌘⇧D · ⌘⇧S) come in as one event and are told apart by ID — no Accessibility permission needed",
            "Live transcript with AVAudioEngine → SFSpeechAudioBufferRecognitionRequest",
            "Closes with a notice after 8 seconds of silence",
            "Remaining to-do titles go in as contextualStrings to help recognize common words",
            "Typing while listening stops the transcript so you can fix and send; Enter sends now, Esc cancels",
          ],
        },
        {
          title: "Permissions · release",
          items: [
            "Microphone and speech recognition descriptions added to Info.plist — without them the app quits when it asks",
            "If permission is denied, a notice says where to turn it on in System Settings",
            "Documented that rebuilding with ad-hoc signing may ask for permission again",
          ],
        },
      ],
      result: "Shortcut → speak → to-do saved, in one go. It costs nothing extra, and it reuses the same assistant API, so the backend did not change.",
    },
  ],
};

const anyThingISee: CaseStudy = {
  slug: "anythingisee",
  order: "06",
  name: "AnyThingISee Web",
  summary: "The official intro and download site for AnyThingISee, a Windows disassembler and decompiler. I also run the download counting and admin stats",
  screenshotLabel: "AnyThingISee official site — intro · download · latest release",
  screenshotSrc: "/images/project-anythingisee-screen.webp",
  screenshotWidth: 1600,
  screenshotHeight: 1000,
  extraScreenshots: [
    {
      src: "/images/project-anythingisee-features.webp",
      width: 1600,
      height: 1000,
      label: "Features — C pseudocode · flow graph",
    },
    {
      src: "/images/project-anythingisee-login.webp",
      width: 1600,
      height: 1000,
      label: "Login — Google · GitHub · email",
    },
  ],
  service: {
    title: "The official website of a Windows program in real use",
    description:
      "One place for the AnyThingISee Free Edition intro, performance comparison, downloads, release notes, and contact. It supports Korean, English, and Japanese. I did the planning, design, frontend, backend, DB, and deployment alone (44 commits, 40 PRs merged).",
    link: { label: "kkinomalo.com", href: "https://kkinomalo.com" },
    repository: { label: "github.com/kkinomalo/AnyThingISee-web", href: "https://github.com/kkinomalo/AnyThingISee-web" },
  },
  period: "2026.11",
  stack: [
    {
      title: "Frontend",
      items: [{ name: "Next.js 16 (App Router)" }, { name: "React 19" }, { name: "TypeScript" }, { name: "Tailwind CSS 4" }, { name: "next-intl" }],
    },
    {
      title: "Backend · DB",
      items: [{ name: "Supabase (PostgreSQL · Auth · RLS)" }, { name: "Zod" }, { name: "Resend" }],
    },
    {
      title: "Tests · deploy",
      items: [{ name: "Vitest" }, { name: "GitHub Actions CI" }, { name: "Vercel (icn1 · Cron · Web Analytics)" }],
    },
  ],
  team: { type: "Solo project", role: "Planning · design · frontend · backend · DB · deployment" },
  roles: [
    {
      title: "Service",
      items: [
        "Service intro · performance comparison with other disassemblers · FAQ",
        "GitHub Releases API: download page, release note list and detail",
        "Google · GitHub · email login (Supabase Auth)",
        "Contact form + email alerts (Resend)",
      ],
    },
    {
      title: "Operations · admin",
      items: ["Download stats chart · CSV export · contact list", "SEO: sitemap · robots · hreflang per language · canonical · OG images"],
    },
    {
      title: "How I worked",
      items: [
        "Issue → feat/<number> branch → dev PR → main deploy",
        "Every PR runs lint · type check · tests · build in GitHub Actions",
        "Tests fail if translation keys differ between languages, so no text goes missing",
      ],
    },
  ],
  architecture: {
    description:
      "AnyThingISee Web system architecture: the browser calls Next.js on Vercel (Seoul region). Next.js reads and writes Supabase (PostgreSQL · Auth), gets release data from the GitHub Releases API, and sends contact alerts with Resend. Vercel Cron saves GitHub download counts once a day.",
    viewBox: [1000, 540],
    groups: [{ label: "Vercel · Seoul (icn1)", icon: "vercel", at: [230, 40], size: [300, 470] }],
    nodes: [
      { id: "browser", at: [100, 200], icon: "browser", label: "Browser", caption: "Korean · English · Japanese" },
      { id: "nextjs", at: [380, 170], icon: "nextjs", label: "Next.js (App Router)", caption: "Pages · API · admin" },
      { id: "cron", at: [380, 410], icon: "vercel", label: "Vercel Cron", caption: "Saves download counts daily" },
      { id: "supabase", at: [820, 410], icon: "supabase", label: "Supabase", caption: "PostgreSQL · Auth · RLS" },
      { id: "github", at: [820, 240], icon: "github", label: "GitHub Releases API", caption: "Releases · download files" },
      { id: "resend", at: [820, 70], icon: "mail", label: "Resend", caption: "Contact alert emails" },
    ],
    edges: [
      { from: "browser", to: "nextjs" },
      { from: "nextjs", to: "supabase" },
      { from: "nextjs", to: "github" },
      { from: "nextjs", to: "resend", oneWay: true },
      { from: "cron", to: "github" },
      { from: "cron", to: "supabase", oneWay: true },
    ],
    notes: [
      [
        "Download links go through my own API to be recorded, then ",
        { strong: "302 redirect to the GitHub file" },
        ". Release data comes from the GitHub Releases API.",
      ],
      [
        { strong: "Vercel Cron" },
        " saves GitHub's official download_count per day once a day, to cross-check my own counts. It is an UPSERT by (date, version, file), so running it several times a day makes no duplicates, and the endpoint is protected by a Bearer secret.",
      ],
      ["If the GitHub API fails, ", { strong: "default release data is used instead" }, ", so builds and pages do not stop."],
      ["Every table has RLS, and a new contact message sends an alert email through Resend."],
    ],
  },
  designDecision: {
    title: "Design decision — a failed record never blocks a download",
    description: "I had to count downloads myself, but a DB error or delay while recording must not slow down or block the user's download.",
    flowInputs: [{ title: "Download click", lines: ["/api/download/", "[tag]/[file]"] }],
    flowConnectorLabel: "Request",
    flow: [
      { title: "Answer 302 right away", lines: ["Redirect to the", "GitHub file address"], highlighted: true },
      { title: "Record after the response", lines: ["Handled with Next.js after()", "downloads work even if the DB fails"] },
      { title: "Filter what to record", lines: ["Bots and HEAD requests (link", "previews) are not recorded"] },
    ],
    notes: [
      "Raw IP and User-Agent are never stored. Duplicates are found with a SHA-256 hash of IP + UA + date + a server secret. Because the date is mixed in, the same person gets a different value the next day, so long-term tracking is impossible.",
      "Admins are set with Supabase app_metadata.role, which users cannot change themselves. Non-admins get 404, not 403, so the admin pages stay hidden.",
      "Contact messages are limited to 3 per 10 minutes for the same visitor hash to stop spam.",
    ],
  },
  troubleshooting: [
    {
      number: "01",
      title: "CI builds failed with GitHub API 403",
      paragraphs: [
        ["When building in GitHub Actions, the request for release data failed with ", { strong: "403" }, "."],
        ["Shared GitHub Actions runner IPs often hit the GitHub API's ", { strong: "limit for anonymous requests" }, "."],
        ["In CI, requests now ", { strong: "authenticate with GITHUB_TOKEN" }, ", and I added code that falls back to defaults if the API fails."],
      ],
      beforeAfter: {
        before: "Anonymous requests → shared runner IP over the limit, 403, build failed",
        after: "Requests with GITHUB_TOKEN + default release data on failure",
      },
    },
    {
      number: "02",
      title: "Alert emails did not go out before the mail domain was verified",
      paragraphs: [
        ["Before the sending domain was verified, ", { strong: "contact alert emails from Resend were not sent" }, "."],
        ["Until the domain is verified, it now ", { strong: "switches to Resend's test sender address" }, " automatically."],
      ],
      beforeAfter: {
        before: "Sending from an unverified domain → no alert email",
        after: "Switch to the test sender address until the domain is verified",
      },
    },
    {
      number: "03",
      title: "Made responses faster",
      paragraphs: [
        ["I moved the server region to ", { strong: "Seoul (icn1)" }, " to be closer to the DB and users."],
        ["Login checks now run ", { strong: "only on pages that need them" }, ", not on every page."],
        ["A loading screen shows while admin data loads, instead of a blank page."],
      ],
      beforeAfter: {
        before: "Default region · login check on every page · blank screen while loading",
        after: "Seoul region · login check only where needed · loading screen",
      },
    },
  ],
  lesson: [
    "For the performance comparison, ",
    { strong: "I only published numbers I measured myself and documented how I measured them" },
    ". Tests fail if translation keys differ between languages, so missing translations are caught at the PR stage.",
  ],
};

export const caseStudies: CaseStudy[] = [capTeam, focusOn, ttlAdvisor, aiTodo, anyThingISee];
