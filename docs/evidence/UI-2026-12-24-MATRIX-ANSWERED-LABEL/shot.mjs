import { chromium } from 'playwright';
// usage: shot.mjs <url> <outPrefix>
const [url, out] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const results = [];
for (const [vw, vh, tag, touch] of [[1280, 900, 'desktop', false], [390, 844, 'narrow', true]]) {
  for (const theme of ['light', 'dark']) {
    for (const lang of ['en', 'zh']) {
      const ctx = await b.newContext({ viewport: { width: vw, height: vh }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 });
      const p = await ctx.newPage();
      await p.goto(url + '?dev=1');
      if (theme === 'dark') await p.evaluate(() => { document.documentElement.dataset.theme = 'dark'; });
      await p.getByRole('button', { name: 'Settings' }).click();
      await p.getByRole('button', { name: 'Open Preview Lab' }).click();
      await p.getByRole('button', { name: 'Newest' }).click();
      await p.locator('.preview-controls label:has-text("Question") select').selectOption('gemini_d9_10');
      await p.waitForTimeout(300);
      if (theme === 'dark') await p.evaluate(() => { document.documentElement.dataset.theme = 'dark'; });
      const c = p.locator('.preview-canvas');
      // r1->Burn shock(correct), r2->Cardiogenic (wrong, to show "Not correct"), r3->Cardiogenic(correct); keyboard on one cell, tap/click on others
      const cell = (r, col) => c.locator(`.matrix-table button[aria-label^="${r}"][aria-label*="— ${col}"]`).first();
      const rows = await c.locator('.matrix-table tbody th').allInnerTexts();
      const rn = (await c.locator('.matrix-table tbody tr').count());
      const btn = c.locator('.matrix-table tbody tr');
      // keyboard: focus row1/col1 button and press Space
      await btn.nth(0).locator('td button').nth(0).focus(); await p.keyboard.press('Space');
      if (touch) { await btn.nth(1).locator('td button').nth(2).tap(); await btn.nth(2).locator('td button').nth(2).tap(); }
      else { await btn.nth(1).locator('td button').nth(2).click(); await btn.nth(2).locator('td button').nth(2).click(); }
      await c.getByRole('button', { name: /Submit/ }).click(); await p.waitForTimeout(400);
      if (lang === 'zh') { const z = c.getByText('需要中文', { exact: true }); for (let i = (await z.count()) - 1; i >= 0; i--) { try { await z.nth(i).click({ timeout: 1500 }); } catch {} } }
      const m = await c.locator('.matrix-table td button').evaluateAll(bs => bs.map(x => ({ over: x.scrollWidth > x.clientWidth + 1 || [...x.children].some(ch => { const r = ch.getBoundingClientRect(), br = x.getBoundingClientRect(); return r.left < br.left - 0.5 || r.right > br.right + 0.5; }), t: x.innerText.replace(/\n/g, ' ') })));
      const over = m.filter(x => x.over).length;
      const labels = m.filter(x => /correct/i.test(x.t)).length;
      const score = (await c.innerText()).match(/(\d+)\s*\/\s*3/)?.[0] ?? '';
      results.push([tag, theme, lang, `labelled=${labels}`, `overflowing=${over}`, score].join('\t'));
      await c.locator('.matrix-wrap').screenshot({ path: `${out}-${tag}-${theme}-${lang}.png` });
      await ctx.close();
    }
  }
}
console.log(results.join('\n'));
await b.close();
