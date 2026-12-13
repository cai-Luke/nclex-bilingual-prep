import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
// usage: [FILL=v|KEY=text] io-svg-check.mjs <distIndexUrl> <outPrefix> <questionId>
// Prints the io_record SVG text before Submit, then (if FILL/KEY given) the grading result.
const [url, out, qid] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await (await b.newContext({ viewport:{width:1280,height:900} })).newPage();
p.on('pageerror', e => console.log('PAGEERROR', e.message));
await p.goto(url + '?dev=1');
await p.getByRole('button', { name: 'Settings' }).click();
await p.getByRole('button', { name: 'Open Preview Lab' }).click();
await p.getByRole('button', { name: 'Newest' }).click();
await p.locator('.preview-controls label:has-text("Question") select').selectOption(qid);
await p.waitForTimeout(300);
const svg = p.locator('.preview-canvas svg[data-kind="io_record"]').first();
const svgText = (await svg.textContent()).replace(/\s+/g, ' ').trim();
await p.screenshot({ path: `${out}-${qid}-presubmit.png`, fullPage: true });
const hasTotals = /Intake total|Output total|Net balance/.test(svgText);
let result = '(not submitted)';
const canvas = p.locator('.preview-canvas');
const answer = process.env.FILL ?? process.env.KEY;
async function submit(v) {
  if (process.env.FILL) await p.locator('.question-card input').first().fill(v);
  else await canvas.getByText(v, { exact: true }).first().click();
  await canvas.getByRole('button', { name: /Submit/ }).click();
  await p.waitForTimeout(400);
  const t = await canvas.innerText();
  return (t.match(/\b(Full marks|Correct answer|Incorrect|Not correct|Partially correct|No marks|Missed|Added to Needs review)[^\n]*/) || [t.split('\n').filter(l => /mL|correct|review/i.test(l)).slice(0, 3).join(' / ')])[0];
}
if (answer) result = await submit(answer);
console.log(qid, '| io_record SVG text:', JSON.stringify(svgText), '| totals rows shown:', hasTotals, '| key submit:', result);
await b.close();
