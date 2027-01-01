import re,json,sys
t=open('/home/user/cgr/review.md').read()
secs=re.split(r'\n(?=### )',t)
DRAFT="A1 A2 A3 A3b X1 A4 C2 X2 A5 A9 X4 A13 A16 A19 B3 X7 P1 P5 S1 S2 S4 C1".split()
out=[]
for s in secs:
  m=re.match(r'### (\w+) · ([A-Z ]+) · ',s)
  if not m: continue
  code,verdict=m.group(1),m.group(2).strip()
  loc=re.search(r'`([HGMC])\[(\d+)\]` · `([^`]+)`',s)
  for r in re.finditer(r'\*\*Replace\*\* · `([^`]+)`(?: · `([^`]+)`)?\n\n> \*\*Pin\*\* · (.*?)\n\n```json\n(.*?)\n```',s,re.S):
    out.append(dict(code=code,verdict=verdict,bank=loc.group(1),idx=int(loc.group(2)),case=loc.group(3),path=r.group(1),sel=r.group(2),pin=r.group(3),new=json.loads(r.group(4)),draft=code in DRAFT))
json.dump(out,open('/home/user/cgr/s/ops.json','w'),ensure_ascii=False,indent=1)
from collections import Counter
print(len(out),Counter(o['draft'] for o in out))
print(Counter(o['code'] for o in out if o['draft']))
print(sorted({o['verdict'] for o in out if o['draft']}), [o['code'] for o in out if o['draft'] and o['verdict']!='REPAIR'])
print(len({o['case'] for o in out if o['draft']}))
