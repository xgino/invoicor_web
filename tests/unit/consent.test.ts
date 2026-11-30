import { beforeEach, describe, expect, it } from "vitest";
import {
  ASK_AGAIN_DAYS,
  CONSENT_EVENT,
  readConsent,
  saveConsent,
  subscribeConsent,
} from "@/lib/consent";

// Minimal browser globals: an event target plus localStorage.
function fakeWindow(storage: Map<string, string> | null) {
  const target = new EventTarget();
  return Object.assign(target, {
    localStorage: {
      getItem: (k: string) => {
        if (!storage) throw new Error("blocked");
        return storage.get(k) ?? null;
      },
      setItem: (k: string, v: string) => {
        if (!storage) throw new Error("blocked");
        storage.set(k, v);
      },
      removeItem: (k: string) => {
        if (!storage) throw new Error("blocked");
        storage.delete(k);
      },
    },
  });
}

describe("consent", () => {
  beforeEach(() => {
    (globalThis as { window?: unknown }).window = fakeWindow(new Map());
  });

  it("has no choice until the visitor makes one (nothing may load)", () => {
    expect(readConsent()).toBeNull();
  });

  it("remembers the choice and notifies listeners", () => {
    let calls = 0;
    const unsubscribe = subscribeConsent(() => calls++);
    saveConsent("granted");
    expect(readConsent()).toBe("granted");
    saveConsent("denied");
    expect(readConsent()).toBe("denied");
    expect(calls).toBe(2);
    unsubscribe();
    saveConsent("granted");
    expect(calls).toBe(2);
  });

  it("ignores unknown stored values", () => {
    window.localStorage.setItem("invoicor-consent-v2", "maybe");
    expect(readConsent()).toBeNull();
  });

  it("survives blocked storage (private mode) and still fires the event", () => {
    (globalThis as { window?: unknown }).window = fakeWindow(null);
    let fired = false;
    window.addEventListener(CONSENT_EVENT, () => (fired = true));
    expect(readConsent()).toBeNull();
    expect(() => saveConsent("denied")).not.toThrow();
    expect(fired).toBe(true);
  });

  it("respects a Decline for 30 days, then asks again", () => {
    const day = 24 * 60 * 60 * 1000;
    expect(ASK_AGAIN_DAYS).toBe(30);
    window.localStorage.setItem("invoicor-consent-v2", `denied:${Date.now() - 29 * day}`);
    expect(readConsent()).toBe("denied");
    window.localStorage.setItem("invoicor-consent-v2", `denied:${Date.now() - 31 * day}`);
    expect(readConsent()).toBeNull(); // the banner shows again
  });

  it("an Accept doesn't expire", () => {
    saveConsent("granted");
    expect(window.localStorage.getItem("invoicor-consent-v2")).toBe("granted");
    expect(readConsent()).toBe("granted");
  });

  it("a Decline saved before dates were kept starts its 30 days now", () => {
    window.localStorage.setItem("invoicor-consent-v2", "denied");
    expect(readConsent()).toBe("denied");
    expect(window.localStorage.getItem("invoicor-consent-v2")).toMatch(/^denied:\d+$/);
  });

  it("an Accept from before the Meta Pixel (v1) asks again", () => {
    window.localStorage.setItem("invoicor-consent-v1", "granted");
    expect(readConsent()).toBeNull();
  });

  it("a Decline from before the Meta Pixel (v1) still counts, with its date", () => {
    const day = 24 * 60 * 60 * 1000;
    const at = Date.now() - 10 * day;
    window.localStorage.setItem("invoicor-consent-v1", `denied:${at}`);
    expect(readConsent()).toBe("denied");
    expect(window.localStorage.getItem("invoicor-consent-v2")).toBe(`denied:${at}`);
    expect(window.localStorage.getItem("invoicor-consent-v1")).toBeNull();
    window.localStorage.setItem("invoicor-consent-v1", "denied"); // undated: 30 days from now
    window.localStorage.removeItem("invoicor-consent-v2");
    expect(readConsent()).toBe("denied");
  });
});
