import json,sys
sys.path.insert(0,'/tmp/d27/py')
from lib import Gen,DEL
S=json.load(open('/tmp/d27/s32.json'));g=Gen('/tmp/d27/wt-b')
T=lambda e,z:dict(en=e,zh=z)
O=lambda i,e,z:dict(id=i,en=e,zh=z)
F=lambda i,e,z:dict(refId=i,en=e,zh=z)
def setall(b,i,note,**kw):
  for k,v in kw.items():
    if g.rec(b,i).get(k,DEL)!=v: g.put(b,i,[k],v,note)
SP=lambda q,r:T(*S[q]['rows'][r])
# digoxin
n='S32 Q4 (C2): owner approved not scoring exact order. Stem is the independent reviewer text; options, feedback and rationale are NEW CLAUDE WORDING.'
setall('gpt','gpt_deepen_2026_06_22_b_pharm_03',n,itemType='multiple_choice',
 stem=T("The scheduled dose is digoxin 0.125 mg PO. The order directs the nurse to withhold it for an apical pulse below 60/min or potassium below 3.5 mEq/L. The apical pulse counted for one full minute is 56/min, potassium is 3.2 mEq/L and the client reports nausea and yellow halos. Which response is appropriate now?","患者计划口服地高辛 0.125 mg。医嘱规定，心尖脉低于 60 次/分或血钾低于 3.5 mEq/L 时暂停本次给药。护士测量心尖脉整整 1 分钟，结果为 56 次/分，血钾为 3.2 mEq/L，患者诉恶心并看见黄色光圈。此时应如何处理？"),
 options=[O('B',"Withhold the dose, recheck the apical pulse in 1 hour and give the dose if the pulse is 60/min or higher.","暂停给药，1 小时后复测心尖脉，若达到 60 次/分或以上则给药。"),
  O('D',"Give the dose with food to ease the nausea and ask the laboratory to repeat the potassium level.","让患者随餐服药以减轻恶心，并请检验科复查血钾。"),
  O('A',"Withhold the dose, assess for other signs of toxicity and notify the prescriber now with the findings.","暂停给药，评估有无其他中毒表现，并立即将这些情况报告开方者。"),
  O('C',"Withhold the dose, document the findings and report them to the prescriber at the next scheduled rounds.","暂停给药，记录这些情况，待下次例行查房时再报告开方者。")],
 correct=['A'],
 rationale=dict(correct=T("The pulse and the potassium each meet a hold parameter, so the dose is withheld. Nausea and yellow halos can be signs of digoxin toxicity, and hypokalemia increases that risk. Assess the client further and notify the prescriber promptly with the pulse, potassium, symptoms and held dose. Assessment should not delay that report.","心尖脉和血钾均达到暂停给药的条件，因此应暂停本次给药。恶心和看见黄色光圈可能是地高辛中毒的表现，低钾血症会增加中毒风险。应进一步评估患者，并尽快向开方者报告心尖脉、血钾、症状和已暂停给药的情况。评估不应延误报告。"),
  byChoice=[F('A',"Both hold parameters are met and the client has possible toxicity symptoms, so the prescriber needs this information now.","两项暂停条件均已达到，且患者有可能的中毒症状，开方者需要立即了解这些情况。"),
  F('B',"A later pulse of 60/min or higher would not correct the low potassium or explain the nausea and visual symptoms.","即使稍后心尖脉达到 60 次/分或以上，血钾仍然偏低，恶心和视觉症状的原因也未查明。"),
  F('C',"Withholding the dose is correct, but possible digoxin toxicity with hypokalemia should not wait for scheduled rounds.","暂停给药是正确的，但可能的地高辛中毒合并低钾血症不应等到例行查房时才报告。"),
  F('D',"The order says to withhold the dose. More digoxin could worsen toxicity, and food does not address the cause of the symptoms.","医嘱要求此时暂停给药。继续给予地高辛可能加重中毒，随餐服药也不能解决症状的原因。")]),
 testTakingStrategy=T("Compare each finding with its hold parameter, then ask whether the symptoms make the report urgent.","将每项结果与相应的暂停条件比较，再判断患者的症状是否需要立即报告。"))
# DNR
n='S32 Q53 (C2): owner approved not scoring exact order. Stem is the independent reviewer text plus the select-all line; options, feedback and rationale are NEW CLAUDE WORDING.'
setall('gpt','gpt_deepen_2026_06_22_b_moc1_07',n,itemType='select_all',
 stem=T("An alert adult who can make decisions has an active DNR order and is scheduled for urgent surgery in two hours. The perioperative resuscitation plan has not been discussed. The facility requires an order documenting the agreed plan before transport. Which actions should the nurse take? Select all that apply.","一名清醒且具有决策能力的成人已有有效的不实施心肺复苏（DNR）医嘱，计划于 2 小时后接受紧急手术。团队尚未与患者讨论围手术期的复苏计划。机构要求转运前以医嘱记录商定的计划。护士应采取哪些措施？选择所有适用项。"),
 options=[O('F',"Explain to the client that the DNR order is suspended automatically when anesthesia begins.","向患者说明，麻醉开始后 DNR 医嘱会自动暂停。"),
  O('B',"Ask the client about current wishes for resuscitation during and after surgery.","询问患者目前对术中和术后复苏的意愿。"),
  O('E',"Confirm before transport that the agreed plan has been entered as an order.","转运前确认商定的计划已录入为医嘱。"),
  O('G',"Ask the client to revoke the DNR order so that the surgery can go ahead.","请患者撤销 DNR 医嘱，以便手术能够进行。"),
  O('D',"Notify the surgeon and anesthesia team now that the plan still needs to be discussed with the client.","立即告知外科医生和麻醉团队，仍需与患者讨论该计划。"),
  O('A',"Include the agreed plan in the handoff to the perioperative team.","向围手术期团队交接时说明商定的计划。")],
 correct=['A','B','D','E'],
 rationale=dict(correct=T("A DNR order is neither ignored nor suspended automatically for surgery. The client, surgeon and anesthesia team need to reconsider it together as early as practical. They may keep, modify or temporarily suspend its limits. The nurse clarifies the client's wishes, alerts the team, confirms that the agreed plan is ordered before transport and communicates it in handoff. Some of these steps may overlap.","手术时既不能忽视 DNR 医嘱，也不会自动暂停该医嘱。患者、外科医生和麻醉团队应尽早共同重新讨论，可以维持、修改或暂时中止其中的限制。护士应了解患者的意愿，通知团队，确认转运前已将商定的计划录入为医嘱，并在交接时说明。其中一些步骤可以同时进行。"),
  byChoice=[F('A',"The receiving team needs the agreed plan to act on the client's decisions during and after surgery.","接收团队需要了解商定的计划，才能在术中和术后按照患者的决定采取行动。"),
  F('B',"The client can make decisions, so current wishes guide the discussion.","患者具有决策能力，其目前的意愿是讨论的依据。"),
  F('D',"The responsible physicians must discuss the plan with the client. With surgery in two hours, notify them promptly.","负责的医生必须与患者讨论该计划。距手术仅 2 小时，应尽快通知他们。"),
  F('E',"The facility requires the agreed plan to be documented as an order before transport.","机构要求转运前以医嘱记录商定的计划。"),
  F('F',"Anesthesia does not suspend a DNR order automatically. Any change follows a discussion with the client.","麻醉不会使 DNR 医嘱自动暂停。任何更改都应在与患者讨论后作出。"),
  F('G',"Having surgery does not require the client to give up the DNR order. Pressing for this undermines the client's right to decide.","接受手术并不要求患者放弃 DNR 医嘱。施压要求撤销会损害患者的自主决定权。")]),
 testTakingStrategy=T("Look for actions that bring the client's wishes into a team discussion and carry the agreed plan forward. Reject automatic suspension.","选择能让团队讨论患者意愿并落实商定计划的措施。排除自动暂停 DNR 医嘱的说法。"),
 glossary=[dict(termEn='required reconsideration',termZh='重新考虑讨论',defZh='手术或麻醉前重新讨论 DNR 在围手术期如何适用的过程'),dict(termEn='perioperative',termZh='围手术期',defZh='手术前、手术中和手术后的相关时期'),dict(termEn='handoff',termZh='交接',defZh='把患者关键信息和责任从一名医务人员或团队传递给另一方的过程')])
# trach suction
n='S32 Q9 (C3, supersedes B2): owner approved safe versus unsafe technique. Scenario, correct text, strategy and glossary follow the independent reviewer; rows, columns and row feedback are NEW CLAUDE WORDING.'
C=lambda d:[dict(rowId=r,columnIds=[c]) for r,c in d.items()]
setall('gemini','gemini_jun05_a_or_trach_suction_51',n,itemType='matrix',
 stem=T("An adult with a tracheostomy needs open suctioning for retained secretions. Equipment is ready, monitoring is continuous and the nurse has measured the distance to the tube tip. For each action, select whether the technique is safe or unsafe.","一名留置气管切开套管的成人因分泌物潴留需要开放式吸痰。设备已备妥，患者正接受持续监测，护士已测定至套管末端的距离。请判断每项操作是否安全。"),
 options=DEL,
 matrix=dict(rows=[O('r1',"Advance the catheter gently to the premeasured depth without applying suction","不施加负压，将吸痰管轻柔送至预先测定的深度"),
  O('r2',"Put on sterile gloves, then adjust the oxygen flowmeter with the hand that will hold the catheter","戴好无菌手套后，用将要持吸痰管的手调节氧流量表"),
  O('r3',"Repeat passes one after another without a pause until no secretions return","连续反复吸痰，中间不停顿，直至不再吸出分泌物"),
  O('r4',"Apply suction only while withdrawing the catheter, for no longer than 15 seconds","仅在退出吸痰管时施加负压，时间不超过 15 秒"),
  O('r5',"Push the catheter in until it meets resistance, then start suctioning","将吸痰管推进至遇到阻力，然后开始吸引"),
  O('r6',"Let the client recover and reassess oxygen saturation and breath sounds before deciding on another pass","让患者恢复，重新评估血氧饱和度和呼吸音后，再决定是否再次吸痰")],
  columns=[O('c1','Safe technique','安全操作'),O('c2','Unsafe technique','不安全操作')],selectionMode='single_per_row'),
 correct=C(dict(r1='c1',r2='c2',r3='c2',r4='c1',r5='c2',r6='c1')),
 rationale=dict(correct=SP('Q9','correct text'),byChoice=[
  F('r1',"Use the measured depth for a shallow pass. Leaving suction off during insertion limits oxygen loss and airway injury.","浅吸痰时按预先测定的深度插管。插入时不施加负压，可减少氧气损失和气道损伤。"),
  F('r2',"The flowmeter is not sterile, so the glove is contaminated. Adjust the oxygen before putting on sterile gloves.","氧流量表不是无菌物品，触碰后手套即被污染。应在戴无菌手套前调节给氧。"),
  F('r3',"Back-to-back passes can cause hypoxemia and airway injury. Allow recovery between passes.","连续吸痰可能引起低氧血症和气道损伤。两次吸痰之间应让患者恢复。"),
  F('r4',"Fifteen seconds is the maximum per pass. Stop sooner if the client does not tolerate it.","每次吸引最长为 15 秒。若患者不能耐受，应提前停止。"),
  F('r5',"Pushing to resistance can injure the airway. Use the measured depth and never force the catheter.","推进至遇到阻力可能损伤气道。应按测定的深度插入，不可强行推进。"),
  F('r6',"Reassessment shows how the client tolerated the pass and whether more suctioning is needed.","重新评估可了解患者对吸痰的耐受情况，以及是否需要继续吸痰。")]),
 testTakingStrategy=SP('Q9','strategy'),
 glossary=[dict(termEn='preoxygenation',termZh='预先给氧',defZh='在可能导致血氧下降的操作前，根据患者需要预先给予氧气，以增加氧储备。')])
# delegation
n='S32 Q63 (C6): owner approved a task-by-role table. Correct text, strategy, glossary definitions and the admission-assessment feedback follow Astra Pro; the scenario states role authority after the 2027-01-01 exact-head review and, with the task rows and other feedback, is NEW CLAUDE WORDING.'
sc=S['Q63']['rows']['scenario if retained']
old=g.rec('gemini','gemini_gap_bt_delegation_01')['glossary']
gl=[dict(x) for x in old]
gl[0]['defZh']='在法规和机构政策允许时，将特定护理任务委派给能胜任的人员执行，由护士负责委派决定、监督和评价。'
gl[2]['defZh']='在护士指导和监督下，按法规、机构政策和已验证的能力执行指定辅助护理任务的人员。'
setall('gemini','gemini_gap_bt_delegation_01',n,itemType='matrix',
 stem=T("An RN is planning care for stable adult medical-surgical clients. The UAP is a bedside aide who is authorized for routine point-of-care testing and has no medication privileges. The LPN is qualified for ordinary LPN duties on this unit, including medication administration and work under an established teaching plan. Both have documented competency. The RN is available for supervision and follow-up. For each task, select the team member with the least advanced role who can safely complete it.","RN 正为病情稳定的内外科成人患者安排护理。UAP 是床旁护理员，已获准进行常规床旁检测，但没有给药权限。LPN 具备在本病区履行 LPN 常规职责的资格，包括给药以及按既定宣教计划开展工作。两人均有能力验证记录。RN 可提供监督并跟进结果。请为每项任务选择能够安全完成该任务的最基层岗位人员。"),
 bowtie=DEL,
 matrix=dict(rows=[O('r1',"Complete the initial comprehensive admission assessment","完成入院时的首次综合评估"),
  O('r2',"Obtain and report scheduled fingerstick glucose results","按时测量指尖血糖并报告结果"),
  O('r3',"Reinforce discharge teaching that the RN has already provided","强化 RN 已完成的出院宣教内容"),
  O('r4',"Give scheduled routine oral medications","按时给予常规口服药"),
  O('r5',"Evaluate whether a client understood new teaching about pain control","评价患者是否理解新的疼痛控制宣教"),
  O('r6',"Measure and record oral intake and urine output","测量并记录经口摄入量和尿量")],
  columns=[O('c1','UAP (unlicensed assistive personnel)','UAP（无证辅助人员）'),O('c2','LPN (licensed practical nurse)','LPN（执业助理护士）'),O('c3','RN (registered nurse)','RN（注册护士）')],selectionMode='single_per_row'),
 correct=C(dict(r1='c3',r2='c1',r3='c2',r4='c2',r5='c3',r6='c1')),
 rationale=dict(correct=SP('Q63','correct text'),byChoice=[
  F('r1',*S['Q63']['rows']['feedback[a3]']),F('r2',"The UAP on this unit is authorized for routine point-of-care testing. Obtaining and reporting a result is data collection. Use a single-use safety lancet. The RN interprets the result.","本病区的 UAP 已获准进行常规床旁检测。测量并报告结果属于数据收集。应使用一次性安全采血针。结果由 RN 解读。"),
  F('r3',"An LPN may reinforce an established teaching plan within scope. The RN provides the initial teaching and evaluates learning.","LPN 可在执业范围内按既定计划强化宣教。首次宣教和学习效果评价由 RN 负责。"),
  F('r4',"The UAP on this unit has no medication privileges, so the LPN is the least advanced role that can give these medications. The RN stays responsible for supervision and follow-up.","本病区的 UAP 没有给药权限，因此能够给予这些药物的最基层岗位人员是 LPN。RN 仍负责监督和跟进。"),
  F('r5',"Evaluating learning requires nursing judgment and guides the next step in teaching, so the RN keeps this task.","评价学习效果需要护理判断，并决定下一步宣教，因此应由 RN 完成。"),
  F('r6',"Measuring and recording intake and output is routine data collection for a competent UAP. The RN interprets the totals.","测量并记录出入量属于常规数据收集，可由能胜任的 UAP 完成。结果由 RN 解读。")]),
 testTakingStrategy=SP('Q63','strategy'),glossary=gl)
print(g.write('MAINT-2027-01-02-FB01-S32-CONVERT','maint-2027-01-02-fb01-s32-convert','shard 32 format conversions','dec70ef'))
