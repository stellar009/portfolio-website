/* E2E verification: cryo theme, decode-in / encode-out, cursor, accordion, mobile menu */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require("/home/z/.npm-global/lib/node_modules/playwright");

const BASE = "http://localhost:3000";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 1600, height: 900 },
    reducedMotion: "no-preference",
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push("CONSOLE: " + m.text());
  });

  const out = {};

  // 1. load + boot overlay, catch hero mid-decode right after boot finishes
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  out.bootVisibleEarly = await page.evaluate(() => {
    const boot = document.querySelector("[aria-hidden].fixed.inset-0");
    return !!boot && getComputedStyle(boot).transform !== "translateY(-100%)";
  });
  await page.waitForTimeout(2700); // boot ~2.6s
  out.heroMidDecode = await page.evaluate(() => {
    const h1 = document.querySelector("h1 span span");
    return { text: h1.textContent, label: h1.getAttribute("aria-label") };
  });
  await page.screenshot({ path: "/tmp/render/01-hero-mid.png" });
  await page.waitForTimeout(1800); // let decode finish
  out.heroDecoded = await page.evaluate(() => document.querySelector("h1 span span").textContent);
  await page.screenshot({ path: "/tmp/render/02-hero-decoded.png" });

  // 2. cursor active with fine pointer
  out.cursor = await page.evaluate(() => {
    const root = document.querySelector(".cursor-root");
    return {
      htmlHasCursor: document.documentElement.classList.contains("has-cursor"),
      display: root && getComputedStyle(root).display,
      nativeCursor: getComputedStyle(document.querySelector("a")).cursor,
    };
  });

  // 3. hover an interactive element -> is-hot + label
  await page.mouse.move(800, 450);
  await page.mouse.move(820, 470);
  const missionBtn = page.locator("a[href='#missions']").first();
  await missionBtn.hover();
  await sleep(400);
  out.cursorHot = await page.evaluate(() => {
    const root = document.querySelector(".cursor-root");
    return { hot: root.classList.contains("is-hot"), on: root.classList.contains("is-on") };
  });
  await page.screenshot({ path: "/tmp/render/03-cursor-hot.png" });

  // 4. scroll to projects, catch decode in progress then decoded
  await page.locator("#missions").scrollIntoViewIfNeeded();
  await sleep(600);
  const midTitle = await page.evaluate(() => {
    const h = document.querySelector("#missions h2 span[data-seg]");
    return h ? h.textContent : null;
  });
  out.projectTitleMidDecode = midTitle;
  await sleep(1600);
  out.projectTitleDecoded = await page.evaluate(() => {
    const h = document.querySelector("#missions h2 span[data-seg]");
    return h ? h.textContent : null;
  });
  await page.screenshot({ path: "/tmp/render/04-projects.png" });

  // 5. scroll projects out of view -> text should re-encode (spaces)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await sleep(1400);
  out.projectTitleEncodedAfterExit = await page.evaluate(() => {
    const h = document.querySelector("#missions h2 span[data-seg]");
    return h ? h.textContent : null;
  });

  // 6. scroll back -> decodes again
  await page.locator("#missions").scrollIntoViewIfNeeded();
  await sleep(1600);
  out.projectTitleReDecoded = await page.evaluate(() => {
    const h = document.querySelector("#missions h2 span[data-seg]");
    return h ? h.textContent : null;
  });

  // 7. accordion: closed -> content encoded; open -> decodes
  const toggle = page.locator("#missions button[aria-expanded]").first();
  out.accordionClosedText = await page.evaluate(() => {
    const p = document.querySelector("#missions article p span[data-seg]");
    const debrief = document.querySelectorAll("#missions article div.overflow-hidden p span[data-seg]");
    return { first: p ? p.textContent.slice(0, 30) : null, debriefCount: debrief.length };
  });
  await toggle.click();
  await sleep(300);
  out.accordionMidDecode = await page.evaluate(() => {
    const p = document.querySelector("#missions article div.overflow-hidden p span[data-seg]");
    return p ? p.textContent.slice(0, 50) : null;
  });
  await sleep(1800);
  out.accordionDecoded = await page.evaluate(() => {
    const p = document.querySelector("#missions article div.overflow-hidden p span[data-seg]");
    return p ? p.textContent.slice(0, 50) : null;
  });
  await page.screenshot({ path: "/tmp/render/05-accordion-open.png" });
  await toggle.click();
  await sleep(900);
  out.accordionReclosed = await page.evaluate(() => {
    const p = document.querySelector("#missions article div.overflow-hidden p span[data-seg]");
    return p ? p.textContent.slice(0, 50) : null;
  });

  // 8. contact + footer
  await page.locator("#comms").scrollIntoViewIfNeeded();
  await sleep(1800);
  await page.screenshot({ path: "/tmp/render/06-contact.png" });
  out.contactEmail = await page.evaluate(() => {
    const spans = Array.from(document.querySelectorAll("#comms span[data-seg]"));
    return spans.some((s) => s.textContent.includes("dheeraj32vi@gmail.com"));
  });

  // 9. mobile viewport: menu decode on open
  const mctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "no-preference",
    hasTouch: true,
    isMobile: true,
  });
  const mp = await mctx.newPage();
  await mp.goto(BASE, { waitUntil: "domcontentloaded" });
  await mp.waitForTimeout(3300);
  await mp.screenshot({ path: "/tmp/render/07-mobile-hero.png" });
  await mp.locator("button[aria-label='Open menu']").click();
  await mp.waitForTimeout(300);
  await mp.screenshot({ path: "/tmp/render/08-mobile-menu-mid.png" });
  await mp.waitForTimeout(1500);
  out.mobileMenuDecoded = await mp.evaluate(() => {
    const el = document.querySelector("nav[aria-label='Mobile sections'] a span span[data-seg]");
    return el ? el.textContent : null;
  });
  await mp.screenshot({ path: "/tmp/render/09-mobile-menu.png" });
  await mp.locator("button[aria-label='Close menu']").click();
  await mp.waitForTimeout(1000);
  out.mobileMenuEncoded = await mp.evaluate(() => {
    const el = document.querySelector("nav[aria-label='Mobile sections'] a span span[data-seg]");
    return el ? el.textContent : null;
  });
  await mctx.close();

  // 10. reduced-motion: text stays real
  const rctx = await browser.newContext({
    viewport: { width: 1600, height: 900 },
    reducedMotion: "reduce",
  });
  const rp = await rctx.newPage();
  await rp.goto(BASE, { waitUntil: "domcontentloaded" });
  await rp.waitForTimeout(800);
  out.reducedMotionText = await rp.evaluate(() => document.querySelector("h1 span span").textContent);
  await rctx.close();

  out.pageErrors = errors;
  console.log(JSON.stringify(out, null, 2));
  await browser.close();
})().catch((e) => {
  console.error("SCRIPT FAILED:", e);
  process.exit(1);
});
