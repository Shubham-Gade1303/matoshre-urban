import { chromium } from "playwright";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({
    baseURL: "http://127.0.0.1:3196",
    viewport: { width: 375, height: 850 },
  });
  const problems = [];
  p.on("pageerror", (e) => problems.push(e.message));
  p.on("response", (r) => {
    if (r.url().startsWith("http://127.") && r.status() >= 400)
      problems.push(r.url());
  });
  await p.route("https://maps.google.com/**", (r) => r.abort());
  p.setDefaultTimeout(12000);
  await p.goto("/");
  for (const lang of ["mr", "en"]) {
    const copy = JSON.parse(readFileSync("messages/" + lang + ".json", "utf8"));
    await p
      .locator(".switch button")
      .nth(Number(lang === "en"))
      .click();
    await p.locator("html[lang=" + lang + "]").waitFor();
    for (let i = 0; i < 2; i++) {
      await p.locator(".card-buttons button").nth(i).click();
      await p.locator(i ? ".arrive" : ".depart").waitFor();
      assert(
        (await p.locator(".card-value").innerText()).includes(i ? "+" : "−"),
      );
    }
    const tabs = p.getByRole("tab");
    for (const [i, count] of [3, 11, 6].entries()) {
      await tabs.nth(i).click();
      const links = p.locator(".explorer .tile");
      assert.equal(await links.count(), count);
      for (const href of await links.evaluateAll((a) =>
        a.map((e) => e.pathname),
      ))
        assert(existsSync("out" + href + "index.html"), href);
    }
    await tabs.last().press("ArrowLeft");
    await p.locator(".explorer .tile").first().waitFor();
    assert.equal(await p.locator(".explorer .tile").count(), 11);
    await p.locator(".months button").first().click();
    assert.equal(await p.locator(".fort h2").innerText(), copy.forts[0]);
    await p.locator("summary").first().click();
    await p.locator("details[open] p").first().waitFor();
    await p.locator("summary").first().click();
    assert.equal(
      await p.locator(".contact a.more").getAttribute("href"),
      "https://maps.app.goo.gl/7fsAWeL4Y9G3qp6D9",
    );
    await p.locator(".explorer .tile").first().click();
    await p.waitForURL("**/gold-loan/");
    const chat = new URL(await p.locator(".product .red").getAttribute("href"));
    assert.equal(chat.origin + chat.pathname, "https://wa.me/919284699392");
    assert.ok(chat.searchParams.get("text").includes(copy.names[0]));
    await p.goto("/enquiry/?product=gold-loan");
    await p.waitForURL("**/enquiry/?product=gold-loan");
    await p.locator("form select").waitFor();
    assert.equal(await p.locator("form select").inputValue(), "gold-loan");
    assert.equal(await p.locator("option:checked").innerText(), copy.names[0]);
    await p.locator("header .logo").click();
    await p.waitForURL("http://127.0.0.1:3196/");
    await p.setViewportSize({ width: 1440, height: 900 });
  }
  assert.deepEqual(problems, []);
  console.log(
    "Both languages passed card, tabs, links, fort, FAQ, maps and product enquiry checks.",
  );
} finally {
  await browser.close();
}
