// Build first and serve dist (e.g. npx vite preview --host 127.0.0.1 --port 4173).
// Like the other browser tests, use a local Playwright or PLAYWRIGHT_MODULE.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const pw = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const engine = process.env.PICTURE_BROWSER || "chromium";
const browser = await (pw[engine] || pw.default[engine]).launch();
const urls = [process.env.PICTURE_BASE || "http://127.0.0.1:4173/", pathToFileURL("dist/index.html").href];

const viewportFor = width => ({
  viewport: { width, height: width === 390 ? 844 : 900 },
  isMobile: width === 390, hasTouch: width === 390,
});
const button = (scope, name) => scope.getByRole("button", { name });
// Exercise touch on phones, desktop keyboard navigation on WebKit and
// desktop pointer input on Chromium. The modal uses the keyboard on both.
const activate = (target, width) => {
  if (width === 390) return target.tap();
  return engine === "webkit" ? target.press("Enter") : target.click();
};
const focused = locator => locator.evaluate(el => el === document.activeElement);
const motion = card => button(card, /^(Play|Pause)/);

// Observe the water and bubbles themselves. An outer SVG can report
// animationsPaused() while a nested chamber continues playing.
const frame = async card => {
  // Chromium defers SMIL painting for offscreen SVGs even while the
  // viewport clock advances. Observe pixels in the learner's viewport.
  await card.locator(".sample-image > svg").scrollIntoViewIfNeeded();
  return card.locator(".sample-art").evaluate(async el => {
    // SVG seeks take effect at the next paint after a remount.
    await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
    const well = el.querySelectorAll("svg > g > svg")[1];
    if (well.querySelector("animateTransform") && !well.querySelector("circle")) {
      // Measure the inner water column against the master clock, including
      // after a remount. A running outer clock alone does not prove motion.
      const t = el.querySelector("svg").getCurrentTime();
      const u = 1 - Math.abs((t % 4) / 2 - 1);
      const expected = 88 - 29 * u * u * (3 - 2 * u);
      const actual = well.querySelectorAll("g[transform]")[1].transform.animVal.getItem(0).matrix.f;
      if (Math.abs(actual - expected) > 2) throw new Error(`Water at ${actual}, expected ${expected} at ${t}s`);
    }
    return [
      ...Array.from(well.querySelectorAll("g[transform]"), g => g.transform.animVal.getItem(0).matrix.f),
      ...Array.from(well.querySelectorAll("circle"), c => [c.cx.animVal.value, c.cy.animVal.value, getComputedStyle(c).opacity]),
    ];
  });
};

async function freshStudy(url, width) {
  // dev=1 persists in localStorage. Deliberately never reuse a dev context.
  const context = await browser.newContext({ ...viewportFor(width), offline: url.startsWith("file:") });
  try {
    const page = await context.newPage();
    await page.goto(url);
    assert.equal(await page.evaluate(() => location.search), "");
    assert.equal(await page.evaluate(() => localStorage.getItem("shrimpDevTools")), null);
    await activate(button(page, /^Settings$/), width);
    await page.getByLabel("Chinese display").waitFor();
    assert.equal(await button(page, /Preview Lab|Picture samples/).count(), 0);
    await activate(button(page, "Project Shrimp · Study"), width);
    await activate(button(page, "Study all questions"), width);
    await page.locator(".session-active .question-card").first().waitFor();
    assert.equal(await page.locator(".picture-samples, .picture-groups, .picture-grid").count(), 0);
    assert.equal(await button(page, /Preview Lab|Picture samples/).count(), 0);
    console.log(`Fresh ${width} px, ${url} — no developer launcher or samples in Settings or Study`);
  } finally {
    await context.close();
  }
}

async function preview(url, width, theme, language, reduced) {
  const context = await browser.newContext({
    ...viewportFor(width), colorScheme: theme,
    reducedMotion: reduced ? "reduce" : "no-preference", offline: url.startsWith("file:"),
  });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("requestfailed", r => console.warn("Resource failed:", r.url(), r.failure()?.errorText));
    // Hold the real startup check until playback has started. Its new-build
    // banner re-renders App, PreviewLab and the samples with unchanged props.
    const forceParent = url.startsWith("http") && !reduced;
    let release;
    if (forceParent) {
      const ready = new Promise(resolve => { release = resolve; });
      await page.route("**/build-info.json?*", async route => {
        await ready;
        await route.fulfill({ json: { buildId: "browser-test", builtAt: "2026-12-01T12:00:00.000Z" } });
      });
    }
    await page.goto(`${url}?dev=1`, { waitUntil: "domcontentloaded" });
    assert.equal(await page.evaluate(() => location.search), "?dev=1");
    await activate(button(page, /^Settings$/), width);
    await page.getByLabel("Theme").selectOption(theme);
    await page.getByLabel("Chinese display").selectOption(language);
    await activate(button(page, "Open Preview Lab"), width);
    await activate(button(page, "Picture samples"), width);
    const lab = page.locator(".picture-samples");
    const cards = lab.locator(".picture-sample");
    const art = lab.locator(".sample-image > svg");
    const checkLayout = async count => {
      assert.equal(await art.count(), count);
      assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), theme);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
      assert(await art.evaluateAll(images => images.every(svg => svg.clientWidth > 300 && svg.clientWidth <= svg.parentElement.clientWidth + 1)));
    };
    await checkLayout(6);
    assert.equal(await lab.locator("[role=img] button").count(), 0);
    assert.equal(await lab.getByRole("img").count(), 6, "One spoken image per drain");
    assert.equal(await lab.locator(".sample-frames").count(), reduced ? 6 : 0);
    assert.equal(await lab.locator(".sample-art animate, .sample-art animateTransform").count() === 0, reduced);
    for (const img of await art.all()) {
      const label = await img.getAttribute("aria-label");
      assert(!/\p{Script=Han}/u.test(label));
      assert.equal(await img.locator('text[lang="zh-Hans"]').count(), language === "always" ? 3 : 0);
      assert(!/tidaling|bubbling|air leak|漏气|堵塞/i.test(label));
    }

    const both = cards.nth(4);
    assert.deepEqual(await both.locator(".sample-image svg > g > svg").evaluateAll(wells =>
      wells.map(well => well.querySelectorAll("circle").length > 0)), [true, true, false]);
    if (reduced) assert.equal(await both.locator(".sample-frames svg svg").count(), 10);
    if (reduced) await motion(both).press("Space");
    const chambers = async () => {
      await frame(both);
      return both.locator(".sample-image svg > g > svg").evaluateAll(wells =>
        wells.slice(0, 2).map(well => Array.from(well.querySelectorAll("circle"), c => c.cy.animVal.value)));
    };
    const pair = await chambers();
    await page.waitForTimeout(200);
    const moved = await chambers();
    for (let i = 0; i < 2; i++) assert.notDeepEqual(pair[i], moved[i]);
    await motion(both).press("Space");
    assert.equal(await both.locator(".sample-frames svg svg").count(), 10);
    const card = cards.nth(1);
    const bubbles = cards.nth(3);
    const spoken = card.locator('.sample-picture > [lang="zh-Hans"]');
    assert.equal(await spoken.count(), language === "always" ? 1 : 0);
    if (language === "on-tap") {
      await activate(button(card, "中文"), width);
      assert.match(await spoken.textContent(), /水封室/);
      assert.equal(await card.locator('.sample-image text[lang="zh-Hans"]').count(), 3);
      assert.equal(await bubbles.locator('.sample-image text[lang="zh-Hans"]').count(), 0);
    }
    assert.equal((await card.ariaSnapshot()).includes("水封室"), language !== "off");
    const clock = item => item.locator(".sample-image > svg").evaluate(el => el.getCurrentTime());
    const continues = async (item, action) => {
      const elapsed = await clock(item);
      const started = Date.now();
      await action();
      await frame(item);
      const after = await clock(item);
      assert(after >= elapsed - 0.08 && after <= elapsed + (Date.now() - started) / 1000 + 0.12,
        `SVG clock jumped ${elapsed} → ${after}`);
    };
    if (forceParent) {
      await page.waitForTimeout(460);
      const node = await card.locator(".sample-image > svg").elementHandle();
      await continues(card, async () => {
        release();
        await page.locator(".app-update-banner").waitFor();
      });
      assert(await node.evaluate(el => el.isConnected), "Parent render replaced a playing SVG");
    }
    if (!reduced) {
      await page.waitForTimeout(520);
      const modal = page.locator("dialog.visual-focus-dialog");
      await continues(card, async () => {
        await button(card, /Enlarge/).press("Enter");
        await modal.waitFor();
      });
      assert.equal(await page.evaluate(() => document.body.style.overflow), "hidden");
      await page.waitForTimeout(180);
      await continues(card, async () => {
        await button(modal, /Close/).press("Enter");
        await modal.waitFor({ state: "detached" });
      });
      const then = await clock(card);
      await motion(card).press("Space");
      const paused = await frame(card);
      await page.waitForTimeout(300);
      assert.deepEqual(await frame(card), paused);
      await motion(card).press("Space");
      const now = await clock(card);
      assert(then > 0.3 && Math.abs(now - then) < 0.25, `Pause lost time ${then} → ${now}`);
    }
    const start = [await frame(card), await frame(bubbles)];
    await page.waitForTimeout(240);
    for (const [i, item] of [card, bubbles].entries()) {
      if (reduced) assert.deepEqual(await frame(item), start[i]);
      else {
        assert.notDeepEqual(await frame(item), start[i]);
        await motion(item).press("Space");
      }
      assert(await button(item, /^Play/).isVisible());
      const still = await frame(item);
      const enlarge = button(item, /Enlarge/);
      const before = await item.locator(".sample-image > svg").boundingBox();
      await enlarge.press("Enter");
      // Wait for React to unmount the node. Native close hides the role
      // before the subsequent close event restores the inline picture.
      const modal = page.locator("dialog.visual-focus-dialog");
      await modal.waitFor();
      const close = button(modal, /Close/);
      assert(await focused(close));
      assert((await modal.locator(".sample-image > svg").boundingBox()).width > before.width);
      assert.equal(await modal.locator(".sample-frames text").count(), 5);
      assert.equal(await modal.locator(".sample-pan").isVisible(), width === 390);
      assert.equal(await modal.locator("animate, animateTransform").count(), 0);
      const pan = modal.getByRole("region", { name: /detail/ });
      await pan.focus();
      assert(await focused(pan));
      assert(await pan.evaluate(el => {
        const css = getComputedStyle(el);
        return parseFloat(css.outlineWidth) >= 2 && parseFloat(css.outlineOffset) < 0;
      }));
      await page.waitForTimeout(120);
      assert.deepEqual(await frame(item), still);
      await page.keyboard.press("Escape");
      await modal.waitFor({ state: "detached" });
      assert(await focused(enlarge));
      assert.deepEqual(await frame(item), still);
      assert(await button(item, /^Play/).isVisible());

      // A change made inside the dialog must also survive a button close.
      await enlarge.press("Enter");
      await modal.waitFor();
      // macOS WebKit uses Option+Tab to include buttons in keyboard navigation.
      await page.keyboard.press(engine === "webkit" && process.platform === "darwin" ? "Alt+Shift+Tab" : "Shift+Tab");
      assert(await focused(motion(modal)));
      await page.keyboard.press("Enter");
      await button(modal, /^Pause/).waitFor();
      await close.press("Enter");
      await modal.waitFor({ state: "detached" });
      assert(await focused(enlarge));
      const resumed = await frame(item);
      await page.waitForTimeout(180);
      assert.notDeepEqual(await frame(item), resumed);
    }

    await activate(button(lab, /IV setup/), width);
    await button(cards.first(), /Enlarge/).press("Enter");
    await page.locator("dialog[open]").waitFor();
    assert(await page.evaluate(() => {
      window.dispatchEvent(new Event("beforeprint"));
      return !document.querySelector("dialog[open]") && document.body.style.overflow !== "hidden";
    }));
    await checkLayout(3);
    for (const [i, img] of (await art.all()).entries()) {
      const label = await img.getAttribute("aria-label");
      assert(label.includes(i ? "higher than" : "lower than"));
      assert(label.includes(i === 2 ? "secondary roller clamp is closed" : "secondary roller clamp is open"));
      assert(!/\p{Script=Han}/u.test(label));
      assert.equal((await cards.nth(i).ariaSnapshot()).includes("副袋"), language === "always");
      if (language === "on-tap") {
        await activate(button(cards.nth(i), "中文"), width);
        assert.match(await cards.nth(i).ariaSnapshot(), /副袋/);
      }
      assert(!/wrong|incorrect|error|错误|应该/i.test(label));
    }
    await activate(button(lab, /ECG/), width);
    await checkLayout(5);
    assert.doesNotMatch(await lab.ariaSnapshot(), /ST[- ]?(segment )?elevation|STEMI|infarct|抬高|心肌梗死/i);
    assert.deepEqual(await lab.locator("svg text").allTextContents(), Array(5).fill("II"));
    for (const [name, count] of [["Equipment", 8], ["Fundus", 4]]) {
      await activate(button(lab, name), width);
      await checkLayout(count);
      for (const card of await cards.all()) {
        assert.equal(await card.locator('.sample-picture > [lang="zh-Hans"]').count(), language === "always" ? 1 : 0);
        if (language === "on-tap") await activate(button(card, "中文"), width);
        assert.equal(await card.locator('.sample-image text[lang="zh-Hans"]').count() > 0, language !== "off");
        assert.doesNotMatch(await card.ariaSnapshot(), /incorrect|danger|unsafe|aspiration|remove|错误|异常|应该/i);
        assert.equal(await motion(card).count(), 0);
      }
    }
    assert.deepEqual(errors, []);
    console.log(`${engine} ${width}px ${theme} ${language} reduce=${reduced} ${page.url()}`);
  } finally {
    await context.close();
  }
}

try {
  for (const url of urls) for (const width of [390, 1280]) {
    for (const theme of ["light", "dark"]) for (const language of ["off", "on-tap", "always"]) {
      for (const reduced of [false, true]) await preview(url, width, theme, language, reduced);
    }
    await freshStudy(url, width);
  }
} finally {
  await browser.close();
}
