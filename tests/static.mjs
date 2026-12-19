import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({
    baseURL: "http://127.0.0.1:3196",
    viewport: { width: 1440, height: 920 },
  });
  p.setDefaultTimeout(6000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("response", (response) => {
    if (response.url().includes("/__next.") && !response.ok()) {
      errors.push(`Prefetch ${response.status()} ${response.url()}`);
    }
  });
  await p.route("https://maps.google.com/**", (r) => r.abort());
  async function go(path) {
    assert.equal(
      (await p.goto(path, { waitUntil: "domcontentloaded" })).status(),
      200,
    );
    await p.waitForSelector("h1");
  }
  await go("/");
  await p.waitForTimeout(1300);
  await p.setViewportSize({ width: 375, height: 860 });
  await p.waitForTimeout(500);
  await p.click(".switch button:last-child");
  await p.click(".hamb");
  await p.locator(".mobile .drop button").nth(1).click();
  await p.click('.mobile a[href="/gold-loan/"]');
  await p.waitForURL("**/gold-loan/");
  await p.waitForSelector("html[lang=en]");
  await go("/calculators/");
  await p.waitForSelector("html[lang=en]");
  let rate = p.locator("input[type=number]").nth(1);
  await p.locator("input[type=range]").nth(1).press("ArrowRight");
  assert.equal(await rate.inputValue(), "0.1");
  await rate.fill("12");
  assert.match(await p.innerText(".summary strong"), /8,884.88/);
  await p.click(".tabs button:last-child");
  assert.match(await p.innerText(".summary strong"), /1,12,550.88/);
  await rate.fill("0");
  assert.match(await p.innerText(".summary strong"), /1,00,000/);
  await rate.fill("-1");
  assert.match(await p.innerText(".summary strong"), /—/);
  await p.click(".calculator button.inline-flex");
  assert.equal(await rate.inputValue(), "");
  await go("/transfer/");
  await p.waitForSelector("html[lang=en]");
  await p.waitForTimeout(550);
  assert.equal(await p.locator(".mu-bar").count(), 5);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await go("/transfer/");
  await p.waitForSelector("html[lang=en]");
  await p.waitForTimeout(450);
  await p.locator(".mu-seek").last().click();
  await p.locator(".mu-ok").waitFor();
  await go("/contact/");
  await p.click("form button");
  await p.waitForSelector("form [role=status]:not(:empty)");
  const paths = [
    "/",
    ...fs
      .readdirSync("out")
      .filter(
        (x) =>
          fs.existsSync("out/" + x + "/index.html") &&
          !x.startsWith("_") &&
          x !== "404",
      )
      .map((x) => "/" + x + "/"),
  ];
  console.log(paths.length);
  for (const path of paths) {
    await go(path);
    const metadata = await p.title();
    assert(
      /[\u0900-\u097f]/.test(metadata) &&
        /[A-Za-z]/.test(metadata) &&
        !metadata.includes("??"),
      metadata,
    );
    await p.waitForSelector("html[lang=en]");
    for (const lang of ["en", "mr"]) {
      if (lang === "mr") await p.click(".switch button:first-of-type");
      for (const width of [320, 768, 1200, 1440]) {
        await p.setViewportSize({ width, height: 850 });
        const bad = await p.evaluate(() =>
          [
            ...document.querySelectorAll(
              "body,.bar,.tile,.calculator,.mu-transfer,form,.quick,.choices,.card-buttons,.prepare,.reading,footer",
            ),
          ]
            .filter((e) => e.scrollWidth > e.clientWidth + 2)
            .map((e) => e.className + " " + e.scrollWidth),
        );
        if (bad.length) errors.push([path, width, lang, bad]);
      }
    }
    await p.click(".switch button:last-of-type");
    for (const href of await p
      .locator('a[href^="/"]')
      .evaluateAll((es) => es.map((e) => e.pathname)))
      assert(paths.includes(href), href);
  }
  console.log(JSON.stringify(errors.slice(0, 12)));
  assert.equal(errors.length, 0);
} finally {
  await b.close();
}
