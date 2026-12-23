import pw from 'playwright'; const chromium = pw.chromium || pw.default.chromium;
// Usage: NODE_PATH=<dir with playwright> node bowtie-zh-reveal-check.mjs <served dist URL> <label> <outdir>
// Drives gemini_backfill_bt_psych_04 in Preview Lab (?dev=1) under Tap ZH / EN/ZH / EN, mouse, keyboard and touch.
const [url,label,outdir]=process.argv.slice(2);
const QID='gemini_backfill_bt_psych_04';
const results=[]; const ok=(name,cond,detail='')=>{results.push({name,pass:!!cond,detail});};
const b=await chromium.launch();
async function open(ctxOpts,mode){
  const ctx=await b.newContext({viewport:{width:1280,height:2200},...ctxOpts});const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto(url+'?dev=1');
  await p.getByRole('button',{name:'Settings'}).click();
  await p.locator('label:has-text("Chinese display") select').selectOption(mode);
  await p.getByRole('button',{name:'Open Preview Lab'}).click();await p.getByRole('button',{name:'Newest'}).click();
  await p.locator('.preview-controls label:has-text("Question") select').selectOption(QID);await p.waitForTimeout(400);
  return {ctx,p,errs,c:p.locator('.preview-canvas')};
}
const zone=(c,z)=>c.locator(`.bowtie-${z}`);
const pool=(c,z,en)=>zone(c,z).locator('.bowtie-token',{hasText:en});
const slot=(c,z,i)=>zone(c,z).locator('.bowtie-slot').nth(i);
const zhVisible=async(loc,zh)=>(await loc.locator('.chinese-line',{hasText:zh}).count())>0;
const slotText=async(c,z,i)=>(await slot(c,z,i).innerText()).replace(/\s+/g,' ');
async function place(c,z,en,how,p){const t=pool(c,z,en);
  try{
  if(how==='click') await t.getByText(en,{exact:false}).first().click({timeout:1500,force:true});
  else if(how==='key'){const a=t.locator('.bowtie-cell-action, :scope');  // fix: inner action; baseline: the token button itself
    const inner=t.locator('.bowtie-cell-action'); if(await inner.count()) await inner.focus(); else await t.focus(); await p.keyboard.press('Enter');}
  else if(how==='tap') await t.getByText(en,{exact:false}).first().tap({timeout:1500,force:true});
  }catch(e){}
  await p.waitForTimeout(150);}
async function reveal(loc,how,p){const r=loc.getByRole('button',{name:'需要中文'}).first();
  if(!(await r.count())) return 'no-reveal';
  try{ if(how==='click') await r.click({timeout:1500}); else if(how==='tap') await r.tap({timeout:1500}); else {await r.focus(); await p.keyboard.press(how==='space'?' ':'Enter');} }catch(e){return 'error:'+e.message.split('\n')[0];}
  await p.waitForTimeout(150); return 'ok';}

// ---- on-tap, mouse + keyboard
{const {ctx,p,errs,c}=await open({},'on-tap');
 ok('tap: pool reveal click (pre)', (await reveal(pool(c,'condition','Wernicke'),'click',p))==='ok' && await zhVisible(pool(c,'condition','Wernicke'),'韦尼克'));
 ok('tap: pool reveal did not place', (await slotText(c,'condition',0)).includes('Choose a token'));
 ok('tap: pool reveal Enter (pre)', (await reveal(pool(c,'actions','noisy room'),'enter',p))==='ok' && await zhVisible(pool(c,'actions','noisy room'),'嘈杂'));
 ok('tap: pool reveal Space (pre)', (await reveal(pool(c,'parameters','lipase'),'space',p))==='ok' && await zhVisible(pool(c,'parameters','lipase'),'脂肪酶'));
 ok('tap: keyboard reveal did not place', (await slotText(c,'actions',0)).includes('Choose a token') && (await slotText(c,'parameters',0)).includes('Choose a token'));
 await place(c,'condition','Alcohol withdrawal','click',p);
 ok('place by click', (await slotText(c,'condition',0)).includes('Alcohol withdrawal'));
 await place(c,'actions','lorazepam','key',p);
 ok('place by keyboard Enter', (await slotText(c,'actions',0)).includes('lorazepam'));
 await place(c,'actions','one-to-one','click',p);
 ok('actions full', (await slotText(c,'actions',1)).includes('one-to-one'));
 await place(c,'actions','wrist restraints','click',p);
 ok('full zone: extra token not placed', !(await zone(c,'actions').locator('.bowtie-slots').innerText()).includes('wrist'));
 ok('full zone: inert token reveal works', (await reveal(pool(c,'actions','wrist restraints'),'click',p))==='ok' && await zhVisible(pool(c,'actions','wrist restraints'),'约束'));
 ok('placed (selected) token reveal works', (await reveal(pool(c,'actions','lorazepam'),'click',p))==='ok' && await zhVisible(pool(c,'actions','lorazepam'),'劳拉西泮'));
 ok('filled slot reveal click (pre)', (await reveal(slot(c,'condition',0),'click',p))==='ok' && await zhVisible(slot(c,'condition',0),'酒精戒断性谵妄'));
 ok('filled slot reveal did not clear', (await slotText(c,'condition',0)).includes('Alcohol withdrawal'));
 ok('filled slot reveal Enter (pre)', (await reveal(slot(c,'actions',0),'enter',p))==='ok' && await zhVisible(slot(c,'actions',0),'劳拉西泮') && (await slotText(c,'actions',0)).includes('lorazepam'));
 try{await slot(c,'actions',1).getByText('one-to-one').click({timeout:1500,force:true});}catch{} await p.waitForTimeout(150);
 ok('clear slot by click', (await slotText(c,'actions',1)).includes('Choose a token'));
 await place(c,'actions','one-to-one','click',p);
 {const inner=slot(c,'actions',1).locator('.bowtie-cell-action'); if(await inner.count()) await inner.focus(); else await slot(c,'actions',1).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(150);}
 ok('clear slot by keyboard Enter', (await slotText(c,'actions',1)).includes('Choose a token'));
 await place(c,'actions','one-to-one','click',p);
 await place(c,'parameters','Vital signs','click',p); await place(c,'parameters','RASS','click',p);
 const pre=await c.screenshot({path:`${outdir}/${label}-ontap-pre-submit.png`});
 await c.getByRole('button',{name:/Submit/}).click(); await p.waitForTimeout(400);
 const t=await c.innerText(); const sc=(t.match(/(\d+) of (\d+) points/)||[''])[0];
 ok('key submit scores 5 of 5', sc==='5 of 5 points', sc);
 for(const [z,i,zh] of [['condition',0,'酒精戒断性谵妄'],['actions',1,'一对一'],['parameters',0,'生命体征'],['parameters',1,'里士满']]){
   const r=await reveal(slot(c,z,i),'click',p); ok(`post-submit slot reveal click ${z}${i+1}`, (r==='ok'||(r==='no-reveal'&&z==='condition')) && await zhVisible(slot(c,z,i),zh), r);}
 ok('post-submit pool hidden (unchanged behavior)', (await c.locator('.bowtie-token-pool').count())===0);
 {const k=zone(c,'parameters').locator('.bowtie-key'); const r=await reveal(k,'enter',p); ok('post-submit key panel reveal Enter', r==='ok' && await zhVisible(k,'里士满'), r);}
 const before=await zone(c,'actions').locator('.bowtie-slots').innerText(); try{await slot(c,'actions',0).getByText('lorazepam').click({force:true,timeout:1500});}catch{} await p.waitForTimeout(150);
 ok('post-submit slot click does not clear', (await zone(c,'actions').locator('.bowtie-slots').innerText())===before);
 ok('post-submit score unchanged', ((await c.innerText()).match(/(\d+) of (\d+) points/)||[''])[0]==='5 of 5 points');
 await c.screenshot({path:`${outdir}/${label}-ontap-post-submit-revealed.png`});
 ok('no nested <button> in bowtie', (await c.locator('.bowtie-panel button button').count())===0, String(await c.locator('.bowtie-panel button button').count()));
 ok('no page errors', errs.length===0, errs.join('|'));
 await ctx.close();}

// ---- on-tap, touch
{const {ctx,p,errs,c}=await open({hasTouch:true,isMobile:true,viewport:{width:390,height:2400}},'on-tap');
 ok('touch: pool reveal tap', (await reveal(pool(c,'condition','Wernicke'),'tap',p))==='ok' && await zhVisible(pool(c,'condition','Wernicke'),'韦尼克') && (await slotText(c,'condition',0)).includes('Choose a token'));
 await place(c,'condition','Acute hepatic','tap',p);
 ok('touch: place by tap', (await slotText(c,'condition',0)).includes('hepatic'));
 ok('touch: filled slot reveal tap', (await reveal(slot(c,'condition',0),'tap',p))==='ok' && await zhVisible(slot(c,'condition',0),'肝性脑病') && (await slotText(c,'condition',0)).includes('hepatic'));
 try{await slot(c,'condition',0).getByText('hepatic').tap({timeout:1500,force:true});}catch{} await p.waitForTimeout(150);
 ok('touch: clear by tap', (await slotText(c,'condition',0)).includes('Choose a token'));
 // wrong answer: condition hepatic (0), actions lorazepam + noisy (1), params lipase + CIWA (0) => 1 of 5
 await place(c,'condition','Acute hepatic','tap',p); await place(c,'actions','lorazepam','tap',p); await place(c,'actions','noisy room','tap',p);
 await place(c,'parameters','lipase','tap',p); await place(c,'parameters','CIWA','tap',p);
 await c.getByRole('button',{name:/Submit/}).tap(); await p.waitForTimeout(400);
 const sc=((await c.innerText()).match(/(\d+) of (\d+) points/)||[''])[0]; ok('touch: partial submit scores 1 of 5', sc==='1 of 5 points', sc);
 {const r=await reveal(slot(c,'actions',1),'tap',p); ok('touch: post-submit slot reveal tap', r==='ok' && await zhVisible(slot(c,'actions',1),'嘈杂'), r);}
 await c.screenshot({path:`${outdir}/${label}-touch-post-submit.png`});
 ok('touch: no page errors', errs.length===0, errs.join('|'));
 await ctx.close();}

// ---- always / off
for(const mode of ['always','off']){const {ctx,p,errs,c}=await open({},mode);
 ok(`${mode}: no 需要中文 buttons`, (await c.getByRole('button',{name:'需要中文'}).count())===0);
 ok(`${mode}: zh shown iff always`, (await c.locator('.bowtie-panel .chinese-line').count()>0)===(mode==='always'));
 await place(c,'condition','Alcohol withdrawal','click',p); await place(c,'actions','lorazepam','key',p); await place(c,'actions','one-to-one','click',p);
 await place(c,'parameters','CIWA','click',p); await place(c,'parameters','RASS','click',p);
 await c.getByRole('button',{name:/Submit/}).click(); await p.waitForTimeout(400);
 const sc=((await c.innerText()).match(/(\d+) of (\d+) points/)||[''])[0]; ok(`${mode}: 4-of-5 answer scores 4 of 5`, sc==='4 of 5 points', sc);
 await c.screenshot({path:`${outdir}/${label}-${mode}-post-submit.png`});
 ok(`${mode}: no page errors`, errs.length===0, errs.join('|'));
 await ctx.close();}
await b.close();
const fails=results.filter(r=>!r.pass);
console.log(`${label}: ${results.length-fails.length}/${results.length} passed`);
for(const r of results) console.log(`${r.pass?'PASS':'FAIL'}  ${r.name}${r.detail?'  ['+r.detail+']':''}`);
