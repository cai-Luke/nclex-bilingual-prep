import json,subprocess,os,collections,sys
W,E=sys.argv[1],sys.argv[2]; BASE='dec70ef94b18f5476906d748c10d38c18931ae64'
def leaves(a,b,p=()):
  if isinstance(a,dict) and isinstance(b,dict):
    for k in sorted(set(a)|set(b)): yield from leaves(a.get(k),b.get(k),p+(k,))
  elif isinstance(a,list) and isinstance(b,list) and len(a)==len(b):
    for i,(x,y) in enumerate(zip(a,b)): yield from leaves(x,y,p+(i,))
  elif a!=b: yield p,a,b
KEYS=('correct','matrix','dropdowns','bowtie','blanks','highlight','itemType')
got=[];order=True;keys={}
for f in sorted(os.listdir(W+'/banks')):
  if not f.endswith('-canonical.json'): continue
  old=json.loads(subprocess.run(['git','-C',W,'show',f'{BASE}:banks/{f}'],capture_output=True,text=True).stdout)['questions']
  new=json.load(open(f'{W}/banks/{f}'))['questions']
  if [q['id'] for q in old]!=[q['id'] for q in new]: order=False
  for a,b in zip(old,new):
    if a==b: continue
    for p,x,y in leaves(a,b):
      got.append({'bank':f,'id':a['id'],'path':list(p),'before':x,'after':y})
      if p[0] in KEYS and (p[-1] in ('correct','acceptable','id','itemType') or p[0] in ('correct','itemType')): keys.setdefault(a['id'],set()).add('.'.join(map(str,p)))
json.dump(got,open(f'{W}/{E}/field-delta.json','w'),ensure_ascii=False,indent=1)
c=collections.Counter(g['id'] for g in got)
print('records changed',len(c)); [print(' ',k,v) for k,v in c.items()]
print('leaves',len(got)); print('ID order unchanged in every bank:',order)
print('key / answer-ID / type leaves changed:',{k:sorted(v) for k,v in keys.items()} or 'none')
# r2: arrays whose length changed are compared whole (one leaf); list them so resized rows/columns/options are visible.
rs={}
for g in got:
  if isinstance(g['before'],list) and isinstance(g['after'],list) and len(g['before'])!=len(g['after']): rs.setdefault(g['id'],[]).append(f"{'.'.join(map(str,g['path']))} {len(g['before'])}->{len(g['after'])}")
print('resized arrays (compared whole):',rs or 'none')
