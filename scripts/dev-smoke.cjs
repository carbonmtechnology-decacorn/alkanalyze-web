const assert = require("node:assert/strict");
const fs = require("node:fs");
const { chromium } = require("playwright");
const base = process.env.CARBONM_DEV_TEST_URL || "http://localhost:3001";
const report = {
  base,
  date: new Date().toISOString(),
  checks: [],
  errors: [],
  console: [],
  failedScripts: [],
};
const check = (name, pass) => {
  report.checks.push({ name, pass: !!pass });
  assert(pass, name);
};
(async () => {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox"],
  });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => report.errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") report.console.push(m.text());
  });
  page.on("response", (r) => {
    if (r.url().includes("/_next/") && r.status() >= 400)
      report.failedScripts.push({ url: r.url(), status: r.status() });
  });
  try {
    await page.goto(base, { waitUntil: "networkidle", timeout: 90000 });
    await page.locator("#pathway-tab-p2jet").hover();
    await page.waitForFunction(
      () =>
        document.querySelector("#pathway-tab-p2jet").dataset.preview === "true",
    );
    check(
      "localhost development hydration updates preview",
      await page.locator("#pathway-panel-p2jet").isVisible(),
    );
    await page.locator("#process-story a").nth(3).click();
    await page.waitForFunction(() =>
      document
        .querySelector("#process-story .sticky img")
        .getAttribute("src")
        .includes("magnet-comparison"),
    );
    check("localhost process photograph changes", true);
    await page.screenshot({ path: "artifacts/dev-process-changed.png" });
    for (const slug of ["p2p", "p2jet", "p2marine", "p2naphtha"]) {
      await page.goto(base + "/#pathways", { waitUntil: "networkidle" });
      await page.locator("#pathway-tab-" + slug).click();
      await page.waitForURL(base + "/pathways/" + slug);
      await page.locator('a[href="#route-qualification"]').click();
      await page.waitForFunction(() => {
        const y = document
          .querySelector("#route-qualification")
          .getBoundingClientRect().top;
        return y >= 90 && y < innerHeight - 50;
      });
      check("localhost route and section scroll " + slug, true);
    }
    await page.goto(base + "/outputs", { waitUntil: "networkidle" });
    for (const [n, title] of [
      [1, "Magnet efficiency"],
      [2, "FuelMax"],
      [3, "NovaNaph"],
      [0, "YieldBoost optimisation"],
    ]) {
      await page.locator(`#evidence-${n} summary`).click();
      check(
        "localhost evidence content " + title,
        (await page.locator(`#evidence-${n} h3`).isVisible()) &&
          (await page.locator(`#evidence-${n} h3`).innerText()) === title,
      );
    }
    check("No failed development chunks", report.failedScripts.length === 0);
    check("No development runtime errors", report.errors.length === 0);
    check("No development console errors", report.console.length === 0);
    console.log("LOCALHOST DEV PASS:", report.checks.length, "checks");
  } finally {
    fs.mkdirSync("artifacts", { recursive: true });
    fs.writeFileSync(
      "artifacts/dev-browser-report.json",
      JSON.stringify(report, null, 2),
    );
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
