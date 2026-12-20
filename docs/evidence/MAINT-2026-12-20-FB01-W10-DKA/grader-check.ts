import { readFileSync } from "fs";
import { scoreStandaloneQuestion } from "../../../src/grading";
import { questionFingerprint } from "../../../src/completedMemory";
const L=(p:string)=>{const j=JSON.parse(readFileSync(p,"utf8"));return (Array.isArray(j)?j:j.questions) as any[]};
const a=L("process.env.BASE_LAB"),b=L("banks/lab-canonical.json");
console.log("ids/order same",JSON.stringify(a.map(q=>q.id))===JSON.stringify(b.map(q=>q.id)));
const ch=b.filter((q,i)=>JSON.stringify(q)!==JSON.stringify(a[i])).map(q=>q.id);console.log("changed",ch);
const ID="gpt_u3_labtrend_2026_06_09_b_matrix_dka_potassium_glucose_04";const o=a.find(q=>q.id===ID),n=b.find(q=>q.id===ID);
const strip=(q:any)=>{const c=structuredClone(q);for(const r of c.matrix.rows){delete r.en;delete r.zh}delete c.rationale;return c};
console.log("non-text structure identical (rows ids/cols/correct/visual/meta/stem/strategy/glossary)",JSON.stringify(strip(o))===JSON.stringify(strip(n)));
console.log("fingerprint",questionFingerprint(o)===questionFingerprint(n)?"same":"CHANGED");
const ans=(m:Record<string,string>)=>({matrix:Object.fromEntries(Object.entries(m).map(([r,c])=>[r,[c]]))});
const cases:[string,Record<string,string>][]= [["key",{r1:"c1",r2:"c1",r3:"c2",r4:"c1"}],["r2 wrong",{r1:"c1",r2:"c2",r3:"c2",r4:"c1"}],["r4 wrong",{r1:"c1",r2:"c1",r3:"c2",r4:"c2"}],["all c1",{r1:"c1",r2:"c1",r3:"c1",r4:"c1"}],["all c2",{r1:"c2",r2:"c2",r3:"c2",r4:"c2"}]];
for(const [nm,m] of cases){const so=scoreStandaloneQuestion(o,ans(m) as any),sn=scoreStandaloneQuestion(n,ans(m) as any);console.log(nm,JSON.stringify(so)===JSON.stringify(sn)?"same":"DIFF",(sn as any).earned+"/"+(sn as any).possible)}
