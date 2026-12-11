import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import crypto from 'node:crypto';
import {execSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root=process.cwd(), out=path.join(root,'docs/evidence/MAINT-2026-12-11-PINUT/r2');
const url=pathToFileURL(path.join(root,'dist/index.html')).href+'?dev=1';
const id='gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03';
const cq=JSON.parse(fs.readFileSync('banks/gpt-canonical.json')).questions.find(q=>q.id===id), parts=cq.caseStudy.questions;
// Old r0 Stage 2/3 wording (removed in r1) must not appear in the chart on any part.
const FORBID=['Stage 2: Care plan update','第 2 阶段：护理计划更新','Interventions under review','待审查干预','Dietitian consult is available today','今天可进行营养师会诊','Heel protectors and moisture barrier are stocked','病区备有足跟保护器和防潮屏障','accepts vanilla oral supplement','接受香草味口服营养补充剂','Sacrum: 4 cm × 3 cm nonblanchable redness','骶尾部：4 cm × 3 cm 不可褪色红斑'];
// Old P1 column/stem and the r1 P3 option C / rationale wording must not appear anywhere on the card.
const CARD_FORBID=['Increases risk','classify each finding as increasing pressure-injury risk','Change gloves, apply moisture barrier, and replace damp linens','更换手套，涂防潮屏障并更换潮湿床单','change gloves, apply moisture barrier, and replace linens','更换手套，涂防潮屏障并更换床单','Changing soiled gloves keeps contamination off clean linens','更换污染手套可避免污染干净床单'];
const sha=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const result={gitHead:execSync('git rev-parse HEAD').toString().trim(),bankSha256:sha('banks/gpt-canonical.json'),distIndexSha256:sha('dist/index.html'),url,buildInfo:JSON.parse(fs.readFileSync('dist/build-info.json','utf8')),walks:[],postSubmit:[]};
async function setup(mode){
 const b=await chromium.launch({...(process.env.CHROME_CHANNEL?{channel:process.env.CHROME_CHANNEL}:{}),args:['--allow-file-access-from-files']});
 const p=await(await b.newContext({viewport:{width:1440,height:1000}})).newPage();p.on('dialog',d=>d.accept());
 await p.goto(url);await p.getByRole('button',{name:mode,exact:true}).click();await p.getByRole('button',{name:'Settings',exact:true}).click();await p.getByRole('button',{name:'Open Preview Lab',exact:true}).click();await p.getByRole('button',{name:'Newest',exact:true}).click();await p.locator('.preview-controls label:has-text("Question") select').selectOption(id);await p.locator('.preview-mode-toggle button',{hasText:'Live answer'}).click();await p.waitForTimeout(250);
 const show=p.locator('label.toggle-row:has-text("Show all stages") input');assert.equal(await show.isChecked(),false);
 const card=p.locator('.preview-canvas .question-card');
 const select=async(n,twice=false)=>{await p.locator('.preview-case-controls select').selectOption(parts[n-1].id);await p.waitForTimeout(200);if(twice){await p.locator('.preview-case-controls select').selectOption(parts[n-1].id);await p.waitForTimeout(200);}if(mode==='EN/ZH')await card.evaluate(el=>el.querySelectorAll('button.inline-reveal').forEach(b=>b.click()));};
 return {b,p,card,select};
}
const PATHS=[[1,2,3,4,5],[5,4,3,2,1],[3,4,3],[1,5,1],[2,4,5,2]];
for(const mode of ['EN','EN/ZH']){
 for(const seq of PATHS){
  const {b,p,card,select}=await setup(mode);const walk={mode,path:seq,showAllStages:false,parts:[]};
  for(let i=0;i<seq.length;i++){
   const n=seq[i];await select(n,i===0);const chart=await card.locator('.exam-split-chart-pane').innerText();const all=await card.innerText();
   const visible=cq.caseStudy.stages.filter(s=>chart.includes(s.exhibits[0].title.en)).map(s=>s.id);
   const g=parts[n-1].answerableAfterStageId;const expected=typeof g==='string'?cq.caseStudy.stages.slice(0,cq.caseStudy.stages.findIndex(s=>s.id===g)+1).map(s=>s.id):[];
   const hits=FORBID.filter(s=>chart.includes(s)), cardHits=CARD_FORBID.filter(s=>all.includes(s));
   const entry={part:n,gate:typeof g==='string'?g:'baseline',visibleStages:visible,count:visible.length,chartForbidden:hits,cardForbidden:cardHits};walk.parts.push(entry);console.log(mode,seq.join('→'),JSON.stringify(entry));
   assert.deepEqual(visible,expected);assert.deepEqual(hits,[]);assert.deepEqual(cardHits,[]);
   if(mode==='EN/ZH'&&seq.join('')==='343'&&i===0)await card.screenshot({path:path.join(out,`pre-EN-ZH-p3.png`)});
  }
  result.walks.push(walk);await b.close();
 }
 const {b,p,card,select}=await setup(mode);
 for(let n=1;n<=parts.length;n++){
  await select(n,n===1);const q=parts[n-1];
  if(q.itemType==='matrix'){for(const c of q.correct){const row=q.matrix.rows.find(r=>r.id===c.rowId);for(const cid of c.columnIds){const col=q.matrix.columns.find(c=>c.id===cid);await card.locator(`[aria-label="${row.en} — ${col.en}"]`).click();}}}
  else if(q.itemType==='dropdown_cloze'){for(let i=0;i<q.dropdowns.length;i++)await card.locator('select').nth(i).selectOption(q.dropdowns[i].correct);}
  else if(q.itemType==='fill_in_blank'){await card.locator('input[type="text"], input[inputmode], input:not([type])').first().fill(q.blanks[0].acceptable[0]);}
  else if(q.itemType==='ordered_response'){
   for(let target=0;target<q.correct.length;target++){
    const en=q.options.find(o=>o.id===q.correct[target]).en;
    const rows=card.locator('.ordered-row');const cnt=await rows.count();let cur=-1;
    for(let j=0;j<cnt;j++)if((await rows.nth(j).innerText()).includes(en)){cur=j;break;}
    for(let k=cur;k>target;k--){await card.locator('.ordered-row').nth(k).getByRole('button',{name:'Move up'}).click();await p.waitForTimeout(50);}
   }
   const keep=card.getByRole('button',{name:'Keep this order'});if(await keep.count())await keep.click();
  }
  else for(const cid of q.correct){const o=q.options.find(o=>o.id===cid);await card.locator('.option-row',{hasText:o.en}).first().click();}
 }
 const submit=card.getByRole('button',{name:/Submit all parts/});assert.equal(await submit.isEnabled(),true);await submit.click();await p.waitForTimeout(250);
 const post={mode,parts:[]};
 for(const n of [1,2,3,4,5]){await select(n);await card.evaluate(el=>el.querySelectorAll('button.inline-reveal').forEach(b=>b.click()));const text=await card.innerText();const checks=[];
 for(const locale of mode==='EN/ZH'?['en','zh']:['en']){for(const field of ['correct','byChoice']){const texts=field==='correct'?[parts[n-1].rationale.correct[locale]]:(parts[n-1].rationale.byChoice||[]).map(x=>x[locale]).filter(Boolean);for(const t of texts){const present=text.includes(t);checks.push({locale,field,present});assert.ok(present,`P${n} ${locale} ${field} missing ${t}`);}}}
 if(n===3){const prompts=mode==='EN/ZH'?['Remove soiled gloves, perform hand hygiene, and put on clean gloves; then apply moisture barrier and replace damp linens','脱下污染手套，进行手卫生，戴上清洁手套；然后涂防潮屏障并更换潮湿床单']:['Remove soiled gloves, perform hand hygiene, and put on clean gloves; then apply moisture barrier and replace damp linens'];for(const t of prompts){const present=text.includes(t);checks.push({locale:'p3-new-option-C',text:t,present});assert.ok(present,`P3 missing ${t}`);}}
 const hits=CARD_FORBID.filter(s=>text.includes(s));assert.deepEqual(hits,[]);
 const score=(text.match(/13 of 13 points/)||[])[0];assert.ok(score,'full score missing');post.parts.push({part:n,feedback:checks,cardForbidden:hits,score});if(mode==='EN/ZH'&&[1,3].includes(n))await card.screenshot({path:path.join(out,`post-EN-ZH-p${n}.png`)});
 }
 result.postSubmit.push(post);await b.close();
}
fs.writeFileSync(path.join(out,'render-results.json'),JSON.stringify(result,null,2)+'\n');
console.log(`PASS: ${result.walks.length} path walks (${PATHS.length} per mode), EN and EN/ZH keyed submission 13/13, all part feedback and the revised P3 option C verified.`);
