import sys,os,re,json
sys.path.insert(0,'/tmp/w20'); sys.path.insert(0,'/tmp/w35'); from lib import *; import ap
os.chdir('/tmp/w35/wt11')
FB='/mnt/project-files/clanker/fullbank-01'
S27=FB+'/triage/wave-24/review/ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md'
g=Gen(); log=[]
def tp(t):
  t=t.strip().strip('`').split(' ')[0]; p=[]
  for part in t.split('.'):
    m=re.match(r'(\w+)(?:\[(.+)\])?$',part); p.append(m.group(1))
    if m.group(2): p.append({('refId' if m.group(1)=='byChoice' else 'id'):m.group(2)})
  return p
def setf(b,i,path,en,zh,note):
  cur=get(load(b)[i],path)
  if isinstance(cur,str): raise SystemExit(('string field',i,path))
  for k,v in (('en',en),('zh',zh)):
    if v is not None and cur[k]!=v: g.full(b,i,path+[k],v,note); log.append((i,'.'.join(str(x if not isinstance(x,dict) else list(x.values())[0]) for x in path+[k])))
    elif v is not None: print('already',i,path,k)
N='s27 {q}, Astra Pro S27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md) P2 REPAIR card, {m}; owner disposition: docket v4 S8 batched under Luke\'s held-item #16 cue rule, approved 2026-12-27. Exact EN/ZH.'
for Q,i,marker in [('Q13','gpt_balance5_2026_07_16_hl_intrapartum_fetal_monitoring_18','Proposed complete'),
  ('Q16','gpt_2026_07_03_1344_t1_05','Proposed fields if the timing cue is removed'),
  ('Q19','gpt_balance3_2026_07_16_hl_conflict_resolution_07','Proposed complete'),
  ('Q22','gpt_canonical_fib_fundal_height_100','Proposed complete'),
  ('Q33','gpt_format15_meningococcemia_cues_highlight','Proposed complete'),
  ('Q50','gpt_format11c_microcytic_anemia_localization','Proposed complete')]:
  rows=ap.block(S27,Q,marker); assert rows,(Q,marker)
  for f,en,zh in rows:
    path=tp(f); zhonly='ZH only' in f
    setf('gpt',i,path,None if zhonly else en,zh,N.format(q=Q,m=('"'+marker+'"')))
from collections import Counter
print(Counter(i for i,_ in log)); print('leaves',len(log))
for x in g.write('MAINT-2026-12-27-FB01-CUE-S27','2026-12-27-fb01-cue-s27','s27 P2 cue repairs (Astra; docket S8 under #16)','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
