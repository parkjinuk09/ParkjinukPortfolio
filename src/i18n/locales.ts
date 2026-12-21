/** 지원 언어. 한국어가 기본이라 주소에 접두사가 없고, 영어는 /en 아래에 둔다. */
export const LOCALES = ["ko", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ko";

/** 접두사가 붙는 언어(기본 언어 제외) */
const PREFIXED_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * 언어에 맞는 내부 링크를 만든다. path는 "/"로 시작하고 "#섹션"을 포함할 수 있다.
 * 예) localePath("en", "/projects/capteam") → "/en/projects/capteam", localePath("en", "/#about") → "/en#about"
 */
export function localePath(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) {
    return path;
  }
  // "/"와 "/#섹션"은 "/en", "/en#섹션"으로 만들어 끝에 불필요한 슬래시가 생기지 않게 한다.
  if (path === "/" || path.startsWith("/#")) {
    return `/${PREFIXED_LOCALE}${path.slice(1)}`;
  }
  return `/${PREFIXED_LOCALE}${path}`;
}

/** 주소에서 언어 접두사를 떼어 언어와 나머지 경로로 나눈다. "/en/projects/a" → { locale: "en", path: "/projects/a" } */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const prefix = `/${PREFIXED_LOCALE}`;
  if (pathname === prefix) {
    return { locale: PREFIXED_LOCALE, path: "/" };
  }
  if (pathname.startsWith(`${prefix}/`)) {
    return { locale: PREFIXED_LOCALE, path: pathname.slice(prefix.length) };
  }
  return { locale: DEFAULT_LOCALE, path: pathname };
}

/** 지금 보고 있는 페이지를 다른 언어로 연 주소. 헤더의 한/영 전환에 쓴다. */
export function switchLocalePath(pathname: string, target: Locale): string {
  return localePath(target, splitLocale(pathname).path);
}
