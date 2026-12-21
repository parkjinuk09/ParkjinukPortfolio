import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CaseStudyContent } from "@/components/case-study/case-study-content";
import { BackToTop } from "@/components/layout/back-to-top";
import { PAGE_GUTTER } from "@/components/layout/container";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getContent } from "@/content";
import { navItems } from "@/content/navigation";
import { LOCALES, isLocale, localePath, type Locale } from "@/i18n/locales";
import { getUiText } from "@/i18n/ui";

/**
 * 두 언어 × 정해진 프로젝트만 빌드 시점에 만든다. (Cache Components에서는 dynamicParams 설정을 쓸 수 없으므로)
 * 목록에 없는 slug는 proxy가 먼저 404로 돌리고, 혹시 도달하면 아래 페이지에서 notFound()로 처리한다.
 */
export function generateStaticParams() {
  return LOCALES.flatMap((lang) => getContent(lang).caseStudies.map((caseStudy) => ({ lang, slug: caseStudy.slug })));
}

function findCaseStudy(locale: Locale, slug: string) {
  return getContent(locale).caseStudies.find((caseStudy) => caseStudy.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const caseStudy = isLocale(lang) ? findCaseStudy(lang, slug) : undefined;
  if (!isLocale(lang) || !caseStudy) {
    return {};
  }
  const path = `/projects/${slug}`;
  return {
    title: `${caseStudy.name} | ${getContent(lang).profile.name} Portfolio`,
    description: caseStudy.summary,
    alternates: { languages: { ko: localePath("ko", path), en: localePath("en", path) } },
  };
}

/** 프로젝트 상세: 메인의 프로젝트 카드를 누르면 Figma 포트폴리오 형식으로 보여준다. */
export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) {
    notFound();
  }
  const caseStudy = findCaseStudy(lang, slug);
  if (!caseStudy) {
    notFound();
  }

  const { caseStudies, profile } = getContent(lang);
  const text = getUiText(lang).caseStudy;
  const currentIndex = caseStudies.indexOf(caseStudy);
  // 마지막 프로젝트에서는 첫 프로젝트로 돌아가 상세 페이지 사이를 계속 넘겨볼 수 있게 한다.
  const nextCaseStudy = caseStudies[(currentIndex + 1) % caseStudies.length];

  return (
    <>
      <SiteHeader
        locale={lang}
        path={`/projects/${slug}`}
        title={`${profile.englishName}' Portfolio`}
        items={navItems}
        socials={profile.socials}
        linkPrefix={localePath(lang, "/")}
      />
      <main>
        <div className={`${PAGE_GUTTER} pt-24`}>
          <Link href={localePath(lang, "/#projects")} className="text-sm text-muted transition-colors hover:text-mint">
            {text.backToList}
          </Link>
        </div>
        <CaseStudyContent locale={lang} project={caseStudy} />
        {nextCaseStudy && nextCaseStudy.slug !== caseStudy.slug && (
          <nav aria-label={text.nextProject} className="border-t border-line">
            <Link
              href={localePath(lang, `/projects/${nextCaseStudy.slug}`)}
              className={`${PAGE_GUTTER} group flex items-end justify-between gap-6 py-16 md:py-24`}
            >
              <span>
                <span className="block text-sm text-subtle">Next Project</span>
                <span className="mt-2 block font-display text-4xl font-bold tracking-tight text-fg transition-colors group-hover:text-mint md:text-6xl">
                  {nextCaseStudy.name}
                </span>
              </span>
              <span aria-hidden className="text-3xl text-muted transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
                →
              </span>
            </Link>
          </nav>
        )}
      </main>
      <SiteFooter profile={profile} />
      <BackToTop locale={lang} />
    </>
  );
}
