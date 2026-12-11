import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root=process.cwd(), out=path.join(root,'docs/evidence/MAINT-2026-12-11-TPN/r3');
const url=pathToFileURL(path.join(root,'dist/index.html')).href+'?dev=1';
const id='opus_tpn_case_mucositis_01';
const cq=JSON.parse(fs.readFileSync('banks/hard-cases-canonical.json')).questions.find(q=>q.id===id), parts=cq.caseStudy.questions;
const FORBID=['sliding scale is inadequate','to decrease the dextrose load','不足以控制','以减少葡萄糖负荷','The nurse notifies the provider','The nurse recognizes','The nurse faces critical decisions','confirming CRBSI','证实为CRBSI','The provider orders PICC removal','a new triple-lumen PICC is placed','Vancomycin is continued','PCA dose was optimized','with coaching','The nurse evaluates these trends','护士向医生报告了新发','护士意识到临床情况','护士面临关于导管管理','医生医嘱拔除PICC','放置了新的三腔PICC','继续使用万古霉素','优化PCA剂量','在指导下','护士评估这些趋势'];
const CARD_FORBID=['anticipate an order for a continuous insulin infusion','预期医生会开具持续胰岛素','The correct approach is rate reduction plus an insulin drip','Severe chemotherapy-induced mucositis with total parenteral nutrition dependence and central line complications','严重的化疗诱发黏膜炎合并全胃肠外营养依赖及中心静脉导管并发症','正在积极输注','Blood glucose stabilizing at 180–200'];
import crypto from 'node:crypto';import {execSync} from 'node:child_process';
const sha=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const result={gitHead:execSync('git rev-parse HEAD').toString().trim(),bankSha256:sha('banks/hard-cases-canonical.json'),distIndexSha256:sha('dist/index.html'),url,buildInfo:JSON.parse(fs.readFileSync('dist/build-info.json','utf8')),walks:[],postSubmit:[]};
async function setup(mode){
 const b=await chromium.launch({...(process.env.CHROME_CHANNEL?{channel:process.env.CHROME_CHANNEL}:{}),args:['--allow-file-access-from-files']});
 const p=await(await b.newContext({viewport:{width:1440,height:1000}})).newPage();p.on('dialog',d=>d.accept());
 await p.goto(url);await p.getByRole('button',{name:mode,exact:true}).click();await p.getByRole('button',{name:'Settings',exact:true}).click();await p.getByRole('button',{name:'Open Preview Lab',exact:true}).click();await p.getByRole('button',{name:'Newest',exact:true}).click();await p.locator('.preview-controls label:has-text("Question") select').selectOption(id);await p.locator('.preview-mode-toggle button',{hasText:'Live answer'}).click();await p.waitForTimeout(250);
 const show=p.locator('label.toggle-row:has-text("Show all stages") input');assert.equal(await show.isChecked(),false);
 const card=p.locator('.preview-canvas .question-card');
 const select=async(n,twice=false)=>{await p.locator('.preview-case-controls select').selectOption(parts[n-1].id);await p.waitForTimeout(200);if(twice){await p.locator('.preview-case-controls select').selectOption(parts[n-1].id);await p.waitForTimeout(200);}if(mode==='EN/ZH')await card.evaluate(el=>el.querySelectorAll('button.inline-reveal').forEach(b=>b.click()));};
 return {b,p,card,select};
}
for(const mode of ['EN','EN/ZH']){
 for(const seq of [[2,3,2],[1,2,3,4,5,6],[6,5,4,3,2,1],[3,2,1]]){
  const {b,p,card,select}=await setup(mode);const walk={mode,path:seq,showAllStages:false,parts:[]};
  for(let i=0;i<seq.length;i++){
   const n=seq[i];await select(n,i===0);const chart=await card.locator('.exam-split-chart-pane').innerText();const all=await card.innerText();
   const visible=cq.caseStudy.stages.filter(s=>chart.includes(s.exhibits[0].title.en)).map(s=>s.id);
   const expected=cq.caseStudy.stages.slice(0,cq.caseStudy.stages.findIndex(s=>s.id===parts[n-1].answerableAfterStageId)+1).map(s=>s.id);
   const hits=FORBID.filter(s=>chart.includes(s)), cardHits=CARD_FORBID.filter(s=>all.includes(s));
   const newOptA=n===2?{en:all.includes(parts[1].options.find(o=>o.id==='opt_A').en),zh:mode==='EN/ZH'?all.includes(parts[1].options.find(o=>o.id==='opt_A').zh):null}:undefined;
   const entry={newOptA,part:n,gate:parts[n-1].answerableAfterStageId,visibleStages:visible,count:visible.length,chartForbidden:hits,cardForbidden:cardHits};walk.parts.push(entry);console.log(mode,seq.join('→'),JSON.stringify(entry));
   assert.deepEqual(visible,expected);assert.deepEqual(hits,[]);assert.deepEqual(cardHits,[]);
   if(mode==='EN/ZH'&&seq.join('')==='232'&&i===seq.length-1)await card.screenshot({path:path.join(out,`pre-${mode.replace('/','-')}-${seq.join('')}.png`)});
  }
  result.walks.push(walk);await b.close();
 }
 const {b,p,card,select}=await setup(mode);
 for(let n=1;n<=parts.length;n++){
  await select(n,n===1);const q=parts[n-1];
  if(q.itemType==='matrix'){for(const c of q.correct){const row=q.matrix.rows.find(r=>r.id===c.rowId);for(const cid of c.columnIds){const col=q.matrix.columns.find(c=>c.id===cid);await card.getByRole('button',{name:`${row.en} — ${col.en}`,exact:true}).click();}}}
  else if(q.itemType==='dropdown_cloze'){for(let i=0;i<q.dropdowns.length;i++)await card.locator('select').nth(i).selectOption(q.dropdowns[i].correct);}
  else for(const cid of q.correct){const o=q.options.find(o=>o.id===cid);await card.locator('.option-row',{hasText:o.en}).first().click();}
 }
 const submit=card.getByRole('button',{name:/Submit all parts/});assert.equal(await submit.isEnabled(),true);await submit.click();await p.waitForTimeout(250);
 const post={mode,parts:[]};
 for(const n of [1,2,3,4,5,6]){await select(n);await card.evaluate(el=>el.querySelectorAll('button.inline-reveal').forEach(b=>b.click()));const text=await card.innerText();const checks=[];
 for(const locale of mode==='EN/ZH'?['en','zh']:['en']){for(const field of ['correct', 'byChoice']){const texts=field==='correct'?[parts[n-1].rationale.correct[locale]]:parts[n-1].rationale.byChoice.map(x=>x[locale]).filter(Boolean);for(const t of texts){const present=text.includes(t);checks.push({locale,field,present});assert.ok(present,`P${n} ${locale} ${field} missing ${t}`);}}}
 const score=(text.match(/13 of 13 points/)||[])[0];assert.ok(score,'full score missing');post.parts.push({part:n,feedback:checks,score});if(mode==='EN/ZH'&&[2,5,6].includes(n))await card.screenshot({path:path.join(out,`post-${mode.replace('/','-')}-p${n}.png`)});
 }
 result.postSubmit.push(post);await b.close();
}
fs.writeFileSync(path.join(out,'render-results.json'),JSON.stringify(result,null,2)+'\n');
console.log('PASS: eight path walks (incl. P2→P3→P2), EN and EN/ZH keyed submission 13/13, all part feedback verified.');
