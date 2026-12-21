import Image from "next/image";
import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";
import { ScreenshotGallery } from "./screenshot-gallery";
import { TechList } from "./tech-list";
import type { CaseStudy } from "@/content/case-study-types";
import type { Locale } from "@/i18n/locales";
import type { UiText } from "@/i18n/ui";

/**
 * 칸 이름(SERVICE · ROLE · STACK): 16px 흰색 고정폭 글꼴. 굵기 없이 자간과 글꼴로 내용 제목(굵은 글씨)과 구분한다.
 * 한국어 화면에서만 뒤에 우리말 이름을 붙인다(영어 화면에서는 같은 말이 두 번 나오므로 생략).
 */
function OverviewLabel({ english, local }: { english: string; local?: string }) {
  return (
    <p className="mb-5 flex items-baseline gap-2 text-base text-fg">
      <span className="font-mono tracking-[0.2em] uppercase">{english}</span>
      {local && (
        <>
          <span aria-hidden className="text-subtle">·</span>
          <span>{local}</span>
        </>
      )}
    </p>
  );
}

/** 요약 줄의 한 칸: 작은 이름 + 흰색 값 */
function MetaItem({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <dt className="text-xs text-subtle">{label}</dt>
      <dd className="mt-1.5 text-[15px] font-medium text-fg">{children}</dd>
    </div>
  );
}

/**
 * 프로젝트 개요: 처음 몇 초에 볼 내용(무엇을 · 언제 · 누구와 · 무슨 성과)을 맨 위에 모으고,
 * 그 아래 담당 역할(넓게) · 기술 스택(좁게, 백엔드 · 통신 · 개발 도구 · 인프라로 묶음)을 둔다.
 * 색 규칙: 흰색 = 핵심 값, 회색 = 설명, 민트 = 링크 · 역할 분류, 테두리 배지 = 수상 성과
 */
export function ProjectOverview({ locale, project, text }: { locale: Locale; project: CaseStudy; text: UiText["caseStudy"] }) {
  const localLabel = (label: string) => (locale === "ko" ? label : undefined);
  return (
    <div>
      {project.screenshotSrc && project.screenshotWidth && project.screenshotHeight && (
        <Reveal className="mb-16">
          {/* 대표 화면 + 추가 화면을 넘겨보기로 묶는다. 화면이 하나면 화살표 없이 원본 비율 그대로 보인다. */}
          <ScreenshotGallery
            locale={locale}
            screenshots={[
              {
                src: project.screenshotSrc,
                width: project.screenshotWidth,
                height: project.screenshotHeight,
                label: project.screenshotLabel,
              },
              ...(project.extraScreenshots ?? []),
            ]}
          />
        </Reveal>
      )}

      <Reveal>
        <OverviewLabel english="Service" local={localLabel(text.service)} />
        <div className="flex items-center gap-4">
          {project.logoSrc && (
            <Image src={project.logoSrc} alt={text.logoAlt(project.name)} width={56} height={56} className="h-12 w-12 shrink-0 md:h-14 md:w-14" />
          )}
          <h2 className="text-2xl leading-snug font-semibold text-fg md:text-[1.75rem]">{project.service.title}</h2>
        </div>
        {project.periodNote && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-mint/40 bg-mint/10 px-3 py-1 text-sm font-semibold text-mint">
            <span aria-hidden>★</span>
            {project.periodNote}
          </p>
        )}
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted">{project.service.description}</p>
      </Reveal>

      <Reveal delay={80}>
        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-line py-6 md:grid-cols-4">
          <MetaItem label={text.period}>
            <span className="font-mono">{project.period}</span>
          </MetaItem>
          <MetaItem label={text.team}>{project.team.type}</MetaItem>
          <MetaItem label={text.responsibility}>{project.team.role}</MetaItem>
          {/* 저장소 주소처럼 긴 링크는 휴대폰에서 두 칸 폭을 써서 중간에 끊기지 않게 한다. */}
          <MetaItem label={text.link} className="col-span-2 md:col-span-1">
            {/* 배포 주소와 코드 저장소가 따로 있으면 한 칸에 위아래로 둔다. */}
            {[project.service.link, project.service.repository].flatMap((link) =>
              link ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block break-words text-mint underline-offset-4 hover:underline"
                >
                  {link.label} ↗
                </a>
              ) : [],
            )}
          </MetaItem>
        </dl>
      </Reveal>

      <div className="mt-16 grid gap-14 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <Reveal>
          <OverviewLabel english="Role" local={localLabel(text.role)} />
          <div className="space-y-8">
            {project.roles.map((group) => (
              <div key={group.title}>
                {/* 역할 분류는 한글 이름도 있어 자간을 넓히지 않는다(한글에 넓은 자간을 주면 글자가 흩어져 보임). */}
                <p className="text-sm font-semibold text-mint">{group.title}</p>
                <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-zinc-200">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="relative pl-4 before:absolute before:top-[0.65em] before:left-0 before:h-1 before:w-1 before:rounded-full before:bg-subtle"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <OverviewLabel english="Stack" local={localLabel(text.stack)} />
          <div className="space-y-6">
            {project.stack.map((group) => (
              <div key={group.title}>
                <p className="mb-2 text-sm font-semibold text-mint">{group.title}</p>
                <TechList items={group.items} />
              </div>
            ))}
          </div>
        </Reveal>
      </div>

    </div>
  );
}
