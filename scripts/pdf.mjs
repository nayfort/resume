import { chromium } from "@playwright/test";
import { preview } from "vite";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4182, strictPort: true },
});
try {
  const browser = await chromium.launch();
  try {
    for (const lang of ["en", "ua"]) {
      const page = await browser.newPage();
      await page.goto("http://127.0.0.1:4182/?lng=" + lang);
      await page.locator("#contacts").waitFor();
      await page.emulateMedia({ media: "print" });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map((i) => i.decode()));
      });
      await page.pdf({
        path: "public/Vladyslav-Mytrofanov-" + lang + ".pdf",
        format: "A4",
        preferCSSPageSize: true,
        tagged: true,
      });
      await page.close();
    }
  } finally {
    await browser.close();
  }
} finally {
  server.httpServer.close();
}
