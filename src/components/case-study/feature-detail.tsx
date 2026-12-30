import { Reveal } from "@/components/motion/reveal";
import type { FeatureDetail } from "@/content/case-study-types";
import type { UiText } from "@/i18n/ui";

import { BulletList, UsageSteps } from "./service-intro";

type CaseStudyText = UiText["caseStudy"];

/** 작은 민트 제목. 설계 결정 블록과 같은 모양 */
function PartLabel({ children }: { children: string }) {
  return <p className="mb-3 text-sm font-semibold text-mint">{children}</p>;
}

/**
 * 기능 상세(예: 음성 입력): 동작 흐름 → 기술 선택 비교 → 구현 · 권한 목록 → 결과.
 * 기술 선택은 PC에서 두 칸 표, 휴대폰에서는 이름 아래에 이유를 쌓아 가로 스크롤 없이 읽힌다.
 */
export function FeatureDetailBlock({ feature, text }: { feature: FeatureDetail; text: CaseStudyText }) {
  return (
    <div>
      <Reveal>
        <h3 className="text-xl font-bold text-fg md:text-2xl">{feature.title}</h3>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-zinc-300">{feature.description}</p>
      </Reveal>

      <div className="mt-10">
        <PartLabel>{text.featureFlow}</PartLabel>
        <UsageSteps steps={feature.flow} />
      </div>

      <Reveal className="mt-10">
        <PartLabel>{text.techChoice}</PartLabel>
        <dl className="border-t border-line">
          {feature.options.map((option) => (
            <div
              key={option.name}
              className={`grid grid-cols-1 gap-1 border-b border-line px-4 py-4 md:grid-cols-[14rem_1fr] md:gap-6 ${
                option.chosen ? "bg-mint/10" : ""
              }`}
            >
              <dt className={`text-[15px] font-semibold ${option.chosen ? "text-mint" : "text-fg"}`}>
                {option.name}
                {option.chosen && <span className="ml-1.5 text-sm font-normal">({text.chosen})</span>}
              </dt>
              <dd className="text-[15px] leading-relaxed text-zinc-300">{option.reason}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
        {feature.lists.map((list) => (
          <Reveal key={list.title}>
            <PartLabel>{list.title}</PartLabel>
            <BulletList items={list.items} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 border-t border-line pt-8">
        <PartLabel>{text.result}</PartLabel>
        <p className="text-base leading-relaxed font-semibold text-fg">{feature.result}</p>
      </Reveal>
    </div>
  );
}
