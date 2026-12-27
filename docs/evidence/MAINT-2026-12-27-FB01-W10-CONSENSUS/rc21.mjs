const pw = await import(process.env.PLAYWRIGHT_MODULE || 'playwright'); const { chromium } = pw.chromium ? pw : pw.default;
import { readFileSync } from 'fs';
const [url, specFile, outDir] = process.argv.slice(2);
const specs = JSON.parse(readFileSync(specFile, 'utf8'));
const b = await chromium.launch();
const results = [];
for (const s of specs) {
  const p = await (await b.newContext({ viewport:{width:1280,height:900} })).newPage();
  const errs=[]; p.on('pageerror', e => errs.push(e.message));
  try {
    await p.goto(url + '?dev=1');
    await p.getByRole('button', { name: 'Settings' }).click();
    await p.getByRole('button', { name: 'Open Preview Lab' }).click();
    await p.getByRole('button', { name: 'Newest' }).click();
    await p.locator('.preview-controls label:has-text("Question") select').selectOption(s.qid);
    await p.waitForTimeout(400);
    const c = p.locator('.preview-canvas');
    // pre-submit: reveal ZH and record text
    const reveal = async () => { const zh=c.getByText('需要中文',{exact:true}); const n=await zh.count(); for(let i=n-1;i>=0;i--){try{await zh.nth(i).click({timeout:1500});}catch{}} try{await c.getByRole('button',{name:/Show full Chinese/}).first().click({timeout:1500});}catch{} await p.waitForTimeout(250); };
    if (s.mode==='key') for (const k of s.ans) await c.locator('.option-row', {hasText:k}).first().click();
    if (s.mode==='seg') for (const k of s.ans) await c.getByText(k,{exact:false}).first().click();
    if (s.mode==='sel') { const sels=c.locator('.question-card select'); for (let i=0;i<s.ans.length;i++) await sels.nth(i).selectOption({label:s.ans[i]}); }
    if (s.mode==='matrix') for (const k of s.ans) await c.locator(`[aria-label^="${k}"]`).first().click();
    if (s.mode==='bowtie') for (const k of s.ans) { await c.locator(`button.bowtie-cell-action[aria-label="${k}"]`).first().click(); await p.waitForTimeout(120); }
    if (s.mode==='order') await c.getByRole('button',{name:/Keep this order/}).click();
    await c.getByRole('button', { name: /Submit/ }).click();
    await p.waitForTimeout(500);
    await reveal();
    const txt = await c.innerText();
    await p.screenshot({path:`${outDir}/cap-${s.qid}.png`, fullPage:true});
    const status = (txt.match(/\b(Full marks|Correct|Incorrect|Partially correct)[^\n]*/)||[''])[0];
    const miss = s.expect.filter(e => !txt.includes(e));
    results.push({qid:s.qid, status, expected:s.expect.length, missing:miss, errors:errs});
    console.log(s.qid, '|', status, '| found', s.expect.length-miss.length, '/', s.expect.length, miss.length? 'MISSING '+JSON.stringify(miss):'', errs.length? 'PAGEERROR':'');
  } catch (e) { console.log(s.qid, 'ERROR', e.message.split('\n')[0]); results.push({qid:s.qid, error:e.message.split('\n')[0]}); }
  await p.close();
}
console.log(JSON.stringify(results));
await b.close();
