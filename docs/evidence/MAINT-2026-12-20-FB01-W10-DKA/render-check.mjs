import pw from '/opt/node-tools/node_modules/playwright/index.js'; const chromium = pw.chromium || pw.default.chromium;
const [url,out,qid,ans,...expect]=process.argv.slice(2);
const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();
p.on('pageerror',e=>console.log('PAGEERROR',e.message));
await p.goto(url+'?dev=1');await p.getByRole('button',{name:'Settings'}).click();await p.getByRole('button',{name:'Open Preview Lab'}).click();await p.getByRole('button',{name:'Newest'}).click();
await p.locator('.preview-controls label:has-text("Question") select').selectOption(qid);await p.waitForTimeout(400);
const c=p.locator('.preview-canvas');const map=JSON.parse(ans);
for(const [rowText,col] of map){const row=c.locator('tr',{hasText:rowText}).last();const ctl=row.locator('td button');console.log('controls',await ctl.count());await ctl.nth(col).click();}
await c.getByRole('button',{name:/Submit/}).click();await p.waitForTimeout(500);
const zh=c.getByRole('button',{name:'需要中文'});for(let i=(await zh.count())-1;i>=0;i--){try{await zh.nth(i).click({timeout:2000})}catch{}}
await p.waitForTimeout(300);const txt=await c.innerText();await p.screenshot({path:`${out}.png`,fullPage:true});
console.log((txt.match(/\b(Correct|Incorrect|Partially correct)[^\n]*/)||[''])[0]);console.log(JSON.stringify(expect.map(e=>[e.slice(0,40),txt.includes(e)])));
console.log((txt.match(/[^\n]*(mmol\/L|mEq\/L)[^\n]*/g)||[]).slice(0,4));
await b.close();
