// Learner vital-sign panels in a real browser. Serve a build first, for example:
//   npx vite preview --port 4311 &
//   BASE=http://localhost:4311 node --import tsx scripts/tests/vitals-panels-browser.mjs [capture-directory]
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { renderVitalsPanelsSvg } from "../../src/visuals/kinds/vitals_trend/panels.ts";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT ?? "playwright");
const base = process.env.BASE ?? "http://localhost:4173";
const captures = process.argv[2];
// Valid imports with crowded or wide time labels, from the PR #272 reviews. The last reading stands out.
const late = (unit, values) => ({ time: { unit, values }, series: [{ vital: "hr", values: [90, 90, 90, 90, 82, 150].slice(-values.length) }] });
const crowded = [
  { name: "crowded minutes", time: { unit: "min", values: [0, 10, 15, 30, 60, 150] }, series: [{ vital: "hr", values: [100, 113, 122, 135, 120, 110] }, { vital: "spo2", values: [95, 92, 90, 93, 94, 94] }] },
  { name: "wide minutes", time: { unit: "min", values: [0, 1440, 2880, 4320, 10080] }, series: [{ vital: "hr", values: [98, 122, 110, 103, 100] }] },
  { name: "late minutes", ...late("min", [0, 1440, 2880, 4320, 9900, 10080]) },
  { name: "quarter hour", ...late("hr", [0, 6, 12, 18, 24, 24.25]) },
  { name: "third hour", ...late("hr", [0, 1, 2, 3, 4, 4.333333333333333]) },
  { name: "five minutes", ...late("hr", [0, 1, 2, 3, 4, 4 + 5 / 60]) },
  { name: "wide start", ...late("hr", [1.333333333333333, 1.5, 3, 6]) },
  { name: "forty minutes", time: { unit: "min", values: Array.from({ length: 40 }, (_, index) => 1000 + index * 5) }, series: [{ vital: "hr", values: Array.from({ length: 40 }, (_, index) => 60 + index) }] },
];
const ids = process.env.IDS?.split(",") ?? ["vit_10", "vit_08", "vit_09", "vit_05", "vit_01", "vit_gpt_2026_07_02_t01_005"];
const viewports = { desktop: { width: 1280, height: 1700 }, phone: { width: 390, height: 1700 }, narrow: { width: 320, height: 1700 } };

const openPreview = async (page, query) => {
  await page.goto(`${base}/?dev=1${query}`);
  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByRole("button", { name: "Open Preview Lab" }).click();
  await page.getByRole("button", { name: "Newest" }).click();
};
const choose = async (page, id) => {
  await page.locator('.preview-controls label:has-text("Question") select').selectOption(id);
  await page.waitForTimeout(80);
};
const figure = (page) => page.locator(".preview-canvas .vitals-epic-figure").first();

let taps = 0;
const browser = await chromium.launch();
try {
  await Promise.all(Object.entries(viewports).map(async ([name, viewport]) => {
    const page = await (await browser.newContext({ viewport, deviceScaleFactor: 2 })).newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await openPreview(page, "");
    for (const id of ids) {
      await choose(page, id);
      const ctx = `${name} ${id}`;
      const state = await figure(page).evaluate((root) => {
        const svg = root.querySelector("svg");
        const frame = svg.getBoundingClientRect();
        const texts = [...svg.querySelectorAll("text")].map((node) => ({ body: node.textContent, box: node.getBoundingClientRect() }));
        const clash = texts.flatMap((a, index) => texts.slice(index + 1).filter((b) =>
          a.box.left < b.box.right - 0.5 && b.box.left < a.box.right - 0.5 && a.box.top < b.box.bottom - 2 && b.box.top < a.box.bottom - 2)
          .map((b) => `${a.body} x ${b.body}`));
        return {
          variant: svg.dataset.variant,
          clash,
          outside: texts.filter(({ box }) => box.left < frame.left - 0.5 || box.right > frame.right + 0.5).map(({ body }) => body),
          smallest: Math.min(...texts.map(({ box }) => box.height)),
          pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        };
      });
      assert.equal(state.variant, "panels", `${ctx}: learner chart is the panel chart`);
      assert.deepEqual(state.clash, [], `${ctx}: labels overlap`);
      assert.deepEqual(state.outside, [], `${ctx}: labels leave the chart`);
      assert.ok(state.pageOverflow <= 0, `${ctx}: page scrolls sideways`);

      // Time column: pin with the keyboard, compare the readout with the visible table, then clear.
      const column = figure(page).locator(".vitals-epic-timepoint-button").nth(1);
      await column.focus();
      await page.keyboard.press("Enter");
      const { readout, table, guide } = await figure(page).evaluate((root) => ({
        readout: [...root.querySelectorAll(".vitals-epic-readout dl > div")].map((row) => [row.children[0].textContent, row.children[1].textContent]),
        table: [...root.querySelectorAll("tbody tr")].map((row) => [row.children[0].textContent, row.children[2].textContent]),
        guide: root.querySelector("[data-guide-line]").getAttribute("opacity"),
      }));
      assert.deepEqual(readout, table, `${ctx}: readout matches the table`);
      assert.equal(guide, "1", `${ctx}: guide line shows`);
      await figure(page).getByRole("button", { name: /Clear/ }).click();

      // Every panel title is a real target: a click reaches it and dims the other vitals.
      const titles = figure(page).locator(".vitals-epic-legend-button");
      for (let index = 0; index < await titles.count(); index += 1) {
        const title = titles.nth(index);
        await title.click();
        assert.equal(await title.getAttribute("aria-pressed"), "true", `${ctx}: title ${index} responds to a click`);
        const opacities = await figure(page).evaluate((root) => [...root.querySelectorAll("[data-vital]")].map((group) => group.getAttribute("opacity")));
        if (await titles.count() > 1) assert.ok(opacities.includes("1") && opacities.includes("0.18"), `${ctx}: title ${index} emphasizes one vital`);
        await title.click();
      }
      // Click each drawn title and legend word where it is drawn. Its own family must respond, never a time column.
      const words = await figure(page).evaluate((root) => [...root.querySelectorAll("svg [data-vitals-family]")].flatMap((panel) => {
        const top = Number(panel.querySelector("path").getAttribute("d").match(/^M\S+ (\S+)V/)[1]);
        return [...panel.querySelectorAll("text")].filter((node) => Number(node.getAttribute("y")) < top && !/^[\d,.]+$/.test(node.textContent))
          .map((node) => ({ word: node.textContent, family: panel.dataset.vitalsFamily, vitals: [...panel.querySelectorAll("[data-vital]")].map((series) => series.dataset.vital) }));
      }));
      assert.ok(words.length > 0, `${ctx}: drawn titles`);
      for (const { word, family, vitals } of words) {
        const box = await figure(page).locator(`svg [data-vitals-family="${family}"] text`, { hasText: word }).first().boundingBox();
        const press = () => page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        await press();
        const result = await figure(page).evaluate((root) => ({
          time: root.querySelectorAll('.vitals-epic-timepoint-button[aria-pressed="true"]').length,
          pressed: root.querySelectorAll('.vitals-epic-legend-button[aria-pressed="true"]').length,
          lit: [...root.querySelectorAll("svg [data-vital]")].filter((series) => series.getAttribute("opacity") === "1").map((series) => series.dataset.vital),
        }));
        assert.equal(result.time, 0, `${ctx}: a click on "${word}" selected a time`);
        assert.equal(result.pressed, 1, `${ctx}: a click on "${word}" did nothing`);
        assert.ok(result.lit.length > 0 && result.lit.every((vital) => vitals.includes(vital)), `${ctx}: "${word}" emphasized ${result.lit}`);
        if (word === "BP (mmHg)") assert.deepEqual(result.lit, vitals, `${ctx}: the BP title covers every pressure shown`);
        await press();
      }
      await page.mouse.move(0, 0);
      await page.evaluate(() => document.activeElement?.blur());
      if (captures) await figure(page).screenshot({ path: `${captures}/after-${name}-${id}.png` });
    }
    await page.locator(".preview-canvas").getByRole("button", { name: /Enlarge visual/ }).first().click();
    await page.waitForSelector(".visual-focus-dialog[open]");
    assert.ok(await page.evaluate(() => document.querySelector(".visual-focus-body svg").getBoundingClientRect().width >= 599), `${name}: enlarged chart keeps its full width`);
    await page.keyboard.press("Escape");
    assert.deepEqual(errors, [], `${name}: page errors`);

    await openPreview(page, "&vitals=epic");
    for (const id of ids) {
      await choose(page, id);
      assert.equal(await figure(page).locator("svg").first().getAttribute("data-variant"), "epic", `${name} ${id}: comparison chart`);
      await page.mouse.move(0, 0);
      if (captures) await figure(page).screenshot({ path: `${captures}/before-${name}-${id}.png` });
    }
  }));
  // The same records through Import and the learner's Study view: tap the plot right above every printed time.
  await Promise.all([[1280, "regular"], [480, "compact"], [360, "compact"]].map(async ([width]) => {
    const page = await (await browser.newContext({ viewport: { width, height: 1000 } })).newPage();
    page.setDefaultTimeout(8000);
    const template = JSON.parse(await readFile(new URL("../../banks/vitals-canonical.json", import.meta.url), "utf8"));
    const source = template.questions.find((question) => question.id === "vit_10");
    const questions = crowded.map(({ name, time, series }, index) => ({
      ...source, id: `time_axis_${index}`, stem: { ...source.stem, en: `Time axis check: ${name}` },
      visual: { kind: "vitals_trend", population: "adult", time, series },
    }));
    await page.goto(base);
    await page.getByRole("button", { name: /Library/ }).first().click();
    await page.getByRole("button", { name: "Import a bank" }).click();
    await page.getByLabel("Source label").fill("Time axis check");
    await page.getByLabel("Paste JSON").fill(JSON.stringify({ meta: { ...template.meta, count: questions.length }, questions }));
    await page.getByRole("button", { name: "Import bank" }).click();
    await page.getByText(`imported ${questions.length} of ${questions.length}; skipped 0`).waitFor();
    for (const { name, time, series } of crowded) {
      const ctx = `Study ${width} ${name}`;
      await page.getByRole("button", { name: /Library/ }).first().click();
      await page.locator(".filters label", { hasText: "Source" }).locator("select").selectOption("Time axis check");
      await page.locator(".question-list article", { hasText: `Time axis check: ${name}` }).click();
      const chart = page.locator(".vitals-epic-figure").first();
      await chart.locator("svg").evaluate((node) => node.scrollIntoView({ block: "center" })); // clear of the sticky header
      const drawn = await chart.evaluate((root) => {
        const svg = root.querySelector("svg");
        const plotBottom = Math.max(...[...svg.querySelectorAll("circle")].map((node) => node.getBoundingClientRect().bottom));
        const center = (node) => { const box = node.getBoundingClientRect(); return { x: box.left + box.width / 2, y: box.top + box.height / 2 }; };
        const axis = [...svg.children].filter((node) => node.tagName === "text" && !node.textContent.startsWith("Time"));
        return {
          labels: axis.map((node) => ({ text: node.textContent, ...center(node) })),
          points: [...svg.querySelectorAll('[data-vital="hr"] circle')].map(center),
          header: [...root.querySelectorAll(".vitals-epic-accessible-table thead th")].slice(1).map((node) => node.textContent),
          cells: [...root.querySelectorAll(".vitals-epic-accessible-table tbody tr:first-child td")].map((node) => node.textContent),
          plotBottom,
        };
      });
      const count = time.values.length;
      assert.equal(drawn.points.length, count, `${ctx}: every point`);
      assert.equal(drawn.cells.length, count, `${ctx}: every table column`);
      assert.ok(drawn.labels.every((label, index) => index === 0 || label.x > drawn.labels[index - 1].x), `${ctx}: printed times run left to right`);
      const printed = time.values.map((value) => value.toLocaleString("en-US", { maximumFractionDigits: 12 }));
      const indexes = drawn.labels.map(({ text }) => printed.indexOf(text));
      assert.ok(!indexes.includes(-1) && indexes[0] === 0 && indexes.at(-1) === count - 1, `${ctx}: first and last times are printed (${drawn.labels.map(({ text }) => text)})`);
      const tap = async (x, y, index, what) => {
        await page.mouse.click(x, y);
        // A tap outside every time column enlarges the chart.
        assert.equal(await page.locator("dialog[open]").count(), 0, `${ctx}: ${what} at x ${x} missed every time column`);
        const result = await chart.evaluate((root) => ({
          pressed: [...root.querySelectorAll(".vitals-epic-timepoint-button")].findIndex((node) => node.getAttribute("aria-pressed") === "true"),
          time: root.querySelector(".vitals-epic-readout-heading strong")?.textContent,
          value: root.querySelector(".vitals-epic-readout dd")?.textContent,
        }));
        assert.equal(result.pressed, index, `${ctx}: ${what} selected ${result.time ?? "nothing"}`);
        assert.equal(result.time, drawn.header[index], `${ctx}: ${what} readout time`);
        assert.ok(result.value.startsWith(drawn.cells[index]) && result.value.startsWith(String(series[0].values[index])), `${ctx}: ${what} readout ${result.value}, table ${drawn.cells[index]}`);
        await chart.getByRole("button", { name: /Clear/ }).click();
        taps += 1;
      };
      for (const [position, index] of indexes.entries()) {
        const label = drawn.labels[position];
        assert.ok(Math.abs(label.x - drawn.points[index].x) < 1, `${ctx}: "${label.text}" is ${label.x - drawn.points[index].x} px from its column`);
        await tap(label.x, drawn.points[index].y, index, `the plot above "${label.text}"`);
      }
      // Whole-pixel taps, as a finger or mouse sends them.
      const end = drawn.points[count - 1];
      for (const x of [Math.round(drawn.labels.at(-1).x), Math.round(end.x), Math.ceil(end.x)]) await tap(x, Math.round(end.y), count - 1, "the last point");
      if (captures && name.startsWith("late")) await chart.locator("svg").screenshot({ path: `${captures}/study-${width}-late.png` });
    }
  }));
  const page = await (await browser.newContext({ viewport: viewports.phone, deviceScaleFactor: 2 })).newPage();
  for (const { name, time, series } of crowded) {
    for (const [size, width] of [["compact", 360], ["regular", 600]]) {
      await page.setViewportSize({ width: width + 20, height: 900 });
      await page.setContent(`<body style="margin:0"><div style="width:${width}px">${renderVitalsPanelsSvg({ kind: "vitals_trend", time, series }, size)}</div>`);
      const problems = await page.evaluate(() => {
        const frame = document.querySelector("svg").getBoundingClientRect();
        const boxes = [...document.querySelectorAll("svg text")].map((node) => ({ body: node.textContent, box: node.getBoundingClientRect() }));
        return [
          ...boxes.filter(({ box }) => box.left < frame.left || box.right > frame.right).map(({ body }) => `${body} is cut off`),
          ...boxes.flatMap((a, index) => boxes.slice(index + 1).filter((b) => a.box.left < b.box.right && b.box.left < a.box.right && a.box.top < b.box.bottom - 2 && b.box.top < a.box.bottom - 2).map((b) => `${a.body} overlaps ${b.body}`)),
        ];
      });
      assert.deepEqual(problems, [], `${name} ${size}`);
      if (captures) await page.locator("svg").screenshot({ path: `${captures}/time-${size}-${name.split(" ")[0]}.png` });
    }
  }
  console.log(`vitals panels browser: PASS (${ids.length} records, ${Object.keys(viewports).length} viewports, ${taps} time taps in Study)`);
} finally {
  await browser.close();
}
