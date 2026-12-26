import sys,os,re,json
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w30/wt-s25')
M=json.load(open('/mnt/project-files/clanker/fullbank-01/repairs/s25/S25-FIELD-MANIFEST-2462b2e.json'))
INC=lambda f: (not f['optional']) or (f['Q']==14 and f['path']=='stem')
NOTE='s25 Q{q}, Astra Pro S25 independent adjudication (Project-Shrimp-S25-Independent-Adjudication-2462b2e.md, sha 4083bc91…) {s}: exact EN/ZH; key, IDs, order and scoring unchanged.'
def tpath(t):
  p=[]
  for part in t.split('.'):
    m=re.match(r'(\w+)(?:\[(\w+)\])?(?:\((\w+)\))?$',part); p.append(m.group(1))
    if m.group(2):
      if m.group(1)=='glossary': p.append(int(m.group(2)))
      else: p.append({('refId' if m.group(1)=='byChoice' else 'id'):m.group(2)})
  return p
g=Gen(); n=0
for f in M['fields']:
  if not INC(f): continue
  b='gemini'; assert f['id'] in load(b)
  p=tpath(f['path'])
  if p[-1] not in ('termZh','defZh'): p=p+[f['lang']]
  if p[0]=='glossary': assert load(b)[f['id']]['glossary'][p[1]]['termEn']=='NPO'
  assert get(load(b)[f['id']],p)==f['before'],(f['Q'],p)
  g.full(b,f['id'],p,f['after'],NOTE.format(q=f['Q'],s=f['source'])); n+=1
print('leaves',n)
for x in g.write('MAINT-2026-12-26-FB01-S25-TEXT','2026-12-26-fb01-s25-text','s25 bounded text lane L1 (Q29, Q33, Q14, Q37)','2462b2ea2601f15fb3c897b4f1b47528b27e0338'): print(x)
