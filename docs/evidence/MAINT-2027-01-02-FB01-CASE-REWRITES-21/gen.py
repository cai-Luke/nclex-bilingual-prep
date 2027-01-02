import sys,json,copy,runpy,os,subprocess
sys.path.insert(0,'/home/user/w')
import dsl
for m in ('ea','eb','ec','ed','ee','ef'): runpy.run_path(f'/home/user/w/{m}.py')
REPO='/home/user/nclex-bilingual-prep'
BN={'H':'hard-cases','G':'gpt','C':'claude','M':'gemini'}
orig={k:{x['id']:x for x in json.loads(subprocess.run(['git','-C',REPO,'show',f'origin/main:banks/{BN[k]}-canonical.json'],capture_output=True,text=True,check=True).stdout)['questions']} for k in 'HGC'}
def ser(v): return json.dumps(v,ensure_ascii=False)
out={k:[] for k in 'HGC'}; skipped=0; log=[]
for n,key,path,en,zh in dsl.OPS:
    assert zh is not None,'RAW unsupported here'
    b,i=dsl.IDS[n].split(); cur=dsl.at(orig[b][i],path)
    new=copy.deepcopy(cur); new['en']=en; new['zh']=zh
    if new==cur: skipped+=1; print('noop',n,key); continue
    note='Independent reviewer wording (Project-Shrimp-Case-Review-e5fc810.md, A10/X5), applied exactly.' if key.startswith('ASTRA') else 'Held case rewrite (FB01 case give-aways). Text only: keys, points, IDs, types, gates and pictures unchanged.'
    out[b].append(f'  setValue({{\n    id: {ser(i)},\n    path: {ser(path)},\n    before: {ser(cur)},\n    after: {ser(new)},\n    note: {ser(note)},\n  }}),\n')
    log.append(dict(case=i,key=key,path=path,before={'en':cur['en'],'zh':cur['zh']},after={'en':en,'zh':zh}))
base=subprocess.run(['git','-C',REPO,'rev-parse','origin/main'],capture_output=True,text=True).stdout.strip()
for b,l in out.items():
    open(f'{REPO}/scripts/patches/2027-01-02-fb01-case-rewrites-21-{BN[b]}.ts','w').write(f'// MAINT-2027-01-02-FB01-CASE-REWRITES-21 · 21 held case studies, text rewrite ({BN[b]}-canonical)\n// Preconditions from {base}\nimport {{ runPatch, setValue }} from "../patch-raw";\n\nrunPatch([\n'+''.join(l)+']);\n')
    print(b,len(l))
json.dump(log,open('/home/user/w/ops.json','w'),ensure_ascii=False,indent=1)
