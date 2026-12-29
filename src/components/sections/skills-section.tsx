"use client";

import { useState } from "react";

import { PAGE_GUTTER } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { SKILL_CATEGORIES, type SkillCategory, type StackSkill } from "@/content/types";
import type { Locale } from "@/i18n/locales";
import { getUiText } from "@/i18n/ui";

/** 탭 값: 전체 또는 분류 하나 */
type SkillFilter = "all" | SkillCategory;

/** 탭 이름. 참고 디자인처럼 두 언어 모두 영어로 둔다. */
const FILTER_LABELS: Record<SkillFilter, string> = {
  all: "All",
  backend: "Backend",
  frontend: "Frontend",
  database: "Database",
  infra: "Infra",
  tools: "Tools",
};

const FILTERS: SkillFilter[] = ["all", ...SKILL_CATEGORIES];

/**
 * Skills: 분류 탭 + 로고 카드 그리드.
 * PC: 탭을 고르면 카드를 숨기지 않고 다른 분류만 흐리게 해, 전체 중 어디에 속하는지 함께 보이게 한다.
 * 휴대폰: 카드가 세로로 길게 이어져 흐린 카드를 지나 스크롤해야 하므로, 고른 분류만 남긴다.
 * 사용 수준은 마우스를 올리지 않아도 읽히도록 카드 안에 바로 적는다.
 */
export function SkillsSection({ locale, skills }: { locale: Locale; skills: StackSkill[] }) {
  const text = getUiText(locale).skills;
  const [filter, setFilter] = useState<SkillFilter>("all");

  return (
    <section id="skills" className={`${PAGE_GUTTER} scroll-mt-20 py-20 md:py-28`}>
      <Reveal className="text-center">
        <h2 className="font-display text-4xl font-semibold text-zinc-50 md:text-5xl">Skills</h2>
        <span aria-hidden className="mx-auto mt-5 block h-1 w-16 rounded-full bg-mint" />
      </Reveal>

      <Reveal className="mt-12 flex justify-center">
        {/* 휴대폰에서는 탭이 한 줄을 넘으면 옆으로 밀어 볼 수 있게 한다. */}
        <div role="group" aria-label={text.filter} className="max-w-full overflow-x-auto">
          <div className="flex w-max gap-1 rounded-full border border-line bg-surface p-1.5">
            {FILTERS.map((value) => {
              const isActive = value === filter;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(value)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 md:px-6 md:text-base ${
                    isActive ? "bg-mint text-charcoal" : "text-zinc-400 hover:text-zinc-50"
                  }`}
                >
                  {FILTER_LABELS[value]}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <ul className="mt-10 grid grid-cols-1 gap-2 min-[480px]:grid-cols-2 md:mt-12 md:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-6">
        {skills.map((skill) => {
          const isDimmed = filter !== "all" && skill.category !== filter;
          return (
            <li
              key={skill.name}
              // 휴대폰은 아이콘 왼쪽 · 글 오른쪽의 낮은 카드, md 이상은 참고 디자인처럼 아이콘 위 · 글 아래
              className={`flex items-center gap-4 rounded-2xl border border-line bg-surface px-4 py-4 transition-[opacity,filter] duration-500 md:flex-col md:gap-0 md:px-4 md:py-7 md:text-center ${
                isDimmed ? "max-md:hidden md:opacity-25 md:blur-[2px]" : "opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- 정적 SVG 로고라 next/image 최적화가 필요 없다. */}
              <img src={`/icons/tech/${skill.icon}.svg`} alt="" width={44} height={44} className="h-9 w-9 shrink-0 md:h-11 md:w-11" />
              <div className="min-w-0 md:mt-4">
                <p className="text-base font-semibold text-zinc-50">{skill.name}</p>
                <p className="mt-1 text-sm leading-snug text-zinc-400 md:mt-1.5">{skill.level}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
