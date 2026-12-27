import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
try {
  const context = await b.newContext({
    baseURL: "http://127.0.0.1:3196",
    viewport: { width: 1440, height: 920 },
  });
  const p = await context.newPage();
  p.setDefaultTimeout(12000);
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
  await p.locator(".tabs button").nth(1).click();
  assert.match(await p.innerText(".summary strong"), /1,12,550.88/);
  await p.click(".tabs button:last-child");
  assert.equal(await p.innerText(".summary strong"), "₹1,12,000");
  assert.equal(await p.locator(".summary b").nth(1).innerText(), "₹12,000");
  await p.click(".switch button:first-of-type");
  await p.waitForSelector("html[lang=mr]");
  assert.equal(await p.innerText(".summary strong"), "₹१,१२,०००");
  assert.equal(await rate.inputValue(), "12");
  const other = await p.context().newPage();
  await other.goto(p.url(), { waitUntil: "domcontentloaded" });
  await other.click(".switch button:last-child");
  await p.waitForSelector("html[lang=en]");
  await other.close();
  assert.equal(await p.innerText(".summary strong"), "₹1,12,000");
  await p.locator("input[type=number]").nth(2).fill("6");
  assert.equal(await p.innerText(".summary strong"), "₹1,06,000");
  await rate.fill("0");
  assert.match(await p.innerText(".summary strong"), /1,00,000/);
  await rate.fill("-1");
  assert.match(await p.innerText(".summary strong"), /—/);
  const inputs = p.locator("input[type=number]");
  await inputs.first().fill("10025");
  await inputs.nth(2).fill("1");
  await rate.fill("5.52");
  for (const tab of await p.locator(".tabs button").all()) {
    await tab.click();
    assert.equal(await p.locator(".summary b").nth(1).innerText(), "₹46.12");
    assert.equal(await p.innerText(".summary strong"), "₹10,071.12");
  }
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
