import { notFound } from "next/navigation";
import { Suspense } from "react";

import { BackToTop } from "@/components/layout/back-to-top";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { AchievementsSection, AchievementsSectionSkeleton } from "@/components/sections/achievements-section";
import { ContactSection } from "@/components/sections/contact/contact-section";
import { HeroSection } from "@/components/sections/hero/hero-section";
import { ProjectGridSection } from "@/components/sections/projects/project-grid-section";
import { ProjectsSection } from "@/components/sections/projects/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { getContent } from "@/content";
import { navItems } from "@/content/navigation";
import { achievementsSeed } from "@/features/achievements/seed-data";
import { isLocale } from "@/i18n/locales";

/**
 * 표지에 보여줄 대표 수상의 display_order. 최근 수상이 위에 오도록 순서를 지정한다.
 * 프로젝트 이름은 언어마다 다를 수 있어(발주콕 / Baljukok) 순서 번호로 고른다.
 */
const FEATURED_AWARD_ORDERS = [5, 3];

/** 참고 사이트와 같은 순서: 표지 → 소개 → 기술 → 프로젝트 → 프로젝트 카드 목록 → (수상·활동) → 연락 */
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const content = getContent(lang);
  const awards = content.translatedAchievements?.awards ?? achievementsSeed.awards;
  const featuredAwards = FEATURED_AWARD_ORDERS.flatMap((order) => awards.filter((award) => award.displayOrder === order));

  return (
    <>
      <SiteHeader locale={lang} path={"/"} title={`${content.profile.englishName}' Portfolio`} items={navItems} socials={content.profile.socials} />
      <main className="relative overflow-hidden bg-charcoal">
        <HeroSection locale={lang} profile={content.profile} projects={content.projects} featuredAwards={featuredAwards} />
        <AboutSection locale={lang} profile={content.profile} />
        <SkillsSection locale={lang} skills={content.profile.skills} />
        <ProjectsSection locale={lang} projects={content.mainProjects} description={content.projectsDescription} />
        <ProjectGridSection locale={lang} projects={content.otherProjects} />
        <Suspense fallback={<AchievementsSectionSkeleton />}>
          <AchievementsSection locale={lang} translated={content.translatedAchievements} />
        </Suspense>
        <ContactSection locale={lang} profile={content.profile} />
      </main>
      <SiteFooter profile={content.profile} />
      <BackToTop locale={lang} />
    </>
  );
}
