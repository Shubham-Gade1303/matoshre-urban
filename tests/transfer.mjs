import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({ reducedMotion: "no-preference" });
  await p.goto("http://127.0.0.1:3196/transfer/");
  await p.click(".switch button:last-child");
  const button = p.locator(".mu-player");
  await p.getByText("Pause", { exact: true }).waitFor({ timeout: 7000 });
  await button.click();
  assert.equal((await button.innerText()).trim(), "Play");
  await button.click();
  await p.waitForFunction(
    () => document.querySelector(".mu-player").innerText.trim() === "Replay",
    null,
    { timeout: 55000 },
  );
  const text = await p.innerText(".mu-transfer");
  for (const label of ["7,500", "4,000", "Transfer confirmed"])
    assert(text.includes(label));
  await button.click();
  await p.getByText("Pause", { exact: true }).waitFor();
  console.log(
    "Autoplay, pause, resume, final balances, confirmation and replay passed.",
  );
} finally {
  await browser.close();
}
