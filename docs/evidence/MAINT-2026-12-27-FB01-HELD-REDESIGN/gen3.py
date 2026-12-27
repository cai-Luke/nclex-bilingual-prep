import sys,os,json
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt3')
g=Gen(); log=[]
def T(en,zh): return {'en':en,'zh':zh}
def put(b,i,key,after,note):
  rec=load(b)[i]; before=rec.get(key,DEL)
  assert before!=after
  g.ops.setdefault(b,[]).append(dict(id=i,path=[key],before=before,after=after,note=note)); log.append((i,key))
NEW='NEW WORDING by Claude under Luke\'s held-item disposition {d} (2026-12-27); needs non-Claude review before merge.'
# ---------- 1. restraint gen_sic_batch1_07: compromised circulation (Luke #8: redesign; Astra S26 R3 preferred "recognition of compromised circulation")
R='gen_sic_batch1_07'; n=NEW.format(d='#8 (s26 Q23; Astra S26 R3 preferred redesign direction)')
put('gemini',R,'stem',T("A client is in bilateral soft wrist restraints for violent behavior that endangered staff. During a scheduled check, the nurse finds the client's right hand cool and pale, with a capillary refill time of 4 seconds, and the client reports numbness in the fingers. The left hand is warm and pink. What is the nurse's priority action?",
 "一名患者因危及工作人员的暴力行为而使用双侧软质腕部约束带。定时检查时，护士发现患者右手发凉、苍白，毛细血管再充盈时间为 4 秒，患者诉手指麻木。左手温暖、红润。护士应优先采取哪项措施？"),n)
put('gemini',R,'options',[
 {'id':'B','en':'Document the findings and recheck the hand at the next scheduled check','zh':'记录这些发现，并在下一次定时检查时再评估该手'},
 {'id':'D','en':'Request an order to change to a different restraint before adjusting the wrist restraint','zh':'在调整腕部约束带之前，先申请改用其他约束方式的医嘱'},
 {'id':'A','en':'With enough staff present for safety, release the right wrist restraint and reassess circulation in the hand','zh':'在有足够人员保障安全的情况下，松开右腕约束带，并重新评估该手的血液循环'},
 {'id':'C','en':'Elevate the right hand on a pillow and leave the restraint as applied','zh':'保持约束带原样，将右手垫枕抬高'}],n+' Option IDs and key A unchanged; all option text new.')
put('gemini',R,'rationale',{'correct':T("A cool, pale hand with slow capillary refill and numbness distal to a restraint shows compromised neurovascular status, most likely from a restraint that is too tight. The nurse relieves the cause at once: with enough staff present to keep the client and staff safe, release the restraint and reassess the hand. Reapply only if a restraint is still needed, correctly fitted so that two fingers fit under it. Then notify the provider and document the findings, actions and the client's response.",
 "约束部位远端的手发凉、苍白、毛细血管再充盈缓慢并伴麻木，提示神经血管状态受损，最可能是约束带过紧所致。护士应立即解除原因：在有足够人员保障患者和工作人员安全的情况下，松开约束带并重新评估该手。仅在仍需约束时重新使用，并调整到可容纳两指的松紧度。随后通知医生，并记录所见、所采取的措施及患者的反应。"),
 'byChoice':[
 {'refId':'A','en':'Releasing the restraint removes the likely cause of the impaired circulation, and having enough staff present keeps the release safe.','zh':'松开约束带可去除循环受损的可能原因；有足够人员在场可确保松开过程安全。'},
 {'refId':'B','en':'Waiting until the next check leaves a hand with impaired circulation at risk of injury. Documentation follows action.','zh':'等到下一次检查会使循环受损的手面临损伤风险。应先处理，再记录。'},
 {'refId':'C','en':'Elevation does not relieve compression from a tight restraint, so the cause remains.','zh':'抬高不能解除过紧约束带造成的压迫，病因仍然存在。'},
 {'refId':'D','en':'Seeking a different restraint order delays relief of the compression; the hand needs attention now.','zh':'申请其他约束医嘱会延误解除压迫；该手需要立即处理。'}]},n)
put('gemini',R,'testTakingStrategy',T('When a device such as a restraint causes signs of impaired circulation, remove the cause first. Documentation, notification and order changes come after the limb is safe.','当约束带等器具导致循环受损征象时，应先去除原因。记录、通知和更改医嘱都应在肢体安全之后进行。'),n)
# ---------- 2. catatonia gen_psi_batch1_7 (Luke #15 A)
C='gen_psi_batch1_7'; n=NEW.format(d='#15 A (s31 Q59; Astra S31 A7 suggested direction)'); rec=load('gemini')[C]
put('gemini',C,'stem',T("A client with schizophrenia is mute and holds an unusual fixed posture for long periods. When the nurse repositions the client's arm, there is slight, even resistance and the arm stays where it is placed ('waxy flexibility').",
 "一名精神分裂症患者缄默不语，长时间保持一种异常的固定姿势。护士改变其手臂位置时，可感到轻微而均匀的阻力，手臂随后停留在被摆放的位置（“蜡样屈曲”）。"),n+' Adds mutism and describes waxy flexibility (Astra S31 A7 wording basis).')
put('gemini',C,'clozeStem',T('The nurse identifies this as {{1}}, a disturbance mainly in the {{2}} symptom domain.','护士将其识别为 {{1}}，主要属于 {{2}} 症状领域的障碍。'),n)
dd=json.loads(json.dumps(rec['dropdowns'])); d2=dd[1]; assert d2['id']=='2' and d2['correct']=='o1'
for o in d2['options']:
  if o['id']=='o1': o['en'],o['zh']='psychomotor','精神运动'
put('gemini',C,'dropdowns',dd,n+' Dropdown 2 option o1 "positive" -> "psychomotor" (key ID o1 unchanged); dropdown 1 unchanged.')
put('gemini',C,'rationale',{'correct':T("Mutism, sustained abnormal posturing and waxy flexibility are signs of catatonia; the diagnosis usually needs at least three such signs, and all three are present. Current classifications such as ICD-11 place catatonia among psychomotor disturbances, separate from the positive and negative symptom dimensions. Some older textbooks grouped catatonia with positive symptoms, but that label is no longer used.",
 "缄默、持续异常姿势和蜡样屈曲都是紧张症的表现；诊断通常需要至少三项此类表现，本例三项均具备。ICD-11 等现行分类将紧张症归入精神运动障碍，与阳性和阴性症状维度相区分。部分较早的教材曾把紧张症归为阳性症状，但这一归类已不再使用。")},n)
put('gemini',C,'testTakingStrategy',T('Link motor findings such as posturing, waxy flexibility and mutism to catatonia, and classify it by what is disturbed: movement and behavior (psychomotor), not perception or thought content.','将固定姿势、蜡样屈曲、缄默等运动表现与紧张症联系起来，并按受累领域归类：受影响的是运动和行为（精神运动），而不是知觉或思维内容。'),n)
# ---------- 3. gap_50_bcc_12 bladder scan -> protocol-application MC (Luke #18; Workasaurus S21 A12/B4 stem)
B='gap_50_bcc_12'; n=NEW.format(d='#18 (gap_50_bcc_12; stem is Workasaurus S21 A12/B4 exact EN/ZH, key concept per Workasaurus)')
put('gemini',B,'itemType','multiple_choice',n+' fill_in_blank -> multiple_choice.')
put('gemini',B,'stem',T('A postoperative adult has been unable to void for the past 6 hours and reports suprapubic pain. The bladder scan shows 350 mL. This unit calls for intermittent catheterization at a bladder volume of at least 300 mL with symptoms or at least 500 mL without symptoms. Which action follows the protocol?',
 '一名术后成人患者已连续 6 小时无法排尿，并诉耻骨上区疼痛。膀胱扫描显示尿量为 350 mL。本病区规定，有症状时膀胱尿量达到 300 mL、无症状时达到 500 mL，应进行间歇导尿。哪项措施符合该规程？'),n+' Stem: Workasaurus exact text.')
put('gemini',B,'blanks',DEL,n+' Removes the recall blank.')
put('gemini',B,'options',[
 {'id':'C','en':'Repeat the bladder scan in 2 hours, because the volume is below 500 mL','zh':'2 小时后复查膀胱扫描，因为尿量低于 500 mL'},
 {'id':'A','en':'Perform intermittent catheterization per protocol','zh':'按规程进行间歇导尿'},
 {'id':'D','en':'Encourage oral fluids and reassess in 4 hours','zh':'鼓励经口饮水，4 小时后再评估'},
 {'id':'B','en':'Insert an indwelling urinary catheter and leave it in place','zh':'留置导尿管并保留'}],n+' Option A is Workasaurus\'s key concept, exact text; B, C, D new.')
put('gemini',B,'correct',['A'],n)
put('gemini',B,'rationale',{'correct':T('The client has symptoms of urinary retention (suprapubic pain), so the unit\'s 300 mL threshold for symptomatic clients applies, and 350 mL meets it. The protocol calls for intermittent catheterization, which relieves retention with less infection risk than leaving an indwelling catheter in place. The 500 mL threshold applies only to clients without symptoms.',
 '患者有尿潴留症状（耻骨上区疼痛），因此适用本病区针对有症状患者的 300 mL 阈值，350 mL 已达到该标准。规程要求进行间歇导尿，与留置导尿管相比，间歇导尿既能解除尿潴留，感染风险也更低。500 mL 阈值仅适用于无症状的患者。'),
 'byChoice':[
 {'refId':'A','en':'Symptomatic retention at 350 mL meets the 300 mL threshold, and the protocol specifies intermittent catheterization.','zh':'有症状且尿量 350 mL，达到 300 mL 阈值，规程规定进行间歇导尿。'},
 {'refId':'B','en':'The protocol calls for intermittent catheterization; leaving an indwelling catheter in place adds infection risk without an indication.','zh':'规程要求间歇导尿；无指征留置导尿管会增加感染风险。'},
 {'refId':'C','en':'The 500 mL threshold is for clients without symptoms. This client has suprapubic pain, so 300 mL applies and action is due now.','zh':'500 mL 阈值适用于无症状患者。该患者有耻骨上区疼痛，适用 300 mL 阈值，应立即处理。'},
 {'refId':'D','en':'More fluid adds to a bladder that cannot empty and delays the protocol action the client now meets.','zh':'在膀胱无法排空时增加饮水会加重充盈，并延误患者已符合的规程措施。'}]},n)
put('gemini',B,'testTakingStrategy',T('When a protocol gives different thresholds, first decide which condition the client meets (here, symptoms are present), then compare the measurement with that threshold.','规程给出不同阈值时，先判断患者符合哪种情况（本题为有症状），再将测量值与相应阈值比较。'),n)
# ---------- 4. gap_50_mc_13 wrong-dose response MC (Luke #18; Pro W9 A4 HOLD direction; route-neutral ZH)
M='gap_50_mc_13'; n=NEW.format(d='#18 (gap_50_mc_13; GPT Pro W9 A4 HOLD direction: clinical decision on immediate care, notification and reporting; route-neutral ZH)')
put('gemini',M,'itemType','multiple_choice',n+' fill_in_blank -> multiple_choice.')
put('gemini',M,'stem',T('A nurse realizes that a client received an incorrect dose of a medication 10 minutes ago. Which action should the nurse take first?','护士发现 10 分钟前给患者的药物剂量有误。护士应首先采取哪项措施？'),n+' ZH opening clause is Pro\'s route-neutral wording.')
put('gemini',M,'blanks',DEL,n+' Removes the 24-hour recall blank (no defensible universal deadline per Pro).')
put('gemini',M,'options',[
 {'id':'B','en':'Notify the provider of the error','zh':'向医生报告该差错'},
 {'id':'D','en':"Note in the client's medical record that an incident report was completed",'zh':'在患者病历中注明已填写不良事件报告'},
 {'id':'A','en':"Assess the client, including vital signs and any effects of the medication",'zh':'评估患者，包括生命体征及药物可能产生的影响'},
 {'id':'C','en':'Complete an incident report','zh':'填写不良事件报告'}],n)
put('gemini',M,'correct',['A'],n)
put('gemini',M,'rationale',{'correct':T("After a medication error, the nurse first assesses the client for any effects of the wrong dose, then notifies the provider and carries out any new orders. An incident report is completed within the time the facility's policy sets. It is a quality and safety document, so the client's medical record describes the event and the care given but does not mention the incident report.",
 '发生给药差错后，护士应先评估患者是否出现错误剂量所致的影响，然后通知医生并执行新的医嘱。不良事件报告应在机构政策规定的时间内填写。它属于质量与安全文件，因此患者病历应记录事件经过和所给予的护理，但不提及不良事件报告。'),
 'byChoice':[
 {'refId':'A','en':"The client's safety comes first: assessment shows whether the wrong dose is causing harm and what the provider needs to know.",'zh':'患者安全优先：评估可判断错误剂量是否造成损害，以及需要向医生报告哪些信息。'},
 {'refId':'B','en':'Notifying the provider is required, but it comes after a quick assessment so the report includes the client\'s condition.','zh':'必须通知医生，但应在快速评估之后，以便报告中包含患者的状况。'},
 {'refId':'C','en':'The incident report is required but is completed after the client is assessed and the provider is notified.','zh':'需要填写不良事件报告，但应在评估患者并通知医生之后进行。'},
 {'refId':'D','en':'The incident report is not part of the medical record and should not be referred to there.','zh':'不良事件报告不属于病历内容，不应在病历中提及。'}]},n)
put('gemini',M,'testTakingStrategy',T('After an error, protect the client first: assess, then notify and treat, then report through the facility\'s process.','发生差错后，先保护患者：评估，再通知并处理，然后按机构流程上报。'),n)
from collections import Counter
print(Counter(i for i,_ in log)); json.dump(log,open('/tmp/w35/log3.json','w'))
for x in g.write('MAINT-2026-12-27-FB01-HELD-REDESIGN','2026-12-27-fb01-held-redesign','held-item owner dispositions, batch 3 (redesigns, new wording)','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
