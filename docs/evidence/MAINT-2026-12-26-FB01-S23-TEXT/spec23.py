import json,sys
sys.path.insert(0,'/tmp/w20'); import lib, os
os.chdir('/tmp/w33/wt')
D=json.load(open(f'docs/evidence/MAINT-2026-12-26-FB01-S23-TEXT/field-delta.json')); out=[]; seen={}
for x in D: seen.setdefault((x['bank'].split('-')[0],x['id']),[]).append(x)
def snip(s):
  s=s.strip(); 
  for sep in ('\n','{{'):
    s=s.split(sep)[0]
  return s[:28]
for (b,i),xs in seen.items():
  q=lib.load(b)[i]; t=q['itemType']
  if t in('multiple_choice','select_all'): mode='key'; ans=[ [o['en'] for o in q['options'] if o['id']==c][0] for c in q['correct']]
  elif t=='highlight': mode='seg'; ans=[[s['en'] for s in q['highlight']['segments'] if s['id']==c][0] for c in q['highlight']['correct']]
  elif t=='dropdown_cloze': mode='sel'; ans=[[o['en'] for o in d['options'] if o['id']==d['correct']][0] for d in q['dropdowns']]
  elif t=='matrix':
    mode='matrix'; R={r['id']:r['en'] for r in q['matrix']['rows']}; C={c['id']:c['en'] for c in q['matrix']['columns']}
    ans=[f"{R[c['rowId']]} — {C[cc]}" for c in q['correct'] for cc in c['columnIds']]
  elif t=='bowtie':
    mode='bowtie'; bt=q['bowtie']; T=lambda z,ids:[[k['en'] for k in bt[z]['tokens'] if k['id']==j][0] for j in ids]
    ans=T('condition',[bt['condition']['correct']])+T('actions',bt['actions']['correct'])+T('parameters',bt['parameters']['correct'])
  elif t=='ordered_response': mode='order'; ans=[]
  else: mode='none'; ans=[]
  exp=[snip(x['after']) for x in xs if x['path'][0]!='glossary' and isinstance(x['after'],str)]
  out.append(dict(qid=i,mode=mode,ans=ans,expect=exp))
json.dump(out,open(f'docs/evidence/MAINT-2026-12-26-FB01-S23-TEXT/rc33-spec.json','w'),ensure_ascii=False,indent=1); print(len(out))
