import { LOCALES, localePath, type Locale } from "@/i18n/locales";
import { getUiText } from "@/i18n/ui";

interface LanguageSwitchProps {
  locale: Locale;
  /** 언어 접두사를 뺀 현재 페이지 경로("/", "/projects/capteam"). 같은 페이지의 다른 언어로 이동한다. */
  path: string;
}

/**
 * 헤더의 한/영 전환. 상자 없이 "KO / EN" 글자만 두고 지금 언어를 밝게 표시한다.
 * 언어가 바뀌면 루트 레이아웃(html lang)이 달라지므로 클라이언트 이동 대신 일반 링크로 페이지를 새로 연다.
 */
export function LanguageSwitch({ locale, path }: LanguageSwitchProps) {
  const text = getUiText(locale).languageSwitch;

  return (
    <nav aria-label={text.label} className="flex items-center gap-2 text-sm">
      {LOCALES.map((target, index) => {
        const isCurrent = target === locale;
        return (
          <span key={target} className="flex items-center gap-2">
            {index > 0 && (
              <span aria-hidden className="text-zinc-600">
                /
              </span>
            )}
            <a
              href={localePath(target, path)}
              hrefLang={target}
              lang={target}
              aria-current={isCurrent ? "true" : undefined}
              aria-label={target === "ko" ? text.koName : text.enName}
              className={`py-2 transition-opacity duration-300 ${isCurrent ? "text-white" : "text-white opacity-50 hover:opacity-100"}`}
            >
              {target === "ko" ? text.ko : text.en}
            </a>
          </span>
        );
      })}
    </nav>
  );
}
