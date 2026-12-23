import { test, expect } from "@playwright/test";
for (const lang of ["en", "ua"])
  test("localized resume and PDF " + lang, async ({ page }) => {
    await page.goto("/?lng=" + lang);
    await expect(page.locator("html")).toHaveAttribute(
      "lang",
      lang === "ua" ? "uk" : "en",
    );
    await expect(page.locator("h1")).toBeVisible();
    await expect(
      page.locator("#hero a[href='https://github.com/nayfort']"),
    ).toBeVisible();
    const link = page.locator("a[download]");
    await expect(link).toHaveAttribute(
      "href",
      "/Vladyslav-Mytrofanov-" + lang + ".pdf",
    );
    const file = await page.request.get(
      (await link.getAttribute("href")) as string,
    );
    expect((await file.body()).subarray(0, 5).toString()).toBe("%PDF-");
  });
test("mobile theme persists without overflow", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/?lng=en");
  await page.getByRole("button", { name: "Switch color theme" }).click();
  await page.reload();
  await expect(page.locator("body")).toHaveAttribute("data-theme", "light");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
});
