import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import crypto from 'node:crypto';
import {execSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root=process.cwd(), out=path.join(root,'docs/evidence/MAINT-2026-12-11-HIPAA6/r3');
const url=pathToFileURL(path.join(root,'dist/index.html')).href+'?dev=1';
const id='gpt_case_hipaa_disclosure_breach_01';
const cq=JSON.parse(fs.readFileSync('banks/gpt-canonical.json')).questions.find(q=>q.id===id), parts=cq.caseStudy.questions;
// r1 Stage 2 wording removed in r2 (H1) must not appear in the chart on any part.
const FORBID=['being held with the clinical instructor','the instructor is named on the incident report','electronic incident reports for the morning events were received','finds no reference to them','由临床指导老师保管','事件报告中列明了该指导老师','电子事件报告已于1200前收到','未发现提及这些报告','病历信息发布记录','found no cloud copy','未发现伤口照片的云端副本'];
// r1 P6 stem and options removed in r2 must not appear anywhere on the card.
const CARD_FORBID=['have been contained and appropriately reported','已被控制并得到适当上报','Incident reports are complete and are not referenced','事件报告已完成，且未在Torrance女士病历中提及','No PHI was released to Robert or to the employer from the nursing unit','护理单元没有向 Robert 或雇主披露受保护健康信息','were secured pending direction, and the incident was reported with the instructor involved',
 // r2 P6 rationale and q6_g feedback wording replaced in r3 (GPT): must not render before or after Submit.
 'an open review has not yet decided whether Mrs. Torrance must be notified','is decided when that review is completed, not when it opens','也尚未决定是否需要通知Torrance女士','要在审查完成时决定','Together these show a review in progress'];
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
const PATHS=[[1,2,3,4,5,6],[6,5,4,3,2,1],[4,6,4],[3,6,3],[1,6,1]];
for(const mode of ['EN','EN/ZH']){
 for(const seq of PATHS){
  const {b,p,card,select}=await setup(mode);const walk={mode,path:seq,showAllStages:false,parts:[]};
  for(let i=0;i<seq.length;i++){
   const n=seq[i];await select(n,i===0);const chart=await card.locator('.exam-split-chart-pane').innerText();const all=await card.innerText();
   const visible=cq.caseStudy.stages.filter(s=>chart.includes(s.exhibits[0].title.en)).map(s=>s.id);
   const expected=cq.caseStudy.stages.slice(0,cq.caseStudy.stages.findIndex(s=>s.id===parts[n-1].answerableAfterStageId)+1).map(s=>s.id);
   const hits=FORBID.filter(s=>chart.includes(s)), cardHits=CARD_FORBID.filter(s=>all.includes(s));
   const entry={part:n,gate:parts[n-1].answerableAfterStageId,visibleStages:visible,count:visible.length,chartForbidden:hits,cardForbidden:cardHits};walk.parts.push(entry);console.log(mode,seq.join('→'),JSON.stringify(entry));
   assert.deepEqual(visible,expected);assert.deepEqual(hits,[]);assert.deepEqual(cardHits,[]);
   if(mode==='EN/ZH'&&seq.join('')==='464'&&i===1)await card.screenshot({path:path.join(out,`pre-EN-ZH-p6-from-p4.png`)});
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
 for(const n of [1,2,3,4,5,6]){await select(n);await card.evaluate(el=>el.querySelectorAll('button.inline-reveal').forEach(b=>b.click()));const text=await card.innerText();const checks=[];
 for(const locale of mode==='EN/ZH'?['en','zh']:['en']){for(const field of ['correct','byChoice']){const texts=field==='correct'?[parts[n-1].rationale.correct[locale]]:(parts[n-1].rationale.byChoice||[]).map(x=>x[locale]).filter(Boolean);for(const t of texts){const present=text.includes(t);checks.push({locale,field,present});assert.ok(present,`P${n} ${locale} ${field} missing ${t}`);}}}
 if(n===6){const p6=parts[5];const prompts=[p6.stem.en,...p6.options.map(o=>o.en),...(mode==='EN/ZH'?[p6.stem.zh,...p6.options.map(o=>o.zh)]:[])];for(const t of prompts){const present=text.includes(t);checks.push({locale:'p6-new-stem-options',text:t,present});assert.ok(present,`P6 missing ${t}`);}}
 const hits=CARD_FORBID.filter(s=>text.includes(s));assert.deepEqual(hits,[]);
 const score=(text.match(/19 of 19 points/)||[])[0];assert.ok(score,'full score missing');post.parts.push({part:n,feedback:checks,cardForbidden:hits,score});if(mode==='EN/ZH'&&[4,6].includes(n))await card.screenshot({path:path.join(out,`post-EN-ZH-p${n}.png`)});
 }
 result.postSubmit.push(post);await b.close();
}
fs.writeFileSync(path.join(out,'render-results.json'),JSON.stringify(result,null,2)+'\n');
console.log(`PASS: ${result.walks.length} path walks (${PATHS.length} per mode), EN and EN/ZH keyed submission 19/19, all part feedback and the revised P6 stem and options and the r3 P6 rationale and q6_g feedback verified.`);
