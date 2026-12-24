import { chromium } from 'playwright';
// usage (a leading ! marks a string that must be ABSENT after submit): KEY="opt text" rc.mjs <distIndexUrl> <outPrefix> <questionId> <expectText...>
const [url, out, qid, ...expect] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await (await b.newContext({ viewport:{width:1280,height:900} })).newPage();
p.on('pageerror', e => console.log('PAGEERROR', e.message));
await p.goto(url + '?dev=1');
await p.getByRole('button', { name: 'Settings' }).click();
await p.getByRole('button', { name: 'Open Preview Lab' }).click();
await p.getByRole('button', { name: 'Newest' }).click();
await p.locator('.preview-controls label:has-text("Question") select').selectOption(qid);
await p.waitForTimeout(300);
if (process.env.PART) { await p.locator('.preview-case-controls select').selectOption(process.env.PART); await p.waitForTimeout(300); }
const canvas = p.locator('.preview-canvas');
// PRE=1: also capture the pre-submit view (with ZH revealed) before answering.
if (process.env.PRE) {
  const z = canvas.getByText('需要中文', {exact:true}); for (let i = (await z.count()) - 1; i >= 0; i--) { try { await z.nth(i).click({timeout:2000}); } catch {} }
  try { await canvas.getByRole('button', { name: /Show full Chinese/ }).first().click({timeout:2000}); } catch {}
  await p.waitForTimeout(300);
  const pre = await canvas.innerText();
  await p.screenshot({path:`${out}-${qid}-pre.png`, fullPage:true});
  console.log(qid, '| pre-submit expected:', JSON.stringify(expect.filter(e=>!e.startsWith('!')).map(e=>[e, pre.includes(e)])));
}
// MATRIX="2,3,3,1,1": 1-based display column to click in each row, then Submit.
if (process.env.MATRIX) {
  const rows = canvas.locator('.matrix-table tbody tr'); const picks = process.env.MATRIX.split(',').map(Number);
  for (let i=0;i<picks.length;i++) { await rows.nth(i).locator('td button').nth(picks[i]-1).click(); await p.waitForTimeout(100); }
  await canvas.getByRole('button', { name: /Submit/ }).click();
  await p.waitForTimeout(400);
}
if (process.env.KEYSEL) {
  const sels = p.locator('.question-card select');
  const labs = process.env.KEYSEL.split('||');
  for (let i=0;i<labs.length;i++) await sels.nth(i).selectOption({label: labs[i]});
  await canvas.getByRole('button', { name: /Submit/ }).click();
  await p.waitForTimeout(400);
}
if (process.env.FILL) {
  const ins = p.locator('.question-card input[type=text], .question-card input:not([type])');
  const vals = process.env.FILL.split('||');
  for (let i=0;i<vals.length;i++) await ins.nth(i).fill(vals[i]);
  await canvas.getByRole('button', { name: /Submit/ }).click();
  await p.waitForTimeout(400);
}
if (process.env.BOWTIE) {
  for (const k of process.env.BOWTIE.split('||')) { await canvas.locator(`button.bowtie-cell-action[aria-label="${k}"]`).first().click(); await p.waitForTimeout(150); }
  await canvas.getByRole('button', { name: /Submit/ }).click();
  await p.waitForTimeout(400);
}
if (process.env.KEY) {
  for (const k of process.env.KEY.split('||')) await canvas.getByText(k, {exact:false}).first().click();
  await canvas.getByRole('button', { name: /Submit/ }).click();
  await p.waitForTimeout(400);
}
const zh = canvas.getByText('需要中文', {exact:true});
const n = await zh.count();
for (let i = n - 1; i >= 0; i--) { try { await zh.nth(i).click({timeout:2000}); } catch {} }
try { await canvas.getByRole('button', { name: /Show full Chinese/ }).first().click({timeout:2000}); } catch {}
await p.waitForTimeout(300);
const txt = await canvas.innerText();
await p.screenshot({path:`${out}-${qid}.png`, fullPage:true});
const svgs = await canvas.locator('.question-card svg, figure svg').count(); console.log(qid, '| svg count in card after submit:', svgs);
const status = (txt.match(/\b(Full marks|Correct|Incorrect|Partially correct)[^\n]*/)||[''])[0];
console.log(qid, '| result:', status, '| expected strings:', JSON.stringify(expect.map(e=>e.startsWith('!') ? [e, !txt.includes(e.slice(1))] : [e, txt.includes(e)])));
await b.close();
