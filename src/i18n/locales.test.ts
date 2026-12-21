import { describe, expect, it } from "vitest";

import { isLocale, localePath, splitLocale, switchLocalePath } from "./locales";

describe("localePath", () => {
  it("한국어는 주소를 그대로 둔다", () => {
    expect(localePath("ko", "/")).toBe("/");
    expect(localePath("ko", "/projects/capteam")).toBe("/projects/capteam");
    expect(localePath("ko", "/#about")).toBe("/#about");
  });

  it("영어는 /en을 붙이고 메인 페이지 끝에 슬래시를 남기지 않는다", () => {
    expect(localePath("en", "/")).toBe("/en");
    expect(localePath("en", "/#projects")).toBe("/en#projects");
    expect(localePath("en", "/projects/ai-todo#troubleshooting")).toBe("/en/projects/ai-todo#troubleshooting");
  });
});

describe("splitLocale", () => {
  it("영어 접두사를 떼어 낸다", () => {
    expect(splitLocale("/en")).toEqual({ locale: "en", path: "/" });
    expect(splitLocale("/en/projects/capteam")).toEqual({ locale: "en", path: "/projects/capteam" });
  });

  it("접두사가 없거나 /en으로 시작하는 다른 단어는 한국어로 본다", () => {
    expect(splitLocale("/")).toEqual({ locale: "ko", path: "/" });
    expect(splitLocale("/english")).toEqual({ locale: "ko", path: "/english" });
  });
});

describe("switchLocalePath", () => {
  it("같은 페이지의 다른 언어 주소를 만든다", () => {
    expect(switchLocalePath("/projects/ttl-advisor", "en")).toBe("/en/projects/ttl-advisor");
    expect(switchLocalePath("/en/projects/ttl-advisor", "ko")).toBe("/projects/ttl-advisor");
    expect(switchLocalePath("/en", "ko")).toBe("/");
    expect(switchLocalePath("/", "en")).toBe("/en");
  });
});

describe("isLocale", () => {
  it("지원 언어만 통과시킨다", () => {
    expect(isLocale("ko")).toBe(true);
    expect(isLocale("en")).toBe(true);
    expect(isLocale("ja")).toBe(false);
  });
});
