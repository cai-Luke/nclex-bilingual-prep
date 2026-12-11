import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root=process.cwd(), out=path.join(root,'docs/evidence/MAINT-2026-12-11-CELIAC');
const url=pathToFileURL(path.join(root,'dist/index.html')).href+'?dev=1';
const id='gpt_r1_regen_case_celiac_01';
const cq=JSON.parse(fs.readFileSync('banks/hard-cases-canonical.json')).questions.find(q=>q.id===id), parts=cq.caseStudy.questions;
const FORBID=['Diagnosis confirmed','诊断确认','confirms celiac disease and prescribes','suspected dermatitis herpetiformis','确诊乳糜泻','疑似疱疹样皮炎','ongoing hidden gluten exposure','隐匿麸质暴露','The nurse teaches frequent','护士教育早期','Incomplete early response and dermatitis treatment','早期反应不完全及皮炎治疗','Treatment response evaluation','治疗反应评价','The provider explains','医师说明','DEXA','wheat-free tamari','无小麦日式酱油','gluten-free communion wafers','无麸质圣餐饼','confirms dermatitis herpetiformis','证实疱疹样皮炎','planning taper','逐渐减量'];
const CARD_FORBID=['Celiac disease with dermatitis herpetiformis presenting as chronic malabsorption','以慢性吸收不良表现的乳糜泻合并疱疹样皮炎','The unfolding course confirms','病例展开后确认','findings that form the celiac malabsorption','构成乳糜泻吸收不良和疱疹样皮炎线索群','临床图像'];
const result={url,buildInfo:JSON.parse(fs.readFileSync('dist/build-info.json','utf8')),walks:[],postSubmit:[]};
async function setup(mode){
 const b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files']});
 const p=await(await b.newContext({viewport:{width:1440,height:1000}})).newPage();p.on('dialog',d=>d.accept());
 await p.goto(url);await p.getByRole('button',{name:mode,exact:true}).click();await p.getByRole('button',{name:'Settings',exact:true}).click();await p.getByRole('button',{name:'Open Preview Lab',exact:true}).click();await p.getByRole('button',{name:'Newest',exact:true}).click();await p.locator('.preview-controls label:has-text("Question") select').selectOption(id);await p.locator('.preview-mode-toggle button',{hasText:'Live answer'}).click();await p.waitForTimeout(250);
 const show=p.locator('label.toggle-row:has-text("Show all stages") input');assert.equal(await show.isChecked(),false);
 const card=p.locator('.preview-canvas .question-card');
 const select=async(n,twice=false)=>{await p.locator('.preview-case-controls select').selectOption(parts[n-1].id);await p.waitForTimeout(200);if(twice){await p.locator('.preview-case-controls select').selectOption(parts[n-1].id);await p.waitForTimeout(200);}if(mode==='EN/ZH')await card.evaluate(el=>el.querySelectorAll('button.inline-reveal').forEach(b=>b.click()));};
 return {b,p,card,select};
}
for(const mode of ['EN','EN/ZH']){
 for(const seq of [[1,2,3,4,5,6],[6,5,4,3,2,1],[3,2,1]]){
  const {b,p,card,select}=await setup(mode);const walk={mode,path:seq,showAllStages:false,parts:[]};
  for(let i=0;i<seq.length;i++){
   const n=seq[i];await select(n,i===0);const chart=await card.locator('.exam-split-chart-pane').innerText();const all=await card.innerText();
   const visible=cq.caseStudy.stages.filter(s=>chart.includes(s.exhibits[0].title.en)).map(s=>s.id);
   const expected=cq.caseStudy.stages.slice(0,cq.caseStudy.stages.findIndex(s=>s.id===parts[n-1].answerableAfterStageId)+1).map(s=>s.id);
   const hits=FORBID.filter(s=>chart.includes(s)), cardHits=CARD_FORBID.filter(s=>all.includes(s));
   const entry={part:n,gate:parts[n-1].answerableAfterStageId,visibleStages:visible,count:visible.length,chartForbidden:hits,cardForbidden:cardHits};walk.parts.push(entry);console.log(mode,seq.join('→'),JSON.stringify(entry));
   assert.deepEqual(visible,expected);assert.deepEqual(hits,[]);assert.deepEqual(cardHits,[]);
   if(mode==='EN/ZH'&&seq.join('')==='321'&&i===seq.length-1)await card.screenshot({path:path.join(out,`pre-${mode.replace('/','-')}-${seq.join('')}.png`)});
  }
  result.walks.push(walk);await b.close();
 }
 const {b,p,card,select}=await setup(mode);
 await select(1,true);
 for(const s of parts[0].highlight.correct){const seg=parts[0].highlight.segments.find(x=>x.id===s);await card.locator('.highlight-segment',{hasText:seg.en}).first().click();}
 for(const n of [2,5]){await select(n);const q=parts[n-1];for(const c of q.correct){const row=q.matrix.rows.find(r=>r.id===c.rowId);for(const cid of c.columnIds){const col=q.matrix.columns.find(c=>c.id===cid);await card.locator(`[aria-label="${row.en} — ${col.en}"]`).click();}}}
 for(const n of [3,4]){await select(n);const q=parts[n-1];for(const cid of q.correct){const o=q.options.find(o=>o.id===cid);await card.locator('.option-row',{hasText:o.en}).first().click();}}
 await select(6);const sels=card.locator('select');for(let i=0;i<parts[5].dropdowns.length;i++){const d=parts[5].dropdowns[i];await sels.nth(i).selectOption(d.correct);}
 const submit=card.getByRole('button',{name:/Submit all parts/});assert.equal(await submit.isEnabled(),true);await submit.click();await p.waitForTimeout(250);
 const post={mode,parts:[]};
 for(const n of [1,2,3,4,5,6]){await select(n);await card.evaluate(el=>el.querySelectorAll('button.inline-reveal').forEach(b=>b.click()));const text=await card.innerText();const checks=[];
 for(const locale of mode==='EN/ZH'?['en','zh']:['en']){for(const field of ['correct', 'byChoice']){const texts=field==='correct'?[parts[n-1].rationale.correct[locale]]:parts[n-1].rationale.byChoice.map(x=>x[locale]).filter(Boolean);for(const t of texts){const present=text.includes(t);checks.push({locale,field,present});assert.ok(present,`P${n} ${locale} ${field} missing ${t}`);}}}
 const score=(text.match(/27 of 27 points/)||[])[0];assert.ok(score,'full score missing');post.parts.push({part:n,feedback:checks,score});if(mode==='EN/ZH'&&[2,5,6].includes(n))await card.screenshot({path:path.join(out,`post-${mode.replace('/','-')}-p${n}.png`)});
 }
 result.postSubmit.push(post);await b.close();
}
fs.writeFileSync(path.join(out,'render-results.json'),JSON.stringify(result,null,2)+'\n');
console.log('PASS: six path walks, EN and EN/ZH keyed submission 27/27, all part feedback verified.');
