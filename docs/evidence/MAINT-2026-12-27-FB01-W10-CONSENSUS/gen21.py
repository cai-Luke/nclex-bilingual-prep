# FB01 W10 consensus: the 13 draftable directions from W10-CONSENSUS-604054b.md (B6 held).
# Text is copied verbatim from WORKASAURUS-W10-INDEPENDENT-604054b.md (W), except B7 glossary defZh (Neon, per consensus)
# and the C row r4 (consensus neutral wording).
import sys,os,copy
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt21')
g=Gen()
H='W10 consensus (Workasaurus + Neon, reconciled 604054b; Luke #19 "punt to Workasaurus and Neon"), '
def T(en,zh): return {'en':en,'zh':zh}
def edit(b,I,item,field_notes):
  q=load(b)[I]
  for path,val,note in field_notes:
    g.full(b,I,path,val,H+item+': '+note)
def opts(b,I,repl):
  o=copy.deepcopy(load(b)[I]['options'])
  for oid,en,zh in repl:
    x=[e for e in o if e['id']==oid]; assert len(x)==1,(I,oid); x[0]['en']=en; x[0]['zh']=zh
  return o
def rat(b,I,correct=None,fb=()):
  r=copy.deepcopy(load(b)[I]['rationale'])
  if correct: r['correct']=correct
  for ref,en,zh in fb:
    x=[e for e in r['byChoice'] if e['refId']==ref]; assert len(x)==1,(I,ref); x[0]['en']=en; x[0]['zh']=zh
  return r
G='gemini'; P='gpt'
# A2
I='trad_ppt_24'
edit(G,I,'A2',[(['stem'],T('The nurse is preparing to administer routine intravenous potassium chloride through a peripheral IV to an adult client with hypokalemia (serum potassium 3.0 mEq/L). Which safety precautions must the nurse follow? Select all that apply.','护士正准备为一名低钾血症成人患者（血钾3.0 mEq/L）经外周静脉常规输注氯化钾。护士必须遵循哪些安全预防措施？（多项选择）'),'W A2 stem exact (routine peripheral adult K 3.0; no numeric rate in the stem).'),
 (['rationale'],rat(G,I,T('Potassium chloride is never administered by IV push. For this routine peripheral infusion, use the standard maximum rate of 10 mEq/hr, assess renal function and urine output for impaired potassium excretion, and use an infusion pump. The dilution volume depends on the prescribed dose and concentration; 1000 mL is not universally required.','氯化钾绝不可静脉推注。本例为常规外周静脉输注，应遵循常规最高速度10 mEq/小时，评估肾功能和尿量以识别钾排泄受损，并使用输液泵。稀释液体积取决于医嘱剂量和浓度，并非一律需要1000 mL。'),
  [('B','For this routine peripheral infusion in a client with potassium 3.0 mEq/L, the standard rate limit is 10 mEq/hr. Higher emergency rates require a different clinical context and monitoring.','本例血钾为3.0 mEq/L，常规外周静脉输注的标准最高速度为10 mEq/小时。更高的紧急输注速度需要不同的临床情境及监测。'),
   ('C','Assess urine output and renal function before infusion because impaired renal potassium excretion increases hyperkalemia risk.','输注前应评估尿量和肾功能，因为肾脏排钾受损会增加高钾血症风险。')]),'W A2 rationale.correct and byChoice B/C exact. Key B,C,D max 3 kept.')])
# A3 (owner-approved rekey via #19 consensus: s2,s3,s4 -> s3,s4, max 3 -> 2)
I='gpt_pharm_easy_medium_2026_06_21_a_highlight_warfarin_rec_07'
hl=copy.deepcopy(load(P)[I]['highlight']); assert hl['correct']==['s2','s3','s4']; hl['correct']=['s3','s4']
s5=hl['segments'][4]; assert s5['id']=='s5' and s5['selectable'] is True
s5['en']='The client took a single 650 mg dose of acetaminophen at bedtime last night as advised by the anticoagulation clinic.'
s5['zh']='患者按抗凝门诊的建议，昨晚睡前仅服用了一次对乙酰氨基酚 650 mg。'
edit(P,I,'A3',[(['stem'],T("Highlight the medication-reconciliation findings that require clarification with the provider or pharmacist because they increase bleeding risk when used with the client's prescribed warfarin.",'标出用药核对记录中因与患者已处方的华法林合用而增加出血风险、需要向医疗服务提供者或药剂师核实的用药情况。'),'W A3 stem exact.'),
 (['highlight'],hl,'W A3 key s2,s3,s4 -> s3,s4 (max 3 -> 2); s2 stays selectable; segment IDs and order unchanged. Both reviewers recommend this rekey. r2: segments[4] (s5/H4) EN/ZH exact per Astra Pro RETURN on db289eb (single isolated acetaminophen dose, clinic-advised).'),
 (['rationale'],rat(P,I,T('The prescribed chronic warfarin establishes the anticoagulant context. The new trimethoprim-sulfamethoxazole prescription may increase the anticoagulant effect, and concurrent naproxen increases bleeding risk. Clarify these two interactions and the monitoring plan before use; do not independently stop warfarin. A single 650 mg bedtime acetaminophen dose and a written medication list are not the targeted interaction findings.','长期处方华法林是抗凝用药背景。新开的甲氧苄啶-磺胺甲噁唑可能增强抗凝作用，合用萘普生也会增加出血风险。使用前应核实这两项相互作用及监测方案，不要自行停用华法林。单次睡前服用650 mg对乙酰氨基酚和保留书面用药清单并非本题所问的相互作用问题。'),
  [('s2','The established prescribed warfarin regimen provides the context for identifying interactions. No change, dosing error, or abnormal monitoring result is stated that would independently require clarification.','已建立的华法林处方方案为识别药物相互作用提供背景。题干未提示剂量变更、给药错误或监测异常，因此无需因该条记录本身另行核实。')]),'W A3 rationale.correct and byChoice s2 exact.')])
# A4
I='gen_rrp_batch1_08'
edit(G,I,'A4',[(['stem'],T('A client receiving a unit of packed red blood cells reports chills, low back pain, and nausea 10 minutes after the transfusion started. Which actions should the nurse take as part of the immediate response and investigation of a suspected transfusion reaction? Select all that apply.','一名正在输注浓缩红细胞的患者在输血开始10分钟后出现寒战、腰背痛和恶心。作为疑似输血反应的立即处理和调查的一部分，护士应采取哪些措施？（多项选择）'),'W A4 stem exact.'),
 (['options'],opts(G,I,[('B','Flush the remaining blood in the existing blood tubing into the client with normal saline.','用0.9%氯化钠溶液将原输血管路内残留的血液冲入患者体内。'),('E','Give an antipyretic first and delay notifying the healthcare provider and blood bank.','先给予退热药，延迟通知医疗服务提供者和血库。'),('F','Retain the blood bag and tubing and send them to the blood bank according to the transfusion-reaction protocol.','保留血袋及输血管路，并按输血反应处理流程送交血库。')]),'W A4 options B/E/F exact. Key A,D,F max 3 kept.'),
 (['rationale'],rat(G,I,T('Suspect a serious transfusion reaction, including acute hemolysis. Stop the transfusion immediately, assess airway, breathing, circulation and vital signs, escalate urgently, and notify the healthcare provider and blood bank. Maintain IV access with normal saline using a new setup as directed by protocol; never flush remaining blood into the client. Retain the implicated blood bag and tubing for investigation and return them according to protocol.','应怀疑严重输血反应，包括急性溶血。立即停止输血，评估气道、呼吸、循环和生命体征，紧急升级处理，并通知医疗服务提供者和血库。按流程使用新的输液装置和0.9%氯化钠溶液维持静脉通路，绝不可将残留血液冲入患者体内。保留相关血袋和输血管路供调查，并按流程送交血库。'),
  [('B','Do not flush residual blood into the client. Maintain IV access with normal saline and a new setup according to the reaction protocol.','不要将残留血液冲入患者体内。按输血反应处理流程使用新的输液装置和0.9%氯化钠溶液维持静脉通路。'),
   ('E','Symptom treatment may be prescribed later, but must not delay the initial safety response or notification.','之后可按医嘱给予对症治疗，但不得因此延误初始安全处置或通知。'),
   ('F','Retaining the implicated component bag and tubing allows the transfusion service to investigate the reaction; return them per protocol.','保留相关血袋和输血管路可供输血服务部门调查反应原因，并应按流程送交血库。')]),'W A4 rationale.correct and byChoice B/E/F exact.'),
 (['testTakingStrategy'],T('For a suspected transfusion reaction, stop the transfusion immediately, assess and escalate, and follow the reaction protocol. Never infuse residual blood.','怀疑输血反应时应立即停止输血、评估并紧急升级处理，遵循输血反应处理流程。绝不可继续输入残留血液。'),'W A4 strategy exact.')])
# A5
I='gemini_d7_09'
edit(G,I,'A5',[(['options'],opts(G,I,[('B','The characteristic skin rash starts on the face and is prominent on the face and extremities.','特征性皮疹从面部开始，并在面部和四肢较为明显。'),('C','Isolation precautions can be discontinued once the fever resolves.','发热消退后即可停止隔离防护措施。'),('E','Prompt post-exposure vaccination under public health guidance can prevent or lessen the disease.','在公共卫生部门指导下及时进行暴露后接种，可预防或减轻疾病。')]),'W A5 options B/C/E exact (C is now a clear isolation-rule distractor). Key A,B,D,E max 4 kept; old skip stays uncredited.'),
 (['rationale'],rat(G,I,T('Staff education should cover appropriate infection-control precautions, recognition of the typical rash, and prompt post-exposure vaccination as directed by public health. Fever resolution alone is not a criterion for ending isolation.','员工培训应包括适当的感染控制防护措施、典型皮疹的识别，以及在公共卫生部门指导下及时进行暴露后接种。仅凭退热不能决定解除隔离。'),
  [('B','The typical centrifugal rash pattern is a recognition clue and should prompt appropriate assessment and infection-control measures.','典型的离心性皮疹分布是识别线索，应据此进行适当评估并采取感染控制措施。'),
   ('C','Fever resolution alone does not establish that isolation is no longer needed; follow infection-control and public health guidance.','仅凭退热不能判断是否不再需要隔离；应遵循感染控制及公共卫生部门指导。'),
   ('E','Prompt post-exposure vaccination guided by public health may prevent disease or reduce severity.','在公共卫生部门指导下及时进行暴露后接种，可能预防疾病或减轻病情。')]),'W A5 rationale.correct and byChoice B/C/E exact.')])
# B1
I='gemini_jun05_a_sata_diabetes_sick_day_24'
edit(G,I,'B1',[(['options'],opts(G,I,[('B','Check for ketones during illness, including when glucose is not elevated, and whenever symptoms of ketoacidosis occur, following the sick-day plan.','生病期间即使血糖没有升高也应按病日管理计划检测酮体；出现酮症酸中毒症状时也应检测。'),('D','Drink fluids regularly to prevent dehydration; choose carbohydrate-containing fluids as needed according to your glucose level and sick-day plan.','定时饮用液体以防脱水；根据血糖水平和病日管理计划，必要时选择含碳水化合物的饮品。')]),'W B1 options B/D exact. Key A,B,D,E max 4 kept.'),
 (['rationale'],rat(G,I,T('Illness can raise or lower blood glucose. Check glucose frequently (at least every 4 hours or more often per plan) and check ketones during illness, marked hyperglycemia, or symptoms of ketoacidosis. Continue basal insulin; meal and correction doses may need adjustment under the individualized sick-day plan. Prevent dehydration and use carbohydrate-containing fluids as needed when intake or glucose is low. Persistent fever warrants contacting the provider; ketones or symptoms of DKA require prompt medical assessment, and inability to keep liquids down or difficulty breathing warrants urgent care.','生病可使血糖升高或降低。应频繁监测血糖（至少每4小时一次，或按计划增加频次），并在生病、血糖明显升高或出现酮症酸中毒症状时检测酮体。继续使用基础胰岛素；餐时和纠正剂量可能需要根据个体化病日管理计划调整。预防脱水；进食不足或血糖偏低时按需要饮用含碳水化合物的饮品。持续发热应联系医疗服务提供者；出现酮体或糖尿病酮症酸中毒症状需及时就医评估，无法保留液体或呼吸困难则需紧急就医。'),
  [('B','Illness and symptoms of ketoacidosis are themselves indications for ketone testing; do not wait for glucose to exceed a fixed threshold.','生病及出现酮症酸中毒症状本身就是检测酮体的指征，不要等到血糖超过某个固定阈值才检测。'),
   ('C','Do not stop basal insulin during illness, even if unable to eat. Follow the prescribed sick-day plan for meal and correction insulin adjustments and seek guidance if unsure.','即使生病无法进食，也不要停用基础胰岛素。餐时和纠正胰岛素按医嘱的病日管理计划调整，不确定时应寻求指导。'),
   ('D','Regular fluids reduce dehydration risk. Water or sugar-free drinks are useful when glucose is high; carbohydrate-containing fluids may be needed when food intake is inadequate or glucose is low, according to the sick-day plan.','定时补充液体可降低脱水风险。血糖偏高时可选择水或无糖饮品；进食不足或血糖偏低时，可能需要根据病日管理计划补充含碳水化合物的饮品。')]),'W B1 rationale.correct and byChoice B/C/D exact.'),
 (['testTakingStrategy'],T('In type 1 diabetes, continue basal insulin during illness. Monitor glucose and ketones, maintain hydration, and follow the individualized sick-day and emergency-care plan rather than waiting for a single glucose cutoff.','1型糖尿病患者生病时应继续基础胰岛素，监测血糖和酮体、维持水分，并遵循个体化病日管理和紧急就医计划，而非等到血糖达到某个固定阈值。'),'W B1 strategy exact.')])
# B2
I='trad_ppt_02'
edit(G,I,'B2',[(['stem'],T('A nurse is monitoring a client receiving digoxin for heart failure. Which findings are possible manifestations of digoxin toxicity, rather than risk factors for toxicity? Select all that apply.','护士正在监测因心力衰竭接受地高辛治疗的患者。哪些发现可能是地高辛中毒的临床表现，而非中毒危险因素？（多项选择）'),'W B2 stem exact.'),
 (['rationale'],rat(G,I,T('Anorexia and nausea, visual changes such as yellow halos, and bradycardia or other arrhythmias may indicate digoxin toxicity. These findings need not occur in a fixed sequence. Hypokalemia increases susceptibility to toxicity but is a risk factor, not a characteristic manifestation of digoxin toxicity; it still requires assessment.','食欲减退、恶心、黄视或黄色光晕等视觉改变，以及心动过缓或其他心律失常均可能提示地高辛中毒。这些表现并不按固定顺序发生。低钾血症会增加中毒风险，但属于危险因素，并非地高辛中毒的典型临床表现，仍需评估处理。'),
  [('A','Anorexia and nausea are common gastrointestinal manifestations of digoxin toxicity, but may occur before, with, or after cardiac manifestations.','食欲减退和恶心是地高辛中毒常见的胃肠道表现，但可发生于心脏表现之前、同时或之后。'),
   ('D','Hypokalemia predisposes to digoxin toxicity and needs assessment, but does not by itself identify a manifestation caused by digoxin toxicity.','低钾血症使患者更易发生地高辛中毒，需要评估，但其本身并不能确定是地高辛中毒所致的表现。')]),'W B2 rationale.correct and byChoice A/D exact. Key A,B,C max 3 kept.'),
 (['testTakingStrategy'],T('Recognize possible gastrointestinal, visual, and cardiac signs together; do not wait for a particular sequence before assessing suspected digoxin toxicity.','识别可能的胃肠道、视觉和心脏表现；怀疑地高辛中毒时应及时评估，不要等待某种固定的症状出现顺序。'),'W B2 strategy exact.')])
# B3
I='trad_batchD_22'
edit(G,I,'B3',[(['stem'],T('A nurse is assessing a client following orthopedic surgery. Which findings are most typical of lower-extremity deep vein thrombosis (DVT)? Select all that apply.','护士正在评估一名骨科手术后的患者。哪些发现最符合下肢深静脉血栓形成（DVT）的典型表现？（多项选择）'),'W B3 stem exact.'),
 (['rationale'],rat(G,I,T('Unilateral swelling, calf pain or tenderness, and localized warmth or redness are typical DVT findings, but symptoms alone do not confirm a diagnosis. Bilateral edema is less typical of a localized DVT. A new pale, cool postoperative foot is concerning for compromised arterial perfusion and requires immediate neurovascular assessment and urgent escalation, even though it is not a typical DVT finding.','单侧肿胀、小腿疼痛或压痛、局部发热或发红是深静脉血栓形成的典型表现，但仅凭症状不能确诊。双侧水肿不太符合局部深静脉血栓形成。术后足部新出现苍白、发凉提示动脉灌注可能受损，需要立即进行神经血管评估并紧急升级处理，虽然它并非深静脉血栓形成的典型表现。'),
  [('A','Unilateral swelling is a typical finding in lower-extremity DVT, but additional assessment and diagnostic testing are required.','单侧肿胀是下肢深静脉血栓形成的典型表现，但仍需进一步评估及诊断检查。'),
   ('B',"Calf pain or tenderness can occur with DVT; it is nonspecific and should be evaluated without provoking symptoms to test Homan's sign.",'小腿疼痛或压痛可见于深静脉血栓形成，但并无特异性；应进行评估，无需通过诱发症状来检查霍曼征。'),
   ('C','Bilateral ankle edema is less typical of a localized DVT and may reflect systemic fluid issues. It still warrants assessment based on the clinical context.','双侧踝部水肿不太符合局部深静脉血栓形成，可能与全身性液体平衡问题有关，仍应结合临床情况进行评估。'),
   ('E','A pale, cool postoperative foot may signal impaired arterial circulation. Assess neurovascular status and escalate immediately; it is not selected because this question asks for typical DVT findings.','术后足部苍白、发凉可能提示动脉血液循环受损。应立即评估神经血管状态并紧急升级处理。本题询问深静脉血栓形成的典型表现，故不选此项。')]),'W B3 rationale.correct and byChoice A/B/C/E exact. Key A,B,D max 3 kept.'),
 (['testTakingStrategy'],T('Unilateral swelling, tenderness, warmth, or redness raises concern for DVT. Do not diagnose by appearance alone or ignore a pale, cold limb; that can signal a separate vascular emergency.','单侧肿胀、压痛、发热或发红提示可能存在深静脉血栓形成。不可仅凭外观确诊，也不要忽视苍白、发凉的肢体，因为这可能提示另一种血管急症。'),'W B3 strategy exact.')])
# B4
I='easy_adult_health_04'
edit(G,I,'B4',[(['stem'],T('A client who has been prescribed mealtime insulin asks why they need to check their blood glucose before meals. What is the nurse\'s best response?','一名已获处方使用餐时胰岛素的患者询问为什么需要餐前监测血糖。护士的最佳回答是什么？'),'W B4 stem exact.'),
 (['options'],opts(G,I,[('C','It helps determine whether a glucose correction is needed and guides your mealtime insulin dose according to your prescribed plan.','它有助于判断是否需要纠正血糖，并按您的处方方案指导餐时胰岛素剂量。')]),'W B4 keyed option C exact. Key C max 1 kept.'),
 (['rationale'],rat(G,I,T('Premeal glucose testing helps identify whether a correction is needed and whether glucose is low before giving insulin. Mealtime insulin coverage follows the prescribed meal dose or carbohydrate ratio; the correction component is based on the measured glucose and prescribed correction plan. Blood glucose alone does not determine the carbohydrate coverage dose.','餐前监测血糖有助于判断是否需要纠正血糖，也可识别给药前是否存在低血糖。餐时胰岛素的食物覆盖剂量按照处方餐时剂量或胰岛素与碳水化合物比值确定；纠正剂量根据实测血糖及处方纠正方案确定。单凭血糖不能确定食物覆盖剂量。'),
  [('C','The premeal reading informs the correction component and identifies low glucose; the meal coverage component follows the prescribed meal or carbohydrate-based plan.','餐前血糖用于指导纠正剂量，并可识别低血糖；食物覆盖剂量则根据处方餐时或碳水化合物计量方案确定。')]),'W B4 rationale.correct and byChoice C exact.'),
 (['testTakingStrategy'],T('Distinguish the insulin dose for meal carbohydrates from the correction dose for current blood glucose.','区分用于覆盖餐中碳水化合物的胰岛素剂量与用于纠正当前血糖的剂量。'),'W B4 strategy exact.')])
# B5
I='gen_psi_batch1_1'
edit(G,I,'B5',[(['rationale'],rat(G,I,T('The open-ended invitation to describe plans for returning to work encourages the client to share goals, understanding, and concerns without judgment. It helps the nurse assess coping and what matters to the client without assuming denial or immediately contradicting the client.','开放式地邀请患者描述重返工作的计划，可鼓励其在不受评判的情况下表达目标、对病情的理解和担忧。护士借此评估患者如何应对疾病及其重视的事情，而不是预设患者处于否认状态或立即反驳。'),
  [('A','This response assumes difficulty accepting the diagnosis without enough information and may close off communication.','该回答在信息不足的情况下预设患者难以接受诊断，可能阻碍沟通。'),
   ('C','This open-ended response lets the client elaborate on plans, feelings, goals, and understanding of the illness.','这一开放式回答让患者进一步表达计划、感受、目标及对疾病的理解。'),
   ('D',"Claiming to know how the client feels and immediately contradicting the client's perspective may discourage further conversation. Explore the client's understanding first.",'声称了解患者感受并立即反驳其观点，可能使患者不愿继续交流。应先了解患者对病情的理解。')]),'W B5 rationale.correct and byChoice A/C/D exact. Key C max 1 kept.'),
 (['testTakingStrategy'],T('Choose an open-ended, nonjudgmental response that invites the client to share their perspective. Do not infer a psychological defense mechanism from a single statement.','选择开放式、不带评判、鼓励患者表达自身观点的回答。不要仅凭一句话推断某种心理防御机制。'),'W B5 strategy exact.')])
# B7
I='trad_batchC_05'
gl=copy.deepcopy(load(G)[I]['glossary']); x=[e for e in gl if e['termEn']=='Passive Immunity']; assert len(x)==1 and x[0]['defZh']=='通过接种预先形成的抗体而获得的免疫力。'; x[0]['defZh']='通过获得预先形成的抗体（如经胎盘、母乳或免疫球蛋白）而产生的免疫力。'
edit(G,I,'B7',[(['rationale'],rat(G,I,None,[('C','Breastfeeding is associated with a lower risk of childhood obesity; it does not guarantee prevention, and many other factors affect weight.','母乳喂养与儿童肥胖风险较低有关，但并不能保证预防肥胖；体重还受许多其他因素影响。')]),'W B7 byChoice C exact. Key A,B,C,E max 4 kept.'),
 (['testTakingStrategy'],T("Breastfeeding offers health benefits, but breastfed infants still need vitamin D from the first days of life. Discuss iron needs and supplementation separately with the infant's healthcare provider; introduce iron-rich complementary foods around 6 months.",'母乳喂养具有健康益处，但母乳喂养的婴儿从出生后最初几天起仍需补充维生素D。铁的需要量和补充方案应单独与婴儿的医疗服务提供者讨论，约6个月时引入富含铁的辅食。'),'W B7 strategy exact.'),
 (['glossary'],gl,'Neon B7 glossary[Passive Immunity].defZh exact, selected by the consensus (antibodies are acquired, not only by inoculation).')])
# B8
I='gpt_deepen_2026_06_22_moc_08'
edit(P,I,'B8',[(['rationale'],rat(P,I,T('The handoff identifies the pending sputum culture, but it does not establish who will follow up, when the result will be checked, or what actions or notifications are needed if the result changes care. The sending and receiving teams should explicitly agree on the follow-up plan.','交接已提到待报告的痰培养，但未明确由谁负责追踪、何时查看结果，以及结果可能改变护理或治疗时需采取哪些行动或通知谁。交接双方应明确共同确认后续追踪计划。'),
  [('s4','The culture is already mentioned; the missing element is an explicit follow-up plan, including ownership, timing, and action if results require a change in care.','记录已提及该培养；缺少的是明确的后续追踪计划，包括责任人、时间安排以及结果需要改变护理或治疗时的行动。')]),'W B8 rationale.correct and byChoice s4 exact. Stem, segments and key s4 max 1 kept.'),
 (['testTakingStrategy'],T('In handoff questions, check not only whether pending results are named but also whether follow-up actions, timing, and responsibility are clear.','交接题中不仅要确认是否提及待报告结果，还要确认后续行动、时间安排和责任人是否明确。'),'W B8 strategy exact.')])
# B9
I='gpt_case_pressure_injury_prevention_mobility_01_bowtie'
edit(P,I,'B9',[(['rationale'],rat(P,I,T('The coccygeal Stage 1 pressure injury is improving, but a new non-blanchable heel area precisely at the shifted boot strap suggests device-related pressure injury and the need to correct offloading. Persistent limited intake also threatens tissue tolerance and healing. Modify the offloading and nutrition plans and monitor the actual skin findings and intake against nutrition goals.','尾骨处1期压力性损伤正在改善，但移位护足靴带接触位置新出现不可压褪色的足跟皮肤区域，提示器械相关压力性损伤，需要纠正减压措施。持续摄入不足也会影响组织耐受性和愈合。应调整减压及营养计划，并监测实际皮肤表现以及摄入量是否达到营养目标。'),
  [('bt_cond_skin','The improving coccygeal pressure injury, new heel finding exactly at the boot strap contact site, and limited intake are most consistent with ongoing pressure-injury risk and a new device-related heel injury.','尾骨处压力性损伤正在改善、足跟新发现恰好位于护足靴带接触位置，以及摄入不足，最符合持续存在的压力性损伤风险及新出现的器械相关足跟损伤。'),
   ('bt_cond_ssi','A focal heel finding exactly matching device contact better supports pressure-related injury than surgical-site infection. The stem does not provide incision findings, temperature, or laboratory results to exclude infection.','与器械接触位置完全吻合的局部足跟发现更支持压力相关损伤，而非手术部位感染。题干未提供切口表现、体温或实验室结果，不能据此排除感染。'),
   ('bt_cond_dvt','The heel finding is focal and precisely matches the displaced boot strap. That distribution favors pressure-related injury; the stem does not provide sufficient data to exclude DVT.','足跟发现局限于局部，恰好与移位护足靴带接触位置吻合。这种分布更支持压力相关损伤；题干没有提供足够资料排除深静脉血栓形成。'),
   ('bt_action_stopturns','Improving mobility alone does not establish that pressure risk has resolved. Reassess the individualized repositioning schedule based on mobility, skin status, and pressure tolerance rather than stopping it automatically.','活动能力改善本身并不说明压力性损伤风险已经消除。应根据活动能力、皮肤状态和压力耐受性重新评估个体化翻身与体位调整计划，不应自动停止。'),
   ('bt_param_skin','Serial assessments of the coccygeal and heel skin directly track recovery or deterioration and help evaluate the pressure-relief plan.','连续评估尾骨处及足跟的皮肤状况可直接追踪改善或恶化，并帮助评价减压计划。'),
   ('bt_param_hgb','Hemoglobin can be relevant to general postoperative assessment, but it is not the most direct measure of skin injury evolution or whether nutritional goals are met.','血红蛋白可用于一般术后评估，但不是衡量皮肤损伤变化或营养目标达成情况最直接的指标。')]),'W B9 rationale.correct and six byChoice entries exact (seven paired fields). Optional stem color addition NOT applied, per consensus. Keys, tokens and max 5 kept.')])
# C
I='gemini_b9_01'
m=copy.deepcopy(load(G)[I]['matrix']); x=[r for r in m['rows'] if r['id']=='r4']; assert len(x)==1
x[0]['en']='At admission the client needed three pillows to sleep because of shortness of breath when lying flat; today the client needs three pillows for the same reason.'
x[0]['zh']='入院时患者因平卧呼吸困难需垫三个枕头才能入睡；今天患者因同样的原因仍需垫三个枕头。'
edit(G,I,'C',[(['matrix'],m,'Consensus neutral r4 row exact (same pillow count and symptom at baseline and today, without the answer label). Rows, columns, mode and key r1c1/r2c1/r3c2/r4c2 max 4 kept; old skip stays uncredited.'),
 (['rationale'],rat(G,I,T("Crackles retreating to the bases and weight loss during diuretic treatment are consistent with improving congestion. BNP remains at the admission value, and the client's orthopnea remains unchanged from admission; these two findings therefore indicate no change in the respective markers, not necessarily lack of overall improvement. Persistent orthopnea warrants ongoing assessment and follow-up.",'利尿治疗期间湿啰音范围缩小至肺底且体重下降，符合充血改善的表现。BNP维持入院时数值，患者的端坐呼吸症状较入院时未改善；因此这两项指标各自提示无变化，但并不意味着患者整体未改善。持续存在的平卧呼吸困难仍需继续评估及追踪。')),'W C rationale.correct exact.'),
 (['testTakingStrategy'],T("Compare each present finding with its documented pretreatment baseline; a symptom's presence alone does not show whether it improved or worsened.",'将每项当前发现与已记录的治疗前基线比较；仅凭症状仍然存在，无法判断其改善或恶化。'),'W C strategy exact.')])
for x in g.write('MAINT-2026-12-27-FB01-W10-CONSENSUS','2026-12-27-fb01-w10-consensus','W10 consensus (13 items, B6 held)','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
