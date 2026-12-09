// Browser proof for a retired top-level item (BL-04, gemini_jun05_a_or_thyroid_storm_40).
// Seeds one disposable profile per lane through the app's own storage writers with learner history
// that includes the retired ID (a completed Last set, progress + answer events, a Saved flag and an
// unfinished active set), then loads the app and reads every learner-facing count. The "before" lane
// is a build of the base commit that still contains the item; "after" is this branch's dist.
// Pattern follows scripts/tests/last-set-retired-pill-browser.mjs.
// Run after npm run build:
//   PLAYWRIGHT_MODULE=<playwright-core>/index.mjs RETIRED_BEFORE_DIST=<dist built from RETIRED_BASE_REF> \
//   [RETIRED_AFTER_DIST=<candidate dist, default ./dist>] node scripts/tests/retired-item-learner-history-browser.mjs
// RETIRED_BASE_REF defaults to ab89009a5485f4365453ed2176d62b42f0cd6ead, the last main commit containing the item.
import { createServer } from 'node:http';
import { readFileSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { extname, resolve, sep, join } from 'node:path';
import { tmpdir } from 'node:os';
import { isDeepStrictEqual } from 'node:util';
import { build } from 'esbuild';

const repo = process.cwd();
const retiredId = process.env.RETIRED_ID ?? 'gemini_jun05_a_or_thyroid_storm_40';
// Pinned to the last commit that still contains the retired item; RETIRED_BEFORE_DIST must be a build of this commit.
const baseRef = process.env.RETIRED_BASE_REF ?? 'ab89009a5485f4365453ed2176d62b42f0cd6ead';
const bankPath = process.env.RETIRED_BANK ?? 'banks/gemini-canonical.json';
const wrongControlId = 'gemini_jun05_a_sata_pacemaker_41';
const rightControlId = 'gemini_jun05_a_or_trach_suction_51';
const beforeDist = process.env.RETIRED_BEFORE_DIST;
const afterDist = process.env.RETIRED_AFTER_DIST ?? join(repo, 'dist');
const evidence = process.env.RETIRED_EVIDENCE_ROOT ?? mkdtempSync(join(tmpdir(), 'retired-history-'));
const playwrightModule = process.env.PLAYWRIGHT_MODULE;
if (!playwrightModule) throw new Error('PLAYWRIGHT_MODULE is required');
if (!beforeDist) throw new Error('RETIRED_BEFORE_DIST is required (a build of the base commit)');
const { chromium } = await import(playwrightModule);
mkdirSync(join(evidence, 'screens'), { recursive: true });

const baseBank = JSON.parse(execFileSync('git', ['show', `${baseRef}:${bankPath}`], { cwd: repo, maxBuffer: 1 << 30 }).toString('utf8')).questions;
const liveBank = JSON.parse(readFileSync(join(repo, bankPath), 'utf8')).questions;
const pick = (bank, id) => { const q = bank.find(x => x.id === id); if (!q) throw new Error(`missing ${id}`); return q; };
const retired = pick(baseBank, retiredId);
if (liveBank.some(q => q.id === retiredId)) throw new Error(`${retiredId} is still in ${bankPath}`);
const controls = [wrongControlId, rightControlId].map(id => {
  const q = pick(liveBank, id);
  if (!isDeepStrictEqual(q, pick(baseBank, id))) throw new Error(`control ${id} differs from ${baseRef}`);
  return q;
});

const mime = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json', '.webmanifest':'application/manifest+json', '.png':'image/png', '.ico':'image/x-icon', '.svg':'image/svg+xml', '.woff2':'font/woff2' };
const server = createServer((req, res) => {
  try {
    const u = new URL(req.url, 'http://127.0.0.1');
    const lane = u.pathname.startsWith('/before/') ? 'before' : u.pathname.startsWith('/after/') ? 'after' : null;
    if (!lane) { res.writeHead(404).end(); return; }
    let tail = decodeURIComponent(u.pathname.slice(lane.length + 2));
    if (!tail || tail.endsWith('/')) tail += 'index.html';
    const base = resolve(lane === 'before' ? beforeDist : afterDist);
    const file = resolve(base, tail);
    if (file !== base && !file.startsWith(base + sep)) { res.writeHead(403).end(); return; }
    res.writeHead(200, { 'content-type': mime[extname(file)] ?? 'application/octet-stream', 'cache-control':'no-store' }).end(readFileSync(file));
  } catch { res.writeHead(404).end(); }
});
await new Promise((ok, fail) => { server.once('error', fail); server.listen(0, '127.0.0.1', ok); });
const origin = `http://127.0.0.1:${server.address().port}`;
const helperCode = (await build({
  stdin: { contents: `export * from './src/storage.ts'; export { captureAttempt, makeCompletedSet, questionFingerprint } from './src/completedMemory.ts'; export { getCorrectAnswer } from './src/grading.ts';`, resolveDir: repo, loader: 'ts' },
  bundle: true, write: false, format: 'iife', globalName: 'retiredHistory', platform: 'browser', logLevel: 'silent',
})).outputFiles[0].text;

const failures = [];
const report = { retiredId, baseRef, beforeDist, afterDist, controls: controls.map(q => q.id), cases: [], status: 'RUNNING' };
const check = (name, pass, details = {}) => { report.cases.push({ name, status: pass ? 'PASS' : 'FAIL', ...details }); if (!pass) failures.push(name); console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${pass ? '' : ' ' + JSON.stringify(details)}`); };
const norm = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const btn = (page, name) => page.getByRole('button', { name, exact: true });
const ready = page => page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /^Start practice · \d+ questions$/.test(b.textContent.trim()) && !b.disabled), null, { timeout: 30000 });
const idb = page => page.evaluate(async () => {
  const db = await new Promise((ok, fail) => { const r = indexedDB.open('nclex-bilingual-prep'); r.onsuccess = () => ok(r.result); r.onerror = () => fail(r.error); });
  const stores = {};
  for (const name of db.objectStoreNames) stores[name] = await new Promise((ok, fail) => { const r = db.transaction(name, 'readonly').objectStore(name).getAll(); r.onsuccess = () => ok(r.result); r.onerror = () => fail(r.error); });
  db.close(); return stores;
});

// Completed set: retired wrong, control 1 wrong, control 2 right; Saved flags on retired + control 1;
// then an unfinished active set that still lists the retired ID.
const seed = async page => {
  await page.addScriptTag({ content: helperCode });
  return page.evaluate(async ({ retired, controls }) => {
    const H = window.retiredHistory; const log = [];
    const questions = [retired, ...controls];
    const snapshot = (id, title) => ({ id, mode: 'study', questionIds: questions.map(q => q.id), poolIds: questions.map(q => q.id), index: 0,
      answers: {}, results: {}, scores: {}, skippedQuestionIds: [], phase: 'questions', languageMode: 'on-tap', title,
      startedAt: '2026-12-01T10:00:00.000Z', updatedAt: '2026-12-01T10:00:00.000Z', launchIntent: 'ordinary', returnView: 'home',
      requestedCount: questions.length, fingerprints: Object.fromEntries(questions.map(q => [q.id, H.questionFingerprint(q)])), attempts: {} });
    let live = snapshot('bl04-completed-set', 'BL-04 completed fixture set');
    log.push((await H.saveActiveSession(live)).durability);
    const answers = [
      { optionIds: [...H.getCorrectAnswer(questions[0]).optionIds].reverse() },
      { optionIds: [] },
      H.getCorrectAnswer(questions[2]),
    ];
    const results = [];
    for (const [i, q] of questions.entries()) {
      const attempt = H.captureAttempt(live, q, answers[i]);
      results.push(attempt.result);
      const r = await H.commitSubmission(live, q.id, attempt); log.push(r.durability); live = r.value.session;
    }
    log.push((await H.completeSession(live, H.makeCompletedSet(live, 'finished'))).durability);
    for (const id of [questions[0].id, questions[1].id]) log.push((await H.saveQuestionFlag({ questionId: id, flagged: true, updatedAt: '2026-12-01T10:10:00.000Z' })).durability);
    log.push((await H.saveActiveSession(snapshot('bl04-active-set', 'BL-04 unfinished fixture set'))).durability);
    return { log, results };
  }, { retired, controls });
};

const inspect = async (page, lane) => {
  await ready(page);
  const homeCount = async label => Number(norm(await page.locator('.study-memory-links button').filter({ hasText: label }).locator('.memory-count').textContent()));
  const needsHome = await homeCount('Needs review');
  const savedHome = await homeCount('Saved');
  await page.locator('.study-memory-links button').filter({ hasText: 'Needs review' }).click();
  await page.getByRole('heading', { name: /Needs review/ }).waitFor();
  const needsRows = await page.locator('.question-list article').count();
  await btn(page, 'Study').first().click(); await ready(page);
  await page.locator('.study-memory-links button').filter({ hasText: 'Saved' }).click();
  await page.getByRole('heading', { name: /Saved/ }).first().waitFor();
  const savedRows = await page.locator('.question-list article').count();
  await btn(page, 'Study').first().click(); await ready(page);
  await page.locator('.last-set-entry').click(); await page.locator('.completed-set').waitFor();
  await btn(page, 'All questions').click();
  const lastSetRows = await page.locator('article.summary-review-item').count();
  const retiredEntry = page.locator('article.summary-review-item').filter({ hasText: retiredId }).first();
  const retiredEntryText = (await retiredEntry.count()) ? norm(await retiredEntry.textContent()) : null;
  const retiredEntryActions = (await retiredEntry.count()) ? await retiredEntry.getByRole('button', { name: /Try again|Save question|Remove from Saved/ }).count() : null;
  if (lane === 'after') {
    await page.locator('.completed-set').screenshot({ path: join(evidence, 'screens', 'after-last-set-en.png') });
    await btn(page, 'EN/ZH').click();
    await page.locator('.completed-set').screenshot({ path: join(evidence, 'screens', 'after-last-set-en-zh.png') });
  }
  await btn(page, 'Study').first().click(); await ready(page);
  await btn(page, 'Progress').first().click();
  await page.locator('.dashboard-metrics').waitFor();
  const metricsText = norm(await page.locator('.dashboard-metrics').innerText());
  const metrics = Object.fromEntries([...metricsText.matchAll(/(\d+) (Available|Seen|Unseen|Saved|Attempts|Correct)\b/g)].map(m => [m[2], Number(m[1])]));
  if (lane === 'after') await page.locator('.dashboard-metrics').screenshot({ path: join(evidence, 'screens', 'after-dashboard-metrics.png') });
  await btn(page, 'Study').first().click(); await ready(page);
  const resumeCopy = norm(await page.locator('.session-progress-copy').textContent());
  await page.locator('.resume-action').click();
  const recovery = page.getByRole('alert').filter({ hasText: 'This set needs recovery' });
  await page.waitForTimeout(500);
  const recoveryText = (await recovery.count()) ? norm(await recovery.textContent()) : null;
  if (lane === 'after' && recoveryText) await recovery.screenshot({ path: join(evidence, 'screens', 'after-active-set-recovery.png') });
  const stores = await idb(page);
  let endedSet = null;
  if (recoveryText) {
    await btn(page, 'End this set').click(); await page.waitForTimeout(1000);
    const after = await idb(page);
    endedSet = { activeSessionIds: (after.activeSession ?? []).map(s => s.id), lastSetId: (after.completedSets ?? []).map(s => s.sessionId),
      progressRowsWithRetired: (after.progress ?? []).filter(r => r.questionId === retiredId).length };
  }
  return { needsHome, needsRows, savedHome, savedRows, lastSetRows, retiredEntryText, retiredEntryActions, metricsText, metrics, resumeCopy, recoveryText, endedSet, stores };
};

const contexts = [];
try {
  for (const lane of ['before', 'after']) {
    const profile = mkdtempSync(join(tmpdir(), `retired-${lane}-`));
    const context = await chromium.launchPersistentContext(profile, { channel: 'chrome', headless: true, viewport: { width: 1280, height: 900 } }); contexts.push(context);
    const page = await context.newPage(); const errors = [];
    page.on('pageerror', e => errors.push({ kind: 'pageerror', text: e.message }));
    page.on('console', m => { if (m.type() === 'error') errors.push({ kind: 'console', text: m.text() }); });
    await page.goto(`${origin}/${lane}/`); await ready(page);
    const seeded = await seed(page);
    await page.reload();
    const view = await inspect(page, lane);
    check(`${lane}: fixture writes durable`, seeded.log.every(x => x === 'durable'), { seeded });
    check(`${lane}: fixture grading is retired wrong, control wrong, control right`, isDeepStrictEqual(seeded.results, [false, false, true]), { results: seeded.results });
    check(`${lane}: no console or page errors`, errors.length === 0, { errors });
    report[lane] = { ...view, errors };
    await context.close();
  }
  const b = report.before, a = report.after;
  const rows = (stores, name) => (stores[name] ?? []).filter(r => JSON.stringify(r).includes(retiredId));
  check('before: retired item counted everywhere (baseline)', b.needsHome === 2 && b.savedHome === 2 && b.metrics.Seen === 3 && b.metrics.Attempts === 3 && b.metrics.Correct === 1 && b.metrics.Saved === 2 && b.recoveryText === null,
    { needsHome: b.needsHome, savedHome: b.savedHome, metrics: b.metrics, recovery: b.recoveryText });
  check('after: Available drops by exactly 1', a.metrics.Available === b.metrics.Available - 1, { before: b.metrics.Available, after: a.metrics.Available });
  check('after: Seen/Attempts/Correct/Saved/Unseen exclude only the retired item', a.metrics.Seen === 2 && a.metrics.Attempts === 2 && a.metrics.Correct === 1 && a.metrics.Saved === 1 && a.metrics.Unseen === b.metrics.Unseen,
    { before: b.metrics, after: a.metrics });
  check('after: Needs review count 1 and matches its list', a.needsHome === 1 && a.needsRows === 1, { needsHome: a.needsHome, needsRows: a.needsRows });
  check('after: Saved count 1 and matches its list', a.savedHome === 1 && a.savedRows === 1, { savedHome: a.savedHome, savedRows: a.savedRows });
  check('after: Last set keeps all 3 entries; retired entry shows deleted notice with no actions',
    a.lastSetRows === 3 && a.retiredEntryText?.includes('No longer in the current question bank') && a.retiredEntryActions === 0,
    { lastSetRows: a.lastSetRows, text: a.retiredEntryText, actions: a.retiredEntryActions });
  check('after: unfinished set resumes into recovery naming the retired ID', a.recoveryText?.includes(`${retiredId}: No longer in the current question bank.`), { recovery: a.recoveryText, resumeCopy: a.resumeCopy });
  check('after: retired progress, answer-event and flag rows are kept unchanged in IndexedDB',
    ['progress', 'answerEvents', 'flags'].every(s => rows(a.stores, s).length === 1 && isDeepStrictEqual(rows(a.stores, s).map(r => ({ ...r, ...(r.answeredAt ? { answeredAt: 0 } : {}), ...(r.lastSeenAt ? { lastSeenAt: 0 } : {}) })), rows(b.stores, s).map(r => ({ ...r, ...(r.answeredAt ? { answeredAt: 0 } : {}), ...(r.lastSeenAt ? { lastSeenAt: 0 } : {}) })))),
    { progress: rows(a.stores, 'progress'), answerEvents: rows(a.stores, 'answerEvents'), flags: rows(a.stores, 'flags') });
  check('after: active set with the retired ID is retained, not rewritten', (a.stores.activeSession ?? []).some(s => s.id === 'bl04-active-set' && s.questionIds.includes(retiredId)), { activeSession: (a.stores.activeSession ?? []).map(s => ({ id: s.id, questionIds: s.questionIds })) });
  check('after: "End this set" from recovery clears the active set and keeps Last set and the retired progress row',
    a.endedSet && !a.endedSet.activeSessionIds.includes('bl04-active-set') && isDeepStrictEqual(a.endedSet.lastSetId, ['bl04-completed-set']) && a.endedSet.progressRowsWithRetired === 1,
    { endedSet: a.endedSet });
} catch (error) {
  failures.push(`uncaught: ${error.message}`); report.error = { message: error.message, stack: error.stack }; console.error(error);
} finally {
  await Promise.all(contexts.map(c => c.close().catch(() => {})));
  await new Promise(done => server.close(done));
  report.status = failures.length ? 'FAIL' : 'PASS'; report.failures = failures;
  for (const lane of ['before', 'after']) if (report[lane]) delete report[lane].stores;
  writeFileSync(join(evidence, 'retired-history-results.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(`${report.status} (${report.cases.length} checks) -> ${join(evidence, 'retired-history-results.json')}`);
}
if (failures.length) process.exitCode = 1;
