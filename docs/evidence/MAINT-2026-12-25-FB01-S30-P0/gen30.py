import sys,os,re,json
sys.path.insert(0,'/tmp/w20'); from lib import *
lane=sys.argv[1]; os.chdir(f'/tmp/w30/wt-{lane}')
M=json.load(open('/mnt/project-files/clanker/fullbank-01/repairs/s30/S30-FIELD-MANIFEST-e4161aa.json'))
want={'a':{'A'},'bc':{'B','C'}}[lane]
BANK={'gemini-canonical':'gemini','gpt-canonical':'gpt','vitals-canonical':'vitals','visual-canonical':'visual','mar-canonical':'mar','claude-canonical':'claude'}
NOTE='s30 Q{q}, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) {v}: exact EN/ZH; key, IDs and order unchanged.'
def tpath(t):
  p=[]
  for part in t.split('.'):
    m=re.match(r'(\w+)(?:\[(.+)\])?$',part); p.append(m.group(1))
    if m.group(2): p.append({('refId' if m.group(1)=='byChoice' else 'id'):m.group(2)})
  return p
g=Gen(); cnt={}; leaves=0
for f in M['fields']:
  if f['lane'] not in want: continue
  b=BANK[f['bank']]; rec=load(b)[f['id']]; note=NOTE.format(q=f['q'],v=f['verdict']); zo='ZH only' in f['note']
  m=re.match(r'glossary\[(.+)\]\.(termZh|defZh)$',f['path'])
  if m:
    gi=[i for i,x in enumerate(rec['glossary']) if x['termEn'].lower()==m.group(1).lower()]; assert len(gi)==1
    p=['glossary',gi[0],m.group(2)]
    if get(rec,p)!=f['zh']: g.full(b,f['id'],p,f['zh'],note); leaves+=1; cnt[f['q']]=cnt.get(f['q'],0)+1
    continue
  p=tpath(f['path']); cur=get(rec,p)
  assert cur==f['cur'],(f['q'],f['path'])
  if zo: assert cur['en'].strip()==f['en'].strip()
  for k in (('zh',) if zo else ('en','zh')):
    v=f[k]
    if cur[k]!=v: g.full(b,f['id'],p+[k],v,note); leaves+=1; cnt[f['q']]=cnt.get(f['q'],0)+1
    else: print('unchanged leaf',f['q'],f['path'],k)
print(dict(sorted(cnt.items())),'leaves',leaves)
L={'a':'MAINT-2026-12-25-FB01-S30-P0','bc':'MAINT-2026-12-25-FB01-S30-TEXT'}[lane]
for x in g.write(L,f'2026-12-25-fb01-s30-{ {"a":"p0","bc":"text"}[lane]}',{'a':'s30 P0 clinical (lane A)','bc':'s30 P1/safety and language (lanes B+C)'}[lane],'e4161aa1f53e1b941f1b6d40e34176ca25047b7d'): print(x)
