import type { Locale } from "@/i18n/locales";

import type { ContactFieldErrors } from "./schema";

export interface ContactPayload {
  idempotencyKey: string;
  name: string;
  email: string;
  message: string;
  website: string;
}

export type ContactSubmitOutcome =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: ContactFieldErrors };

/** 서버 응답을 받지 못했을 때 보여줄 문구 */
const CLIENT_ERROR_MESSAGES = {
  ko: {
    network: "네트워크 오류로 전송하지 못했습니다. 연결을 확인한 뒤 다시 시도해 주세요.",
    unknown: "메시지를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.",
  },
  en: {
    network: "Could not send because of a network error. Check your connection and try again.",
    unknown: "Could not send the message. Please try again in a moment.",
  },
} as const satisfies Record<Locale, Record<string, string>>;

/** 화면 컴포넌트가 fetch·응답 형식을 몰라도 되도록 연락 메시지 API 호출을 감싼다. */
/** locale은 Accept-Language로 보내 서버가 같은 언어로 오류 문구를 돌려주게 한다. */
export async function sendContactMessage(payload: ContactPayload, locale: Locale): Promise<ContactSubmitOutcome> {
  const messages = CLIENT_ERROR_MESSAGES[locale];
  let response: Response;
  try {
    response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept-Language": locale },
      body: JSON.stringify(payload),
    });
  } catch {
    return { ok: false, message: messages.network };
  }

  if (response.ok) {
    return { ok: true };
  }

  const body: unknown = await response.json().catch(() => null);
  if (body && typeof body === "object" && "error" in body) {
    const error = (body as { error: { message?: string; fieldErrors?: ContactFieldErrors } }).error;
    return { ok: false, message: error.message ?? messages.unknown, fieldErrors: error.fieldErrors };
  }
  return { ok: false, message: messages.unknown };
}
