import { NextResponse, type NextRequest } from "next/server";

import { caseStudies } from "@/content/case-studies";
import { DEFAULT_LOCALE, splitLocale } from "@/i18n/locales";

/** 목록에 있는 프로젝트 상세 경로. 빌드 시점에 정해지는 정적 목록이다(두 언어의 slug는 같다). */
const KNOWN_PROJECT_SLUGS = new Set(caseStudies.map((caseStudy) => caseStudy.slug));

/**
 * 일치하는 라우트가 없는 경로. [lang] 아래에 이 이름의 라우트가 없으므로 global-not-found가 404로 응답한다.
 * ("/__not-found"처럼 한 단계짜리 경로는 [lang]과 일치해 버리므로 언어 아래 두 번째 단계에 둔다.)
 */
const NOT_FOUND_PATH = `/${DEFAULT_LOCALE}/__not-found`;

/** 사이트에 있는 페이지인지: 메인 또는 목록에 있는 프로젝트 상세 */
function isKnownPage(path: string): boolean {
  if (path === "/") {
    return true;
  }
  const match = /^\/projects\/([^/]+)$/.exec(path);
  return match !== null && KNOWN_PROJECT_SLUGS.has(match[1]);
}

/**
 * 언어 라우팅과 404를 페이지 렌더링 전에 처리한다.
 * - "/", "/projects/x": 한국어. 주소는 그대로 두고 내부적으로 /ko 페이지를 보여준다(기존 링크 유지).
 * - "/en", "/en/projects/x": 영어 페이지 그대로.
 * - "/ko/...": 같은 페이지가 두 주소를 갖지 않도록 접두사 없는 주소로 보낸다.
 * - 그 밖의 경로: 404. Cache Components에서는 없는 경로가 정적 셸을 먼저 스트리밍(200)한 뒤 notFound()를 처리하므로
 *   첫 요청의 상태 코드가 200이 되는 문제가 있어 여기서 판단한다.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === `/${DEFAULT_LOCALE}` || pathname.startsWith(`/${DEFAULT_LOCALE}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  const { locale, path } = splitLocale(pathname);
  if (!isKnownPage(path)) {
    return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url));
  }
  if (locale === DEFAULT_LOCALE) {
    const url = request.nextUrl.clone();
    url.pathname = `/${DEFAULT_LOCALE}${path === "/" ? "" : path}`;
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = {
  // API · Next.js 내부 파일 · public 파일(확장자가 있는 경로)은 언어 라우팅에서 뺀다.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
