import re,json,sys
W=sys.argv[1] if len(sys.argv)>1 else '/tmp/w80/cg'
B={'H':'hard-cases','G':'gpt','M':'gemini','C':'claude'}
ops=[o for o in json.load(open('/home/user/cgr/s/ops.json')) if o['draft']]
banks={k:json.load(open(f'{W}/banks/{v}-canonical.json'))['questions'] for k,v in B.items()}
def segs(p): 
  r=[]
  for part in p.split('.'):
    m=re.match(r'(\w+)((?:\[\d+\])*)$',part); r.append(m.group(1)); r+= [int(x) for x in re.findall(r'\[(\d+)\]',m.group(2))]
  return r
def norm(s): return re.sub(r'\s+',' ',s.replace('↵',' ').replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"')).strip()
def pinmatch(pin,val):
  parts=[x.strip() for x in pin.split('…')]
  v=norm(val); pos=0
  for x in parts:
    x=norm(x)
    if not x: continue
    i=v.find(x,pos)
    if i<0: return False
    pos=i+len(x)
  return True
bad=0;seen={}
for o in ops:
  q=banks[o['bank']][o['idx']]; assert q['id']==o['case'],o
  cur=q; 
  for s in segs(o['path']): cur=cur[s]
  o['segs']=segs(o['path'])
  key=(o['case'],o['path']); 
  if key in seen: print('DUP',o['code'],seen[key],key)
  seen[key]=o['code']
  assert set(o['new'])=={'en','zh'},o['new']
  if not (isinstance(cur,dict) and 'en' in cur and 'zh' in cur): print('NOT EN/ZH',o['code'],o['path'],type(cur)); bad+=1; continue
  if o['sel']:
    sid=cur.get('id',cur.get('refId'))
    if sid!=o['sel']: print('SEL MISMATCH',o['code'],o['path'],o['sel'],sid); bad+=1
  # pin: "en / zh" ; split at ' / ' where zh begins
  both=cur['en']+' / '+cur['zh']
  if not pinmatch(o['pin'],both):
    print('PIN MISMATCH',o['code'],o['path']); print('  pin:',o['pin'][:300]); print('  cur:',both[:300]); bad+=1
  if cur['en']==o['new']['en'] and cur['zh']==o['new']['zh']: print('NOOP',o['code'],o['path'])
print('bad',bad,'ops',len(ops))
json.dump(ops,open('/home/user/cgr/s/ops-resolved.json','w'),ensure_ascii=False,indent=1)
