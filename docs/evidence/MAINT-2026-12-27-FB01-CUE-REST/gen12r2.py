# FB01 #251 r2: Astra Pro RETURN at b943262 (Q17, Q52, Q23); Q39 and Q25 accepted, untouched.
import sys,os,copy
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt12')
g=Gen(); R='Astra Pro #251 RETURN at b943262, '
def fb(b,I,repl,note):
  r=copy.deepcopy(load(b)[I]['rationale'])
  for ref,en,zh in repl:
    x=[e for e in r['byChoice'] if e['refId']==ref]; assert len(x)==1,(I,ref); x[0]['en']=en; x[0]['zh']=zh
  g.full(b,I,['rationale'],r,note)
def toks(b,I,zone,repl,note):
  t=copy.deepcopy(load(b)[I]['bowtie'][zone]['tokens'])
  for tid,en,zh in repl:
    x=[e for e in t if e['id']==tid]; assert len(x)==1,(I,tid); x[0]['en']=en; x[0]['zh']=zh
  g.full(b,I,['bowtie',zone,'tokens'],t,note)
I='gpt_u6_matrix_cloze_2026_06_09_cloze_theophylline_toxicity_16'
fb('gpt',I,[('1','In a client taking theophylline, nausea, insomnia, palpitations and tremor warrant prompt assessment for toxicity. Some antibiotics raise theophylline levels. The antibiotic here is unspecified. Anxiety can cause similar symptoms. No hives, swelling, breathing difficulty or hypotension are reported to suggest allergy, but anaphylaxis can occur without a rash.','服用茶碱的患者出现恶心、失眠、心悸和震颤时，应立即评估是否发生茶碱中毒。某些抗生素可升高血清茶碱浓度，本例未说明使用的是哪种抗生素。焦虑也可引起类似症状。题干未提及提示过敏的荨麻疹、肿胀、呼吸困难或低血压，但即使没有皮疹也可能发生严重过敏反应。')],R+'Q17 D1 feedback (refId 1) exact: antibiotic unspecified, no unsafe allergy exclusion; keys unchanged.')
b='hard-cases'
I='gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_bowtie'
g.full(b,I,['stem'],{'en':'The client is within the first 2 hours after successful left MCA thrombectomy. Initially alert and improving, the client suddenly became somnolent and stopped speaking. The left pupil is now 5 mm and sluggishly reactive to light. The right pupil remains 3 mm and briskly reactive. Emergent CT shows a 3 cm left frontoparietal intraparenchymal hemorrhage with edema and 4 mm left-to-right midline shift. The client is now intubated. For persistent hypertension, the stroke team has ordered an IV nicardipine infusion with an individualized treatment goal and dosing limits. Complete the bow-tie by selecting the most likely condition, two priority actions, and two parameters to monitor.','zh':'患者左侧大脑中动脉取栓成功，距手术结束尚不足 2 小时。患者起初意识清醒，病情好转，随后突然出现嗜睡，不再说话。左侧瞳孔现为 5 mm，对光反应迟钝；右侧瞳孔仍为 3 mm，对光反应灵敏。急诊 CT 显示左侧额顶叶有 3 cm 的脑实质内出血，伴水肿，中线自左向右移位 4 mm。患者现已行气管插管。因患者持续存在高血压，卒中团队已开立静脉输注尼卡地平的医嘱，并规定了个体化治疗目标和剂量限度。请完成蝴蝶结图，选择最可能的病情、两项优先措施和两项应监测的指标。'},R+'Q52 stem exact: time window, initial alertness, hypertension and the actual nicardipine order; no target in the stem.')
toks(b,I,'actions',[('act_titrate_nicardipine','Titrate the infusion within the ordered limits to maintain the prescribed systolic BP range','在医嘱规定的限度内调节输注速度，使收缩压维持在医嘱规定的范围内')],R+'Q52 A2 exact (drug-name echo removed); IDs and keys unchanged.')
toks(b,I,'parameters',[('param_sbp_trend','Systolic BP trend during the infusion','输注期间收缩压的变化趋势')],R+'Q52 P1 exact (drug-name echo removed); IDs and keys unchanged.')
fb(b,I,[('act_serial_neuro_q15','In the first 2 hours after thrombectomy, neurologic checks every 15 minutes can reveal deterioration. Escalate any worsening immediately for evaluation of possible hematoma expansion or rising intracranial pressure.','取栓后最初 2 小时内，每 15 分钟进行一次神经评估有助于发现病情恶化。如有恶化，应立即报告并启动紧急评估，判断是否存在血肿扩大或颅内压升高。')],R+'Q52 A1 feedback, reviewer\'s recommended clarification, exact.')
I='gpt_case_gbs_respiratory_compromise_01_bowtie'
s=copy.deepcopy(load(b)[I]['stem']); assert s['en'].count('Campylobacter enteritis')==1; s['en']=s['en'].replace('Campylobacter enteritis','Campylobacter jejuni enteritis')
g.full(b,I,['stem'],s,R+'Q23 optional EN alignment with ZH 空肠弯曲杆菌 ("Campylobacter jejuni enteritis"); ZH unchanged.')
toks(b,I,'actions',[('act_give_steroids','Administer high-dose IV corticosteroids to halt progression of the weakness','静脉给予大剂量糖皮质激素以阻止无力症状加重')],R+'Q23 A1 exact (GBS name removed from the distractor); IDs and keys unchanged.')
fb(b,I,[('cond_gbs_resp_failure','Symmetric ascending weakness and absent reflexes after enteritis favor Guillain-Barré syndrome. Ineffective cough, impaired gag, speech limited to a few words and reduced respiratory muscle strength indicate impending respiratory failure.','肠炎后出现对称性上行性无力和腱反射消失，提示格林-巴利综合征。咳嗽无效、咽反射受损、一次只能说几个词和呼吸肌力下降提示即将发生呼吸衰竭。'),
 ('cond_myasthenic_crisis','Myasthenic crisis can cause bulbar and respiratory weakness. In myasthenia gravis, weakness typically worsens with activity. Here, the ascending weakness, absent reflexes and marked blood pressure swings after enteritis favor Guillain-Barré syndrome.','重症肌无力危象可导致延髓支配的肌群和呼吸肌无力。重症肌无力的典型表现是活动后无力加重。本例肠炎后出现上行性无力、腱反射消失和血压明显波动，更符合格林-巴利综合征。'),
 ('cond_transverse_myelitis','Transverse myelitis can cause bilateral weakness. A clear sensory level would suggest spinal cord involvement. None is described, and the ascending weakness, absent reflexes and bulbar findings favor Guillain-Barré syndrome.','横贯性脊髓炎可引起双侧无力。明确的感觉障碍平面提示脊髓受累。题干未描述这种表现，而上行性无力、腱反射消失和延髓功能受损的表现更支持格林-巴利综合征。'),
 ('param_hr_bp','Autonomic dysfunction can cause abrupt swings in heart rate and blood pressure. Monitor for dangerous bradycardia, tachycardia, hypotension and hypertension.','自主神经功能障碍可导致心率和血压骤变。应监测是否出现危险的心动过缓、心动过速、低血压或高血压。'),
 ('act_prepare_intubation','FVC 19 mL/kg, MIP -26 cmH2O, ineffective cough and loss of the gag reflex on one side indicate poor ventilatory reserve and impaired airway protection. Prepare for urgent intubation.','FVC 19 mL/kg、MIP -26 cmH2O、咳嗽无效和单侧咽反射消失提示通气储备不足、气道保护能力受损。应准备紧急气管插管。')],
 R+'Q23 condition feedback (required, no "confirmed GBS") and A2/P3 feedback (recommended), exact.')
print(g.write('MAINT-2026-12-27-FB01-CUE-REST r2','2026-12-27-fb01-cue-rest-r2','Astra Pro #251 RETURN','b943262'))
