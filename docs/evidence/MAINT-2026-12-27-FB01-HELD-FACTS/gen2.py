import sys,os,re,json
sys.path.insert(0,'/tmp/w20'); sys.path.insert(0,'/tmp/w35'); from lib import *; import ap
os.chdir('/tmp/w35/wt2')
FB='/mnt/project-files/clanker/fullbank-01'
S27=FB+'/triage/wave-24/review/ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md'
S26=FB+'/triage/wave-23/ASTRA-PRO-S26-INDEPENDENT-ADJUDICATION-2026-12-25.md'
S31=FB+'/triage/wave-21/astra/ASTRA-PRO-S31-INDEPENDENT-ADJUDICATION-2026-12-25.md'
g=Gen(); log=[]
def tp(t):
  t=t.strip().strip('`'); p=[]
  for part in t.split('.'):
    m=re.match(r'(\w+)(?:\[(.+)\])?$',part); p.append(m.group(1))
    if m.group(2): p.append({('refId' if m.group(1)=='byChoice' else 'id'):m.group(2)})
  return p
def setf(b,i,path,en,zh,note):
  cur=get(load(b)[i],path)
  for k,v in (('en',en),('zh',zh)):
    if v is not None and cur[k]!=v: g.full(b,i,path+[k],v,note); log.append((i,'.'.join(str(x if not isinstance(x,dict) else list(x.values())[0]) for x in path+[k])))
def sub(b,i,path,old,new,note):
  g.sub(b,i,path,old,new,note); log.append((i,'.'.join(str(x if not isinstance(x,dict) else list(x.values())[0]) for x in path)))
# --- s27 Q3, Q43, Q17: Astra "Proposed complete field values" (pins verified equal at 604054b except where #233 already applied the proposed value)
N27='{q}, Astra Pro S27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md) proposed complete field values; owner disposition approved by Luke 2026-12-27 ({cm}). Exact EN/ZH.'
for Q,i,b,cm in [('Q3','gpt_deepen_2026_06_22_esc_06','gpt','held-item #16 cue rule'),('Q43','gemini_sic_ngn_2026_06_21_q13','gemini','held-item #16 cue rule'),('Q17','gpt_deepen_2026_06_22_bow_03','gpt','held-item #13 add facts')]:
  for f,en,zh in ap.block(S27,Q,'Proposed complete'):
    setf(b,i,tp(f),en,zh,N27.format(q='s27 '+Q,cm=cm))
# --- s26 C1 Q25 bcc_01 refeeding (cue rule; stem with one new owner-approved fact)
S=open(S26).read().split('\n'); c1=S.index('## C1 — Q25 `gpt_deepen_2026_06_23_bcc_01`'); blk=S[c1:c1+24]
en=[l for l in blk if l.startswith('> **EN** — ')][0][11:].strip(); zh=[l for l in blk if l.startswith('> **ZH** — ')][0][11:].strip()
B='gpt_deepen_2026_06_23_bcc_01'
nc='s26 Q25, Astra Pro S26 independent adjudication C1 redesign (keys preserved); owner disposition approved by Luke 2026-12-27 (held-item #16 cue rule).'
setf('gpt',B,['stem'],en,zh,nc+' Exact EN/ZH stem, including the new baseline-electrolyte fact Astra marked for owner approval.')
sub('gpt',B,['rationale','correct','en'],'according to the stated protocol','according to the enteral nutrition protocol',nc+' Astra: replace "the stated protocol" with "the enteral nutrition protocol".')
sub('gpt',B,['rationale','correct','zh'],'按题干流程','按肠内营养流程',nc+' Astra: replace with 肠内营养流程.')
sub('gpt',B,['rationale','byChoice',{'refId':'bcc01_act_slow_calories'},'en'],'follows the stated protocol','follows the enteral nutrition protocol',nc+' Astra replacement phrase.')
sub('gpt',B,['rationale','byChoice',{'refId':'bcc01_act_slow_calories'},'zh'],'符合题干流程','符合肠内营养流程',nc+' Astra replacement phrase.')
setf('gpt',B,['rationale','byChoice',{'refId':'bcc01_act_restrict_fluids'}],'Fluid restriction alone misses the electrolyte emergency shown by the laboratory values.','单纯限液会漏掉实验室结果所显示的电解质急症。',nc+' Astra asked to remove the claim that the protocol describes the emergency; replacement sentence is NEW WORDING by Claude, needs reviewer confirmation.')
# --- s26 M5 Q51 bow_01 COPD (add rising-PaCO2 fact)
m5=S.index('### M5 additional clinical adjudication — Q51'); blk=S[m5:m5+45]
O='gpt_deepen_2026_06_23_bow_01'; rec=load('gpt')[O]
nm='s26 Q51, Astra Pro S26 independent adjudication M5 recommended owner-approved repair; approved by Luke 2026-12-27 (held-item #13 add facts).'
ens=[l[11:].strip() for l in blk if l.startswith('> **EN** — ')][0]; zhs=[l[11:].strip() for l in blk if l.startswith('> **ZH** — ')][0]
old=rec['stem']; e0='A client with a COPD exacerbation becomes increasingly drowsy. The item protocol says pH < 7.30 with a rising PaCO₂ and worsening mental status requires urgent respiratory escalation. '
z0='一名 COPD 急性加重患者逐渐嗜睡。本题流程规定：pH < 7.30、PaCO₂ 持续上升且意识状态恶化时，需紧急升级呼吸支持。'
assert old['en'].startswith(e0) and old['zh'].startswith(z0)
setf('gpt',O,['stem'],ens+' '+old['en'][len(e0):],zhs+old['zh'][len(z0):],nm+' Astra EN/ZH replaces the first two stem sentences; the ABG sentence and closing instruction are unchanged.')
fe=[l[7:].strip() for l in blk if l.startswith('> EN — ')][0]; fz=[l[7:].strip() for l in blk if l.startswith('> ZH — ')][0]
setf('gpt',O,['rationale','byChoice',{'refId':'q01_a_escalate_vent'}],fe,fz,nm+' Astra intervention-feedback safeguard, exact EN/ZH.')
# --- s31 A1 Q1 heparin trad_batchD_02 (add facility target; aPTT value per owner discussion, reviewer sets the number)
H='trad_batchD_02'; rec=load('gemini')[H]
nh='s31 Q1, Astra Pro S31 independent adjudication A1 preferred clinical repair; owner approved adding the facts 2026-12-27 (held-item #13).'
sub('gemini',H,['stem','en'],'for a pulmonary embolism. ','for a pulmonary embolism. The facility\'s therapeutic aPTT target for this infusion is 60–80 seconds. ',nh+' Astra exact EN target sentence.')
sub('gemini',H,['stem','zh'],'患者的实验室检查结果。','患者的实验室检查结果。本机构规定此次肝素输注的治疗目标aPTT为60–80秒。',nh+' Astra exact ZH target sentence.')
setf('gemini',H,['options',{'id':'A'}],'aPTT of 130 seconds.','aPTT为130秒。',nh+' Astra form "aPTT of N seconds"; N raised from 90 to 130 s per the owner discussion (Luke doubted anyone acts on 90 s). The value is a PLACEHOLDER: the non-Claude reviewer sets the number.')
setf('gemini',H,['options',{'id':'E'}],'Hematocrit has fallen unexpectedly to 32% from a previously normal baseline.','红细胞压积从既往正常水平意外下降至32%。',nh+' Astra exact EN/ZH option E.')
setf('gemini',H,['rationale','correct'],'The aPTT is well above the facility\'s stated 60–80-second therapeutic target, which increases bleeding risk; report it and manage the infusion according to the facility\'s heparin protocol. A platelet count of 95 ×10³/µL is reportable thrombocytopenia during heparin therapy and requires evaluation; HIT probability depends on the percentage fall, timing, thrombosis, and other causes rather than this absolute count alone. An unexpected fall in hematocrit to 32% from a normal baseline may indicate occult bleeding.','该 aPTT 明显高于本机构规定的 60–80 秒治疗目标，出血风险增加，应报告并按机构肝素方案处理输注。肝素治疗期间血小板计数 95 ×10³/µL 属于应报告的血小板减少，需要进一步评估；HIT 概率取决于血小板下降百分比、发生时间、血栓及其他原因，而不能仅凭这一绝对计数诊断。红细胞压积从正常水平意外下降至 32%，可能提示隐匿性出血。',nh+' First and last sentences are NEW WORDING by Claude to match the added facts; the platelet sentence is unchanged. Needs reviewer confirmation.')
setf('gemini',H,['rationale','byChoice',{'refId':'A'}],'130 seconds is well above the facility\'s 60–80-second therapeutic target and increases bleeding risk.','130 秒明显高于本机构 60–80 秒的治疗目标，出血风险增加。',nh+' NEW WORDING by Claude to match the added target; value follows option A. Needs reviewer confirmation.')
setf('gemini',H,['rationale','byChoice',{'refId':'E'}],'An unexpected fall to 32% from a previously normal baseline is below the normal range (approx 37–52%) and could signal bleeding.','红细胞压积从既往正常水平意外下降至 32%，低于正常范围（约 37-52%），可能预示出血。',nh+' NEW WORDING by Claude to match Astra option E. Needs reviewer confirmation.')
from collections import Counter
print(Counter(i for i,_ in log)); print('leaves',len(log))
json.dump(log,open('/tmp/w35/log2.json','w'))
for x in g.write('MAINT-2026-12-27-FB01-HELD-FACTS','2026-12-27-fb01-held-facts','held-item owner dispositions, batch 2 (added facts and cue rule)','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
