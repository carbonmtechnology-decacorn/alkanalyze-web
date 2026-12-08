// Development-server smoke test: the homepage hydrates and no Next.js chunk fails to load.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const base = process.env.CARBONM_DEV_TEST_URL || "http://localhost:3001";

(async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const errors = [];
  const failed = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => r.url().includes("/_next/") && r.status() >= 400 && failed.push(r.url()));
  await page.goto(base, { waitUntil: "networkidle", timeout: 90000 });
  assert((await page.locator("h1").innerText()).includes("Plastic waste"), "homepage headline renders");
  await page.getByRole("link", { name: "Talk to us" }).first().click();
  await page.waitForURL("**/contact");
  assert(await page.locator("form.cm-form").isVisible(), "contact form renders");
  assert.deepEqual(errors, [], "no page errors");
  assert.deepEqual(failed, [], "no failed Next.js assets");
  await browser.close();
  console.log("OK: dev smoke");
})().catch((e) => { console.error(e); process.exit(1); });
