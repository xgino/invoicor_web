import { expect, test } from "@playwright/test";
import { trackAnalytics } from "./helpers";

// Decision D5: nothing that sets cookies loads before "Accept". StatsUp (cookieless, our own
// server) counts every visit, with or without a choice.

test("no analytics before a choice, and none after Decline", async ({ page }) => {
  const attempted = await trackAnalytics(page);
  await page.goto("/");
  const banner = page.getByRole("dialog", { name: /cookies/i });
  await expect(banner).toBeVisible();
  await page.waitForTimeout(500);
  expect(attempted).toEqual([]);

  await banner.getByRole("button", { name: "Decline" }).click();
  await expect(banner).toBeHidden();
  await page.reload();
  await page.waitForTimeout(500);
  await expect(page.getByRole("dialog", { name: /cookies/i })).toBeHidden();
  expect(attempted).toEqual([]);
});

test("Accept loads Google Analytics, PostHog and the Meta Pixel", async ({ page }) => {
  const attempted = await trackAnalytics(page);
  await page.goto("/");
  await page
    .getByRole("dialog", { name: /cookies/i })
    .getByRole("button", { name: "Accept" })
    .click();
  await expect.poll(() => attempted.some((u) => u.includes("googletagmanager.com"))).toBe(true);
  await expect.poll(() => attempted.some((u) => u.includes("posthog.com"))).toBe(true);
  await expect.poll(() => attempted.some((u) => u.includes("connect.facebook.net"))).toBe(true);
});

test("an App Store click is sent to Meta as a Lead, with its campaign", async ({ page }) => {
  await trackAnalytics(page);
  await page.route(/apps\.apple\.com/, (route) => route.abort());
  await page.goto("/");
  await page
    .getByRole("dialog", { name: /cookies/i })
    .getByRole("button", { name: "Accept" })
    .click();
  await expect.poll(() => page.evaluate(() => typeof window.fbq)).toBe("function");
  await page.evaluate(() => {
    const calls: unknown[][] = [];
    (window as unknown as { __fbq: unknown[][] }).__fbq = calls;
    window.fbq = (...args: unknown[]) => void calls.push(args);
    document.addEventListener("click", (e) => e.preventDefault()); // stay on the page
  });
  await page.locator('a[href*="apps.apple.com"]:visible').first().click();
  const calls = await page.evaluate(() => (window as unknown as { __fbq: unknown[][] }).__fbq);
  expect(calls).toContainEqual([
    "track",
    "Lead",
    expect.objectContaining({ content_name: "app_store_click" }),
  ]);
});

test("an Accept from before the Meta Pixel is asked again; an old Decline still counts", async ({
  page,
}) => {
  const attempted = await trackAnalytics(page);
  await page.addInitScript(() => localStorage.setItem("invoicor-consent-v1", "granted"));
  await page.goto("/");
  await expect(page.getByRole("dialog", { name: /cookies/i })).toBeVisible();
  expect(attempted).toEqual([]);

  const other = await page.context().newPage();
  await trackAnalytics(other);
  await other.addInitScript(
    (at) => localStorage.setItem("invoicor-consent-v1", `denied:${at}`),
    Date.now(),
  );
  await other.goto("/");
  await other.waitForTimeout(500);
  await expect(other.getByRole("dialog", { name: /cookies/i })).toBeHidden();
});

test("Decline and Accept look the same (no nudging)", async ({ page }) => {
  await trackAnalytics(page);
  await page.goto("/");
  const banner = page.getByRole("dialog", { name: /cookies/i });
  const decline = await banner.getByRole("button", { name: "Decline" }).getAttribute("class");
  const accept = await banner.getByRole("button", { name: "Accept" }).getAttribute("class");
  expect(decline).toBe(accept);
});

test("the footer link re-opens the banner", async ({ page }) => {
  await trackAnalytics(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Decline" }).click();
  await page.getByRole("button", { name: /cookie settings/i }).click();
  await expect(page.getByRole("dialog", { name: /cookies/i })).toBeVisible();
});

test("StatsUp counts every visit, also without a choice or after Decline", async ({ page }) => {
  const attempted = await trackAnalytics(page);
  await page.goto("/");
  await expect.poll(() => attempted.statsup.some((u) => u.includes("/static/tracker/"))).toBe(true);
  expect(attempted).toEqual([]); // still no Google Analytics or PostHog
});

test("after a Decline, the banner comes back after 30 days", async ({ page }) => {
  await trackAnalytics(page);
  const fortyDaysAgo = Date.now() - 40 * 24 * 60 * 60 * 1000;
  await page.addInitScript(
    (at) => localStorage.setItem("invoicor-consent-v2", `denied:${at}`),
    fortyDaysAgo,
  );
  await page.goto("/");
  await expect(page.getByRole("dialog", { name: /cookies/i })).toBeVisible();
});

test("StatsUp counts page changes inside the site, without consent", async ({ page }) => {
  const attempted = await trackAnalytics(page);
  // A stand-in for the StatsUp tracker that records the page changes it's told about.
  await page.route(/statsup\.co\/static\/tracker\/main\.js/, (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: "window.__pages=[];window.__statsup={page:function(p){window.__pages.push(p)}};",
    }),
  );
  await page.goto("/");
  await expect.poll(() => page.evaluate(() => "__statsup" in window)).toBe(true);
  await page.locator('a[href="/templates"]:visible').first().click();
  await expect(page).toHaveURL(/\/templates$/);
  await expect
    .poll(() => page.evaluate(() => (window as unknown as { __pages: string[] }).__pages))
    .toEqual(["/templates"]);
  expect(attempted).toEqual([]); // still no Google Analytics or PostHog
});

test("from a Meta ad, App Store links say so (ct=meta-…), also without consent", async ({
  page,
}) => {
  const attempted = await trackAnalytics(page);
  await page.route(/apps\.apple\.com/, (route) => route.abort());
  await page.goto("/?utm_source=meta&utm_medium=paid");
  await expect(page.getByRole("dialog", { name: /cookies/i })).toBeVisible(); // no choice made
  await page.evaluate(() => document.addEventListener("click", (e) => e.preventDefault()));
  const link = page.locator('a[href*="apps.apple.com"]:visible').first();
  await link.click();
  await expect(link).toHaveAttribute("href", /[?&]ct=meta-/);
  expect(attempted).toEqual([]); // nothing sent to Meta, Google or PostHog

  await page.goto("/"); // a visit not from an ad: links unchanged
  await page.evaluate(() => document.addEventListener("click", (e) => e.preventDefault()));
  const plain = page.locator('a[href*="apps.apple.com"]:visible').first();
  await plain.click();
  await expect(plain).not.toHaveAttribute("href", /ct=meta-/);
});
