import re,json,sys
sys.path.insert(0,'/tmp/w20'); from lib import *
F='/mnt/project-files/clanker/fullbank-01/triage/wave-24/review/ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md'
L=open(F).read().split('\n')
cards={};q=None;inprop=False
for l in L:
  m=re.match(r'### (Q\d+) · (\w+)',l)
  if m: q=m.group(1); cards[q]={'rows':[],'id':None}; inprop=False; continue
  if q and cards[q]['id'] is None:
    m=re.match(r'\[`([^`]+)`\]\(https://github.com/[^)]*/banks/(\w+)-canonical',l)
    if m: cards[q]['id']=m.group(1); cards[q]['bank']=m.group(2)
  if l.startswith('**Proposed'): inprop=True; continue
  if inprop and l.startswith('| `'):
    assert '\\|' not in l
    c=[x.strip() for x in l.split('|')[1:-1]]; assert len(c)==3,l
    cards[q]['rows'].append(c)
  elif inprop and l.startswith('**') or (inprop and l.startswith('| Keyed')): inprop=False
def tpath(t):
  zo=t.endswith('· ZH only'); t=t.replace('· ZH only','').strip().strip('`')
  sub=None
  m=re.match(r'glossary\[(.+)\]\.(termZh|defZh)$',t)
  if m: return ['glossary',{'termEn':m.group(1)}],m.group(2),zo
  p=[]
  for part in t.split('.'):
    m=re.match(r'(\w+)(?:\[(.+)\])?$',part); p.append(m.group(1))
    if m.group(2):
      k='refId' if m.group(1)=='byChoice' else ('termEn' if m.group(1)=='glossary' else 'id')
      p.append({k:m.group(2)})
  return p,None,zo
def build(g,Q,note,only=None):
  c=cards[Q]; b=c['bank']; rec=load(b)[c['id']]; n=0
  for t,en,zh in c['rows']:
    if only and t.strip('`').split('`')[0] not in only: continue
    p,gf,zo=tpath(t)
    if gf:
      gi=[i for i,x in enumerate(rec['glossary']) if x['termEn']==p[1]['termEn']]; assert len(gi)==1; p=['glossary',gi[0]]
      cur=get(rec,p)
      assert cur['termEn']==en or True
      if cur[gf]!=zh: g.full(b,c['id'],p+[gf],zh,note); n+=1
      continue
    cur=get(rec,p)
    if zo: assert cur['en'].strip()==en.strip(),(Q,t,cur['en'],en)
    for k,v in (('zh',zh),) if zo else (('en',en),('zh',zh)):
      if cur[k]!=v: g.full(b,c['id'],p+[k],v,note); n+=1
  return n
