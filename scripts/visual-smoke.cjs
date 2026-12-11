// Production smoke test: every route loads, has one h1, does not overflow on desktop
// or mobile, passes axe (serious and critical), contains none of the wording we
// removed on purpose, and the homepage film and contact CTAs work.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;

const base = process.env.CARBONM_TEST_URL || "http://127.0.0.1:3000";
const out = "artifacts";
fs.mkdirSync(out, { recursive: true });

const routes = [
  "/", "/technology", "/technology/yieldboost", "/technology/magnet", "/specialty-chemicals",
  "/applications", "/outputs", "/why-us", "/about", "/impact", "/resources", "/news", "/contact",
  "/pathways/p2fuel", "/pathways/p2naphtha", "/pathways/p2marine", "/pathways/p2jet",
];
const banned = [
  /pilot facility/i, /not asserted/i, /carbonm pilot/i, /no automatic/i, /remain pending/i,
  /Preeti/i, /closed-loop optimisation is a development pathway/i, /not matched to a specific/i,
  /\bP2P\b/,
];

const report = { date: new Date().toISOString(), base, checks: [], console: [], axe: [] };
const check = (name, ok, detail) => {
  report.checks.push({ name, pass: !!ok, detail });
  assert(ok, `${name}: ${JSON.stringify(detail)}`);
};

(async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  for (const [label, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => report.console.push(e.message));
    page.on("console", (m) => m.type() === "error" && report.console.push(m.text()));

    for (const route of routes) {
      const res = await page.goto(base + route, { waitUntil: "networkidle" });
      check(`${label} HTTP ${route}`, res.status() === 200, res.status());
      check(`${label} one h1 ${route}`, (await page.locator("h1").count()) === 1);
      const size = await page.evaluate(() => ({ s: document.documentElement.scrollWidth, w: innerWidth }));
      check(`${label} no overflow ${route}`, size.s <= size.w + 1, size);
      const text = await page.locator("body").innerText();
      for (const re of banned) check(`${label} no banned wording ${re} on ${route}`, !re.test(text));
      if (label === "desktop") {
        const axe = await new AxeBuilder({ page }).analyze();
        const bad = axe.violations.filter((v) => ["serious", "critical"].includes(v.impact));
        report.axe.push({ route, violations: bad.map((v) => v.id) });
        check(`axe ${route}`, bad.length === 0, bad.map((v) => v.id));
      }
    }

    // Footer year
    await page.goto(base, { waitUntil: "networkidle" });
    check(`${label} footer year`, (await page.locator("footer").innerText()).includes("© 2025"));

    // Pinned film changes stage with scroll
    const film = await page.evaluate(() => { const r = document.querySelector(".cm-film").getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
    const titles = new Set();
    for (let i = 0; i < 6; i++) {
      await page.evaluate((y) => window.scrollTo(0, y), film.top + (film.h - viewport.height) * ((i + 0.5) / 6));
      await page.waitForTimeout(500);
      titles.add(await page.locator(".cm-film-title").innerText());
    }
    check(`${label} film shows six stages`, titles.size === 6, [...titles]);

    // Step arrows move between stages and a scroll cue is shown
    await page.evaluate((y) => window.scrollTo(0, y), film.top + (film.h - viewport.height) * (0.5 / 6));
    await page.waitForTimeout(600);
    const first = await page.locator(".cm-film-title").innerText();
    await page.click("button[aria-label='Next step']");
    await page.waitForTimeout(2000);
    const second = await page.locator(".cm-film-title").innerText();
    check(`${label} next-step arrow advances the film`, first !== second, [first, second]);
    check(`${label} scroll cue visible`, await page.locator(".cm-film-cue").isVisible());
    if (label !== "desktop") {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.click(".cm-menu");
      check(`${label} menu opens`, (await page.locator("#cm-mobile").count()) === 1);
      await page.mouse.click(viewport.width / 2, viewport.height - 20);
      await page.waitForTimeout(300);
      check(`${label} tapping outside closes the menu`, (await page.locator("#cm-mobile").count()) === 0);
    }
    await page.screenshot({ path: `${out}/home-${label}-film.png` });
    await ctx.close();
  }

  // CTAs open the contact form with the topic selected
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  for (const [route, link, topic] of [
    ["/pathways/p2jet", "Discuss SAF", "SAF"],
    ["/pathways/p2marine", "Discuss marine fuel", "Marine fuel"],
    ["/pathways/p2fuel", "Discuss FuelMax", "FuelMax"],
  ]) {
    await page.goto(base + route, { waitUntil: "networkidle" });
    await page.getByRole("link", { name: link }).first().click();
    await page.waitForURL(/\/contact\?topic=/);
    check(`CTA ${link} preselects topic`, (await page.locator("select[name=topic]").inputValue()) === topic);
  }

  // Redirects for retired routes
  for (const [from, to] of [["/pathways/p2p", "/pathways/p2naphtha"], ["/pilot", "/about"]]) {
    await page.goto(base + from, { waitUntil: "networkidle" });
    check(`redirect ${from}`, new URL(page.url()).pathname === to, page.url());
  }

  check("no console errors", report.console.length === 0, report.console);
  fs.writeFileSync(`${out}/browser-report.json`, JSON.stringify(report, null, 2));
  await browser.close();
  console.log(`OK: ${report.checks.length} checks`);
})().catch((e) => {
  fs.writeFileSync(`${out}/browser-report.json`, JSON.stringify(report, null, 2));
  console.error(e);
  process.exit(1);
});
