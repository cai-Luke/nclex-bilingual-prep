import sys,os,json
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt6')
g=Gen(); log=[]
def T(en,zh): return {'en':en,'zh':zh}
def put(b,i,key,after,note):
  rec=load(b)[i]; before=rec.get(key,DEL)
  if before==after: print('unchanged',i,key); return
  g.ops.setdefault(b,[]).append(dict(id=i,path=[key],before=before,after=after,note=note)); log.append((i,key))
def O(i,en,zh): return {'id':i,'en':en,'zh':zh}
def F(i,en,zh): return {'refId':i,'en':en,'zh':zh}
NN=' Other text is NEW WORDING by Claude; needs non-Claude review.'
SRC='Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S27 {q} owner design fragment: '
# ---------- Q20 ostomy discharge -> MC
I='gpt_fresh_2026_06_22_moc_10'; na=SRC.format(q='Q20')
put('gpt',I,'itemType','multiple_choice',na+'ordered_response -> single best answer.')
put('gpt',I,'stem',T('After hands-on teaching, a client preparing for discharge cannot safely empty or change a new ostomy pouch. No trained helper is available today. The first home-health visit is tomorrow. Which action should the nurse take now to address the discharge barrier?','一名准备出院的新造口患者经实际操作指导后，仍不能安全地排空或更换造口袋。今天没有受过培训的人员可以协助，居家护理人员明天才能首次上门。护士现在应采取哪项措施来处理这一出院障碍？'),na+'stem, exact EN/ZH.')
put('gpt',I,'options',[O('C','Give the client the written instructions and video link to review at home tonight','给患者书面指导和视频链接，让其今晚在家复习'),
 O('A','Notify the provider and case manager so the team can review whether discharge today is safe and what support is needed','通知医生和个案管理人员，以便团队评估今天出院是否安全以及需要哪些支持'),
 O('D','Ask the client to practice alone after discharge and call if the pouch leaks','让患者出院后自行练习，造口袋渗漏时再打电话'),
 O('B','Continue the discharge as planned, because the home-health nurse will teach pouch care tomorrow','按原计划出院，因为居家护理人员明天会教造口袋护理')],na+'Astra concept: prompt team review of safe discharge arrangements (option A).'+NN)
put('gpt',I,'correct',['A'],na+'key A.')
put('gpt',I,'rationale',{'correct':T('The client could not give a safe return demonstration, and no trained helper is available before tomorrow\'s home-health visit. That is a discharge barrier the nurse cannot solve alone: the provider and case manager need to know now so the team can decide whether discharge today is safe and arrange support (for example, more teaching, a trained helper or an earlier home visit). The nurse documents the teaching, the return demonstration and the plan.',
 '患者未能完成安全的回示，且在明天居家护理上门前没有受过培训的人员协助。这是护士无法单独解决的出院障碍：需要立即告知医生和个案管理人员，以便团队判断今天出院是否安全，并安排支持（如增加教学、安排受过培训的协助者或提前上门）。护士应记录教学内容、回示情况和计划。'),
 'byChoice':[F('A','The team needs to know about the unsafe skill now, while discharge arrangements can still change.','团队需要立即了解这一不安全的技能问题，此时出院安排仍可调整。'),
  F('B','Going ahead leaves the client without safe pouch care until tomorrow; the gap needs team review first.','按原计划出院会使患者在明天之前无法安全护理造口袋；应先由团队评估这一缺口。'),
  F('C','The client already watched the video and still could not perform the skill; more reading does not make the night safe.','患者已看过视频仍不能完成操作；再阅读资料并不能保证当晚安全。'),
  F('D','Practicing alone with no safe demonstration risks leaks and skin damage, and a leak is a late signal to call.','在未能安全示范的情况下独自练习，可能导致渗漏和皮肤损伤，而渗漏后再打电话已为时较晚。')]},na.rstrip(': ')+'.'+NN)
put('gpt',I,'testTakingStrategy',T('When a client cannot safely perform a required self-care skill before discharge, choose the action that brings the team in to change the plan, not one that hopes the gap will close at home.','当患者出院前无法安全完成必需的自我护理技能时，应选择让团队参与调整计划的措施，而不是寄希望于回家后再解决。'),na.rstrip(': ')+'.'+NN)
# ---------- Q32 caregiver strain -> MC
I='gpt_gap_2026_06_10_b_or_dementia_caregiver_strain_02'; na=SRC.format(q='Q32')
put('gpt',I,'itemType','multiple_choice',na+'ordered_response -> single best answer.')
put('gpt',I,'stem',T('A spouse caring for a client with dementia says, “I sleep at most 3 hours a night. Yesterday I yelled because I felt I was losing control.” The client has no visible injury. Which risk should the nurse assess immediately?','一名照护失智症患者的配偶说：“我每晚最多睡 3 小时。昨天我感觉自己快要失控了，就大吼起来。”患者未见明显外伤。护士应立即评估哪项风险？'),na+'stem, exact EN/ZH.')
put('gpt',I,'options',[O('B','Whether the spouse\'s sleep schedule could be rearranged','配偶的睡眠时间能否重新安排'),
 O('D','Whether the family can afford respite services','家庭能否负担喘息照护服务的费用'),
 O('A','Whether the spouse has thoughts of harming themself or the client','配偶是否有伤害自己或患者的想法'),
 O('C','The client\'s risk of wandering at night','患者夜间走失的风险')],na+'Astra concept: danger to self and to the person receiving care (option A).'+NN)
put('gpt',I,'correct',['A'],na+'key A.')
put('gpt',I,'rationale',{'correct':T('Severe caregiver strain with a sense of losing control can lead to harm. The absence of visible injury does not rule out danger, so the nurse first asks directly, without judgment, whether the spouse has thoughts of harming themself or the client. The answer decides how urgent the next steps are: protective action now if there is danger, then support such as respite care, community resources and a crisis plan.',
 '照护者压力过大并感到快要失控，可能导致伤害。患者没有明显外伤并不能排除危险，因此护士应首先不带评判地直接询问配偶是否有伤害自己或患者的想法。回答决定后续措施的紧迫程度：若存在危险，应立即采取保护措施；随后提供喘息照护、社区资源和危机计划等支持。'),
 'byChoice':[F('A','Asking directly about thoughts of harming self or the client identifies immediate danger to both people.','直接询问是否有伤害自己或患者的想法，可识别两人面临的即时危险。'),
  F('B','Sleep matters for the support plan, but it is not the immediate risk to assess.','睡眠对支持计划很重要，但不是需要立即评估的风险。'),
  F('C','Wandering is a dementia safety concern, but the statement points to risk from the caregiver\'s loss of control.','走失是失智症的安全问题，但配偶的话提示的是其失控带来的风险。'),
  F('D','Cost of respite care is part of planning after safety has been assessed.','喘息照护的费用属于评估安全之后的计划内容。')]},na.rstrip(': ')+'.'+NN)
put('gpt',I,'testTakingStrategy',T('When a caregiver describes losing control, assess for danger to the caregiver and the person receiving care before planning support.','当照护者描述自己快要失控时，在计划支持之前，应先评估照护者和被照护者是否面临危险。'),na.rstrip(': ')+'.'+NN)
# ---------- Q27 seizure first aid -> select_all
I='gemini_jun05_b_or_seizure_29'; na=SRC.format(q='Q27')
put('gemini',I,'itemType','select_all',na+'ordered_response -> select_all (Astra: prefer a multi-response first-aid question with plausible unsafe actions).')
put('gemini',I,'stem',T('A client begins having a tonic-clonic seizure while sitting in a chair. Which actions should the nurse take? Select all that apply.','一名坐在椅子上的患者开始发生强直-阵挛性癫痫发作。护士应采取哪些措施？选择所有适用项。'),na+'first sentence unchanged; question sentence new.'+NN)
put('gemini',I,'options',[O('E','Place a padded tongue blade between the client\'s teeth','在患者上下牙之间放置包裹好的压舌板'),
 O('B','Gently turn the client onto one side when safe to do so.','在安全可行时，轻柔地帮助患者侧卧。'),
 O('D','Loosen tight clothing around the client\'s neck.','解开患者颈部过紧的衣领。'),
 O('F','Hold the client\'s arms and legs to stop the jerking movements','按住患者的手臂和腿，以制止抽动'),
 O('A','If the client is at risk of falling, gently help the client down to the floor.','若患者有跌落危险，轻轻扶住患者，使其缓慢躺到地面上。'),
 O('C','Move hard or sharp objects away from the client.','将坚硬或尖锐的物品从患者身边移开。')],na+'A and B are Astra\'s exact fragments; D text unchanged; C reworded (was "Clear the surrounding area of sharp objects"); E and F are new unsafe distractors.'+NN)
put('gemini',I,'correct',['A','B','C','D'],na+'key A,B,C,D.')
put('gemini',I,'rationale',{'correct':T('Seizure first aid protects the client from injury and keeps the airway open; these actions are done as the situation allows, not in a fixed order. Lower the client gently to the floor if they could fall, move hard or sharp objects away, turn the client onto one side when it is safe, and loosen tight clothing at the neck. The nurse also times the seizure, watches breathing and calls for help as needed. Nothing is placed in the mouth, and movements are not restrained.',
 '癫痫发作的急救目的是防止患者受伤并保持气道通畅；这些措施视情况进行，没有固定顺序。若患者可能跌落，应轻轻扶其躺到地面上，移开坚硬或尖锐物品，在安全时协助患者侧卧，并松开颈部过紧的衣物。护士还应记录发作时间，观察呼吸，并按需呼叫帮助。不要往口中放任何东西，也不要约束其抽动。'),
 'byChoice':[F('A','Lowering a client who could fall prevents injury from the fall.','让可能跌落的患者躺到地面上，可防止跌倒受伤。'),
  F('B','Side-lying helps saliva drain and keeps the airway clear.','侧卧有助于唾液流出，保持气道通畅。'),
  F('C','Removing hard or sharp objects prevents injury during the jerking phase.','移开坚硬或尖锐物品，可防止抽动期间受伤。'),
  F('D','Loosen restrictive clothing around the neck to help the client breathe.','松开颈部过紧的衣物，以利于呼吸。'),
  F('E','Objects in the mouth can break teeth, cause injury or block the airway; the client cannot swallow the tongue.','口中放置物品可能导致牙齿断裂、受伤或阻塞气道；患者不会吞下舌头。'),
  F('F','Restraining movements can cause injury and does not stop the seizure.','约束抽动可能造成损伤，也无法终止发作。')]},na+'byChoice D is Astra\'s exact fragment.'+NN)
put('gemini',I,'testTakingStrategy',T('For seizure first aid, choose actions that protect from injury and support breathing; rule out anything placed in the mouth or used to restrain movement.','癫痫发作急救应选择防止受伤和支持呼吸的措施；排除往口中放置物品或约束抽动的做法。'),na.rstrip(': ')+'.'+NN)
# ---------- Q8 withdrawal transfer -> select_all
I='gpt_format7b_ambulatory_withdrawal_transfer'; na=SRC.format(q='Q8'); old={o['id']:o for o in load('gpt')[I]['options']}
put('gpt',I,'itemType','select_all',na+'ordered_response -> select_all ("an action set with distractors").')
put('gpt',I,'stem',T('An adult receiving outpatient alcohol-withdrawal care has daily visits. The clinic requires transfer for persistent vomiting, new confusion or hallucinations, a seizure, worsening illness, excessive sedation, resumed drinking, fainting or unstable vital signs. Today the client is newly confused, continues to vomit and has a blood pressure of 84/50 mm Hg. Which actions should the nurse take while arranging emergency transfer? Select all that apply.','一名成人接受门诊酒精戒断治疗，每日复诊。门诊规定，如出现持续呕吐、新发意识混乱或幻觉、抽搐发作、病情恶化、过度镇静、再次饮酒、晕厥或生命体征不稳定，应转至更高级别的医疗机构。今天患者新出现意识混乱、持续呕吐，血压为 84/50 mm Hg。护士在安排紧急转运时应采取哪些措施？选择所有适用项。'),na+'stem, exact EN/ZH, plus "Select all that apply."')
put('gpt',I,'options',[old['structured_handoff'],O('recheck_before_deciding','Recheck the blood pressure in 1 hour before deciding whether transfer is needed','1 小时后复测血压，再决定是否需要转运'),old['urgent_transfer'],
 O('repeat_assessment','Keep reassessing vital signs and mental status while transport is arranged','在安排转运期间持续复评生命体征和意识状态'),
 O('private_vehicle','Let a family member drive the client to the emergency department to save time','为节省时间，让家属开车送患者去急诊科'),old['support_during_transfer']],na+'urgent_transfer, support_during_transfer and structured_handoff text unchanged; repeat_assessment reworded so it no longer has to come before activating transfer (Astra); two new distractors.'+NN)
put('gpt',I,'correct',['urgent_transfer','repeat_assessment','support_during_transfer','structured_handoff'],na+'key: the four original action IDs.')
put('gpt',I,'rationale',{'correct':T('New confusion, persistent vomiting and a blood pressure of 84/50 mm Hg already meet the clinic\'s transfer criteria, so emergency transfer is activated now. Activating transfer, reassessing, supporting the client and preparing the handoff happen together; none has to wait for another. Waiting to recheck delays care for an unstable client, and private transport leaves the client without monitoring or support.',
 '新发意识混乱、持续呕吐和 84/50 mm Hg 的血压已达到门诊转诊标准，因此应立即启动紧急转运。启动转运、复评、支持患者和准备交接同时进行，互不等待。等待复测会延误对不稳定患者的处理，私家车转运则使患者失去监测和支持。'),
 'byChoice':[F('urgent_transfer','The transfer criteria are already met, so emergency transfer is activated now.','已达到转诊标准，因此应立即启动紧急转运。'),
  F('repeat_assessment','Ongoing reassessment tracks an unstable client and informs the receiving team, without delaying transfer.','持续复评可追踪不稳定患者的变化并为接收团队提供信息，同时不会延误转运。'),
  F('support_during_transfer','Direct observation and supportive measures keep the client safe until care is handed over.','直接观察和支持性措施可在交接前确保患者安全。'),
  F('structured_handoff','A structured handoff gives the receiving team the history, findings and treatments it needs.','结构化交接可向接收团队提供所需的病史、评估结果和已给予的治疗。'),
  F('recheck_before_deciding','The criteria are already met; waiting an hour delays care for a client who is unstable now.','标准已经达到；等待 1 小时会延误对当前不稳定患者的处理。'),
  F('private_vehicle','A confused, hypotensive client needs monitored emergency transport, not a private car.','意识混乱且低血压的患者需要有监护的紧急转运，而不是私家车。')]},na.rstrip(': ')+'.'+NN)
put('gpt',I,'testTakingStrategy',T('When stated transfer criteria are met, choose actions that move the client to a higher level of care now and keep them safe on the way; reject actions that delay or remove monitoring.','当达到规定的转诊标准时，应选择能立即将患者转至更高级别照护并确保途中安全的措施；排除延误转运或失去监测的做法。'),na.rstrip(': ')+'.'+NN)
# ---------- Q18 controlled substances -> MC
I='gemini_d5_05'; na=SRC.format(q='Q18')
put('gemini',I,'itemType','multiple_choice',na+'ordered_response -> single best answer ("a safety-and-reporting action question").')
put('gemini',I,'stem',T('A nurse discovers that a colleague is consistently failing to document controlled substance administration accurately. Which action should the nurse take?','护士发现一位同事始终未能准确记录受控物质的给药情况。护士应采取哪项措施？'),na+'first sentence unchanged; question sentence new.'+NN)
put('gemini',I,'options',[O('B','Keep checking the colleague\'s records for several more weeks to build a case before reporting','再持续检查该同事的记录数周，收集证据后再报告'),
 O('D','Note in each affected client\'s medical record that the colleague may be diverting medication','在每位相关患者的病历中注明该同事可能挪用药物'),
 O('A','Make sure affected clients\' pain is assessed and managed, and promptly report the specific discrepancies to the nurse manager or supervisor','确保相关患者的疼痛得到评估和处理，并及时将具体差异报告给护士长或主管'),
 O('C','Talk privately with the colleague and give them a chance to correct the records before involving anyone else','私下与该同事谈话，在告知他人之前给其改正记录的机会')],na+'option A combines the protect-patients and prompt-report concepts of Astra\'s rationale.'+NN)
put('gemini',I,'correct',['A'],na+'key A.')
put('gemini',I,'rationale',{'correct':T('Protect affected patients, promptly report the observed discrepancies to the appropriate supervisor and record objective facts through the designated process. Do not delay a safety report to investigate alone. Follow any additional reporting obligations that apply.','应保护相关患者，及时向相应主管报告发现的差异，并按规定客观记录事实。不要为自行调查而延误安全报告。还应遵守其他适用的报告要求。'),
 'byChoice':[F('A','Client safety comes first, and the specific discrepancies go to the supervisor promptly so the facility can act.','患者安全优先；应及时将具体差异报告给主管，以便机构采取措施。'),
  F('B','Waiting to build a case delays a safety report; the nurse reports what was observed and does not investigate alone.','为收集证据而等待会延误安全报告；护士应报告所观察到的情况，而不是自行调查。'),
  F('C','Handling it privately can leave clients at risk and does not meet the duty to report controlled-substance discrepancies.','私下处理可能使患者继续面临风险，也不符合报告受控物质记录差异的职责。'),
  F('D','A concern is not proof of diversion, and the medical record is not the place to report a colleague.','怀疑并不等于证实挪用，且病历不是报告同事问题的地方。')]},na+'rationale.correct is Astra\'s exact EN/ZH; feedback new.'+NN)
put('gemini',I,'testTakingStrategy',T('With possible controlled-substance problems, protect clients and report promptly through the facility\'s process; reject options that delay, hide or publicize the concern.','遇到可能的受控物质问题时，应保护患者并通过机构流程及时报告；排除延误、隐瞒或公开散布疑虑的选项。'),na.rstrip(': ')+'.'+NN)
from collections import Counter
print(Counter(i for i,_ in log)); json.dump(log,open('/tmp/w35/log6.json','w'))
for x in g.write('MAINT-2026-12-27-FB01-HELD-ORDER-S27','2026-12-27-fb01-held-order-s27','held-item owner dispositions, batch 4c (ordering family: s27 Q20/Q32/Q27/Q8/Q18)','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
