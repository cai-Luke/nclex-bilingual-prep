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
const motion = card => button(card, /Play \/ 播放|Pause \/ 暂停/);

// Observe the water and bubbles themselves. An outer SVG can report
// animationsPaused() while a nested chamber continues playing.
const frame = card => card.locator(".sample-art").evaluate(async el => {
  // SVG seeks take effect at the next paint after a remount.
  await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
  const well = el.querySelectorAll("svg > g > svg")[1];
  return [
    ...Array.from(well.querySelectorAll("g[transform]"), g => g.transform.animVal.getItem(0).matrix.f),
    ...Array.from(well.querySelectorAll("circle"), c => [c.cx.animVal.value, c.cy.animVal.value, getComputedStyle(c).opacity]),
  ];
});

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
    assert.equal(await page.locator(".picture-samples, [data-kind=chest_drain], [data-kind=equipment_setup]").count(), 0);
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
    await page.goto(`${url}?dev=1`);
    assert.equal(await page.evaluate(() => location.search), "?dev=1");
    await activate(button(page, /^Settings$/), width);
    await page.getByLabel("Theme").selectOption(theme);
    await page.getByLabel("Chinese display").selectOption(language);
    await activate(button(page, "Open Preview Lab"), width);
    await activate(button(page, "Picture samples"), width);
    const lab = page.locator(".picture-samples");
    const cards = lab.locator(".picture-sample");
    const art = lab.locator(".sample-art > svg");
    const checkLayout = async count => {
      assert.equal(await art.count(), count);
      assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), theme);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
      assert(await art.evaluateAll(images => images.every(svg => svg.clientWidth > 300 && svg.clientWidth <= svg.parentElement.clientWidth + 1)));
    };
    await checkLayout(4);
    assert.equal(await lab.locator("[role=img] button").count(), 0);
    assert.equal(await lab.locator(".sample-frames").count(), reduced ? 4 : 0);
    assert.equal(await lab.locator(".sample-art animate, .sample-art animateTransform").count() === 0, reduced);
    for (const img of await art.all()) {
      const label = await img.getAttribute("aria-label");
      assert.equal(label.includes("水封室"), language === "always");
      assert(!/tidaling|bubbling|air leak|漏气|堵塞/i.test(label));
    }

    const card = cards.nth(1);
    const bubbles = cards.nth(3);
    const start = [await frame(card), await frame(bubbles)];
    await page.waitForTimeout(240);
    for (const [i, item] of [card, bubbles].entries()) {
      if (reduced) assert.deepEqual(await frame(item), start[i]);
      else {
        assert.notDeepEqual(await frame(item), start[i]);
        await motion(item).press("Space");
      }
      assert(await button(item, /Play \/ 播放/).isVisible());
      const still = await frame(item);
      const enlarge = button(item, /Enlarge/);
      const before = await item.locator(".sample-art > svg").boundingBox();
      await enlarge.press("Enter");
      // Wait for React to unmount the node. Native close hides the role
      // before the subsequent close event restores the inline picture.
      const modal = page.locator("dialog.visual-focus-dialog");
      await modal.waitFor();
      const close = button(modal, /Close/);
      assert(await focused(close));
      assert((await modal.locator(".sample-art > svg").boundingBox()).width > before.width);
      assert.equal(await modal.locator(".sample-frames text").count(), 5);
      assert.equal(await modal.locator(".sample-pan").isVisible(), width === 390);
      assert.equal(await modal.locator("animate, animateTransform").count(), 0);
      await page.waitForTimeout(120);
      assert.deepEqual(await frame(item), still);
      await page.keyboard.press("Escape");
      await modal.waitFor({ state: "detached" });
      assert(await focused(enlarge));
      assert.deepEqual(await frame(item), still);
      assert(await button(item, /Play \/ 播放/).isVisible());

      // A change made inside the dialog must also survive a button close.
      await enlarge.press("Enter");
      await modal.waitFor();
      // macOS WebKit uses Option+Tab to include buttons in keyboard navigation.
      await page.keyboard.press(engine === "webkit" && process.platform === "darwin" ? "Alt+Shift+Tab" : "Shift+Tab");
      assert(await focused(motion(modal)));
      await page.keyboard.press("Enter");
      await button(modal, /Pause \/ 暂停/).waitFor();
      await close.press("Enter");
      await modal.waitFor({ state: "detached" });
      assert(await focused(enlarge));
      const resumed = await frame(item);
      await page.waitForTimeout(180);
      assert.notDeepEqual(await frame(item), resumed);
    }

    await activate(button(lab, /IV setup/), width);
    await checkLayout(2);
    for (const [i, img] of (await art.all()).entries()) {
      const label = await img.getAttribute("aria-label");
      assert(label.includes(i ? "higher than" : "lower than"));
      assert.equal(label.includes("副袋"), language === "always");
      assert(!/wrong|incorrect|error|错误|应该/i.test(label));
    }
    await activate(button(lab, /ECG/), width);
    await checkLayout(2);
    assert.doesNotMatch(await lab.ariaSnapshot(), /ST[- ]?(segment )?elevation|STEMI|infarct|抬高|心肌梗死/i);
    assert.deepEqual(await lab.locator("svg text").allTextContents(), ["II", "II"]);
    assert.deepEqual(errors, []);
    console.log(`${engine} ${width}px ${theme} ${language} reduce=${reduced} ${page.url()}`);
  } finally {
    await context.close();
  }
}

try {
  for (const url of urls) for (const width of [390, 1280]) {
    for (const theme of ["light", "dark"]) for (const language of ["off", "always"]) {
      for (const reduced of [false, true]) await preview(url, width, theme, language, reduced);
    }
    await freshStudy(url, width);
  }
} finally {
  await browser.close();
}
