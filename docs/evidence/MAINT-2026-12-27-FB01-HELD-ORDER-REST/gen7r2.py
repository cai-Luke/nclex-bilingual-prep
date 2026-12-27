# FB01 #246 r2: Astra Pro RETURN at 5c7b557 (Q8, Q25, Q40); Q50 and Q18 accepted, untouched.
import sys,os,copy
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt7')
g=Gen(); R='Astra Pro #246 RETURN at 5c7b557, '; b='gpt'
I='gpt_gap_2026_06_10_or_pressure_injury_prevention_04'
o=copy.deepcopy(load(b)[I]['options'])
for oid,en,zh in [('G','Wait for the care team to meet and agree on a turning plan before relieving pressure on the heels and sacrum.','等照护团队开会确定翻身计划后，再开始为足跟和骶尾部减压。'),('H','Gently massage reddened skin over bony prominences during repositioning to improve local circulation.','每次翻身时轻柔按摩骨突处发红的皮肤，以促进局部血液循环。')]:
  x=[e for e in o if e['id']==oid]; assert len(x)==1; x[0]['en']=en; x[0]['zh']=zh
g.full(b,I,['options'],o,R+'Q8 distractors G/H exact (terminal punctuation and length no longer separate the key); key A,B,C,E kept.')
I='gpt_canonical_or_suspected_stroke_072'; q=load(b)[I]
o=copy.deepcopy(q['options']); x=[e for e in o if e['id']=='C']; assert len(x)==1 and 'aspirin' in x[0]['en']; x[0]['id']='E'
g.full(b,I,['options'],o,R+'Q25 aspirin distractor ID C -> E so legacy unfingerprinted drafts enter recovery; positions, text and key A kept.')
r=copy.deepcopy(q['rationale']); x=[e for e in r['byChoice'] if e['refId']=='C']; assert len(x)==1; x[0]['refId']='E'
r['correct']={'en':'Sudden facial droop and arm weakness suggest acute stroke. Activate the stroke response immediately and assess and support airway, breathing and circulation as needed. The team can determine when the client was last known well, check blood glucose and prepare for emergency brain imaging in parallel. Give nothing by mouth until swallowing is confirmed safe. Do not give aspirin before imaging excludes intracranial bleeding.','zh':'突发面部下垂和手臂无力提示急性卒中。应立即启动卒中急救响应，同时评估气道、呼吸和循环，并按需提供支持。团队可同时确定患者最后一次被确认正常的时间、检查血糖并准备紧急脑部影像检查。确认吞咽安全前，禁止经口进食、饮水或给药。影像检查排除颅内出血前，不得给予阿司匹林。'}
g.full(b,I,['rationale'],r,R+'Q25 byChoice refId C -> E (required) and the reviewer\'s optional rationale.correct (explicit ABC support and swallow clearance), exact.')
I='gpt_deepen_2026_06_22_sic_05'; q=load(b)[I]
r=copy.deepcopy(q['rationale'])
r['correct']={'en':'Perform hand hygiene on both hands immediately, before touching face protection. Use soap and water if the hands are visibly soiled. Remove the face shield by its strap and the mask by its ties or ear loops, then perform hand hygiene again.','zh':'应立即对双手进行手卫生，再接触面部防护用品。若手上有可见污物，应使用肥皂和流动水洗手。抓住固定带取下面屏，通过系带或耳挂取下口罩，最后再次进行手卫生。'}
for ref,en,zh in [('A','Cleaning both hands immediately reduces the risk of transferring contamination to the face shield, mask or face.','立即清洁双手可降低将污染物带到面屏、口罩或面部的风险。'),('D','New gloves do not remove contamination. Perform hand hygiene on both hands immediately.','戴上新手套不能去除污染物。应立即对双手进行手卫生。')]:
  x=[e for e in r['byChoice'] if e['refId']==ref]; assert len(x)==1; x[0]['en']=en; x[0]['zh']=zh
g.full(b,I,['rationale'],r,R+'Q40 rationale.correct and byChoice A/D exact (both hands).')
g.full(b,I,['testTakingStrategy'],{'en':'If either hand becomes contaminated during PPE removal, perform hand hygiene immediately before continuing.','zh':'脱卸个人防护用品时，只要有一只手受到污染，就应立即对双手进行手卫生，再继续脱卸。'},R+'Q40 testTakingStrategy exact.')
print(g.write('MAINT-2026-12-27-FB01-HELD-ORDER-REST r2','2026-12-27-fb01-held-order-rest-r2','Astra Pro #246 RETURN','5c7b557'))
