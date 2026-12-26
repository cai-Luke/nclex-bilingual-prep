import sys,os,json
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w33/wt')
M=json.load(open('/mnt/project-files/clanker/fullbank-01/repairs/s23/S23-FIELD-MANIFEST-d3dbdb5.json'))
NOTE='s23 Q{q}, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) {s}: exact EN/ZH; key, IDs, order and scoring unchanged.'
g=Gen(); n=0
for f in M['fields']:
  if f['lane']!='L': continue
  p=f['jsonPath']; b=f['bank'].split('-')[0]
  if p[0]=='glossary':
    gl=load(b)[f['id']]['glossary']; i=[k for k,x in enumerate(gl) if x['termEn']==p[1]['termEn']]; assert len(i)==1; p=['glossary',i[0]]+p[2:]
  assert get(load(b)[f['id']],p)==f['before']
  g.full(b,f['id'],p,f['after'],NOTE.format(q=f['Q'],s=f['source'].replace('Astra S23 ',''))); n+=1
print('leaves',n)
for x in g.write('MAINT-2026-12-26-FB01-S23-TEXT','2026-12-26-fb01-s23-text','s23 bounded text lane L1 (Q5, Q50, Q12, Q45, Q16)','d3dbdb523dd982d030d1a980b02fea461fafb24a'): print(x)
