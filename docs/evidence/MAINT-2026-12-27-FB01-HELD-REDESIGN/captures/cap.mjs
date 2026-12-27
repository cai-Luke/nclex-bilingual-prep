// Pre/post-submit learner captures in Preview Lab, EN/ZH with Chinese revealed (#242 r2).
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { readFileSync, readdirSync } from 'node:fs';
const [url, outDir] = process.argv.slice(2);
const bank = readdirSync('banks').filter(f=>f.endsWith('-canonical.json')).flatMap(f=>JSON.parse(readFileSync('banks/'+f)).questions);
const items = [
  ['gen_sic_batch1_07', 'key'], ['gap_50_bcc_12', 'key'], ['gap_50_mc_13', 'key'], ['gen_psi_batch1_7', 'partial'],
];
const b = await chromium.launch();
const log = [];
for (const [qid, mode] of items) {
  const q = bank.find(x=>x.id===qid);
  const p = await (await b.newContext({ viewport:{width:1100,height:1200}, deviceScaleFactor:1 })).newPage();
  await p.goto(url + '/?dev=1');
  await p.getByRole('button', { name: 'Settings' }).click();
  await p.locator('label:has-text("Chinese display") select').selectOption('always');
  await p.getByRole('button', { name: 'Open Preview Lab' }).click();
  await p.getByRole('button', { name: 'Newest' }).click();
  await p.locator('.preview-controls label:has-text("Question") select').selectOption(qid);
  await p.waitForTimeout(300);
  const card = p.locator('.preview-canvas .question-card');
  const reveal = async () => { for (const r of await p.locator('.preview-canvas button.inline-reveal').all()) { try { await r.click({ timeout: 1000 }); } catch {} } await p.waitForTimeout(150); };
  await reveal();
  if (q.itemType === 'multiple_choice') {
    const keyText = q.options.find(o=>o.id===q.correct[0]).en;
    const shown = await card.locator('.option-row, .choice, label, button').allInnerTexts();
    const order = q.options.map(o=>o.id);
    const disp = 'ABCD'[order.indexOf(q.correct[0])];
    log.push(`${qid}: stored order ${order.join(',')}, key ${q.correct[0]} shown as ${disp}`);
    await card.getByText(keyText, { exact: false }).first().click();
  } else {
    const selects = card.locator('select');
    const n = await selects.count();
    for (let i = 0; i < n; i++) {
      const dd = q.dropdowns[i];
      const pick = (mode === 'partial' && i === n - 1) ? dd.options.find(o=>o.id!==dd.correct).id : dd.correct;
      const label = dd.options.find(o=>o.id===pick).en;
      await selects.nth(i).selectOption({ label }).catch(async () => selects.nth(i).selectOption(pick));
    }
    log.push(`${qid}: dropdowns ${q.dropdowns.map(d=>d.id+'='+d.correct).join(' ')}; submitted ${mode === 'partial' ? 'first correct, last wrong' : 'key'}`);
  }
  await card.screenshot({ path: `${outDir}/${qid}-pre.png` });
  await card.getByRole('button', { name: /Submit/ }).click();
  await p.waitForTimeout(400);
  await reveal();
  await p.locator('.preview-canvas').screenshot({ path: `${outDir}/${qid}-post.png` });
  const txt = await p.locator('.preview-canvas').innerText();
  log.push(`${qid}: post-submit ${txt.match(/(Full marks this attempt|Not fully correct[^\n]*|\d+ of \d+ points)/g)?.join(' | ')}; CJK present ${/[\u4e00-\u9fff]/.test(txt)}`);
  await p.context().close();
}
await b.close();
console.log(log.join('\n'));
