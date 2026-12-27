# FB01 #245 r2: Astra Pro RETURN at e8231f2, exact EN/ZH for all five records.
import sys,os,copy,json,glob
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt6')
g=Gen(); R='Astra Pro #245 RETURN at e8231f2, '
def bank_of(i):
  for b in ['gemini','gpt']:
    if i in load(b): return b
def opts(b,i,repl,note):
  q=load(b)[i]; o=copy.deepcopy(q['options'])
  for oid,(en,zh) in repl.items():
    x=[e for e in o if e['id']==oid]; assert len(x)==1,(i,oid); x[0]['en']=en; x[0]['zh']=zh
  g.full(b,i,['options'],o,note)
def fb(b,i,repl,note,correct=None):
  q=load(b)[i]; r=copy.deepcopy(q['rationale'])
  if correct: r['correct']=correct
  for ref,(en,zh) in repl.items():
    x=[e for e in r['byChoice'] if e['refId']==ref]; assert len(x)==1,(i,ref); x[0]['en']=en; x[0]['zh']=zh
  g.full(b,i,['rationale'],r,note)
I='gemini_d5_05'; b=bank_of(I)
opts(b,I,{'A':('Assess affected clients for possible medication-related harm and promptly report the specific discrepancies to the nurse manager or supervisor','评估相关患者是否可能因用药问题受到伤害，并及时将具体的记录差异报告给护士长或主管')},R+'Q18 options[A] exact (no unestablished pain/analgesic); key A kept.')
I='gpt_gap_2026_06_10_b_or_dementia_caregiver_strain_02'; b=bank_of(I)
fb(b,I,{'A':('Asking directly helps assess immediate risk to both people. A denial alone does not establish safety.','直接询问有助于评估双方当前面临的风险。仅凭配偶否认有伤害想法，不能认定双方安全。')},R+'Q32 rationale.correct and byChoice A exact.',correct={'en':"Severe caregiver strain and a sense of losing control can signal danger even without visible injury. Ask directly and without judgment about thoughts of harming self or the client. Assess both people’s safety using the response and other findings. Act immediately if either is in danger, then arrange support such as respite care, community resources and a crisis plan.",'zh':'照护者压力过大并感到快要失控，即使患者没有明显外伤，也可能存在危险。应直接且不带评判地询问配偶是否有伤害自己或患者的想法。结合回答及其他评估结果判断双方的安全状况。若任何一方有危险，应立即采取保护措施，随后安排喘息照护、社区资源和危机计划等支持。'})
I='gpt_fresh_2026_06_22_moc_10'; b=bank_of(I)
fb(b,I,{'C':('Written instructions and a video can reinforce teaching, but they do not ensure safe pouch care tonight when the client cannot perform the skill and no trained helper is available.','书面指导和视频可以巩固所学内容，但患者仍不能安全地护理造口袋，今晚又没有受过培训的人员协助，仅靠这些资料无法确保当晚的护理安全。'),
 'D':('Practicing alone risks leakage and skin injury. A leaking pouch needs prompt replacement, so arrange help before discharge.','独自练习可能导致渗漏和皮肤损伤。造口袋发生渗漏时需及时更换，因此应在出院前安排好协助。')},R+'Q20 byChoice C/D exact.')
I='gemini_jun05_b_or_seizure_29'; b=bank_of(I)
opts(b,I,{'E':("Place a padded tongue blade between the client's teeth.",'在患者上下牙之间放置包裹好的压舌板。'),'F':("Hold the client's arms and legs to stop the jerking movements.",'按住患者的手臂和腿，以制止抽动。')},R+'Q27 options E/F exact (terminal punctuation like the keyed options); key and max 4 kept.')
I='gpt_format7b_ambulatory_withdrawal_transfer'; b=bank_of(I)
opts(b,I,{'recheck_before_deciding':('Recheck the blood pressure in 1 hour before deciding whether transfer is needed.','1 小时后复测血压，再决定是否需要转运。'),
 'repeat_assessment':('Keep reassessing vital signs and mental status while transport is arranged.','在安排转运期间持续复评生命体征和意识状态。'),
 'private_vehicle':('Let a family member drive the client to the emergency department to save time.','为节省时间，让家属开车送患者去急诊科。'),
 'support_during_transfer':('Observe the client directly, support the airway, position the client safely and prevent falls until the transport team takes over.','持续直接观察患者，保持气道通畅，协助患者采取安全体位并预防跌倒，直至转运团队接手。')},R+'Q8 options exact (punctuation normalized; support_during_transfer ends at hand-over to the transport team); key and max 4 kept.')
print(g.write('MAINT-2026-12-27-FB01-HELD-ORDER-S27 r2','2026-12-27-fb01-held-order-s27-r2','Astra Pro #245 RETURN','e8231f2'))
