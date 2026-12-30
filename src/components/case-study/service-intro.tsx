import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import type { ServiceIntro, UsageStep } from "@/content/case-study-types";
import type { Locale } from "@/i18n/locales";
import type { UiText } from "@/i18n/ui";

type CaseStudyText = UiText["caseStudy"];

/** 칸 이름(ABOUT · FLOW …): 개요의 SERVICE · ROLE과 같은 모양. 한국어 화면에서만 우리말 이름을 붙인다. */
export function BlockLabel({ english, local, locale }: { english: string; local: string; locale: Locale }) {
  return (
    <p className="mb-5 flex items-baseline gap-2 text-base text-fg">
      <span className="font-mono tracking-[0.2em] uppercase">{english}</span>
      {locale === "ko" && (
        <>
          <span aria-hidden className="text-subtle">
            ·
          </span>
          <span>{local}</span>
        </>
      )}
    </p>
  );
}

/** 사용 흐름 카드 4장. 휴대폰 1열 → 태블릿 2열 → PC 4열 */
export function UsageSteps({ steps }: { steps: UsageStep[] }) {
  return (
    <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <Reveal as="li" key={step.title} delay={index * 80} className="rounded-md border border-line bg-surface px-5 py-5">
          <p className="font-mono text-xs text-mint">{String(index + 1).padStart(2, "0")}</p>
          <p className="mt-2 text-base font-semibold text-fg">{step.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">{step.detail}</p>
        </Reveal>
      ))}
    </ol>
  );
}

/** 점 목록. 설계 결정의 보충 목록과 같은 모양 */
export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-[15px] leading-relaxed text-zinc-300">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-4 before:absolute before:top-[0.65em] before:left-0 before:h-1 before:w-1 before:rounded-full before:bg-subtle"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * 서비스 소개: 개발 내용(역할 · 설계)과 별개로 "이 서비스가 무엇을 하는지"를 먼저 보여준다.
 * 소개 문장 → 사용 흐름 4단계 → 화면 3장(설명 포함) → 원칙 · 특징 목록 순서.
 */
export function ServiceIntroBlock({ intro, locale, text }: { intro: ServiceIntro; locale: Locale; text: CaseStudyText }) {
  return (
    <div className="space-y-14">
      {intro.title && (
        <Reveal>
          <BlockLabel english="About" local={text.aboutService} locale={locale} />
          <h3 className="text-xl font-bold text-fg md:text-2xl">{intro.title}</h3>
          {intro.description && <p className="mt-3 max-w-3xl text-base leading-relaxed text-zinc-300">{intro.description}</p>}
        </Reveal>
      )}

      <div>
        <Reveal>
          <BlockLabel english="Flow" local={text.usageFlow} locale={locale} />
        </Reveal>
        <UsageSteps steps={intro.flow} />
      </div>

      {/* 화면 3장: 휴대폰 1열(크게), 태블릿 이상 3열 */}
      <ul aria-label={text.serviceScreens} className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-4">
        {intro.screens.map((screen, index) => (
          <Reveal as="li" key={screen.src} delay={index * 80}>
            <figure>
              <div className="overflow-hidden rounded-md border border-line bg-raised">
                <Image
                  src={screen.src}
                  alt={screen.label}
                  width={screen.width}
                  height={screen.height}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-center text-sm text-zinc-400">{screen.label}</figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>

      {intro.points.map((point) => (
        <Reveal key={point.english}>
          <BlockLabel english={point.english} local={point.label} locale={locale} />
          <BulletList items={point.items} />
        </Reveal>
      ))}
    </div>
  );
}
