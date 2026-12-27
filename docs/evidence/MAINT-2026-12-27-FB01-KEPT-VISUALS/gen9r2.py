# FB01 #248 r2: Astra Pro RETURN at de4f9cf (R1-R6), exact reviewer EN/ZH. Run from the #248 worktree at r1 head.
import sys,os,json,copy
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt9')
g=Gen()
def T(en,zh): return {'en':en,'zh':zh}
R='Astra Pro #248 RETURN at de4f9cf, '
b='visual'; V=load(b)
def bc(q,ref,en,zh):
  r=copy.deepcopy(q['rationale']['byChoice']); x=[e for e in r if e['refId']==ref]; assert len(x)==1; x[0]['en']=en; x[0]['zh']=zh; return r
# R1 Q46 ekg_b4_mc_04
I='ekg_b4_mc_04'; q=V[I]
g.full(b,I,['stem'],T('An adult is unresponsive, apneic and pulseless. The team has started high-quality CPR with oxygenated bag-mask ventilation. Pads are attached and the defibrillator is ready. At the rhythm check the monitor shows the strip below. Which rhythm-directed intervention is indicated now?','一名成人无反应、无呼吸且无脉搏。团队已开始高质量心肺复苏，并使用球囊面罩给氧通气。除颤电极片已贴好，除颤器已就绪。检查心律时，监护仪显示下图。此刻应针对该心律采取哪项干预措施？'),R+'R1 stem exact.')
r=copy.deepcopy(q['rationale']); r['correct']=T('The rapid, regular wide complexes with no pulse indicate pulseless ventricular tachycardia. Deliver an unsynchronized shock promptly and resume compressions immediately. Continue high-quality CPR with ventilation and oxygen.','快速、规则的宽大波群结合无脉搏提示无脉性室性心动过速。应尽快进行非同步电击，电击后立即恢复胸外按压。继续高质量心肺复苏并给氧通气。')
for ref,en,zh in [('A','VF and pulseless VT are shockable arrest rhythms. Waiting for synchronization can delay defibrillation.','室颤和无脉性室速是可电击的心脏骤停心律。等待同步可能延误除颤。'),
 ('B','For VF or pulseless VT persisting despite shocks, amiodarone may be given as an initial 300 mg IV or IO bolus. The proposed infusion is inappropriate here.','若电击后室颤或无脉性室速仍持续，可考虑给予胺碘酮，首剂 300 mg 经静脉或骨内推注。选项所述的输注方案不适用于此时。'),
 ('D','Pulseless VT requires prompt defibrillation. Give epinephrine if initial defibrillation attempts fail. For asystole or PEA, give epinephrine as soon as feasible during CPR.','无脉性室速需要尽快除颤。若最初的除颤尝试未成功，应给予肾上腺素。对于心室停搏或无脉电活动，应在心肺复苏期间尽早给予肾上腺素。')]:
  x=[e for e in r['byChoice'] if e['refId']==ref][0]; x['en']=en; x['zh']=zh
g.full(b,I,['rationale'],r,R+'R1 rationale.correct and byChoice A/B/D exact; byChoice C kept.')
g.full(b,I,['testTakingStrategy'],T('Confirm cardiac arrest, use the strip to determine whether the rhythm is shockable and check whether the defibrillator is ready. Continue high-quality CPR while preparing for an indicated shock.','确认心脏骤停，根据心律条判断是否为可电击心律，并确认除颤器是否就绪。在准备进行所需的电击时，持续实施高质量心肺复苏。'),R+'R1 strategy exact.')
# R2 Q45 ekg_b2_mc_02 (option-set redesign; stored IDs, display order and key B kept)
I='ekg_b2_mc_02'; q=V[I]
g.full(b,I,['stem'],T('An adult with hypertension and type 2 diabetes has had the rhythm shown on the ECG for several months. The ventricular rate is controlled. The client has no mechanical heart valve, moderate or severe mitral stenosis, or contraindication to anticoagulation. Which pairing correctly identifies the rhythm and a medication to reduce the associated risk of ischemic stroke?','一名患有高血压和2型糖尿病的成人已持续数月出现心电图所示的心律，心室率已得到控制。患者无机械心脏瓣膜、无中重度二尖瓣狭窄，也无抗凝治疗禁忌证。以下哪一组正确指出了该心律及可降低相关缺血性脑卒中风险的药物？'),R+'R2 stem exact.')
opt={'A':('Atrial flutter with fixed AV conduction — metoprolol','固定房室传导比例的心房扑动——美托洛尔'),'C':('Atrial fibrillation — metoprolol','心房颤动——美托洛尔'),'B':('Atrial fibrillation — apixaban','心房颤动——阿哌沙班'),'D':('Atrial flutter with fixed AV conduction — apixaban','固定房室传导比例的心房扑动——阿哌沙班')}
o=[dict(x,en=opt[x['id']][0],zh=opt[x['id']][1]) for x in q['options']]; assert [x['id'] for x in o]==['A','C','B','D']
g.full(b,I,['options'],o,R+'R2 options exact; stored IDs, display order A,C,B,D and key B unchanged.')
r=copy.deepcopy(q['rationale']); r['correct']=T('The strip shows an irregularly irregular ventricular rhythm without distinct P waves, consistent with atrial fibrillation. Hypertension and diabetes increase this client\'s thromboembolic risk. Apixaban is a direct oral anticoagulant that reduces stroke risk in eligible clients with atrial fibrillation. A controlled ventricular rate does not eliminate that risk.','心律条显示心室节律绝对不规则，未见清晰的P波，符合心房颤动。高血压和糖尿病增加了该患者的血栓栓塞风险。阿哌沙班是一种直接口服抗凝药，可降低符合用药条件的房颤患者发生脑卒中的风险。心室率得到控制并不能消除该风险。')
for ref,en,zh in [('A','Flutter with fixed AV conduction would ordinarily produce regular ventricular intervals and organized flutter waves. Metoprolol can control ventricular rate but does not provide anticoagulation.','固定房室传导比例的心房扑动通常表现为规则的心室间期及有组织的扑动波。美托洛尔可控制心室率，但没有抗凝作用。'),
 ('C','The rhythm is atrial fibrillation. Metoprolol can control ventricular rate but does not replace anticoagulation for stroke prevention.','该心律为心房颤动。美托洛尔可控制心室率，但不能替代抗凝治疗来预防脑卒中。'),
 ('B','Correct. The tracing supports atrial fibrillation, and apixaban reduces this eligible client\'s risk of thromboembolic stroke.','正确。心律条支持心房颤动的判断，阿哌沙班可降低这名符合用药条件的患者发生血栓栓塞性脑卒中的风险。'),
 ('D','Apixaban may also be appropriate for stroke prevention in eligible clients with atrial flutter. However, the irregular ventricular intervals and absence of organized flutter waves do not support flutter with fixed AV conduction here.','对于符合用药条件的心房扑动患者，也可使用阿哌沙班预防脑卒中。但本例心室间期不规则，且未见有组织的扑动波，不支持固定房室传导比例的心房扑动。')]:
  x=[e for e in r['byChoice'] if e['refId']==ref][0]; x['en']=en; x['zh']=zh
g.full(b,I,['rationale'],r,R+'R2 rationale.correct and byChoice A/B/C/D exact.')
g.full(b,I,['testTakingStrategy'],T('Identify the rhythm from the atrial activity and R–R intervals. Then distinguish medications that control ventricular rate from medications that reduce thromboembolic risk.','根据心房电活动和R-R间期判断心律，再区分控制心室率的药物与降低血栓栓塞风险的药物。'),R+'R2 strategy exact.')
# R3 rhy_afib_001
I='rhy_afib_001'; q=V[I]
g.full(b,I,['rationale','correct'],T('The strip shows no distinct P waves, a fibrillatory baseline and irregularly irregular narrow QRS complexes. Eleven QRS complexes in 6 seconds give an estimated ventricular rate of 110/min, consistent with atrial fibrillation with a rapid ventricular response. An irregular pulse, a pulse deficit and palpitations can occur because the rhythm is irregular and some contractions generate no palpable radial pulse. New focal neurologic deficits suggest acute stroke and require immediate activation of the stroke response. Hypotension with lightheadedness and diaphoresis indicates hemodynamic instability and requires emergency escalation.','心律条上未见清晰的P波，基线呈颤动波，QRS波群窄且节律绝对不规则。6秒内可见11个QRS波群，估算心室率约为110次/分，符合心房颤动伴快速心室反应。由于心律不规则，且部分心室收缩未能产生可触及的桡动脉搏动，患者可出现脉搏不规则、脉搏短绌和心悸。新发局灶性神经功能缺损提示疑似急性卒中，须立即启动卒中急救流程。低血压伴头晕、出汗提示血流动力学不稳定，须紧急升级处理。'),R+'R3 rationale.correct exact (11 QRS / 110 per min from the drawn strip).')
# R4 ekg_b2_matrix_10
I='ekg_b2_matrix_10'; q=V[I]
g.full(b,I,['visual','caption'],T('Telemetry strip, paper speed 25 mm/s','遥测心律条，走纸速度25毫米/秒'),R+'R4 caption exact.')
g.full(b,I,['rationale','byChoice'],bc(q,'r5','Not present. Consecutive R waves are three large boxes (0.60 seconds) apart, giving a ventricular rate of about 100/min, below 150/min.','不存在。相邻两个R波之间相隔3个大格（0.60秒），心室率约为100次/分，低于150次/分。'),R+'R4 byChoice r5 exact.')
g.full(b,I,['testTakingStrategy'],T('Check the baseline, QRS regularity and number of atrial waves per QRS complex. For a regular rhythm at 25 mm/s, divide 300 by the number of large boxes between consecutive R waves to estimate the ventricular rate.','观察基线、QRS节律是否规则及每个QRS波群对应的心房波数。若心室节律规则且走纸速度为25毫米/秒，可用300除以相邻两个R波之间的大格数，估算心室率。'),R+'R4 strategy exact.')
# R5 ekg_b4_matrix_10
I='ekg_b4_matrix_10'; q=V[I]
m=copy.deepcopy(q['matrix']); x=[e for e in m['rows'] if e['id']=='r4'][0]; x['en']='Client 4: organized electrical activity on the monitor, unresponsive, pulseless (PEA)'; x['zh']='患者4：监护仪显示有组织的心电活动，患者无反应且无脉搏（无脉电活动）'
g.full(b,I,['matrix','rows'],m['rows'],R+'R5 row r4 exact.')
g.full(b,I,['rationale','byChoice'],bc(q,'r4','PEA is organized electrical activity without a palpable pulse. It is nonshockable. Start CPR and give epinephrine as soon as feasible.','无脉电活动指有组织的心电活动但触不到脉搏，属于不可除颤心律。应立即开始心肺复苏并尽早给予肾上腺素。'),R+'R5 byChoice r4 exact.')
assert q['glossary'][1]['termEn']=='Pulseless Electrical Activity'
g.full(b,I,['glossary',1,'defZh'],'心电图显示有组织的心电活动，但触不到脉搏。心肌仍可能有微弱收缩。',R+'R5 glossary[1].defZh exact.')
# R6 rhy_sinus_brady_001
I='rhy_sinus_brady_001'; q=V[I]
o=copy.deepcopy(q['options']); x=[e for e in o if e['id']=='C'][0]; x['en']='Atrial fibrillation with a slow ventricular response'; x['zh']='心房颤动伴缓慢心室反应'
g.full(b,I,['options'],o,R+'R6 options[C] exact; IDs, order and key A unchanged.')
r=copy.deepcopy(q['rationale']); r['correct']=T('The strip shows a regular rhythm with an upright P wave before each narrow QRS complex and 1:1 conduction. Consecutive R waves are approximately 1.36 seconds apart, giving a heart rate of about 44/min. These findings support sinus bradycardia.','心律条显示节律规则，每个窄QRS波群前均有直立P波，房室传导比例为1:1。相邻两个R波之间相隔约1.36秒，心率约为44次/分。这些表现支持窦性心动过缓。')
for ref,en,zh in [('A','Correct. Upright P waves preceding each QRS complex and a regular rate of about 44/min support sinus bradycardia.','正确。每个QRS波群前均有直立P波，节律规则，心率约44次/分，支持窦性心动过缓。'),
 ('C','Atrial fibrillation typically has no distinct P waves and an irregularly irregular ventricular rhythm. This strip shows organized P waves and regular R–R intervals.','心房颤动通常未见清晰的P波，心室节律绝对不规则。本图可见有组织的P波，R-R间期规则。')]:
  x=[e for e in r['byChoice'] if e['refId']==ref][0]; x['en']=en; x['zh']=zh
g.full(b,I,['rationale'],r,R+'R6 rationale.correct and byChoice A/C exact; D/B kept.')
g.full(b,I,['testTakingStrategy'],T('Estimate the rate from the R–R intervals. Then check rhythm regularity, P-wave morphology and the relationship between P waves and QRS complexes to identify the rhythm.','根据R-R间期估算心率，再观察节律是否规则、P波形态以及P波与QRS波群之间的关系，以判断心律。'),R+'R6 strategy exact.')
print(g.write('MAINT-2026-12-27-FB01-KEPT-VISUALS r2','2026-12-27-fb01-kept-visuals-r2','Astra Pro #248 RETURN R1-R6','de4f9cf'))
