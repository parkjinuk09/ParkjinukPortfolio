/** Figma 형식 프로젝트 상세(케이스 스터디) 데이터 타입. 강조 문장은 조각 배열로 표현하며 strong 조각만 굵게 렌더링된다. */
export type RichText = ReadonlyArray<string | { strong: string }>;

export interface TechItem {
  name: string;
}

export interface ProfileLink {
  label: string;
  href: string;
}

/** 기술 스택 묶음(백엔드 · 통신 · 개발 도구 · 인프라) */
export interface TechGroup {
  title: string;
  items: TechItem[];
}

export interface RoleGroup {
  title: string;
  items: string[];
}

export interface BeforeAfter {
  before: string;
  after: string;
}

export interface TroubleshootingCase {
  number: string;
  title: string;
  paragraphs: RichText[];
  code?: string;
  beforeAfter: BeforeAfter;
}

export interface FlowStep {
  title: string;
  lines: string[];
  highlighted?: boolean;
}

export interface DesignDecision {
  title: string;
  description?: string;
  background?: RichText;
  choice?: RichText;
  diagramCode?: string;
  benefits?: string[];
  flowInputs?: FlowStep[];
  flowConnectorLabel?: string;
  /** 흐름 제목. 없으면 "해결 흐름" */
  flowLabel?: string;
  flow?: FlowStep[];
  /** 보충 목록 제목. 없으면 "함께 둔 장치 · 검증" */
  notesLabel?: string;
  notes: string[];
}

/** 사용 흐름 카드 한 장: 사용자가 서비스를 쓰는 순서 */
export interface UsageStep {
  title: string;
  detail: string;
}

/** 서비스 소개 아래 짧은 목록(쌓이는 기록 · 추천 원칙 · 특징 · 개인정보 원칙 등) */
export interface ServicePointList {
  /** RECORD · RULES 같은 영문 칸 이름 */
  english: string;
  /** 한국어 화면에서 영문 이름 옆에 붙는 우리말 이름 */
  label: string;
  items: string[];
}

/** 서비스 소개: 개발 내용과 별개로 서비스가 무엇을 하는지(소개 → 사용 흐름 → 화면 → 목록) */
export interface ServiceIntro {
  title?: string;
  description?: string;
  flow: UsageStep[];
  /** label은 화면 아래 설명 */
  screens: Screenshot[];
  points: ServicePointList[];
}

/** 기능 하나를 깊게 설명하는 블록(동작 흐름 → 기술 선택 비교 → 구현 목록 → 결과) */
export interface FeatureDetail {
  title: string;
  description: string;
  flow: UsageStep[];
  options: { name: string; reason: string; chosen?: boolean }[];
  lists: { title: string; items: string[] }[];
  result: string;
}

/** 구성도에서 쓰는 아이콘. ai · browser · mail은 직접 그린 선 아이콘, 나머지는 public/icons/tech의 Devicon 파일 이름이다. */
export type ArchitectureIcon =
  | "ai"
  | "browser"
  | "mail"
  | "github"
  | "nextjs"
  | "supabase"
  | "vercel"
  | "apple"
  | "aws"
  | "chrome"
  | "electron"
  | "fastapi"
  | "google"
  | "docker"
  | "mysql"
  | "nginx"
  | "postgresql"
  | "python"
  | "react"
  | "redis"
  | "spring";

/** 구성도 좌표: SVG viewBox 기준 픽셀 */
export type Point = readonly [x: number, y: number];

/** 상자 없이 로고 · 이름 · 역할 한 줄로 그리는 구성 요소. at은 로고의 가운데 좌표다. */
export interface ArchitectureNode {
  id: string;
  at: Point;
  icon: ArchitectureIcon;
  label: string;
  caption?: string;
}

/** 배포 단위(예: AWS EC2). 점선 둥근 테두리, 왼쪽 위에 아이콘 배지와 이름을 단다. */
export interface ArchitectureGroup {
  label: string;
  icon: ArchitectureIcon;
  /** 왼쪽 위 좌표와 크기 */
  at: Point;
  size: Point;
}

/** 두 구성 요소를 잇는 직선. 기본은 양방향, 한쪽으로만 보내는 흐름은 oneWay로 표시한다. */
export interface ArchitectureEdge {
  from: string;
  to: string;
  oneWay?: boolean;
  /** 연결선 가운데에 붙는 통신 방식(HTTPS · REST, JDBC 등) */
  label?: string;
}

/** 시스템 아키텍처: 구성 요소와 연결을 코드로 그린 구성도와, 흐름을 글로 풀어 쓴 설명 */
export interface Architecture {
  /** 스크린리더와 검색용 구성도 요약 */
  description: string;
  viewBox: Point;
  groups: ArchitectureGroup[];
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  notes: RichText[];
}

/** 핵심 성과 한 줄: 개선 전 → 후와 변화량. 비교할 이전 값이 없는 측정값은 before 없이 결과만 둔다. */
export interface ResultMetric {
  label: string;
  before?: string;
  after: string;
  change?: string;
}

export interface CaseStudyResults {
  /** 측정 조건(도구 · 동시 사용자 · 시간 · 데이터 양) */
  condition: string;
  metrics: ResultMetric[];
}

/** 프로젝트 화면 한 장 */
export interface Screenshot {
  src: string;
  width: number;
  height: number;
  label: string;
}

export interface CaseStudy {
  slug: string;
  order: string;
  name: string;
  summary: string;
  screenshotLabel: string;
  /** 서비스 화면 이미지 경로. 없으면 이미지 영역을 렌더링하지 않는다. */
  screenshotSrc?: string;
  /** next/image가 레이아웃 이동 없이 공간을 잡도록 원본 크기를 함께 둔다. */
  screenshotWidth?: number;
  screenshotHeight?: number;
  /** 대표 화면 뒤에 이어서 넘겨볼 화면들. 있으면 화면 영역 양옆에 화살표가 생긴다. */
  extraScreenshots?: Screenshot[];
  /** 앱 로고처럼 서비스를 대표하는 작은 정사각형 이미지 */
  logoSrc?: string;
  service: { title: string; description: string; link: ProfileLink; repository?: ProfileLink };
  period: string;
  periodNote?: string;
  stack: TechGroup[];
  team: { type: string; role: string };
  roles: RoleGroup[];
  /** 서비스 소개(사용 흐름 · 화면 · 원칙). 개요 바로 아래에 둔다. */
  intro?: ServiceIntro;
  results?: CaseStudyResults;
  architecture?: Architecture;
  /** 아키텍처 바로 뒤에 두는 추가 결정(예: 인증 방식) */
  architectureDecisions?: DesignDecision[];
  designDecision?: DesignDecision;
  troubleshooting: TroubleshootingCase[];
  lesson: RichText;
  /** 트러블슈팅 뒤에 두는 기능 상세(예: 음성 입력) */
  featureDetails?: FeatureDetail[];
}
