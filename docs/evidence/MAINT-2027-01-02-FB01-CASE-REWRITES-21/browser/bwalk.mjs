// Walk case shards in Clanker mode on a local production build; on each edited case open every part, then check that the
// new pre-submit strings (not rationale/strategy) are on screen. usage: node bwalk.mjs <base> <ops.json> <UNITS.tsv> <W> <H> <lang> <out.json> <shotdir>
import fs from 'node:fs';
const {chromium}=await import('/opt/node22/lib/node_modules/playwright/index.mjs');
const [base,opsF,unitsF,W,H,lang,out,shots]=process.argv.slice(2);
const targets={};for(const o of JSON.parse(fs.readFileSync(opsF))){if(o.path.includes('rationale')||o.path.includes('testTakingStrategy'))continue;(targets[o.case]??=[]).push(o);}
const units=fs.readFileSync(unitsF,'utf8').split('\n').map(l=>l.split('\t')).filter(r=>r[0]==='cases');
const shards=[...new Set(units.filter(r=>targets[r[4]]).map(r=>r[1]))];
const norm=s=>s.replace(/\{\{\w+\}\}/g,'\u0000').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/\*\*/g,'').replace(/\s+/g,' ').trim();
const has=(body,s)=>norm(s).split('\u0000').map(x=>x.trim()).filter(x=>x.length>=3).every(x=>body.includes(x));
const b=await chromium.launch(); const errs=[];
const res=(await Promise.all(shards.map(async sh=>{
  const r=[];const p=await b.newPage({viewport:{width:+W,height:+H}});
  p.on('pageerror',e=>errs.push(sh+' '+e.message)); p.on('dialog',d=>{errs.push('DIALOG '+d.message());d.dismiss();});
  await p.goto(`${base}?dev=1&clanker=1&scope=case_study&shard=${sh}&of=8&lang=${lang}&run=ctrl-rw21-c${sh}-${W}-${Date.now()}&campaign=clanker-control&agent=claude&family=anthropic&env=container`); await p.waitForTimeout(2000);
  for(const u of units.filter(x=>x[1]===sh)){const id=u[4];
    if(targets[id]){let body='';const n=await p.getByRole('button',{name:/^Part \d+\b/}).count();
      for(let i=0;i<n;i++){await p.getByRole('button',{name:new RegExp(`^Part ${i+1}\\b`)}).first().click();await p.waitForTimeout(200);body+=' '+norm(await p.locator('body').innerText());
        body+=' '+norm((await p.locator('select option').allTextContents()).join(' ')); }
      const ov=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
      await p.screenshot({path:`${shots}/${W}-${id.slice(0,45)}.png`});
      r.push({id,parts:n,overflowPx:ov,checks:targets[id].map(t=>({key:t.key,path:t.path.join('.'),en:has(body,t.after.en),zh:has(body,t.after.zh)}))});}
    await p.getByLabel('Skip reason').fill('control walk'); await p.getByRole('button',{name:/^Skip$/}).click(); await p.waitForTimeout(400);
  } await p.close(); return r;}))).flat();
await b.close();
const all=res.flatMap(r=>r.checks.map(c=>({id:r.id,...c}))); const miss=all.filter(c=>!c.en||(lang!=='off'&&!c.zh));
fs.writeFileSync(out,JSON.stringify({W,lang,cases:res.length,strings:all.length,missing:miss,errs,overflow:res.map(r=>[r.id,r.parts,r.overflowPx])},null,1));
console.log(W,lang,'cases',res.length,'strings',all.length,'missing',miss.length,'errs',errs.length,'overflow',res.filter(r=>r.overflowPx>0).length); for(const m of miss.slice(0,40))console.log(' ',m.id.slice(0,38),m.key,m.en,m.zh);
