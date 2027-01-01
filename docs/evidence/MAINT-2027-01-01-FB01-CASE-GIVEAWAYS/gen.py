import sys,os,copy,json
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w80/cg')
B={'H':'hard-cases','G':'gpt','M':'gemini','C':'claude'}
ops=json.load(open('/home/user/cgr/s/ops-resolved.json'))
g=Gen()
for o in ops:
  b=B[o['bank']]; cur=copy.deepcopy(get(load(b)[o['case']],o['segs']))
  cur['en']=o['new']['en']; cur['zh']=o['new']['zh']
  note=f"Astra Pro case review at e5fc810 (sha a5f97225…), item {o['code']}: reviewer's exact EN/ZH; siblings, IDs, keys, scores and gates unchanged."
  if o.get("gate_fix"): note=note.replace("reviewer's exact EN/ZH","reviewer's exact ZH; EN exact except 'not the first choice' -> 'not the preferred initial treatment' (audit:references flags 'first choice' as positional language)")
  g.full(b,o["case"],o["segs"],cur,note)
print(g.write('MAINT-2027-01-01-FB01-CASE-GIVEAWAYS','2027-01-01-fb01-case-giveaways','Astra Pro case-review draft set (15 cases)','e5fc81050cdf690a89e79a9e4fb4ce6b7b75d856'))
