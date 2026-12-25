import sys,json,subprocess,os
lane=sys.argv[1]; W=f'/tmp/w30/wt-{lane}'; BASE='e4161aa1f53e1b941f1b6d40e34176ca25047b7d'
M=json.load(open('/mnt/project-files/clanker/fullbank-01/repairs/s30/S30-FIELD-MANIFEST-e4161aa.json'))
want={'a':{'A'},'bc':{'B','C'}}[lane]
def leaves(a,b,p=()):
  if isinstance(a,dict) and isinstance(b,dict):
    for k in sorted(set(a)|set(b)): yield from leaves(a.get(k),b.get(k),p+(k,))
  elif isinstance(a,list) and isinstance(b,list) and len(a)==len(b):
    for i,(x,y) in enumerate(zip(a,b)): yield from leaves(x,y,p+(i,))
  elif a!=b: yield p,a,b
ok=True; recs=set(); n=0; out=[]
KEYP=('correct',)
for f in sorted(os.listdir(W+'/banks')):
  if not f.endswith('-canonical.json'): continue
  old=json.loads(subprocess.run(['git','-C',W,'show',f'{BASE}:banks/{f}'],capture_output=True,text=True).stdout)['questions']
  new=json.load(open(f'{W}/banks/{f}'))['questions']
  if [q['id'] for q in old]!=[q['id'] for q in new]: print('ID ORDER CHANGE',f); ok=False
  for a,b in zip(old,new):
    if a==b: continue
    recs.add(b['id'])
    for p,x,y in leaves(a,b):
      n+=1; out.append((f,b['id'],p,x,y))
      if p[-1] not in ('en','zh','defZh','termZh'): print('NON-TEXT LEAF',b['id'],p); ok=False
      if 'correct' in p[:-1] and p[0]!='rationale': print('KEY TOUCH',b['id'],p); ok=False
      if p[0] in ('topic','category','difficulty'): ok=False
exp={f['id'] for f in M['fields'] if f['lane'] in want}
print('records changed',len(recs),'expected',len(exp),'match',recs==exp,'leaves',n)
ok=ok and recs==exp
json.dump([dict(bank=f,id=i,path=list(p),before=x,after=y) for f,i,p,x,y in out],open(f'/tmp/w30/delta-{lane}.json','w'),ensure_ascii=False,indent=1)
print('DELTA', 'PASS' if ok else 'FAIL')
