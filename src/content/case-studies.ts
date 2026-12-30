import type { CaseStudy } from "./case-study-types";

const capTeam: CaseStudy = {
  slug: "capteam",
  order: "02",
  name: "CapTeam",
  summary: "흩어진 캡스톤 운영(팀·공지·채팅·활동 일지)을 하나의 도메인으로 묶은 학교 협업 플랫폼입니다",
  screenshotLabel: "CapTeam 서비스 첫 화면 — 설문 기반 캡스톤 팀 빌딩",
  screenshotSrc: "/images/project-capteam-screen.webp",
  screenshotWidth: 1048,
  screenshotHeight: 524,
  service: {
    title: "학교 캡스톤 협업 플랫폼",
    description:
      "학생과 교사가 같은 정보를 보더라도 수행하는 작업과 권한이 다릅니다. 팀 관리·공지·활동 일지·메시지를 역할 기반으로 한곳에서 관리합니다.",
    link: { label: "capteam.choies.kr", href: "https://capteam.choies.kr" },
  },
  period: "2026.03 ~ 2026.07",
  periodNote: "캡스톤 프로젝트 대상 수상",
  stack: [
    { title: "백엔드", items: [{ name: "Java 21" }, { name: "Spring Boot 3" }, { name: "Spring Security" }, { name: "MySQL" }] },
    { title: "통신 · 개발 도구", items: [{ name: "STOMP" }] },
    { title: "인프라", items: [{ name: "Docker" }, { name: "AWS EC2" }, { name: "Nginx" }, { name: "GitHub Actions" }] },
  ],
  team: { type: "팀 프로젝트", role: "백엔드 개발 담당" },
  roles: [
    {
      title: "Backend",
      items: [
        "Access / Refresh Token 분리, Spring Security 인가 정책",
        "사전 등록 학교 계정 기반 로그인, 최초 비밀번호 해시 저장",
        "공지 · 활동 일지 CRUD (DTO · Service · JPA 계층 분리)",
        "STOMP 팀 채널 실시간 메시지 + 이력 엔티티 분리",
      ],
    },
    {
      title: "Infra",
      items: ["EC2 · Nginx · Docker, HTTPS 도메인 연결", "GitHub Actions → EC2 자동 배포"],
    },
  ],
  architecture: {
    description:
      "CapTeam 시스템 아키텍처: React 클라이언트가 AWS EC2의 Spring Boot와 통신하고, Spring Boot는 Python 분석 서버 · MySQL과 연결된다. Python 분석 서버는 OpenAI API로 팀 매칭 후보를 만들고, 파일 · 로그는 Amazon S3에 저장한다.",
    viewBox: [1000, 540],
    groups: [{ label: "AWS EC2", icon: "aws", at: [220, 40], size: [480, 470] }],
    nodes: [
      { id: "react", at: [100, 230], icon: "react", label: "React Client", caption: "웹 화면" },
      { id: "spring", at: [340, 230], icon: "spring", label: "Core 서버 (Spring Boot)", caption: "설문 · 팀 · 채팅" },
      { id: "python", at: [590, 230], icon: "python", label: "분석 서버 (Python)", caption: "팀 매칭 후보 생성" },
      { id: "mysql", at: [465, 410], icon: "mysql", label: "Main DB (MySQL)" },
      { id: "s3", at: [880, 80], icon: "aws", label: "Amazon S3", caption: "파일 · 로그 저장" },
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
      ["사용자는 ", { strong: "React 웹" }, "에서 로그인 · 설문 · 팀 생성 · 채팅 · 공지 · 일지를 이용합니다."],
      [
        { strong: "Spring Boot" },
        "가 설문 · 팀 생성 비즈니스 로직을 처리하고, 사용자 정보는 ",
        { strong: "MySQL" },
        ", 파일 · 로그는 ",
        { strong: "S3" },
        "에 저장합니다.",
      ],
      [
        { strong: "Python 분석 서버" },
        "가 OpenAI로 학생을 분석해 팀 매칭 후보와 이유를 만들고, 결과를 Spring Boot에 전달합니다.",
      ],
      ["팀 채팅은 ", { strong: "STOMP 채널 구독" }, " 방식으로 전달하고, 메시지는 별도 엔티티로 이력을 유지합니다."],
    ],
  },
  designDecision: {
    title: "설계 결정 — UserTeam 연결 엔티티로 팀 소속 표현",
    background: [
      "User와 Team은 다대다처럼 보이지만, 팀장과 팀원을 구분하고 소속을 기준으로 권한을 검증해야 했습니다.",
    ],
    choice: [
      "@ManyToMany 대신 ",
      { strong: "UserTeam을 별도 엔티티" },
      "로 모델링하고 역할(teamRole)을 저장했습니다.",
    ],
    diagramCode: "User (1) ── (N) UserTeam (N) ── (1) Team\n                   └─ teamRole: LEADER / MEMBER",
    benefits: [
      "관계에 역할 · 가입 시점 등 속성을 추가할 수 있습니다.",
      "팀장 권한을 사용자 전역 권한과 구별할 수 있습니다.",
      "팀 탈퇴 · 학기 종료 등 관계의 생명주기를 관리하기 쉽습니다.",
    ],
    notes: [
      "후속 검증: “한 팀에 팀장은 한 명” 규칙은 서비스 로직뿐 아니라 동시 요청 정합성까지 검증할 예정입니다.",
    ],
  },
  troubleshooting: [
    {
      number: "01",
      title: "HTTPS 환경에서 HTTP API 요청이 차단됐습니다",
      paragraphs: [
        [
          "HTTPS로 배포된 프론트엔드에서 EC2의 HTTP API를 호출하자 요청이 막혔습니다. 처음엔 CORS 문제로 봤지만 ",
          { strong: "Spring Boot 로그에 요청이 남지 않았고" },
          ", 브라우저 콘솔에 Mixed Content 오류가 찍혀 있었습니다.",
        ],
        [
          "Mixed Content는 요청이 서버에 도달하기 전에 ",
          { strong: "브라우저가 차단" },
          "하는 문제이고, CORS는 서버가 다른 출처를 허용할지 정하는 정책입니다. 백엔드 CORS 설정만으로는 해결할 수 없었습니다.",
        ],
        [
          { strong: "Nginx에 HTTPS를 적용" },
          "하고 리버스 프록시로 Spring Boot에 전달하도록 바꾼 뒤, 프론트 API 주소를 HTTPS 도메인으로 변경했습니다. CORS 허용 출처도 실제 프론트 주소 기준으로 다시 설정해 일반 · 인증 API 모두 정상 동작을 확인했습니다.",
        ],
      ],
      beforeAfter: {
        before: "HTTPS 프론트 → http://EC2:8080 (브라우저 차단)",
        after: "HTTPS 프론트 → https://도메인 → Nginx → Spring Boot",
      },
    },
    {
      number: "02",
      title: "GitHub Actions 배포 중 SSH 인증이 실패했습니다",
      paragraphs: [
        [
          "Actions에서 EC2로 배포하는 단계에서 ",
          { strong: "ssh: handshake failed" },
          " 오류가 났습니다. 보안 그룹을 의심했지만 연결 자체는 되었고, ",
          { strong: "인증 단계" },
          "에서 실패하고 있었습니다.",
        ],
        [
          "Secret에 등록한 개인 키가 인증 수단으로 정상 로드되지 않았습니다. 게다가 EC2가 직접 git pull 하는 구조라 ",
          { strong: "SSH 인증과 GitHub 저장소 인증에 동시에 의존" },
          "하고 있었습니다.",
        ],
        [
          "Runner에서 키 파일 권한을 600으로 제한하고 ",
          { strong: "ssh-keygen -y -f로 키 형식을 먼저 검증" },
          "했습니다. 소스는 Actions에서 tar로 패키징해 전송하고, EC2는 압축 해제 · docker build · 컨테이너 재생성만 하도록 책임을 나눴습니다.",
        ],
      ],
      code: "ssh: handshake failed\nunable to authenticate, attempted methods [none]",
      beforeAfter: {
        before: "EC2가 비공개 저장소를 git pull (EC2에 GitHub 인증 정보 보관)",
        after: "Actions: checkout → 키 검증 → tar 전송 / EC2: 빌드 · 실행만 담당",
      },
    },
  ],
  lesson: [
    "배포 문제는 명령을 재시도하기보다 ",
    { strong: "네트워크 연결 · SSH 인증 · 소스 전달 · 컨테이너 실행 단계를 나눠" },
    " 확인해야 합니다. CI가 배포 대상을 확정하고 서버는 실행 환경에 집중하도록 책임을 나누는 것이 보안과 유지보수 모두에 유리했습니다.",
  ],
};

const focusOn: CaseStudy = {
  slug: "focuson",
  order: "03",
  name: "FocusOn",
  summary: "목표 하나만 정하면 포키가 집중을 도와주는 학습 보조 서비스 (macOS 앱 + Chrome 확장)",
  screenshotLabel: "FocusOn 홈 — 오늘의 목표 설정과 집중 달력 · 지난 목표",
  screenshotSrc: "/images/project-focuson-home.webp",
  screenshotWidth: 1313,
  screenshotHeight: 679,
  service: {
    title: "학습 집중 흐름 분석 서비스",
    description:
      "사용자가 설정한 학습 목표와 활동 맥락을 연결합니다. 백엔드에서 사용자 설정, 목표·세션, 리포트·패턴 API를 맡아 데이터 검증과 동시 요청 정합성을 다뤘습니다.",
    link: { label: "focuson-landing-page.vercel.app", href: "https://focuson-landing-page.vercel.app" },
    repository: { label: "github.com/What-a-move/FocusOn", href: "https://github.com/What-a-move/FocusOn" },
  },
  period: "2026.09 ~ 진행 중",
  stack: [
    {
      title: "백엔드",
      items: [{ name: "Java 25" }, { name: "Spring Boot 4.1" }, { name: "Spring Security" }, { name: "Spring Data JPA" }, { name: "PostgreSQL 17" }],
    },
    { title: "통신 · 개발 도구", items: [{ name: "Flyway" }, { name: "Swagger" }] },
    { title: "인프라", items: [{ name: "Docker" }] },
  ],
  team: { type: "팀 프로젝트", role: "백엔드 개발 담당" },
  roles: [
    {
      title: "사용자 설정",
      items: ["프로필 · 동의 · 집중 설정 · 분석 제외 도메인 API", "도메인 정규화 · 중복 제거 · 개수 제한"],
    },
    {
      title: "학습 목표 · 세션",
      items: ["목표 CRUD + 입력값 · 소유권 검증, soft delete", "세션 시작 · 활성 세션 조회, 사용자별 활성 세션 제약", "멱등성 키로 중복 세션 생성 방지"],
    },
    {
      title: "DB · 검증",
      items: ["PostgreSQL 제약 + Flyway migration 이력 관리", "Swagger 수동 확인, 자동 테스트, 격리 PostgreSQL 동시 요청 검증"],
    },
    {
      title: "세션 진행 · 정리",
      items: [
        "멈춤 · 재개 · 연장 · 종료 API",
        "하트비트로 끊긴 세션 정리",
        "목표 도달 뒤 대기 구간을 저장하고 리포트 집계에서 제외",
        "기록 보관 기간 정책 (1년, 판정 근거 90일)",
      ],
    },
    {
      title: "리포트 · 패턴",
      items: ["회차 요약 API: 판정별 시간 · 집중 흐름 · 할 일별 시간", "누적 패턴 API: 잘 집중한 시간대 · 할 일 유형별 집중률", "일간 기록 · 집중 달력 API"],
    },
    {
      title: "학습 노트 · AI 연동",
      items: ["AI 학습 정리 비동기 처리, 동의 철회 시 중단", "목표 구체화 API", "포키 알림 정책 일부 (팀원과 공동)"],
    },
    {
      title: "배포",
      items: ["EC2 자동 배포", "배포 전 DB 백업 · 복원 확인"],
    },
  ],
  intro: {
    title: "목표 하나만 정하면 포키가 곁에서 집중을 도와주는 학습 보조 서비스",
    description: "macOS 앱과 Chrome 확장 프로그램으로 학습 흐름을 살펴보고, 목표에서 벗어나면 캐릭터 ‘포키’가 알려 줍니다.",
    flow: [
      { title: "할 일 정하기", detail: "AI가 범위를 정리하고 질문으로 구체화합니다. 한 번에 최대 3개까지 정합니다." },
      { title: "집중하기", detail: "5분~12시간 중에서 시간을 정합니다. 멈춤·재개·연장을 할 수 있습니다." },
      { title: "관련성 판단·알림", detail: "활성 앱과 Chrome 페이지가 목표와 관련 있는지 판단해 포키가 알립니다. 강도 3단계, 휴식 제안." },
      { title: "집중 리포트", detail: "목표 활동·다른 활동·판단 보류·분석 제외 시간을 시간 흐름으로 보여 줍니다." },
    ],
    screens: [
      { src: "/images/project-focuson-flow-scope.webp", width: 1328, height: 864, label: "AI가 할 일의 공부 범위를 정리" },
      { src: "/images/project-focuson-flow-alert.webp", width: 1328, height: 864, label: "딴짓이 이어지면 포키가 알림" },
      { src: "/images/project-focuson-flow-report.webp", width: 1328, height: 864, label: "끝나면 활동별 시간을 리포트로" },
    ],
    points: [
      {
        english: "Record",
        label: "쌓이는 기록",
        items: [
          "학습 노트 — 회차마다 한눈에 보기 · 핵심 개념 · 다음 할 일 정리",
          "집중 기록 — 날짜별 기록, 시간대·할 일 유형별 패턴",
          "집중 달력 — 오늘 집중 시간과 연속 일수",
        ],
      },
      {
        english: "Privacy",
        label: "개인정보 원칙",
        items: ["카메라는 동의한 경우에만 기기 안에서 처리합니다. 화면 캡처와 카메라 영상은 저장하지 않고, 분석에서 뺄 앱·사이트를 직접 지정할 수 있습니다."],
      },
    ],
  },
  architecture: {
    description:
      "FocusOn 시스템 아키텍처: macOS 앱(Electron)과 Chrome 확장이 학교 제공 AWS EC2 한 대의 Docker Compose로 운영되는 Spring Boot에 HTTPS · REST로 요청합니다. Spring Boot는 Python(FastAPI) 분석 서버와 PostgreSQL에 연결되고, 로그인은 Google OAuth 2.0을 씁니다.",
    viewBox: [1000, 540],
    groups: [{ label: "AWS EC2 · Docker Compose (학교 제공 1대)", icon: "aws", at: [230, 40], size: [480, 470] }],
    nodes: [
      { id: "electron", at: [100, 130], icon: "electron", label: "macOS 앱 (Electron)", caption: "세션 제어 · 카메라 분석" },
      { id: "chrome", at: [100, 340], icon: "chrome", label: "Chrome 확장", caption: "탭 이동 흐름 수집" },
      { id: "spring", at: [360, 230], icon: "spring", label: "Core 서버 (Spring Boot)", caption: "인증 · 요청 처리" },
      { id: "python", at: [600, 230], icon: "python", label: "분석 서버 (Python)", caption: "화면 분류 · 외부 AI 판정" },
      { id: "postgresql", at: [360, 420], icon: "postgresql", label: "Main DB (PostgreSQL)" },
      { id: "google", at: [880, 80], icon: "google", label: "Google OAuth", caption: "소셜 로그인" },
    ],
    edges: [
      { from: "electron", to: "spring", label: "HTTPS · REST" },
      { from: "chrome", to: "spring", label: "HTTPS · REST" },
      { from: "spring", to: "python", label: "HTTP · REST" },
      { from: "spring", to: "postgresql", label: "JDBC" },
      { from: "spring", to: "google", label: "OAuth 2.0" },
    ],
    notes: [
      ["macOS 앱(세션 제어 · 카메라 분석)과 Chrome 확장(이동 흐름 수집)이 ", { strong: "HTTPS · REST" }, "로 Spring Boot에 요청합니다."],
      [
        "Spring Boot가 인증을 처리하고 ",
        { strong: "Python(FastAPI) 분석 서버" },
        "에 판단을 요청합니다. 분석 서버는 E5로 화면을 분류하고, 목표 판정과 학습 정리는 외부 AI를 씁니다. 기록은 PostgreSQL에 저장합니다.",
      ],
      ["로그인은 ", { strong: "Google OAuth 2.0" }, ", 서버 전체는 학교에서 제공한 AWS EC2 한 대의 Docker Compose로 운영합니다."],
      [
        "학교에서 EC2를 한 대만 제공해 서버가 내려가면 DB도 함께 멈춥니다. 데이터는 서버 장애와 따로 지켜야 하므로, 자원이 허락되면 ",
        { strong: "DB를 별도 환경으로 분리" },
        "하는 것이 맞다고 봅니다.",
      ],
    ],
  },
  designDecision: {
    title: "설계 결정 — 목표 변경과 세션 시작의 정합성",
    description: "목표 수정 · 삭제와 학습 세션 시작이 동시에 들어오면, 세션에 저장되는 목표 문구가 어긋날 수 있습니다.",
    flowInputs: [
      { title: "세션 시작", lines: ["POST /sessions", "멱등성 키 포함"] },
      { title: "목표 수정 · 삭제", lines: ["PATCH · DELETE", "/goals/{id}"] },
    ],
    flowConnectorLabel: "동시 요청",
    flow: [
      { title: "사용자 행 잠금", lines: ["두 요청이 같은 순서로", "사용자 행 잠금을 획득"], highlighted: true },
      { title: "참조 검사", lines: ["활성 세션이 참조하는", "목표의 변경을 차단"] },
      { title: "스냅샷 유지", lines: ["종료된 세션은 당시", "목표 문구를 그대로 보존"] },
    ],
    notes: [
      "사용자별 활성 세션은 하나만 허용하고(DB 제약), 멱등성 키로 같은 요청의 중복 생성을 막습니다.",
      "목표 삭제는 soft delete로 처리해 종료된 세션의 목표 스냅샷을 유지합니다.",
      "검증: 격리 PostgreSQL에서 동시 출발과 잠금 대기를 유도해 허용 응답과 스냅샷 정합성을 확인했습니다.",
    ],
  },
  troubleshooting: [
    {
      number: "01",
      title: "분석 제외 도메인을 다시 저장하면 500이 발생했습니다",
      paragraphs: [
        [
          "사용자가 기존 분석 제외 도메인 목록을 그대로 다시 저장하면 ",
          { strong: "두 번째 요청에서 500 오류" },
          "가 났습니다.",
        ],
        [
          "기존 목록을 삭제한 뒤 같은 도메인을 다시 저장하는 과정에서, ",
          { strong: "삭제 SQL이 먼저 flush되지 않아" },
          " PostgreSQL의 (사용자, 도메인) 유일 제약과 충돌했습니다.",
        ],
        [
          "사용자 행을 잠가 같은 사용자의 목록 교체를 순서대로 처리하고, ",
          { strong: "기존 목록 삭제를 flush한 뒤" },
          " 새 목록을 저장하도록 수정했습니다. H2와 격리 PostgreSQL에서 동일한 50개 도메인을 두 번 교체하는 회귀 테스트로 확인했습니다.",
        ],
      ],
      beforeAfter: {
        before: "기존 목록 삭제 → 새 목록 저장 (flush 시 INSERT가 먼저 실행되어 unique 위반)",
        after: "사용자 행 잠금 → 기존 목록 삭제 → flush → 새 목록 저장",
      },
    },
  ],
  lesson: [
    "JPA에서 메서드 호출 순서와 실제 SQL 실행 시점은 다를 수 있습니다. ",
    { strong: "데이터베이스 제약과 flush 시점을 함께" },
    " 확인해야 한다는 것을 배웠습니다.",
  ],
};

/**
 * AI Todo Assistant: 사용자가 정리한 프로젝트 설명(2026.11.16) 기준.
 * 구현은 Claude Code로 했고 사용자는 기획 · 방향 결정 · 문제 발견 · 결과 검증을 맡았으므로, 역할도 그 기준으로 적는다.
 */
const aiTodo: CaseStudy = {
  slug: "ai-todo",
  order: "05",
  name: "AI Todo Assistant",
  summary: "말로 할 일을 추가 · 수정 · 완료하는 개인용 AI 비서입니다. 내 맥의 로컬 AI 모델로 외부 API 키 없이 동작합니다",
  screenshotLabel: "AI Todo Assistant 할 일 화면 — 오늘 · 다가오는 일 자동 분류",
  screenshotSrc: "/images/project-ai-todo-screen.webp",
  screenshotWidth: 1600,
  screenshotHeight: 1034,
  logoSrc: "/images/project-ai-todo-logo.webp",
  service: {
    title: "말로 관리하는 개인용 AI 할 일 비서",
    description:
      "\"다음주 화요일 7시 발표 준비 추가\"처럼 말하면 할 일을 추가 · 수정 · 완료 · 삭제합니다. Claude Code(AI 코딩 도구)로 구현하고, 기획 · 방향 결정 · 문제 발견 · 결과 검증을 직접 맡았습니다. 배포본은 로컬 모델이 없어 비서 기능만 꺼져 있습니다.",
    link: { label: "ai-todo-web-rho.vercel.app", href: "https://ai-todo-web-rho.vercel.app" },
    repository: { label: "github.com/parkjinuk09/ai-todo-assistant", href: "https://github.com/parkjinuk09/ai-todo-assistant" },
  },
  period: "2026.11.15 ~ 11.16",
  periodNote: "12.29 음성 입력 추가",
  stack: [
    {
      title: "백엔드",
      items: [{ name: "FastAPI" }, { name: "SQLAlchemy 2.0" }, { name: "Pydantic v2" }, { name: "PostgreSQL 16" }, { name: "Redis 7" }],
    },
    { title: "AI", items: [{ name: "Ollama (qwen2.5:7b)" }, { name: "Tool calling" }] },
    {
      title: "프론트엔드 · 앱",
      items: [{ name: "React 19" }, { name: "Vite" }, { name: "Tailwind CSS v4" }, { name: "PWA" }, { name: "Swift (AppKit)" }],
    },
    {
      title: "테스트 · 배포",
      items: [{ name: "pytest" }, { name: "k6" }, { name: "GitHub Actions" }, { name: "Vercel" }, { name: "Neon" }, { name: "Upstash" }],
    },
  ],
  team: { type: "개인 프로젝트", role: "기획 · 방향 결정 · 검증" },
  roles: [
    {
      title: "기획 · 방향 결정",
      items: [
        "할 일 · 캘린더 · 월간 기록 · 맥 빠른 추가(⌘⇧D) 기능 범위 기획",
        "외부 AI API를 쓸 수 없게 되자 로컬 모델(Ollama)로 전환 결정",
        "AI 권한을 5개 함수로 제한하고, 계산 · 조회는 코드가 맡도록 원칙 설정",
        "반복 · 되돌리기 · 검색, 마감 알림, 음성 입력(⌘⇧S) 추가 기획",
      ],
    },
    {
      title: "문제 발견 · 검증",
      items: [
        "k6 부하 테스트로 병목 · 경쟁 상태 · 캐시 몰림 발견",
        "단계별 측정으로 실제 병목(응답 변환 · 검증) 확인",
        "pytest 37개 · GitHub Actions로 회귀 검증",
      ],
    },
    {
      title: "구현 방식",
      items: ["Claude Code로 구현, 이슈 → PR 단위로 작업 (커밋 17개)"],
    },
  ],
  intro: {
    flow: [
      { title: "말하듯 입력", detail: "“다음주 화요일 7시 발표 준비 추가”처럼 쓰면 비서가 처리합니다." },
      { title: "할 일 관리", detail: "마감 기준 자동 분류, 반복 · 되돌리기 · 미루기 · 검색을 지원합니다." },
      { title: "맥에서 빠르게", detail: "⌘⇧D 입력창, ⌘⇧S 음성 입력, 마감 10분 전 알림." },
      { title: "돌아보기", detail: "캘린더와 월간 기록으로 완료율 · 마감 준수를 확인합니다." },
    ],
    screens: [
      { src: "/images/project-ai-todo-flow-chat.webp", width: 1328, height: 864, label: "말로 할 일을 조회하고 추가" },
      { src: "/images/project-ai-todo-flow-calendar.webp", width: 1328, height: 864, label: "캘린더로 일정 확인" },
      { src: "/images/project-ai-todo-flow-month.webp", width: 1328, height: 864, label: "월간 완료율과 AI 회고" },
    ],
    points: [
      {
        english: "Feature",
        label: "특징",
        items: [
          "외부 AI API 키 없이 내 맥의 로컬 모델(Ollama)로 동작합니다",
          "남은 할 일을 보고 뭐부터 할지 추천합니다",
          "PWA로 설치해 Dock에서 앱처럼 실행합니다",
        ],
      },
    ],
  },
  results: {
    condition: "k6 · 동시 사용자 50명 · 30초 · 할 일 3,000개",
    metrics: [
      { label: "처리량", before: "85.9 RPS", after: "372.6 RPS", change: "4.3배" },
      { label: "p95 응답시간", before: "1,072ms", after: "252ms", change: "76% 감소" },
      { label: "읽기 전용 처리량", before: "92.0 RPS", after: "864.3 RPS", change: "9.4배" },
      { label: "부하 시 실패율", before: "0.2%", after: "0%" },
      { label: "지난 달 리포트 AI 호출", before: "요청마다", after: "월 1회" },
    ],
  },
  architecture: {
    description:
      "AI Todo Assistant 시스템 아키텍처: React 웹(PWA)과 Mac 앱이 FastAPI 서버로 요청하고, FastAPI는 로컬 Ollama 모델로 의도를 파악하며 PostgreSQL에 할 일을, Redis에 응답 캐시와 락을 둔다.",
    viewBox: [1000, 520],
    groups: [],
    nodes: [
      { id: "react", at: [120, 140], icon: "react", label: "React 웹 (PWA)", caption: "할 일 · 캘린더 · 월간 기록" },
      { id: "mac", at: [120, 370], icon: "apple", label: "Mac 앱 (Swift)", caption: "⌘⇧D 빠른 추가" },
      { id: "fastapi", at: [470, 250], icon: "fastapi", label: "API 서버 (FastAPI)", caption: "검증 · 캐시 규칙 한 곳" },
      { id: "ollama", at: [840, 80], icon: "ai", label: "LLM (Ollama)", caption: "qwen2.5:7b · 의도 파악" },
      { id: "postgresql", at: [840, 250], icon: "postgresql", label: "Main DB (PostgreSQL)", caption: "할 일 · 통계 계산" },
      { id: "redis", at: [840, 420], icon: "redis", label: "Cache (Redis)", caption: "응답 캐시 · 락" },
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
        "사용자는 ",
        { strong: "React 웹(PWA)" },
        "과 ",
        { strong: "Mac 메뉴 막대 앱" },
        "을 씁니다. Mac 앱은 어느 앱에서든 ⌘⇧D로 한 줄을 입력하면 결과를 맥 알림으로 알려 줍니다.",
      ],
      [
        "AI 비서 경로와 일반 API가 ",
        { strong: "같은 서비스 코드" },
        "를 써서 검증 · 캐시 규칙이 한 곳에 있습니다.",
      ],
      [
        "AI는 내 맥에서 도는 ",
        { strong: "Ollama 로컬 모델" },
        "로 의도만 파악하고, 숫자 계산과 조회는 ",
        { strong: "PostgreSQL" },
        "이, 응답 캐시와 재계산 락은 ",
        { strong: "Redis" },
        "가 맡습니다.",
      ],
      ["배포본은 Vercel · Neon(Postgres) · Upstash(Redis)로 운영하며, 로컬 모델이 없어 비서 기능만 꺼집니다."],
    ],
  },
  designDecision: {
    title: "설계 결정 — 계산 · 조회는 코드가, 의도 파악만 AI가",
    description:
      "작은 로컬 모델은 \"다음주 화요일\"을 일요일로 계산하거나, \"추가했어\"라고 답하고 실제로는 실행하지 않는 경우가 있었습니다.",
    flowInputs: [{ title: "사용자 문장", lines: ["다음주 화요일 7시", "발표 준비 추가"] }],
    flowConnectorLabel: "요청",
    flow: [
      { title: "날짜 미리 계산", lines: ["서버가 \"다음주 화요일\"을", "실제 날짜로 계산해 전달"] },
      { title: "AI는 의도만 파악", lines: ["허용된 5개 함수 중", "무엇을 할지만 결정"], highlighted: true },
      { title: "실행 확인", lines: ["실제 반영 여부를 확인하고", "안 됐으면 다시 시키거나 정직하게 답변"] },
    ],
    notes: [
      "AI에게 DB를 직접 주지 않고 추가 · 조회 · 수정 · 완료 · 삭제 5개 함수만 허용합니다.",
      "조회 질문은 AI 없이 DB에서 바로 답하고, 월간 통계 숫자도 DB가 계산해 AI에게는 결과만 줘서 회고 문장만 쓰게 합니다(숫자 환각 방지).",
      "결과: 같은 문장 세트 기준 실제 반영률 1/6 → 6/6.",
    ],
  },
  troubleshooting: [
    {
      number: "01",
      title: "Redis 캐시를 붙였는데 빨라지지 않았습니다",
      paragraphs: [
        ["캐시 적중률이 44%인데도 ", { strong: "p95 응답시간이 그대로" }, "였습니다(1,667 → 1,677ms)."],
        [
          "단계별로 측정해 보니 DB 조회는 47ms뿐이었고, 진짜 병목은 캐시에서 꺼낸 뒤에도 반복되던 ",
          { strong: "JSON 변환 · 검증(CPU 작업)" },
          "이었습니다. Python은 CPU 작업을 한 번에 하나씩 처리(GIL)해서 처리량이 막혔습니다.",
        ],
        ["변환이 끝난 ", { strong: "응답 바이트를 그대로 캐시" }, "하고 그대로 응답하도록 바꿔 55 → 372 RPS가 됐습니다."],
      ],
      beforeAfter: {
        before: "캐시 적중 후에도 매번 JSON 변환 · 검증 (55 RPS)",
        after: "변환이 끝난 응답 바이트를 캐시해 그대로 응답 (372 RPS)",
      },
    },
    {
      number: "02",
      title: "부하 테스트에서만 500 에러가 났습니다",
      paragraphs: [
        ["동시 요청 시 ", { strong: "0.2%가 중복 키 에러" }, "로 실패했습니다."],
        [
          "두 요청이 동시에 \"저장본 없음\"을 확인하고 둘 다 저장을 시도하는 ",
          { strong: "check-then-act 경쟁 상태" },
          "였습니다.",
        ],
        [
          "확인과 저장을 하나로 합친 ",
          { strong: "UPSERT(INSERT … ON CONFLICT DO UPDATE)" },
          "로 바꿔 실패율 0%가 됐고, 같은 요청을 반복해도 결과가 같은지 확인하는 테스트를 추가했습니다.",
        ],
      ],
      beforeAfter: {
        before: "저장본이 있는지 확인 → 없으면 저장 (두 요청이 동시에 저장 시도)",
        after: "INSERT … ON CONFLICT DO UPDATE 한 번으로 확인과 저장을 처리",
      },
    },
    {
      number: "03",
      title: "캐시가 비는 순간 같은 무거운 계산이 몰렸습니다",
      paragraphs: [
        ["할 일 추가로 캐시가 지워진 직후, ", { strong: "50개 요청이 동시에 같은 무거운 계산" }, "을 시작했습니다(cache stampede)."],
        [
          { strong: "Redis SET NX 락" },
          "으로 한 요청만 다시 계산하고, 나머지는 기다렸다가 캐시를 쓰게 했습니다.",
        ],
        [
          "락에는 유효기간(TTL)을 두고, 너무 오래 기다리면 직접 계산하도록 해 ",
          { strong: "가용성을 우선" },
          "했습니다.",
        ],
      ],
      beforeAfter: {
        before: "캐시 삭제 직후 50개 요청이 모두 같은 계산을 DB에서 실행",
        after: "SET NX 락으로 한 요청만 계산, 나머지는 대기 후 캐시 사용 (락 TTL · 대기 초과 시 직접 계산)",
      },
    },
  ],
  lesson: [
    "외부 AI API를 쓸 수 없게 됐을 때, ",
    { strong: "처음부터 AI 호출 부분을 분리해 둔 덕분에" },
    " 설정 3줄만 바꿔 로컬 모델로 전환할 수 있었습니다. 캐시 무효화도 버전 번호를 1 올리는 것만으로 관련 캐시 전체를 한 번에 처리하도록 단순하게 유지했습니다.",
  ],
  featureDetails: [
    {
      title: "음성 입력 — ⌘⇧S를 누르고 말하면 할 일로 등록",
      description: "어느 앱에서든 단축키 하나로 말하면 비서에게 바로 전달합니다. 추가 비용과 설치 없이 동작하는 것이 목표였습니다.",
      flow: [
        { title: "⌘⇧S 입력", detail: "어느 앱에서든 전역 단축키로 입력창을 엽니다." },
        { title: "실시간 받아쓰기", detail: "말하는 동안 글자가 바로 표시됩니다." },
        { title: "자동 전송", detail: "1.6초 동안 바뀌지 않으면 말이 끝난 것으로 봅니다." },
        { title: "비서 처리", detail: "키보드 입력과 같은 /chat 으로 보냅니다." },
      ],
      options: [
        { name: "Web Speech API", reason: "브라우저 안에서만 동작해 맥 앱의 전역 단축키로는 쓸 수 없음" },
        { name: "Whisper (로컬)", reason: "정확하지만 모델을 따로 설치 · 실행해야 하고, 말하는 동안 글자가 안 보임" },
        { name: "무료 STT API", reason: "키 관리와 사용량 제한이 있고, 음성이 외부로 나감" },
        { name: "Apple Speech", reason: "macOS 내장이라 무료 · 설치 없음. 한국어 실시간 부분 결과, 지원되는 맥에서는 기기 안에서 처리", chosen: true },
      ],
      lists: [
        {
          title: "구현",
          items: [
            "Carbon 전역 핫키 두 개(⌘⇧D · ⌘⇧S)를 이벤트 하나로 받고 ID로 구분 — 손쉬운 사용 권한 불필요",
            "AVAudioEngine → SFSpeechAudioBufferRecognitionRequest 로 실시간 받아쓰기",
            "8초 동안 아무 말이 없으면 닫고 알림",
            "남은 할 일 제목을 contextualStrings 로 넘겨 자주 쓰는 단어의 인식을 보정",
            "듣는 중에 타이핑하면 받아쓰기를 멈추고 고쳐서 전송, Enter 즉시 전송 · Esc 취소",
          ],
        },
        {
          title: "권한 · 배포",
          items: [
            "Info.plist 에 마이크 · 음성 인식 사용 설명 추가 — 없으면 권한을 묻는 순간 앱이 종료됨",
            "권한을 거절하면 시스템 설정의 어느 메뉴에서 켜는지 알림으로 안내",
            "ad-hoc 서명으로 다시 빌드하면 권한을 다시 물을 수 있다는 점을 문서화",
          ],
        },
      ],
      result: "단축키 → 말하기 → 할 일 등록을 한 번에 처리합니다. 추가 비용은 0원이고, 같은 비서 API를 재사용해 백엔드는 바꾸지 않았습니다.",
    },
  ],
};

/**
 * TTL Advisor: 사용자가 정리한 프로젝트 설명(2026.12.21) 기준. 자료에 없는 수치는 넣지 않는다.
 * 화면은 사용자가 로컬에서 찍어 보낸 캡처(2026.12.21)를 테두리 · 둥근 모서리만 잘라 쓴다.
 */
const ttlAdvisor: CaseStudy = {
  slug: "ttl-advisor",
  order: "04",
  name: "TTL Advisor",
  summary: "API 액세스 로그를 올리면 엔드포인트별 Redis 캐시 TTL을 시뮬레이션으로 추천하는 웹 서비스입니다",
  screenshotLabel: "첫 화면 — 예시 데이터로 보는 엔드포인트별 추천 TTL과 히트율 곡선",
  screenshotSrc: "/images/project-ttl-advisor-landing.webp",
  screenshotWidth: 1600,
  screenshotHeight: 960,
  extraScreenshots: [
    {
      src: "/images/project-ttl-advisor-analysis.webp",
      width: 1600,
      height: 960,
      label: "분석 결과 — 엔드포인트별 판정 · 추천 TTL과 YAML · JSON 설정 내보내기",
    },
    {
      src: "/images/project-ttl-advisor-project.webp",
      width: 1600,
      height: 960,
      label: "프로젝트 — 업로드한 로그 요약과 최근 업로드",
    },
    {
      src: "/images/project-ttl-advisor-login.webp",
      width: 1600,
      height: 960,
      label: "로그인 — 세션 기반 이메일 로그인",
    },
  ],
  logoSrc: "/images/project-ttl-advisor-logo.webp",
  service: {
    title: "감으로 정하던 캐시 TTL을 실제 로그로 정하는 서비스",
    description:
      "TTL이 짧으면 히트율이 낮고, 길면 오래된(stale) 데이터를 줍니다. 로그를 TTL 후보 12개(1초 ~ 1일)마다 다시 재생해 히트율 · stale 비율 · 절감 시간 · 메모리를 계산하고 추천합니다. 공개 배포는 없고 docker compose 한 번으로 실행합니다.",
    link: { label: "github.com/TTL-ADVISOR", href: "https://github.com/TTL-ADVISOR" },
  },
  period: "2026.11.23 ~ 12.16",
  periodNote: "v1 릴리스(dev → main 머지)",
  stack: [
    {
      title: "백엔드",
      items: [
        { name: "Java 21" },
        { name: "Spring Boot 4.1" },
        { name: "Spring Data JPA + JdbcTemplate" },
        { name: "Flyway" },
        { name: "Spring Security (세션)" },
        { name: "Spring Session JDBC" },
        { name: "OAuth2 (Google · GitHub)" },
        { name: "MySQL 8.4" },
      ],
    },
    {
      title: "프론트엔드",
      items: [{ name: "React 19" }, { name: "TypeScript" }, { name: "Vite" }, { name: "TanStack Query" }],
    },
    {
      title: "테스트 · 인프라",
      items: [
        { name: "JUnit" },
        { name: "MockMvc" },
        { name: "Testcontainers (MySQL)" },
        { name: "Vitest · MSW" },
        { name: "Docker 멀티스테이지" },
        { name: "docker compose" },
        { name: "nginx" },
      ],
    },
  ],
  team: { type: "개인 프로젝트", role: "기획 · 설계 · 백엔드 · 프론트 · 배포 구성" },
  roles: [
    {
      title: "설계",
      items: [
        "ERD · API 명세 · 설계 문서(DESIGN · API · ROADMAP)를 먼저 작성",
        "구현 전 자체 리뷰로 설계 결함 11개 수정",
        "Flyway V1~V5 마이그레이션, 소유권 추가는 3단계로 나눠 기존 데이터 보존",
      ],
    },
    {
      title: "Backend",
      items: [
        "업로드 → JSON Lines 파싱 → 1,000행 배치 insert (비동기)",
        "로그 재생 TTL 시뮬레이터 · 추천기 (DB · 스프링에 의존하지 않는 순수 클래스)",
        "세션 로그인 · CSRF · Google · GitHub OAuth2, 남의 리소스는 404",
        "경로 정규화(/users/123 → /users/:id), 사용자 커스텀 패턴 우선",
      ],
    },
    {
      title: "개발 방식",
      items: [
        "이슈 단위(백엔드 B1~B18 · 프론트 F1~F9), 마일스톤 M1~M5",
        "dev 통합 브랜치로 스택 PR 16개를 합쳐 검증 후 머지",
        "Claude Code · Codex로 구현 · 리뷰, 규칙 결정과 검증은 직접",
      ],
    },
    {
      title: "API · 결과 제공",
      items: ["프로젝트 · 업로드 · 분석 · 정책 API", "분석 결과 조회와 yaml · json 내보내기"],
    },
  ],
  intro: {
    flow: [
      { title: "로그 업로드", detail: "JSON Lines 액세스 로그를 올리면 비동기로 파싱합니다." },
      { title: "분석 실행", detail: "TTL 후보 12개(1초~1일)를 재생해 히트율·stale 비율을 계산합니다." },
      { title: "판정 확인", detail: "CACHE · DONT_CACHE · INSUFFICIENT_DATA 판정과 TTL별 곡선을 봅니다." },
      { title: "설정 내보내기", detail: "추천 TTL을 yaml · json 파일로 내려받습니다." },
    ],
    screens: [
      { src: "/images/project-ttl-advisor-flow-upload.webp", width: 1328, height: 864, label: "요청 로그를 업로드" },
      { src: "/images/project-ttl-advisor-flow-result.webp", width: 1328, height: 864, label: "엔드포인트별 추천 TTL 판정" },
      { src: "/images/project-ttl-advisor-flow-curve.webp", width: 1328, height: 864, label: "TTL별 히트율과 stale 비율" },
    ],
    points: [
      {
        english: "Rules",
        label: "추천 원칙",
        items: [
          "요청이 100건 미만이면 근거가 부족하다고 보고 TTL을 내놓지 않습니다",
          "엔드포인트별로 허용할 오래됨 시간(초)을 정책으로 지정할 수 있습니다",
          "/users/123 같은 경로는 /users/:id로 묶어 분석합니다",
        ],
      },
    ],
  },
  results: {
    condition: "자체 로그 생성기(loggen)로 만든 로그 · 통합 환경 · v1 머지 기준",
    metrics: [
      { label: "20만 줄(24.7MB) 업로드", after: "0.2초 접수 · 약 6초 저장", change: "초당 약 3만 3천 줄" },
      { label: "65만 줄(92MB) 처리", after: "업로드 · 파싱 8.7초 + 분석 2.1초" },
      { label: "100만 줄 분석 계산", after: "3~6초", change: "힙 512MB · DB 제외" },
      { label: "정답 시나리오", after: "4개 판정 · TTL 모두 일치" },
      { label: "테스트", after: "백엔드 320 · 프론트 154 · 로그 생성기 31" },
    ],
  },
  architecture: {
    description:
      "TTL Advisor 시스템 아키텍처: 브라우저(React)가 nginx를 거쳐 Spring Boot API로 요청하고, Spring Boot는 MySQL에 로그와 분석 결과를 저장하며 Google · GitHub OAuth2로 소셜 로그인을 처리한다. nginx · Spring Boot · MySQL은 docker compose 한 번으로 함께 실행된다.",
    viewBox: [1000, 540],
    groups: [{ label: "docker compose", icon: "docker", at: [220, 40], size: [540, 470] }],
    nodes: [
      { id: "browser", at: [100, 200], icon: "react", label: "브라우저 (React)", caption: "오래 걸리는 작업은 1초 간격 폴링" },
      { id: "nginx", at: [360, 200], icon: "nginx", label: "nginx", caption: "정적 서빙 · /api 프록시" },
      { id: "spring", at: [620, 200], icon: "spring", label: "API 서버 (Spring Boot)", caption: "auth · ingest · analysis" },
      { id: "mysql", at: [620, 420], icon: "mysql", label: "MySQL 8.4", caption: "로그 · 분석 결과 · 세션" },
      { id: "oauth", at: [890, 200], icon: "github", label: "OAuth2", caption: "Google · GitHub" },
    ],
    edges: [
      { from: "browser", to: "nginx", label: "HTTP · REST" },
      { from: "nginx", to: "spring", label: "HTTP 프록시 /api" },
      { from: "spring", to: "mysql", label: "JDBC" },
      { from: "spring", to: "oauth", label: "OAuth 2.0" },
    ],
    notes: [
      [
        "업로드 · 분석처럼 오래 걸리는 작업은 ",
        { strong: "202로 바로 응답" },
        "하고, 프론트가 1초 간격으로 상태를 확인합니다.",
      ],
      [
        "핵심 로직(",
        { strong: "PathNormalizer · TtlSimulator · TtlRecommender · LogAnalyzer" },
        ")은 DB · 스프링 없는 ",
        { strong: "순수 클래스" },
        "라 단위 테스트로 따로 검증합니다.",
      ],
      [
        "프로젝트 삭제 시 수백만 행이 한 트랜잭션에서 연쇄 삭제되지 않도록 request_log만 CASCADE 없이 ",
        { strong: "1만 건씩 배치 삭제" },
        "합니다.",
      ],
    ],
  },
  architectureDecisions: [
    {
      title: "인증 방식 — JWT 대신 HttpOnly 쿠키 세션",
      flowLabel: "인증 흐름",
      flow: [
        { title: "로그인", lines: ["이메일 · Google · GitHub", "(OAuth 2.0)"] },
        { title: "세션 생성", lines: ["Spring Session JDBC에 저장", "HttpOnly 쿠키로 전달"], highlighted: true },
        { title: "요청 검증", lines: ["세션 쿠키 + CSRF 헤더 확인", "소유권 없으면 404"] },
        { title: "로그아웃 · 강제 만료", lines: ["DB의 세션 행 삭제", "한 번으로 즉시 무효화"] },
      ],
      notesLabel: "왜 이렇게 정했나",
      notes: [
        "프론트와 API가 nginx 프록시로 같은 도메인이라 쿠키 세션을 그대로 쓸 수 있었습니다.",
        "JWT는 만료 전까지 서버가 되돌리기 어렵지만, 세션은 행 하나를 지우면 바로 무효화됩니다.",
        "쿠키 방식은 CSRF에 약하므로, 쿠키로 받은 토큰을 헤더로 다시 보내는 방식을 함께 넣었습니다.",
        "남의 프로젝트를 요청하면 403 대신 404를 돌려줘 존재 여부도 알 수 없게 했습니다.",
      ],
    },
  ],
  designDecision: {
    title: "설계 결정 — 로그는 한 번만 읽고, 후보 12개를 동시에 재생",
    description:
      "100만 줄 로그에 TTL 후보 12개를 각각 돌리면 DB를 12번 읽게 됩니다.",
    flowInputs: [{ title: "액세스 로그", lines: ["엔드포인트별", "요청 · 쓰기 기록"] }],
    flowConnectorLabel: "한 번 읽기",
    flow: [
      { title: "후보 12개 동시 재생", lines: ["1초 ~ 1일 후보마다", "캐시 상태를 함께 갱신"], highlighted: true },
      { title: "지연 삭제", lines: ["쓰기로 지운 항목은", "만료 큐에서 꺼낼 때 버림"] },
      { title: "추천", lines: ["stale 1% 이하 후보 중 최대 히트율", "90%에 닿는 가장 작은 TTL"] },
    ],
    notes: [
      "최대 히트율을 전체 후보에서 재면 stale이 큰 긴 TTL이 기준이 돼 추천이 틀어집니다. 그래서 먼저 거른 뒤 남은 후보 안에서 기준을 잡습니다.",
      "검증: 무작위 요청 2,000개를 단순 구현과 결과 비교하는 테스트, 시드를 고정한 정답 시나리오 4개.",
      "결과: product-detail 300초(71%), cart 캐시 안 함(7%), categories 6시간(94%), search 데이터 부족 — 모두 정답 범위 안.",
    ],
  },
  troubleshooting: [
    {
      number: "01",
      title: "정책을 동시에 저장하면 500 에러가 났습니다",
      paragraphs: [
        ["엔드포인트 정책을 잠금 없이 ", { strong: "16번 동시에 일괄 저장" }, "하자 교착 상태와 중복 키 오류로 500이 났습니다."],
        ["같은 프로젝트의 정책을 바꾸는 요청들이 ", { strong: "동시에 실행되며 서로 겹친 것" }, "이 원인이었습니다."],
        [
          "저장 전에 ",
          { strong: "프로젝트 행을 SELECT ... FOR UPDATE로 잠가" },
          " 같은 프로젝트의 저장 요청이 한 번에 하나씩 처리되게(직렬화) 했습니다.",
        ],
      ],
      beforeAfter: {
        before: "잠금 없이 동시 저장 → 교착 상태 · 중복 키로 500",
        after: "프로젝트 행을 SELECT ... FOR UPDATE로 잠가 저장 요청 직렬화",
      },
    },
    {
      number: "02",
      title: "JdbcTemplate으로 넣은 시각만 9시간 어긋났습니다",
      paragraphs: [
        ["같은 시각인데 ", { strong: "JdbcTemplate으로 넣은 값만 +9시간" }, "이었고, Hibernate로 넣은 값은 정상이었습니다."],
        [
          "Testcontainers의 ",
          { strong: "@ServiceConnection이 yml의 URL 파라미터(serverTimezone=UTC)를 쓰지 않아" },
          " 드라이버가 KST로 변환했습니다. Hibernate는 jdbc.time_zone=UTC 설정 덕분에 정상이었습니다.",
        ],
        ["같은 시각을 두 경로로 쓰면 ", { strong: "설정도 두 곳에 필요" }, "하고, 테스트 접속 설정은 운영과 같아야 합니다."],
      ],
      beforeAfter: {
        before: "Hibernate만 UTC 설정, 테스트 접속에 serverTimezone 누락 → JdbcTemplate 값 +9시간",
        after: "두 쓰기 경로의 시간대를 모두 UTC로, 테스트 접속 설정을 운영과 같게",
      },
    },
    {
      number: "03",
      title: "실행 순서에 따라 테스트 13개가 실패했습니다",
      paragraphs: [
        ["테스트 ", { strong: "실행 순서에 따라 13개가 실패" }, "했습니다."],
        [
          "spring-security-test의 ",
          { strong: "csrf()가 캐시된 컨텍스트의 CSRF 저장소를 바꿔" },
          ", 뒤에 도는 테스트가 XSRF 쿠키를 받지 못했습니다.",
        ],
        ["실제 브라우저처럼 ", { strong: "쿠키 · 헤더로 토큰을 보내도록" }, " 테스트를 바꾸고, 클래스 순서를 강제해 다시 확인했습니다."],
      ],
      beforeAfter: {
        before: "csrf() 헬퍼가 공유 컨텍스트의 CSRF 저장소를 바꿔 뒤 테스트 실패",
        after: "실제 브라우저처럼 쿠키 · 헤더로 토큰 전송, 클래스 순서를 강제해 재확인",
      },
    },
  ],
  lesson: [
    "가끔 실패하는 테스트는 운이 아니라 ",
    { strong: "숨은 의존" },
    "이었습니다. 작업마다 \"문제 → 결정 → 이유 → 결과\"를 기록하고, 테스트한 커밋과 머지한 커밋이 같은지까지 확인했습니다.",
  ],
};

/**
 * AnyThingISee Web: 사용자가 정리한 프로젝트 설명(2026.11.20) 기준. 자료에 없는 수치는 넣지 않는다.
 */
const anyThingISee: CaseStudy = {
  slug: "anythingisee",
  order: "06",
  name: "AnyThingISee Web",
  summary: "Windows용 디스어셈블러 · 디컴파일러 AnyThingISee의 공식 소개 · 다운로드 사이트입니다. 다운로드 집계와 관리자 통계까지 직접 운영합니다",
  screenshotLabel: "AnyThingISee 공식 사이트 첫 화면 — 소개 · 다운로드 · 최신 릴리스",
  screenshotSrc: "/images/project-anythingisee-screen.webp",
  screenshotWidth: 1600,
  screenshotHeight: 1000,
  extraScreenshots: [
    {
      src: "/images/project-anythingisee-features.webp",
      width: 1600,
      height: 1000,
      label: "기능 소개 — C 의사코드 · 흐름 그래프",
    },
    {
      src: "/images/project-anythingisee-login.webp",
      width: 1600,
      height: 1000,
      label: "로그인 — Google · GitHub · 이메일",
    },
  ],
  service: {
    title: "실제 배포 중인 Windows 프로그램의 공식 웹사이트",
    description:
      "AnyThingISee Free Edition의 소개 · 성능 비교 · 다운로드 · 릴리스 노트 · 문의를 한곳에서 제공합니다. 한국어 · 영어 · 일본어를 지원하며, 기획 · 디자인 · 프론트 · 백엔드 · DB · 배포를 혼자 진행했습니다(커밋 44개, PR 40개 머지).",
    link: { label: "kkinomalo.com", href: "https://kkinomalo.com" },
    repository: { label: "github.com/kkinomalo/AnyThingISee-web", href: "https://github.com/kkinomalo/AnyThingISee-web" },
  },
  period: "2026.11",
  stack: [
    {
      title: "프론트엔드",
      items: [{ name: "Next.js 16 (App Router)" }, { name: "React 19" }, { name: "TypeScript" }, { name: "Tailwind CSS 4" }, { name: "next-intl" }],
    },
    {
      title: "백엔드 · DB",
      items: [{ name: "Supabase (PostgreSQL · Auth · RLS)" }, { name: "Zod" }, { name: "Resend" }],
    },
    {
      title: "테스트 · 배포",
      items: [{ name: "Vitest" }, { name: "GitHub Actions CI" }, { name: "Vercel (icn1 · Cron · Web Analytics)" }],
    },
  ],
  team: { type: "개인 프로젝트", role: "기획 · 디자인 · 프론트 · 백엔드 · DB · 배포" },
  roles: [
    {
      title: "서비스",
      items: [
        "서비스 소개 · 다른 디스어셈블러와 성능 비교 · FAQ",
        "GitHub Releases API 연동: 다운로드 페이지, 릴리스 노트 목록 · 상세",
        "Google · GitHub · 이메일 로그인 (Supabase Auth)",
        "문의 폼 + 메일 알림 (Resend)",
      ],
    },
    {
      title: "운영 · 관리자",
      items: ["다운로드 통계 그래프 · CSV 내보내기 · 문의 목록", "SEO: sitemap · robots · 언어별 hreflang · canonical · OG 이미지"],
    },
    {
      title: "개발 방식",
      items: [
        "이슈 → feat/<번호> 브랜치 → dev PR → main 배포",
        "PR마다 GitHub Actions에서 lint · 타입 검사 · 테스트 · 빌드 자동 실행",
        "언어별 문구 키가 다르면 테스트가 실패하도록 해 번역 누락 방지",
      ],
    },
  ],
  architecture: {
    description:
      "AnyThingISee Web 시스템 아키텍처: 브라우저가 Vercel(서울 리전)의 Next.js로 요청하고, Next.js는 Supabase(PostgreSQL · Auth)에 기록 · 조회하며 GitHub Releases API에서 릴리스 정보를, Resend로 문의 알림 메일을 보낸다. Vercel Cron이 하루 1번 GitHub 다운로드 수를 저장한다.",
    viewBox: [1000, 540],
    groups: [{ label: "Vercel · 서울 리전(icn1)", icon: "vercel", at: [230, 40], size: [300, 470] }],
    nodes: [
      { id: "browser", at: [100, 200], icon: "browser", label: "브라우저", caption: "한국어 · 영어 · 일본어" },
      { id: "nextjs", at: [380, 170], icon: "nextjs", label: "Next.js (App Router)", caption: "페이지 · API · 관리자" },
      { id: "cron", at: [380, 410], icon: "vercel", label: "Vercel Cron", caption: "하루 1번 다운로드 수 저장" },
      { id: "supabase", at: [820, 410], icon: "supabase", label: "Supabase", caption: "PostgreSQL · Auth · RLS" },
      { id: "github", at: [820, 240], icon: "github", label: "GitHub Releases API", caption: "릴리스 · 다운로드 파일" },
      { id: "resend", at: [820, 70], icon: "mail", label: "Resend", caption: "문의 알림 메일" },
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
        "다운로드 링크는 자체 API를 거쳐 기록한 뒤 ",
        { strong: "GitHub 파일로 302 리다이렉트" },
        "합니다. 릴리스 정보는 GitHub Releases API에서 가져옵니다.",
      ],
      [
        { strong: "Vercel Cron" },
        "이 하루 1번 GitHub의 공식 download_count를 날짜별로 저장해, 자체 집계와 교차 확인합니다. (날짜, 버전, 파일) 기준 UPSERT라 같은 날 여러 번 실행돼도 중복이 없고, 엔드포인트는 Bearer 비밀값으로 보호합니다.",
      ],
      [
        "GitHub API가 실패해도 ",
        { strong: "기본 릴리스 정보로 대체" },
        "해 빌드와 페이지가 멈추지 않습니다.",
      ],
      ["모든 테이블에 RLS를 적용하고, 문의가 들어오면 Resend로 알림 메일을 보냅니다."],
    ],
  },
  designDecision: {
    title: "설계 결정 — 기록 실패가 다운로드를 막지 않게",
    description: "다운로드 수를 직접 집계해야 하지만, 기록 과정의 DB 오류나 지연 때문에 사용자의 다운로드가 늦어지거나 막히면 안 됩니다.",
    flowInputs: [{ title: "다운로드 클릭", lines: ["/api/download/", "[tag]/[file]"] }],
    flowConnectorLabel: "요청",
    flow: [
      { title: "바로 302 응답", lines: ["GitHub 파일 주소로", "리다이렉트"], highlighted: true },
      { title: "응답 뒤에 기록", lines: ["Next.js after()로 처리", "DB 오류여도 다운로드 정상"] },
      { title: "기록 대상 거르기", lines: ["봇 · HEAD 요청(링크 미리보기)은", "기록하지 않음"] },
    ],
    notes: [
      "IP · User-Agent 원문은 저장하지 않고, IP + UA + 날짜 + 서버 비밀값의 SHA-256 해시로 중복만 판별합니다. 날짜가 섞여 있어 다음 날이면 같은 사람도 다른 값이 되므로 장기 추적이 불가능합니다.",
      "관리자는 사용자가 스스로 바꿀 수 없는 Supabase app_metadata.role로 지정하고, 관리자가 아니면 403이 아니라 404를 반환해 관리자 기능의 존재 자체를 숨깁니다.",
      "문의는 같은 방문자 해시 기준 10분에 3건까지만 접수해 스팸을 막습니다.",
    ],
  },
  troubleshooting: [
    {
      number: "01",
      title: "CI 빌드가 GitHub API 403으로 실패했습니다",
      paragraphs: [
        ["GitHub Actions에서 빌드할 때 릴리스 정보를 가져오는 요청이 ", { strong: "403" }, "으로 실패했습니다."],
        ["GitHub Actions 공유 러너의 IP가 GitHub API의 ", { strong: "익명 요청 한도" }, "에 자주 걸리는 것이 원인이었습니다."],
        [
          "CI에서는 ",
          { strong: "GITHUB_TOKEN으로 인증" },
          "해 요청하고, API가 실패해도 기본값으로 대체하는 코드를 추가했습니다.",
        ],
      ],
      beforeAfter: {
        before: "익명 요청 → 공유 러너 IP의 한도 초과로 403, 빌드 실패",
        after: "GITHUB_TOKEN 인증 요청 + 실패 시 기본 릴리스 정보로 대체",
      },
    },
    {
      number: "02",
      title: "메일 도메인 인증 전에는 알림 메일이 가지 않았습니다",
      paragraphs: [
        ["발신 도메인 인증이 끝나기 전에는 Resend로 보내는 ", { strong: "문의 알림 메일이 발송되지 않았습니다" }, "."],
        ["도메인 인증 전에는 ", { strong: "Resend 테스트 발신 주소로 자동 전환" }, "하도록 했습니다."],
      ],
      beforeAfter: {
        before: "인증 전 도메인으로 발신 시도 → 알림 메일 미발송",
        after: "인증 전에는 테스트 발신 주소로 자동 전환",
      },
    },
    {
      number: "03",
      title: "응답 속도를 개선했습니다",
      paragraphs: [
        ["서버 리전을 ", { strong: "서울(icn1)" }, "로 옮겨 DB · 사용자와의 거리를 줄였습니다."],
        ["로그인 확인을 모든 페이지가 아니라 ", { strong: "필요한 페이지에서만" }, " 하도록 바꿨습니다."],
        ["관리자 데이터를 불러오는 동안 빈 화면 대신 로딩 화면을 보여줍니다."],
      ],
      beforeAfter: {
        before: "기본 리전 · 모든 페이지에서 로그인 확인 · 로딩 중 빈 화면",
        after: "서울 리전 · 필요한 페이지만 로그인 확인 · 로딩 화면 표시",
      },
    },
  ],
  lesson: [
    "성능 비교 수치는 ",
    { strong: "직접 측정한 값만 게시하고 측정 방법을 문서로 남겼습니다" },
    ". 언어별 문구 키가 서로 다르면 테스트가 실패하도록 해 번역 누락도 PR 단계에서 막습니다.",
  ],
};

export const caseStudies: CaseStudy[] = [capTeam, focusOn, ttlAdvisor, aiTodo, anyThingISee];
