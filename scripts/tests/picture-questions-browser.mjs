// Build and serve dist first. Use PICTURE_BASE and PLAYWRIGHT_MODULE as
// for picture-samples-browser.mjs. PICTURE_OUTPUT optionally captures evidence.
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { questionFingerprint } from "../../src/completedMemory.ts";
import { scoreQuestion } from "../../src/grading.ts";
import { getVisual } from "../../src/visuals/registry.ts";
import { checkPictureSwaps } from "./picture-question-swaps.ts";
import { checkSecondPictureSwaps } from "./picture-questions-2-swaps.ts";

const pw = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const engine = process.env.PICTURE_BROWSER || "chromium";
const browser = await (pw[engine] ?? pw.default[engine]).launch();
const output = process.env.PICTURE_OUTPUT;
if (output) for (const dir of ["pictures", "screens"]) mkdirSync(join(output, dir), { recursive: true });
const web = process.env.PICTURE_BASE || "http://127.0.0.1:4173/";
const file = pathToFileURL("dist/index.html").href;
const secondBatch = process.argv.includes("--batch2");
const pairs = secondBatch ? checkSecondPictureSwaps() : checkPictureSwaps();
const size = pairs.length;
const configurations = [
  // Width, theme, Chinese display, reduced motion, delivery, response
  [1280, "light", "always", true, web, true],
  [390, "dark", "always", true, file, false],
  [390, "light", "off", false, web, true],
  [1280, "dark", "on-tap", false, file, false],
  [390, "light", "on-tap", true, file, true],
  [1280, "dark", "off", false, web, false],
];
if (secondBatch) configurations.push(
  [320, "light", "always", true, web, true],
  [320, "dark", "on-tap", false, file, false],
);
const button = (el, name) => el.getByRole("button", { name });
const picture = el => el.locator(".picture-sample");
const n2 = n => String(n).padStart(2, "0");
const tap = (el, width) => width <= 390 ? el.tap() : el.press("Enter");
const tidy = value => value.replace(/\s+/g, " ").trim();
const noMarks = /Correct answer|Not correct|Selected ·|Needs review|Full marks|Not fully correct|Answer key|Correct response|正确答案|参考答案|应选|答案解析/iu;
const leaks = [
  /tidaling|air leak|obstruct|kink|blocked|continuous bubbling|漏气|阻塞|扭折|持续冒泡|水柱随呼吸/iu,
  /incorrect|wrong|raise the|lower the|closed secondary|delayed dose|调高|降低主袋|操作错误|给药延迟/iu,
  /inadequate|unsafe|incorrect|overinflated|reposition|collapsed|不安全|不当|不足|瘪|错误/iu,
  /ST[- ]?(?:segment )?(elevation|depression)|STEMI|infarct|myocardial injury|[Uu] wave|peaked [Tt]|[Hh]yp[oe]r?kale?mia|心肌损伤|抬高|压低|心肌梗死|高尖|低平|[高低]钾血症|U 波/iu,
  /distended|full bladder|subinvolution|delayed descent|偏高|复旧不良|尿潴留|膀胱充盈|下降缓慢/iu,
];
// Neutral observations can include positions, paths and ruler ticks.
// Exclude their clinical meaning and conclusions from the entire page.
const conclusions = [
  /spatial neglect|hemi(?:spatial|neglect)|inattention|忽略症|偏侧忽视|单侧忽视/iu,
  /negative pressure|positive pressure|containment|protects? the|负压|正压|控制污染|保护患者/iu,
  /21\s*[−-]\s*9|twelve spaces|positive (?:TB|skin)|negative (?:TB|skin)|阳性|阴性|12 个小格/iu,
  /circumferential|encircles|tourniquet|4\.5%|distal perfusion|环形烧伤|远端灌注|止血带/iu,
  /mirrors the|out of phase|30 seconds later|recurrent|同步|晚约|反复出现/iu,
  /stronger leg (?:goes|moves|advances) first|wrong hand|wrong order|较强的腿先|持杖侧错误|顺序错误/iu,
  /progression|urgent|warning sign|metamorphopsia|病情进展|警示|视物变形/iu,
  /recovery|recovered|recurrent|second low|crosses twice|再次低血糖|再次下降|两次越过/iu,
  /suffocat|unsafe|choking|remove both|窒息|不安全|都应移走/iu,
];
// Match against the stem, labels, spoken picture observations and glossary.
// The answer controls themselves intentionally offer competing findings.
const neutralText = (q, n, labels) => {
  // Batch 1 Q4 reports a historical comparison two hours before this picture.
  const stem = !secondBatch && n === 4 ? { ...q.stem, zh: q.stem.zh.replace(/^两小时前，术后患者胸腔引流装置内的水柱随呼吸波动。/, "") } : q.stem;
  const block = [stem, q.clozeStem, q.visual.caption, q.glossary].filter(Boolean);
  if (secondBatch) {
    const neutral = JSON.stringify(block) + " " + labels;
    assert.doesNotMatch(neutral, conclusions[n - 1], q.id);
    const giveaways = [
      /assess awareness|guide the client|评估患者能否|引导患者/iu,
      /isolation|protective environment|隔离|保护性环境/iu,
      /12 (?:mm|毫米)|8 (?:mm|毫米)/iu,
      /same arm|both arms|9%|同一侧上肢|双上肢/iu,
      /\bearly\b|\blate\b|早期|晚期/iu,
      /switch hands|reverse the|keep the same|换手|调换/iu,
      /contact|call|follow the usual|联系|照常监测/iu,
      /rose above|fell below|stayed below|升至|降至|一直低于/iu,
      /remove (?:the|item|[0-9])|移走[0-9]/iu,
    ];
    return assert.doesNotMatch(neutral, giveaways[n - 1], q.id);
  }
  const test = leaks[n <= 5 ? 0 : n <= 8 ? 1 : n <= 12 ? 2 : n <= 16 ? 3 : 4];
  assert.doesNotMatch(JSON.stringify(block) + " " + labels, test, q.id);
};

async function readSaved(page) {
  return page.evaluate(async () => new Promise((resolve, reject) => {
    const open = indexedDB.open("nclex-bilingual-prep");
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const read = db.transaction("activeSession").objectStore("activeSession").getAll();
      read.onsuccess = () => { resolve(read.result[0]); db.close(); };
      read.onerror = () => reject(read.error);
    };
  }));
}

// Seed only an empty study set in a disposable context. The production
// questions are resolved by ID from dist, with no uploaded replacements.
// Only the separate unsubmitted counterfactual pass uses local fixtures.
async function start(page, config, alternates) {
  const [width, theme, mode, , url] = config;
  await page.goto(url);
  await tap(button(page, /^Settings$/), width);
  await page.getByLabel("Theme").selectOption(theme);
  await page.getByLabel("Chinese display").selectOption(mode);
  await tap(button(page, "Project Shrimp · Study"), width);
  await button(page, "Study all questions").waitFor();
  const qs = alternates && secondBatch ? pairs.flatMap(({ q, variants }) =>
    variants.map(({ item, tag }) => ({ ...item, id: tag + "_" + q.id }))) : pairs.map(({ q, visual }) => {
    if (!alternates) return q;
    const { kind, durationSec, caption, ...expected } = visual;
    return { ...q, id: "swap_" + q.id, visual, meta: { ...q.meta, expected } };
  });
  const ids = qs.map(q => q.id);
  const time = new Date().toISOString();
  const session = {
    id: "picture-questions", title: "Picture questions", launchIntent: "ordinary", returnView: "home",
    index: 0, languageMode: mode, mode: "study", phase: "questions", questionIds: ids, poolIds: ids,
    requestedCount: ids.length, skippedQuestionIds: [], results: {}, answers: {}, scores: {}, attempts: {},
    startedAt: time, updatedAt: time, fingerprints: Object.fromEntries(qs.map(q => [q.id, questionFingerprint(q)])),
  };
  await page.evaluate(({ session, fixtures }) => new Promise((resolve, reject) => {
    const req = indexedDB.open("nclex-bilingual-prep");
    req.onerror = () => reject(req.error);
    req.onsuccess = () => {
      const db = req.result;
      const tx = db.transaction(["uploadedQuestions", "activeSession"], "readwrite");
      tx.objectStore("activeSession").put(session);
      for (const question of fixtures) tx.objectStore("uploadedQuestions").put({
        id: question.id, question, sourceKind: "uploaded", sourceLabel: "Swap fixture",
      });
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => reject(tx.error);
    };
  }), { session, fixtures: alternates ? qs : [] });
  await page.reload();
  await tap(button(page, /Continue set/).first(), width);
  await page.locator(".session-active .question-card").waitFor();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), theme);
  assert.equal(await page.locator(".session-topbar [aria-pressed=true]").innerText(),
    { off: "EN", always: "EN/ZH", "on-tap": "Tap ZH" }[mode]);
  return qs;
}

async function enter(card, q, answer, width) {
  if (q.options) {
    for (const id of answer.optionIds) {
      const row = card.locator(".option-row").nth(q.options.findIndex(o => o.id === id));
      await tap(row, width);
      assert.equal(await row.getAttribute("aria-pressed"), "true");
    }
  } else if (q.matrix) {
    for (const [i, row] of q.matrix.rows.entries()) {
      const index = q.matrix.columns.findIndex(col => col.id === answer.matrix[row.id][0]);
      const cell = card.locator(".matrix-table tbody tr").nth(i).locator("td button").nth(index);
      // A sticky phone Submit button can cover a cell at the bottom edge.
      await cell.evaluate(el => el.scrollIntoView({ block: "center", inline: "center", behavior: "instant" }));
      await tap(cell, width);
      assert.equal(await cell.getAttribute("aria-pressed"), "true");
    }
  } else {
    for (const d of q.dropdowns) {
      await card.locator("select.cloze-select").nth(Number(d.id) - 1).selectOption(answer.dropdowns[d.id]);
    }
  }
}

async function inspectImage(card, q, mode) {
  if (q.matrix) {
    const fits = await card.locator(".matrix-wrap").evaluate(el =>
      el.scrollWidth <= el.clientWidth && [...el.querySelectorAll("th, td, td button")].every(cell =>
        cell.scrollWidth <= cell.clientWidth + 1));
    assert(fits, q.id + " matrix row and answer columns must fit together");
  }
  const p = picture(card);
  const graphic = p.locator('.sample-art > [role="img"]');
  assert.equal(await p.getByRole("img").count(), 1);
  const { description } = getVisual(q.visual.kind).picture(q.visual);
  assert.equal(await graphic.getAttribute("lang"), "en");
  assert.equal(await graphic.getAttribute("aria-label"), description.en);
  assert.equal(await graphic.locator("button").count(), 0);
  const zh = p.locator('.sample-picture > [lang="zh-Hans"]');
  const tree = await p.ariaSnapshot();
  assert.equal(await zh.count(), mode === "always" ? 1 : 0);
  assert.equal(tree.includes(description.zh), mode === "always", tree);
  if (mode === "always") assert.equal(await zh.textContent(), description.zh);
  if (mode === "off") assert.doesNotMatch(tree, /\p{Script=Han}/u);
  return tree;
}

async function controls(page, card, q, config) {
  const [width, , , reduced] = config;
  const p = picture(card);
  const drain = q.visual.kind === "chest_drain";
  const airflow = q.visual.scene === "room_airflow";
  const animated = drain || airflow;
  assert.equal(await button(p, /^(Pause|Play)/).count(), animated ? 1 : 0);
  if (animated) {
    assert.equal(await p.locator(".sample-frames").count(), reduced ? 1 : 0);
    if (!reduced) await tap(button(p, /^Pause/), width);
    if (drain) assert.equal(await p.locator(".sample-frames svg svg").count(), q.visual.suctionOn ? 10 : 5);
    else {
      assert.equal(await p.locator('.sample-frames circle[r="9"]').count(), 6);
      assert.equal(await p.locator("animateTransform").count(), 0);
    }
  }
  await tap(button(p, /Enlarge/), width);
  const modal = page.locator("dialog.visual-focus-dialog");
  await modal.waitFor();
  assert.equal(await page.evaluate(() => document.body.style.overflow), "hidden");
  assert.equal(await modal.getByRole("region", { name: /detail/ }).count(), 1);
  if (animated) {
    await button(modal, /^Play/).press("Enter");
    await button(modal, /^Pause/).waitFor();
    assert.equal(await modal.locator(".sample-frames").count(), 0);
  }
  await page.keyboard.press("Escape");
  await modal.waitFor({ state: "detached" });
  assert.notEqual(await page.evaluate(() => document.body.style.overflow), "hidden");
  if (animated) {
    const root = p.locator(".sample-image > svg");
    const initial = await root.evaluate(el => el.getCurrentTime());
    await page.waitForTimeout(150);
    assert(await root.evaluate(el => el.getCurrentTime()) > initial);
    if (airflow) {
      await root.scrollIntoViewIfNeeded();
      await page.waitForFunction(svg => svg.getCurrentTime() % 2.6 < 1.5, await root.elementHandle());
      const positions = () => root.locator("animateTransform").evaluateAll(nodes =>
        nodes.map(n => n.parentElement.transform.animVal.getItem(0).matrix.e));
      const before = await positions();
      await page.waitForTimeout(210);
      const after = await positions();
      assert.equal(after.length, 2);
      for (const [i, dir] of [q.visual.roomA, q.visual.roomB].entries()) {
        assert.equal(Math.sign(after[i] - before[i]), dir === "in" ? 1 : -1, q.id + " room " + i);
      }
    }
    if (reduced) await tap(button(p, /^Pause/), width);
  }
}

async function review(page, config, label) {
  const [width, , mode, , , correct] = config;
  await page.locator(".summary-counts").waitFor();
  assert.match(await page.locator(".summary-counts").innerText(), new RegExp(`Submitted ${size} · Full marks ${correct ? size : 0} ·`));
  await tap(button(page, /^All questions$/), width);
  const items = page.locator(".summary-review-item");
  assert.equal(await items.count(), size);
  for (const [index, { q }] of pairs.entries()) {
    const entry = items.nth(index);
    const toggle = entry.locator(".summary-review-toggle");
    await tap(toggle, width);
    const card = entry.locator(".question-card");
    await picture(card).waitFor();
    assert((await card.innerText()).includes(q.stem.en), q.id + " " + label);
    await inspectImage(card, q, mode);
    if (mode === "on-tap") {
      await tap(button(picture(card), /^中文$/), width);
      await inspectImage(card, q, "always");
    }
    await controls(page, card, q, config);
    await tap(toggle, width);
    await card.waitFor({ state: "detached" });
  }
}

// Capture the entire live card without scrolling sticky controls over it.
// Keep the tested width and restore the normal viewport before interaction.
async function captureCard(page, paths) {
  const original = page.viewportSize();
  await page.evaluate(() => document.fonts.ready.then(() => window.scrollTo({ top: 0, behavior: "instant" })));
  try {
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.setViewportSize({ width: original.width, height: height + 140 });
    for (const [el, path] of paths) {
      const clip = await el.boundingBox();
      assert(clip && clip.y >= 0 && clip.y + clip.height <= height + 140, path);
      await page.screenshot({ path, clip });
    }
  } finally {
    await page.setViewportSize(original);
  }
}

const stems = [];
const descriptions = {};
async function run(config, configId, alternates = false) {
  const [width, theme, mode, reduced, url, correct] = config;
  const capture = output && (configId < 2 || configId === 6);
  const label = [engine, width, theme, mode, reduced ? "reduced" : "motion", new URL(url).protocol,
    alternates ? "counterfactuals" : correct ? "keyed" : "crossed"].join(" ");
  console.log("Start", label);
  const context = await browser.newContext({
    viewport: { width, height: width === 320 ? 640 : width === 390 ? 844 : 900 },
    isMobile: width <= 390, hasTouch: width <= 390, colorScheme: theme,
    reducedMotion: reduced ? "reduce" : "no-preference", offline: url.startsWith("file:"),
  });
  const errors = [];
  const page = await context.newPage();
  page.setDefaultTimeout(9000);
  page.on("pageerror", e => errors.push(e.message));
  page.on("requestfailed", r => {
    if (url === file && r.url().endsWith("/manifest.webmanifest")) console.warn("Offline manifest", r.failure()?.errorText);
    else errors.push(r.url() + " " + r.failure()?.errorText);
  });
  let current = "setup";
  try {
    const questions = await start(page, config, alternates);
    const card = page.locator(".session-active .question-card");
    for (const [index, q] of questions.entries()) {
      const n = Number(q.id.slice(-2));
      const tag = n2(n);
      const variation = alternates && secondBatch ? q.id.split("_")[0] : "swap";
      current = q.id;
      await card.locator(".stem-row").getByText(q.stem.en, { exact: true }).first().waitFor();
      const p = picture(card);
      await p.locator(".sample-image > svg").waitFor();
      const layout = await card.evaluate(el => {
        const bounds = selector => el.querySelector(selector).getBoundingClientRect();
        const svg = bounds(".sample-image > svg");
        const stem = bounds(".stem-row");
        return {
          width: Math.round(svg.width), above: svg.bottom <= stem.top + 1, beside: svg.right <= stem.left + 1,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
        };
      });
      assert(layout.width >= 260 && layout.overflow <= 0, current + " " + JSON.stringify(layout));
      const fullWidth = ["rhythm_strip", "fetal_monitoring", "lab_trend"].includes(q.visual.kind);
      assert(width <= 390 || fullWidth ? layout.above : layout.beside, current + " " + JSON.stringify(layout));
      const labels = await inspectImage(card, q, mode);
      neutralText(q, n, labels + " " + await p.innerText());
      const visible = await page.locator("body").innerText();
      const spoken = await page.locator("body").ariaSnapshot();
      const all = tidy(visible + " " + spoken);
      assert.doesNotMatch(all, noMarks);
      if (secondBatch) assert.doesNotMatch(all, conclusions[n - 1], current);
      for (const hidden of [q.meta.visual_justification, q.meta.source, q.testTakingStrategy.en, q.testTakingStrategy.zh,
        q.rationale.correct.en, q.rationale.correct.zh, ...q.rationale.byChoice.flatMap(row => [row.en, row.zh])]) {
        assert(!all.includes(tidy(hidden)), current + " answer leak " + hidden);
      }
      assert.equal(await card.locator(".rationale-panel, .answer-banner, .response-status, .correct, .incorrect").count(), 0);
      assert.equal(await card.locator(".submit-button").isDisabled(), true);
      const prompt = await card.evaluate(el => {
        const copy = el.cloneNode(true);
        copy.querySelector(".picture-sample").remove();
        return copy.textContent;
      });
      if (!configId) {
        if (alternates) {
          assert.equal(prompt, stems[n - 1], "changed prompt " + current);
          const spec = q.visual;
          descriptions[pairs[n - 1].q.id][variation] = getVisual(spec.kind).picture(spec).description;
        }
        else {
          stems[index] = prompt;
          const { q: original, visual } = pairs[index];
          const describe = spec => getVisual(spec.kind).picture(spec).description;
          descriptions[q.id] = { question: describe(original.visual), swap: describe(visual) };
        }
      }
      if (mode === "on-tap" && (secondBatch || n % 2 === 1)) {
        await tap(button(p, /^中文$/), width);
        const revealed = await inspectImage(card, q, "always");
        if (secondBatch) neutralText(q, n, revealed + " " + await p.innerText());
      }
      if (capture) {
        const paths = [];
        if (!configId) paths.push([p, join(output, "pictures", tag + (alternates ? "-" + variation + ".png" : "-question.png"))]);
        if (!alternates) paths.push([card, join(output, "screens", tag + "-" + width + ".png")]);
        await captureCard(page, paths);
      }
      if (alternates) {
        // No clinical feedback or attempt is recorded for the test-only view.
        if (index + 1 < questions.length) await tap(page.locator(".session-actions .secondary-action"), width);
        continue;
      }
      await controls(page, card, q, config);
      const answer = correct ? pairs[index].key : pairs[index].alternate;
      await enter(card, q, answer, width);
      await tap(card.locator(".submit-button"), width);
      const result = correct ? "correct" : "incorrect";
      await card.locator(".answer-banner." + result).waitFor();
      await card.locator(".rationale-panel").waitFor();
      if (mode === "on-tap") {
        await tap(button(card, /Show full Chinese/), width);
        // The component reveals its translation in a React effect.
        await card.locator(".rationale-panel .dual-copy .chinese-line").first().waitFor();
      }
      await inspectImage(card, q, mode === "off" ? "off" : "always");
      const feedback = tidy(await card.locator(".rationale-panel").innerText());
      for (const explanation of [q.rationale.correct, ...q.rationale.byChoice, q.testTakingStrategy]) {
        assert(feedback.includes(tidy(explanation.en)), "English feedback " + current);
        assert.equal(feedback.includes(tidy(explanation.zh)), mode !== "off", "Chinese feedback " + current);
      }
      if (capture && configId < 2) await captureCard(page, [[card, join(output, "screens", tag + "-" + result + ".png")]]);
      await controls(page, card, q, config);
      const saved = await readSaved(page);
      assert.equal(saved.results[q.id], correct);
      assert.deepEqual(saved.scores[q.id], scoreQuestion(q, answer));
      assert.deepEqual(saved.attempts[q.id].answer, answer);
      await tap(page.locator(".session-actions .primary-action"), width);
    }
    if (!alternates) {
      current = "summary";
      await review(page, config, current);
      await tap(button(page, /^Back to Study/), width);
      await page.locator(".last-set-entry").waitFor();
      await page.reload();
      await tap(page.locator(".last-set-entry"), width);
      current = "history";
      await review(page, config, current);
    }
    assert.deepEqual(errors, []);
    console.log("Pass", label, questions.length, "items");
  } catch (err) {
    console.error(label, current, errors, (await page.locator("body").innerText()).slice(0, 320));
    if (output) await page.screenshot({ path: join(output, "issue.png") });
    throw err;
  } finally {
    await context.close();
  }
}

try {
  for (const [i, config] of configurations.entries()) {
    await run(config, i);
    if (!i) await run(config, i, true);
  }
  if (output) writeFileSync(join(output, "descriptions.json"), JSON.stringify(descriptions, null, 2) + "\n");
} finally {
  await browser.close();
}
