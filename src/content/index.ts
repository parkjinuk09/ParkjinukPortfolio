import type { Locale } from "@/i18n/locales";
import type { Achievements } from "@/features/achievements/types";

import type { CaseStudy } from "./case-study-types";
import { caseStudies as koCaseStudies } from "./case-studies";
import { achievements as enAchievements } from "./en/achievements";
import { caseStudies as enCaseStudies } from "./en/case-studies";
import { profile as enProfile } from "./en/profile";
import * as enProjects from "./en/projects";
import { profile as koProfile } from "./profile";
import * as koProjects from "./projects";
import type { Profile, Project } from "./types";

export interface SiteContent {
  profile: Profile;
  projects: Project[];
  mainProjects: Project[];
  otherProjects: Project[];
  projectsDescription: string;
  caseStudies: CaseStudy[];
  /** 언어별 수상 · 활동 번역본. 한국어는 Supabase(없으면 seed)를 쓰므로 영어에만 둔다. */
  translatedAchievements?: Achievements;
}

const CONTENT: Record<Locale, SiteContent> = {
  ko: { profile: koProfile, ...koProjects, caseStudies: koCaseStudies },
  en: { profile: enProfile, ...enProjects, caseStudies: enCaseStudies, translatedAchievements: enAchievements },
};

/** 화면에 보여줄 콘텐츠를 언어별로 꺼낸다. */
export function getContent(locale: Locale): SiteContent {
  return CONTENT[locale];
}
