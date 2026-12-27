import sys,os,re,json
sys.path.insert(0,'/tmp/w20'); sys.path.insert(0,'/tmp/w35'); from lib import *; import ap
os.chdir('/tmp/w35/wt1')
FB='/mnt/project-files/clanker/fullbank-01'
S27=FB+'/triage/wave-24/review/ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md'
S26=FB+'/triage/wave-23/ASTRA-PRO-S26-INDEPENDENT-ADJUDICATION-2026-12-25.md'
S25=FB+'/repairs/s25/Project-Shrimp-S25-Independent-Adjudication-2462b2e.md'
S30M=FB+'/repairs/s30/S30-FIELD-MANIFEST-e4161aa.json'
g=Gen(); log=[]
def tp(t):
  t=t.strip().strip('`'); p=[]
  for part in t.split('.'):
    m=re.match(r'(\w+)(?:\[(.+)\])?$',part); p.append(m.group(1))
    if m.group(2):
      k='refId' if m.group(1)=='byChoice' else 'id'
      p.append({k:m.group(2)})
  return p
def setf(b,i,path,en,zh,note,zh_only=False,en_only=False):
  rec=load(b)[i]; cur=get(rec,path)
  for k,v in (('zh',zh),) if zh_only else (('en',en),) if en_only else (('en',en),('zh',zh)):
    if cur[k]!=v: g.full(b,i,path+[k],v,note); log.append((i,'.'.join(str(x if not isinstance(x,dict) else list(x.values())[0]) for x in path+[k])))
def setraw(b,i,path,v,note):
  if get(load(b)[i],path)!=v: g.full(b,i,path,v,note); log.append((i,'.'.join(str(x if not isinstance(x,dict) else list(x.values())[0]) for x in path)))
# --- s27 tables
N27='{q}, Astra Pro S27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md) {opt}; owner disposition approved by Luke 2026-12-26 ({cm}). Exact EN/ZH.'
for Q,i,b,mk,cm,skip in [('Q15','gen_hpm_batch2_3','gemini','Option A','held-item #1','') ,('Q42','gemini_c7_08','gemini','Proposed','held-item #2',''),('Q48','gemini_b5_10','gemini','Proposed','held-item #10','')]:
  for f,en,zh in ap.block(S27,Q,mk):
    setf(b,i,tp(f),en,zh,N27.format(q='s27 '+Q,opt=mk,cm=cm))
# --- s30 lane O
M=json.load(open(S30M)); BK={'gemini-canonical':'gemini','gpt-canonical':'gpt'}
N30='s30 Q{q}, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) owner lane O, via S30-FIELD-MANIFEST-e4161aa.json; approved by Luke 2026-12-26 (held-items #3–#5). Exact EN/ZH.'
for f in M['fields']:
  if f['lane']!='O': continue
  b=BK[f['bank']]; rec=load(b)[f['id']]; zo='ZH only' in f['note']
  m=re.match(r'glossary\[(.+)\]\.(termZh|defZh)$',f['path'])
  if m:
    gi=[k for k,x in enumerate(rec['glossary']) if x['termEn'].lower()==m.group(1).lower()]; assert len(gi)==1
    setraw(b,f['id'],['glossary',gi[0],m.group(2)],f['zh'],N30.format(q=f['q'])); continue
  p=tp(f['path']); assert get(rec,p)==f['cur'],(f['id'],f['path'])
  setf(b,f['id'],p,f['en'],f['zh'],N30.format(q=f['q']),zh_only=zo)
# --- s25 K2 Q38 gemini_c3_02 and K3 Q47 thoracentesis
L=open(S25).read().split('\n')
def ftable(start_pat,stop_pat):
  on=False; rows=[]
  for l in L:
    if start_pat in l: on=True; continue
    if on and stop_pat in l: break
    if on and l.startswith('| ') and not l.startswith('| Field') and not l.startswith('|---') and not l.startswith('| ---'):
      c=[x.strip() for x in l.split('|')[1:-1]]
      if len(c)==3 and re.match(r'^[a-zA-Z]',c[0]) and ('[' in c[0] or c[0] in('stem','rationale.correct','testTakingStrategy')): rows.append(c)
  return rows
N25='s25 {q}, Astra Pro S25 independent adjudication (Project-Shrimp-S25-Independent-Adjudication-2462b2e.md, sha 4083bc91…) {k}; approved by Luke 2026-12-26 ({cm}). Exact EN/ZH.'
def f25(c):
  c=c.replace('byChoice[','rationale.byChoice[') if c.startswith('byChoice') else c
  return c
k2=ftable('**Exact replacement package','### K3'); assert len(k2)==17,len(k2)
rec=load('gemini')['gemini_c3_02']
for f,en,zh in k2:
  note=N25.format(q='Q38',k='K2 exact replacement package',cm='held-item #6')
  m=re.match(r'glossary\[(.+)\]\.(termZh|defZh)$',f)
  if m:
    gi=[k for k,x in enumerate(rec['glossary']) if x['termEn']==m.group(1)]; assert len(gi)==1,f
    setraw('gemini','gemini_c3_02',['glossary',gi[0],m.group(2)],zh,note); continue
  setf('gemini','gemini_c3_02',tp(f25(f)),en,zh,note)
k3=ftable('**Prefer (a)','The existing Pneumothorax'); assert len(k3)==5,k3
T='gpt_gap_jun12_fib_thoracentesis_assessment_01'; n3=N25.format(q='Q47',k='K3 option (a), one blank',cm='held-item #7')
for f,en,zh in k3:
  if f=='blanks[b1].prompt': setf('gpt',T,['blanks',{'id':'b1'},'prompt'],en,zh,n3)
  else: setf('gpt',T,tp(f25(f)),en,zh,n3)
rec=load('gpt')[T]
nb=[json.loads(json.dumps(x)) for x in rec['blanks'] if x['id']!='b2']; pr=[r for r in k3 if r[0]=='blanks[b1].prompt'][0]; nb[0]['prompt']={'en':pr[1],'zh':pr[2]}
g.ops['gpt']=[o for o in g.ops['gpt'] if not (o['id']==T and o['path'][0]=='blanks')]; log[:]=[x for x in log if not (x[0]==T and x[1].startswith('blanks'))]
setraw('gpt',T,['blanks'],nb,n3+' Sets blanks[b1].prompt and removes blanks[b2] (max 2 -> 1); b1 ID and acceptable strings unchanged.')
# byChoice: remove b2 entry, keep updated b1
bc=[dict(x) for x in rec['rationale']['byChoice'] if x['refId']!='b2']
b1=[x for x in bc if x['refId']=='b1'][0]; row=[r for r in k3 if r[0]=='byChoice[b1]'][0]; b1['en'],b1['zh']=row[1],row[2]
log[:]=[x for x in log if not (x[0]==T and x[1].startswith('rationale.byChoice.b1'))]
g.ops['gpt']=[o for o in g.ops['gpt'] if not (o['id']==T and o['path'][:3]==['rationale','byChoice',{'refId':'b1'}])]
setraw('gpt',T,['rationale','byChoice'],bc,n3+' Removes rationale.byChoice[b2].')
# --- s26 R4 gemini_d7_06 and R5 OCD (prose; lines located by exact prefixes)
S=open(S26).read().split('\n')
def q(prefix,after=0):
  c=[l for l in S[after:] if l.startswith(prefix)]; return c[0][len(prefix):].strip()
r4=S.index('## R4 — Q27 • Neutropenic food safety'); r5=S.index('## R5 — Q18 • OCD interventions')
n4='s26 Q27, Astra Pro S26 independent adjudication (ASTRA-PRO-S26-INDEPENDENT-ADJUDICATION-2026-12-25.md) R4 recommended key-preserving redesign; approved by Luke 2026-12-27 (held-item #11). Exact EN/ZH.'
D='gemini_d7_06'
setf('gemini',D,['stem'],q('> **Stem EN** — ',r4),q('> **ZH** — ',r4),n4)
m=re.search(r'change `A` to \*\*(.+?) / (.+?)\*\*',S[r4+27] if False else '\n'.join(S[r4:r5])); setf('gemini',D,['options',{'id':'A'}],m.group(1),m.group(2),n4)
blk=S[r4:r5]
def after_line(marker):
  k=[j for j,l in enumerate(blk) if l.startswith(marker)][0]; en=[l for l in blk[k:] if l.startswith('> EN — ')][0][7:].strip(); zh=[l for l in blk[k:] if l.startswith('> ZH — ')][0][7:].strip(); return en,zh
en,zh=after_line('Replace `D` itself'); setf('gemini',D,['options',{'id':'D'}],en,zh,n4)
en,zh=after_line('Replace `D` feedback'); setf('gemini',D,['rationale','byChoice',{'refId':'D'}],en,zh,n4)
en,zh=after_line('Replace `C` feedback'); setf('gemini',D,['rationale','byChoice',{'refId':'C'}],en,zh,n4)
# OCD
O='gemini_jun05_a_sata_ocd_interventions_43'; blk=S[r5:S.index('## R6 — Q14 • Capnography')]
n5='s26 Q18, Astra Pro S26 independent adjudication R5 recommended bounded replacement set; approved by Luke 2026-12-27 (held-item #12). Exact EN/ZH'
tab={}
for l in blk:
  m=re.match(r'^\| (Stem|`A`|`B`|`D`) \| (.*) \| (.*) \|$',l)
  if m: tab[m.group(1).strip('`')]=(m.group(2),m.group(3))
assert set(tab)=={'Stem','A','B','D'}
setf('gemini',O,['stem'],None,tab['Stem'][1],n5+'.',zh_only=True)
setf('gemini',O,['options',{'id':'A'}],None,tab['A'][1],n5+'.',zh_only=True)
for k in 'BD': setf('gemini',O,['options',{'id':k}],tab[k][0],tab[k][1],n5+'.')
k=[j for j,l in enumerate(blk) if l=='**Rationale**'][0]
ren=[l for l in blk[k:] if l.startswith('> EN — ')][0][7:].strip(); rzh=[l for l in blk[k:] if l.startswith('> ZH — ')][0][7:].strip()
ADD_EN=' Not forcing an early stop is different from encouraging the ritual: early in treatment the nurse tolerates it while assessment and the agreed plan are established, without reinforcing it.'
ADD_ZH='治疗初期不强制中止仪式行为并不等于鼓励这种行为：在完成评估和共同制定计划的过程中，护士容许其进行，但不予强化。'
setf('gemini',O,['rationale','correct'],ren+ADD_EN,rzh+ADD_ZH,n5+', plus one added sentence (new wording, Luke 2026-12-27; needs reviewer confirmation).')
for l in blk:
  m=re.match(r'^- `([ABDE])` — (.*) / (.*)$',l)
  if m: setf('gemini',O,['rationale','byChoice',{'refId':m.group(1)}],m.group(2).strip(),m.group(3).strip(),n5+'.')
k=[j for j,l in enumerate(blk) if l=='**Strategy**'][0]
setf('gemini',O,['testTakingStrategy'],[l for l in blk[k:] if l.startswith('> EN — ')][0][7:].strip(),[l for l in blk[k:] if l.startswith('> ZH — ')][0][7:].strip(),n5+'.')
# --- s32 Q41 gap_50_ppt_08: state the elapsed time (new wording, Luke 2026-12-27 held-item #18)
P='gap_50_ppt_08'; rec=load('gemini')[P]
assert rec['stem']['en']=='A client is prescribed a drug with a half-life of 6 hours. The client takes a single dose of 400 mg.'
setf('gemini',P,['stem'],'A client is prescribed a drug with a half-life of 6 hours. The client takes a single dose of 400 mg. Assume first-order elimination and consider the amount remaining 24 hours after the dose.','患者被开具了半衰期为 6 小时的药物。患者服用单次剂量 400 毫克。假设药物按一级动力学消除，请考虑服药 24 小时后体内的剩余量。','s32 Q41 (skipped, missing elapsed time), owner disposition: state 24 hours after the dose; key 6.25% / 25 mg unchanged. New wording (Luke 2026-12-27 held-item #18); needs reviewer confirmation.')
setf('gemini',P,['clozeStem'],'At 24 hours after the dose, the nurse should expect that {{1}} of the drug remains in the client\'s body, which corresponds to {{2}}.','服药 24 小时后，护士应预期患者体内残留该药物的 {{1}}，这对应于 {{2}}。','s32 Q41 owner disposition: name the 24-hour timepoint in the cloze sentence. New wording; needs reviewer confirmation.')
from collections import Counter
print(Counter(i for i,_ in log)); print('leaves',len(log))
json.dump(log,open('/tmp/w35/log1.json','w'))
for x in g.write('MAINT-2026-12-27-FB01-HELD-SAFETY','2026-12-27-fb01-held-safety','held-item owner dispositions, batch 1 (safety, Astra wording)','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
