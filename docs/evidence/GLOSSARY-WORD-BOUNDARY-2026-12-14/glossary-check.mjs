import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
// usage: node glossary-check.mjs <distIndexUrl> <outPng> <questionId>
// Answers every matrix row with its first radio, submits, and lists each glossary button with its surrounding word.
const [url, out, qid] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await (await b.newContext({ viewport:{width:1280,height:900} })).newPage();
await p.goto(url + '?dev=1');
await p.getByRole('button', { name: 'Settings' }).click();
await p.getByRole('button', { name: 'Open Preview Lab' }).click();
await p.getByRole('button', { name: 'Newest' }).click();
await p.locator('.preview-controls label:has-text("Question") select').selectOption(qid);
await p.waitForTimeout(300);
const canvas = p.locator('.preview-canvas');
const pre = await canvas.locator('.term-button').count();
const rows = canvas.locator('.matrix-table tbody tr');
for (let i = 0; i < await rows.count(); i++) { const r = rows.nth(i).locator('td button'); if (await r.count()) await r.first().click(); }
await canvas.getByRole('button', { name: /Submit/ }).click();
await p.waitForTimeout(500);
const hits = await canvas.locator('.term-button').evaluateAll(els => els.map(el => {
  const prev = el.previousSibling?.textContent ?? ''; const next = el.nextSibling?.textContent ?? '';
  const word = (prev.match(/[A-Za-z0-9]*$/)?.[0] ?? '') + '[' + el.textContent + ']' + (next.match(/^[A-Za-z0-9]*/)?.[0] ?? '');
  return word;
}));
await p.screenshot({ path: out, fullPage: true });
const mid = hits.filter(h => !/^\[[^\]]+\]$/.test(h));
console.log(qid, '| pre-submit buttons:', pre, '| post-submit buttons:', hits.length, '| inside a longer word:', JSON.stringify(mid));
await b.close();
