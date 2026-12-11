import fs from 'node:fs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { questionFingerprint } from '../../../src/completedMemory';
import { getCorrectAnswer, scoreQuestion } from '../../../src/grading';
import type { Question } from '../../../src/types';
const id='gpt_case_warfarin_mvr_2026_06_11_01';
const bank='banks/gpt-canonical.json';
const base=process.argv[2] ?? 'origin/main';
const before=JSON.parse(execFileSync('git',['show',`${base}:${bank}`],{encoding:'utf8',maxBuffer:64*1024*1024}));
const after=JSON.parse(fs.readFileSync(bank,'utf8'));
const old=before.questions.find((q:Question)=>q.id===id), q=after.questions.find((q:Question)=>q.id===id);
const ops=JSON.parse(fs.readFileSync('docs/evidence/MAINT-2026-12-11-WARF/field-manifest.json','utf8'));
function resolve(v:any,path:any[]){for(const p of path)v=typeof p==='object'?v.find((x:any)=>p.id?x.id===p.id:x.refId===p.refId):v[p];return v;}
const restored=structuredClone(q);
for(const op of ops){assert.equal(op.id,id);assert.deepEqual(resolve(old,op.path),op.before);assert.deepEqual(resolve(q,op.path),op.after);const p=resolve(restored,op.path.slice(0,-1));const last=op.path.at(-1);if(typeof last==='object')p[p.findIndex((x:any)=>last.id?x.id===last.id:x.refId===last.refId)]=op.before;else p[last]=op.before;}
assert.deepEqual(restored,old,'bank diff equals patch paths');
assert.deepEqual(Object.keys(after),Object.keys(before));
assert.deepEqual(after.questions.map((q:Question)=>q.id),before.questions.map((q:Question)=>q.id));
assert.deepEqual(after.questions.filter((q:Question)=>q.id!==id),before.questions.filter((q:Question)=>q.id!==id));
const changed=execFileSync('git',['diff','--name-only',base,'--','banks'],{encoding:'utf8',maxBuffer:64*1024*1024}).trim().split('\n').filter(Boolean);assert.deepEqual(changed,[bank]);
const identity=(v:any,path=''):any[]=> v&&typeof v==='object'?[...(Array.isArray(v)?[[path,v.map(x=>x&&typeof x==='object'?x.id??x.key??x.refId??null:null)]]:[[path,Object.keys(v)]]),...Object.entries(v).flatMap(([k,x])=>identity(x,path+'/'+k))]:[];
const oldIds=old.caseStudy.stages.map((s:any)=>s.id),newIds=q.caseStudy.stages.map((s:any)=>s.id);
assert.deepEqual(newIds.filter((id:string)=>oldIds.includes(id)),oldIds);
assert.deepEqual(newIds.filter((id:string)=>!oldIds.includes(id)),['stage_3_0700']);
for(let i=0;i<old.caseStudy.stages.length;i++){
 const a=old.caseStudy.stages[i],b=q.caseStudy.stages.find((s:any)=>s.id===a.id);
 assert.deepEqual(identity(a),identity(b),'existing stage/exhibit ID and storage order unchanged');
 if(a.id!=='stage_3_1200')assert.deepEqual(a,b,'earlier stages byte-identical');
}
const oldWithout=structuredClone(old),newWithout=structuredClone(q);oldWithout.caseStudy.stages=[];newWithout.caseStudy.stages=[];
assert.deepEqual(identity(oldWithout),identity(newWithout),'all other IDs, object keys and array orders unchanged');
assert.deepEqual(q.caseStudy.stages[3].exhibits.map((e:any)=>e.id),['stage_3_0700_orders']);
for(const lang of ['en','zh']){const text=old.caseStudy.stages.at(-1).exhibits[0].content[lang].split('\n');assert.equal(q.caseStudy.stages[3].exhibits[0].content[lang],text[0]);assert.equal(q.caseStudy.stages[4].exhibits[0].content[lang],text[1]);}
const panels=(v:any):any[]=>v&&typeof v==='object'?Object.entries(v).flatMap(([k,x])=>k==='structuredMeasurements'?[x]:panels(x)):[];
assert.deepEqual(panels(old),panels(q));
const hashes=panels(q).map(x=>createHash('sha256').update(JSON.stringify(x)).digest('hex'));
const parts=q.caseStudy.questions;
const scores=parts.map((p:Question)=>({id:p.id,key:getCorrectAnswer(p),score:scoreQuestion(p,getCorrectAnswer(p))}));
for(const p of scores)assert.equal(p.score.earned,p.score.possible);
const parentScore=scoreQuestion(q,getCorrectAnswer(q));assert.equal(parentScore.earned,parentScore.possible);
for(let i=0;i<parts.length;i++)assert.deepEqual(getCorrectAnswer(old.caseStudy.questions[i]),getCorrectAnswer(parts[i]));
const result={base:execFileSync('git',['rev-parse',base],{encoding:'utf8'}).trim(),changedBanks:changed,onlyChangedParent:id,patchPaths:ops.length,unchangedOutside:true,objectKeysIdsAndStorageOrder:'existing IDs and order identical; adds stage_3_0700 and exhibit stage_3_0700_orders only',structuredPanels:{count:hashes.length,serializedBytesIdentical:true,sha256:hashes},fingerprints:{before:questionFingerprint(old),after:questionFingerprint(q)},gateMap:parts.map((p:any)=>({id:p.id,gate:p.answerableAfterStageId,visibleStages:q.caseStudy.stages.slice(0,q.caseStudy.stages.findIndex((s:any)=>s.id===p.answerableAfterStageId)+1).map((s:any)=>s.id)})),keys:'all unchanged',scores,parentScore};
console.log(JSON.stringify(result,null,2));
