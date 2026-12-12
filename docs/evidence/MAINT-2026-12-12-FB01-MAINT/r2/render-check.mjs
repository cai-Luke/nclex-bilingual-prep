import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
// usage: KEY="opt text" rc.mjs <distIndexUrl> <outPrefix> <questionId> <expectText...>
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
if (process.env.KEYSEL) {
  const sels = p.locator('.question-card select');
  const labs = process.env.KEYSEL.split('||');
  for (let i=0;i<labs.length;i++) await sels.nth(i).selectOption({label: labs[i]});
  await canvas.getByRole('button', { name: /Submit/ }).click();
  await p.waitForTimeout(400);
}
if (process.env.LABELS) {
  for (const l of process.env.LABELS.split('||')) await canvas.getByLabel(l, {exact:true}).first().click();
  await canvas.getByRole('button', { name: /Submit/ }).click();
  await p.waitForTimeout(400);
}
if (process.env.SUBMITONLY) { await canvas.getByRole('button', { name: /Submit/ }).click(); await p.waitForTimeout(400); }
if (process.env.FILL) {
  const ins = p.locator('.question-card input[type=text], .question-card input:not([type])');
  const vals = process.env.FILL.split('||');
  for (let i=0;i<vals.length;i++) await ins.nth(i).fill(vals[i]);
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
const status = (txt.match(/(Full marks[^\n]*|Not fully correct[^\n]*|No marks[^\n]*|[0-9]+ of [0-9]+ points)/g)||[]).join(' ; ');
console.log(qid, '| result:', status, '| expected strings:', JSON.stringify(expect.map(e=>[e, txt.includes(e)])));
if (process.env.DUMP) console.log(txt.slice(0,3000));
await b.close();
