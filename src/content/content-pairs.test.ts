import { describe, expect, it } from "vitest";

import { achievementsSeed } from "@/features/achievements/seed-data";

import { caseStudies as koCaseStudies } from "./case-studies";
import { achievements as enAchievements } from "./en/achievements";
import { caseStudies as enCaseStudies } from "./en/case-studies";
import { profile as enProfile } from "./en/profile";
import { projects as enProjects } from "./en/projects";
import { profile as koProfile } from "./profile";
import { projects as koProjects } from "./projects";

/** 영어판은 한국어판을 옮긴 것이므로 글 말고 구조(순서 · 이미지 · 링크 · 수치)는 같아야 한다. 한쪽만 고치면 여기서 실패한다. */
describe("ko / en 콘텐츠 짝", () => {
  it("프로젝트 카드의 순서 · 분류 · 이미지 · 링크가 같다", () => {
    const shape = (list: typeof koProjects) =>
      list.map(({ slug, number, category, imageSrc, link }) => ({ slug, number, category, imageSrc, href: link.href }));
    expect(shape(enProjects)).toEqual(shape(koProjects));
  });

  it("프로젝트 상세의 순서 · 화면 · 구성도 · 트러블슈팅 개수가 같다", () => {
    const shape = (list: typeof koCaseStudies) =>
      list.map((study) => ({
        slug: study.slug,
        order: study.order,
        screenshot: study.screenshotSrc,
        extra: study.extraScreenshots?.map((shot) => shot.src),
        logo: study.logoSrc,
        link: study.service.link.href,
        repository: study.service.repository?.href,
        nodes: study.architecture?.nodes.map((node) => [node.id, node.at, node.icon]),
        // 연결선 라벨은 번역되므로(예: HTTP 프록시 / HTTP proxy) 무엇을 잇는지만 비교한다.
        edges: study.architecture?.edges.map(({ from, to, oneWay }) => ({ from, to, oneWay })),
        edgeLabelCount: study.architecture?.edges.filter((edge) => edge.label).length,
        introScreens: study.intro?.screens.map((screen) => [screen.src, screen.width, screen.height]),
        introFlowCount: study.intro?.flow.length,
        introPointCount: study.intro?.points.map((point) => [point.english, point.items.length]),
        architectureDecisionCount: study.architectureDecisions?.length,
        featureShape: study.featureDetails?.map((feature) => [feature.flow.length, feature.options.map((option) => option.chosen ?? false)]),
        metrics: study.results?.metrics.length,
        troubleshooting: study.troubleshooting.map((item) => item.number),
      }));
    expect(shape(enCaseStudies)).toEqual(shape(koCaseStudies));
  });

  it("프로필의 수치 · 링크 · 스택 이름이 같다", () => {
    const shape = (profile: typeof koProfile) => ({
      contributions: profile.githubContributionsLastYear,
      email: profile.email,
      socials: profile.socials.map((social) => social.href),
      skills: profile.skills.map(({ name, category, icon, primary }) => ({ name, category, icon, primary })),
      keywordCount: profile.summary.keywords.length,
      caseNumbers: [profile.aiWorkflow.case.before, profile.aiWorkflow.case.after],
      caseLink: profile.aiWorkflow.case.link.href,
    });
    expect(shape(enProfile)).toEqual(shape(koProfile));
  });

  it("수상 · 활동 번역본이 seed와 같은 순서 · 개수다", () => {
    expect(enAchievements.awards.map((award) => award.displayOrder)).toEqual(achievementsSeed.awards.map((award) => award.displayOrder));
    expect(enAchievements.activities.map((activity) => [activity.displayOrder, activity.periodLabel])).toEqual(
      achievementsSeed.activities.map((activity) => [activity.displayOrder, activity.periodLabel]),
    );
  });
});

describe("Skills 데이터", () => {
  it("모든 기술 로고 파일이 public/icons/tech에 있다", async () => {
    const { existsSync } = await import("node:fs");
    const missing = koProfile.skills.filter((skill) => !existsSync(`public/icons/tech/${skill.icon}.svg`)).map((skill) => skill.name);
    expect(missing).toEqual([]);
  });
});
