"""Scope check: python3 delta.py <repo> <base>. Every changed leaf must be an en/zh string in one of the 21 cases."""
import json,subprocess,sys,collections,re
W,BASE=sys.argv[1],sys.argv[2]
def leaves(a,b,p=()):
  if isinstance(a,dict) and isinstance(b,dict):
    for k in sorted(set(a)|set(b)): yield from leaves(a.get(k),b.get(k),p+(k,))
  elif isinstance(a,list) and isinstance(b,list) and len(a)==len(b):
    for i,(x,y) in enumerate(zip(a,b)): yield from leaves(x,y,p+(i,))
  elif a!=b: yield p,a,b
bad=[];c=collections.Counter();tot=0
for n in ('hard-cases','gpt','claude','gemini'):
  f=f'banks/{n}-canonical.json'
  old=json.loads(subprocess.run(['git','-C',W,'show',f'{BASE}:{f}'],capture_output=True,text=True,check=True).stdout); new=json.load(open(f'{W}/{f}'))
  for k in set(old)|set(new):
    if k!='questions' and old.get(k)!=new.get(k): bad.append((n,'envelope',k))
  if [q['id'] for q in old['questions']]!=[q['id'] for q in new['questions']]: bad.append((n,'order'))
  for a,b in zip(old['questions'],new['questions']):
    for p,x,y in leaves(a,b):
      tot+=1;c[a['id']]+=1
      if p[-1] not in('en','zh') or not isinstance(x,str) or not isinstance(y,str) or not y.strip(): bad.append((a['id'],p))
      if p[-1]=='zh' and '"' in y and '"' not in x: bad.append((a['id'],p,'ascii quote in zh'))
      if re.search('[\ufffd]',y): bad.append((a['id'],p,'U+FFFD'))
print('records changed',len(c),'| leaves changed',tot)
for k,v in sorted(c.items()): print(' ',k,v)
print('anything other than en/zh text (keys, points, IDs, types, gates, visuals, order, envelope):',bad or 'none')
sys.exit(bool(bad))
