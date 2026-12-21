import type { Metadata } from "next";
import Link from "next/link";

import { displayFont, monoFont, sansFont } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | Park Jinuk Portfolio",
};

/**
 * 어떤 라우트와도 맞지 않는 주소의 404.
 * 루트 레이아웃이 언어 세그먼트([lang]) 안에 있어 공통 not-found를 조합할 수 없으므로, 레이아웃 없이 두 언어를 함께 안내한다.
 */
export default function GlobalNotFound() {
  return (
    <html lang="ko" className={`${sansFont.variable} ${displayFont.variable} ${monoFont.variable}`}>
      <body className="flex min-h-dvh items-center bg-charcoal antialiased">
        <main className="mx-auto w-full max-w-xl px-6 py-24">
          <p className="font-mono text-sm text-mint">404</p>
          <h1 className="mt-4 text-3xl font-semibold text-zinc-50">페이지를 찾을 수 없습니다.</h1>
          <p className="mt-2 text-lg text-zinc-400">This page does not exist.</p>
          <div className="mt-10 flex gap-6 text-sm">
            <Link href="/" className="text-zinc-50 underline-offset-4 hover:underline">
              홈으로
            </Link>
            <Link href="/en" className="text-zinc-50 underline-offset-4 hover:underline">
              Go home (English)
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
