import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({ reducedMotion: "no-preference" });
  await p.goto("http://127.0.0.1:3196/transfer/");
  await p.click(".switch button:last-child");

  await p.locator(".mu-ok").waitFor({ timeout: 55000 });
  const text = await p.innerText(".mu-transfer");
  for (const label of ["7,500", "4,000", "Confirmed"])
    assert(text.includes(label));
  await p.emulateMedia({ reducedMotion: "reduce" });
  for (const lang of ["en", "mr"]) {
    await p.click(
      lang === "en"
        ? ".switch button:last-child"
        : ".switch button:first-of-type",
    );
    await p.waitForSelector(".mu-transfer[lang=" + lang + "]");
    assert.equal(
      await p
        .locator(".mu-description,.mu-tools,.mu-demo,.mu-player,.mu-restart")
        .count(),
      0,
    );
    const bars = p.locator(".mu-seek");
    assert.equal(await bars.count(), 5);
    for (const width of [320, 375, 768, 910, 1024, 1440]) {
      await p.setViewportSize({ width, height: 850 });
      for (let i = 0; i < 5; i++) {
        await bars.nth(i).click();
        await p.waitForSelector(
          ".mu-seek:nth-child(" + (i + 1) + ")[aria-current]",
        );
      }
      const gaps = await p.evaluate(() => {
        const rect = (selector) =>
          document.querySelector(selector).getBoundingClientRect();
        const bottom = Math.max(
          ...Array.from(
            document.querySelectorAll(".mu-info,.mu-mid"),
            (e) => e.getBoundingClientRect().bottom,
          ),
        );
        return [
          rect(".mu-bar").top - bottom,
          rect(".mu-view").bottom - rect(".mu-bar").bottom,
        ];
      });
      console.log(lang, width, gaps);
      assert(gaps.every((n) => n > 0 && n < 70));
    }
  }
} finally {
  await browser.close();
}
