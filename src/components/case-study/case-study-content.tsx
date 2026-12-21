import { PAGE_GUTTER } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { SectionTitle } from "./section-title";
import type { CaseStudy } from "@/content/case-study-types";
import type { Locale } from "@/i18n/locales";
import { getUiText, type UiText } from "@/i18n/ui";

import { ArchitectureDiagram } from "./architecture-diagram";
import { DesignDecisionBlock } from "./design-decision";
import { ProjectOverview } from "./project-overview";
import { ResultsTable } from "./results-table";
import { TroubleshootingList } from "./troubleshooting-list";

/** 하위 블록 사이 간격과 구분선. 블록이 데이터에 없으면 구분선도 그리지 않는다. */
function Divider() {
  return (
    <Reveal bare className="my-20 md:my-28">
      <div className="rule-draw h-px bg-line" />
    </Reveal>
  );
}

/** Figma 형식 프로젝트 상세(개요 → 핵심 성과 → 구조 → 설계 결정 → 트러블슈팅) */
export function CaseStudyContent({ locale, project }: { locale: Locale; project: CaseStudy }) {
  const text: UiText["caseStudy"] = getUiText(locale).caseStudy;
  return (
    <article id={project.slug}>
      <div className={`${PAGE_GUTTER} pt-32 pb-24 md:pt-44 md:pb-36`}>
        <SectionTitle
          number={project.order}
          title={project.name}
          eyebrow="Project"
          description={project.summary}
        />

        <ProjectOverview locale={locale} project={project} text={text} />

        {project.results && (
          <>
            <Divider />
            <ResultsTable results={project.results} text={text} />
          </>
        )}

        {project.architecture && (
          <>
            <Divider />
            <Reveal>
              <h3 className="mb-8 text-xl font-bold text-fg md:text-2xl">{text.architecture}</h3>
            </Reveal>
            <ArchitectureDiagram architecture={project.architecture} diagramId={project.slug} swipeHint={text.swipeDiagram} />
          </>
        )}

        {project.designDecision && (
          <>
            <Divider />
            <DesignDecisionBlock decision={project.designDecision} text={text} />
          </>
        )}

        <Divider />
        <TroubleshootingList cases={project.troubleshooting} lesson={project.lesson} text={text} locale={locale} />
      </div>
    </article>
  );
}
