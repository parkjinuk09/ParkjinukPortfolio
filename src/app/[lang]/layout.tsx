import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";

import { getContent } from "@/content";
import { LOCALES, isLocale, localePath } from "@/i18n/locales";

import { displayFont, monoFont, sansFont } from "../fonts";
import "../globals.css";

const OPEN_GRAPH_LOCALE = { ko: "ko_KR", en: "en_US" } as const;

/** 두 언어 모두 빌드 시점에 만든다. 그 밖의 언어 주소는 proxy가 페이지 렌더링 전에 404로 돌린다. */
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) {
    return {};
  }
  const { profile } = getContent(lang);
  const title = `${profile.name} | Backend Developer Portfolio`;
  return {
    title,
    description: profile.motto,
    openGraph: { title, description: profile.motto, type: "website", locale: OPEN_GRAPH_LOCALE[lang] },
    // 검색엔진이 두 언어를 같은 페이지의 번역본으로 알 수 있게 한다.
    alternates: { languages: { ko: localePath("ko", "/"), en: localePath("en", "/") } },
  };
}

export const viewport: Viewport = {
  themeColor: "#181818",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  return (
    <html lang={lang} className={`${sansFont.variable} ${displayFont.variable} ${monoFont.variable}`}>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
