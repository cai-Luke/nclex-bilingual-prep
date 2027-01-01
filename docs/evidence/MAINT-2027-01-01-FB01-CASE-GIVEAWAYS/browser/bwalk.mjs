// Walk case shards in Clanker mode; on each edited case visit every part, then check which
// review strings (pre-submit: not rationale/strategy) are visible in that language mode.
import fs from 'node:fs';
const {chromium}=await import('/opt/node22/lib/node_modules/playwright/index.mjs');
const [base,label,W,H,lang,outdir]=process.argv.slice(2);
const ops=JSON.parse(fs.readFileSync('/home/user/cgr/s/ops-resolved.json'));
const oldB={};for(const f of fs.readdirSync('/tmp/w70/live/banks').filter(f=>f.endsWith('-canonical.json')))for(const q of JSON.parse(fs.readFileSync('/tmp/w70/live/banks/'+f)).questions)oldB[q.id]=q;
const get=(q,segs)=>segs.reduce((o,s)=>o[s],q);
const targets={};for(const o of ops){if(/rationale|testTakingStrategy/.test(o.path))continue;(targets[o.case]??=[]).push({code:o.code,path:o.path,new:o.new,old:get(oldB[o.case],o.segs)});}
const units=fs.readFileSync('/tmp/w70/manifest-e5fc810/UNITS.tsv','utf8').split('\n').map(l=>l.split('\t')).filter(r=>r[0]==='cases');
const shards=[...new Set(units.filter(r=>targets[r[4]]).map(r=>r[1]))];
const norm=s=>s.replace(/\{\{\d+\}\}/g,'\u0000').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').trim();
const segs=s=>norm(s).split('\u0000').map(x=>x.trim()).filter(x=>x.length>=4);
const has=(body,s)=>segs(s).every(x=>body.includes(x));
const b=await chromium.launch(); const res=[]; const errs=[];
for(const sh of shards){
  const list=units.filter(r=>r[1]===sh).map(r=>r[4]);
  const p=await b.newPage({viewport:{width:+W,height:+H}}); p.on('pageerror',e=>errs.push(sh+' '+e.message)); p.on('dialog',d=>{errs.push('DIALOG '+d.message());d.dismiss();});
  await p.goto(`${base}?dev=1&clanker=1&scope=case_study&shard=${sh}&of=8&lang=${lang}&run=ctrl-${label}-c${sh}-${W}-${lang}-${Date.now()}&campaign=clanker-control&agent=claude&family=anthropic&env=container`); await p.waitForTimeout(2000);
  for(const id of list){
    if(targets[id]){
      const q=oldB[id]; let body='';
      for(let i=0;i<q.caseStudy.questions.length;i++){await p.getByRole('button',{name:new RegExp(`^Part ${i+1}\\b`)}).first().click();await p.waitForTimeout(300);if(lang==='on-tap'){for(let k=0;k<60;k++){const r=p.locator('button.inline-reveal:visible');if(!(await r.count()))break;await r.first().click().catch(()=>{});await p.waitForTimeout(40);}}body+=' '+norm(await p.locator('body').innerText());}
      // reveal tap-ZH if present is not needed with lang=always
      await p.screenshot({path:`${outdir}/${label}-${W}-${lang}-${id.slice(0,40)}.png`});
      const chk=targets[id].map(t=>({code:t.code,path:t.path,newEN:has(body,t.new.en),newZH:has(body,t.new.zh),oldEN:t.old.en!==t.new.en?has(body,t.old.en):null,oldZH:t.old.zh!==t.new.zh?has(body,t.old.zh):null}));
      res.push({id,checks:chk});
    }
    await p.getByLabel('Skip reason').fill('control walk'); await p.getByRole('button',{name:/^Skip$/}).click(); await p.waitForTimeout(600);
  }
  await p.close();
}
await b.close();
let s={newEN:0,newZH:0,oldEN:0,oldZH:0,n:0};for(const r of res)for(const c of r.checks){s.n++;for(const k of ['newEN','newZH','oldEN','oldZH'])if(c[k])s[k]++;}
fs.writeFileSync(`${outdir}/${label}-${W}-${lang}.json`,JSON.stringify({base,label,W,lang,summary:s,errs,res},null,1));
console.log(label,W,lang,JSON.stringify(s),'cases',res.length,'errs',errs.length);
for(const r of res)for(const c of r.checks){const miss=label.startsWith('after')?(!c.newEN||(lang!=='off'&&!c.newZH)||c.oldEN||c.oldZH):null; if(miss) console.log(' MISS',r.id.slice(0,40),c.code,c.path,JSON.stringify(c));}
