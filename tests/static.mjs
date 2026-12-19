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
  await p.locator(".mobile .drop button").last().click();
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
  console.log(await p.innerText(".mu-player"));
  await p.click(".mu-player");
  for (let j = 0; j < 5; j++)
    await p.locator(".mu-steps button").nth(j).click();
  console.log(await p.innerText(".mu-transfer"));
  await p.click("[aria-label=Replay]");
  await p.emulateMedia({ reducedMotion: "reduce" });
  await go("/transfer/");
  await p.waitForSelector("html[lang=en]");
  await p.waitForTimeout(450);
  assert.match(await p.innerText(".mu-player"), /Play/);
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
    await p.waitForSelector("html[lang=en]");
    for (const lang of ["en", "mr"]) {
      if (lang === "mr") await p.click(".switch button:first-of-type");
      for (const width of [320, 768, 1200, 1440]) {
        await p.setViewportSize({ width, height: 850 });
        const bad = await p.evaluate(() =>
          [
            ...document.querySelectorAll(
              "body,.bar,.tile,.calculator,.mu-transfer,form,.quick",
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
