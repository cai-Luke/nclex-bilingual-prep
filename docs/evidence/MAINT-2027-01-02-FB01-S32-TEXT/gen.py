import json,re,sys
sys.path.insert(0,'/tmp/d27/py')
from lib import Gen
S=json.load(open('/tmp/d27/s32.json'))
g=Gen('/tmp/d27/wt-a')
B={'Q31':'gemini','Q52':'gemini','Q39':'gemini','Q37':'gemini','Q54':'gemini','Q15':'gemini','Q56':'gpt','Q61':'capnography'}
N=0
def leaf(b,i,path,en,zh,note):
  q=g.rec(b,i);c=q
  for p in path: c=next(e for e in c if e[list(p)[0]]==list(p.values())[0]) if isinstance(p,dict) else c[p]
  for l,v in(('en',en),('zh',zh)):
    if v is not None and c[l]!=v: g.put(b,i,path+[l],v,note)
for Q,b in B.items():
  r=S[Q];i=r['id']
  for f,(en,zh) in r['rows'].items():
    m=re.match(r'(option|feedback)\[(\w+)\]',f);t=re.match(r'bowtie\.(\w+)\.tokens\[(\w+)\]',f);d=re.match(r'(column|row) (\w+)',f)
    if f=='stem':p=['stem']
    elif f=='strategy':p=['testTakingStrategy']
    elif f=='correct text':p=['rationale','correct']
    elif m and m[1]=='option':p=['options',{'id':m[2]}]
    elif m:p=['rationale','byChoice',{'refId':m[2]}]
    elif t:p=['bowtie',t[1],'tokens',{'id':t[2]}]
    elif d:p=['matrix',d[1]+'s',{'id':d[2]}]
    elif f.startswith('dropdowns'):p=['dropdowns',{'id':'1'},'options',{'id':'o2'}];en=None
    else: raise SystemExit((Q,f))
    leaf(b,i,p,en,zh,f'S32 {Q}: independent reviewer wording')
R='S32 {}: independent reviewer wording'
i='gpt_2026_07_03_2114_t3_post_thyroidectomy_hypocalcemia_highlight_03'
leaf('gpt',i,['stem'],None,'一名患者接受甲状腺全切除术后已过 8 小时。请标出需要护士立即跟进的发现。',R.format('Q2'))
leaf('gpt',i,['rationale','byChoice',{'refId':'s6'}],None,'袖带充气诱发手部痉挛提示可能存在低钙血症，需要跟进。',R.format('Q2'))
leaf('gpt','vit_gpt_2026_07_02_t02_001',['stem'],None,'一名成人患者经腹子宫切除术后 3 小时，敷料上新出现一小片血性渗液。护士查看生命体征趋势。哪项措施最优先？',R.format('Q12'))
g.put('gpt','cap_gpt_2026_07_02_t03_003',['glossary',0,'defZh'],'心脏恢复自主泵血，重新建立有效血液循环。',R.format('Q18'))
i='gpt_deepen_2026_06_23_bow_07'
leaf('gpt',i,['bowtie','actions','tokens',{'id':'q07_a_lactulose'}],'Administer prescribed lactulose by a safe route','经安全的途径按医嘱给予乳果糖','S32 Q56: reviewer token wording')
i='gemini_d8_01'
for k,v in dict(termEn='MR Conditional',termZh='磁共振条件安全',defZh='仅在规定的磁共振环境和扫描条件下可安全使用。').items(): g.put('gemini',i,['glossary',0,k],v,'S32 Q39: reviewer glossary entry')
g.put('capnography','cap_05',['meta','visual_justification'],'The tracing is needed to assess expiratory morphology. Its shape alone cannot exclude bronchospasm.','S32 Q61: reviewer metadata')
g.put('capnography','cap_05',['meta','skill_signature'],'cap:normal/describe-expiratory-morphology','S32 Q61: signature follows the corrected claim')
print(g.write('MAINT-2027-01-02-FB01-S32-TEXT','maint-2027-01-02-fb01-s32-text','shard 32 reviewer wording','dec70ef'))
