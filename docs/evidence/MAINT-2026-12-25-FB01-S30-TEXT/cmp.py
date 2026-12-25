import sys,json,re
sys.path.insert(0,'/tmp/w20'); import lib
lane=sys.argv[1]; import os; os.chdir(f'/tmp/w30/wt-{lane}')
M=json.load(open('/mnt/project-files/clanker/fullbank-01/repairs/s30/S30-FIELD-MANIFEST-e4161aa.json'))
want={'a':{'A'},'bc':{'B','C'}}[lane]; bad=0;n=0
for f in M['fields']:
  if f['lane'] not in want: continue
  b=f['bank'].split('-')[0]; rec=lib.load(b)[f['id']]; n+=1
  m=re.match(r'glossary\[(.+)\]\.(termZh|defZh)$',f['path'])
  if m:
    g=[x for x in rec['glossary'] if x['termEn'].lower()==m.group(1).lower()][0]
    if g[m.group(2)]!=f['zh']: bad+=1; print('BAD',f['q'],f['path'])
    continue
  p=[]
  for part in f['path'].split('.'):
    mm=re.match(r'(\w+)(?:\[(.+)\])?$',part); p.append(mm.group(1))
    if mm.group(2): p.append({('refId' if mm.group(1)=='byChoice' else 'id'):mm.group(2)})
  cur=lib.get(rec,p)
  if cur['zh']!=f['zh'] or cur['en']!=(f['cur']['en'] if 'ZH only' in f['note'] else f['en']): bad+=1; print('BAD',f['q'],f['path'])
print(lane,'manifest rows',n,'mismatch',bad)
