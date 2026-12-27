# FB01 #242 r2: Astra Pro RETURN at 56007ff (R1-R3), exact reviewer EN/ZH. Run from the #242 worktree.
import sys,os,copy
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt3')
g=Gen(); R='Astra Pro #242 RETURN at 56007ff, '; b='gemini'; D=load(b)
def T(en,zh): return {'en':en,'zh':zh}
def setopt(q,oid,en,zh):
  o=copy.deepcopy(q['options']); x=[e for e in o if e['id']==oid]; assert len(x)==1; x[0]['en']=en; x[0]['zh']=zh; return o
# R1 restraint
I='gen_sic_batch1_07'; q=D[I]
g.full(b,I,['stem'],T("A client is in bilateral wrist restraints for violent behavior that endangered staff. Trained staff are at the bedside to assist. During a scheduled check, the nurse finds the client's right hand cool and pale, with a capillary refill time of 4 seconds, and the client reports numbness in the fingers. The left hand is warm and pink. What is the nurse's priority action?","一名患者因危及工作人员的暴力行为而使用双侧腕部约束带。受过培训的工作人员已在床旁协助。定时检查时，护士发现患者右手发凉、苍白，毛细血管再充盈时间为4秒，患者诉手指麻木。左手温暖、红润。护士应优先采取哪项措施？"),R+'R1 stem exact.')
g.full(b,I,['options'],setopt(q,'A','Immediately release the right wrist restraint with staff assisting and reassess circulation, sensation and movement in the hand.','在其他工作人员协助下，立即解开右腕约束带，并重新评估右手的血液循环、感觉和运动功能。'),R+'R1 options[A] exact; order B,D,A,C and key A kept.')
r=copy.deepcopy(q['rationale']); r['correct']=T('The cool, pale hand, delayed capillary refill and numbness suggest neurovascular compromise from compression. Release the right restraint immediately while trained staff maintain safety. Reassess the hand and have a colleague notify the provider promptly. Escalate urgently if abnormalities persist. Document the findings, actions and response. If restraint remains necessary, follow applicable orders, facility policy and device-specific fitting instructions, and verify adequate circulation.','右手发凉、苍白、毛细血管再充盈延迟及麻木提示受压可能导致神经血管功能受损。在受过培训的工作人员协助保障安全的同时，立即解开右腕约束带。重新评估右手，并请同事及时通知医生。如异常持续，应立即升级处理。记录评估结果、所采取的措施及患者反应。如仍需约束，应遵守相关医嘱、机构规定及该装置的佩戴说明，并确认血液循环良好。')
x=[e for e in r['byChoice'] if e['refId']=='A'][0]; assert x['zh'].count('可确保')==1; x['zh']=x['zh'].replace('可确保松开过程安全','有助于保障解除约束时的安全')
g.full(b,I,['rationale'],r,R+'R1 rationale.correct exact; byChoice A ZH 可确保… -> 有助于保障解除约束时的安全 (reviewer preference).')
g.full(b,I,['testTakingStrategy'],T('Relieve suspected device-related compression immediately, reassess neurovascular status and arrange prompt clinical escalation.','怀疑器具造成压迫时，应立即解除压迫，重新评估神经血管功能，并及时寻求进一步临床处理。'),R+'R1 strategy exact.')
# R2 catatonia
I='gen_psi_batch1_7'; q=D[I]
g.full(b,I,['stem'],T("A client with schizophrenia has been mute for several hours and spontaneously maintains an unusual posture against gravity. When the nurse gently repositions the client's arm, the nurse feels slight, even resistance (waxy flexibility).",'一名精神分裂症患者已缄默数小时，并自发地维持一种对抗重力的异常姿势。护士轻轻改变患者手臂的位置时，可感到轻微而均匀的阻力（蜡样屈曲）。'),R+'R2 stem exact.')
g.full(b,I,['clozeStem'],T('These findings suggest {{1}}, with symptoms primarily in the {{2}} domain.','这些表现提示 {{1}}，其症状主要属于 {{2}} 领域。'),R+'R2 clozeStem exact; dropdown IDs, options and key {1:o1, 2:o1} kept.')
g.full(b,I,['rationale','correct'],T('Mutism, spontaneous posturing and waxy flexibility suggest catatonia. The diagnostic sign-count criterion is at least three catatonic signs, and diagnosis requires clinical assessment. Some older teaching frameworks group catatonic behavior with positive symptoms. ICD-11 describes these findings in the psychomotor symptom domain and recognizes the full syndrome of catatonia separately.','缄默、自发维持异常姿势和蜡样屈曲提示紧张症。诊断要求至少具备三项紧张症表现，并需结合临床评估。部分较早的教学分类将紧张性行为归入阳性症状。ICD-11将这些表现归入精神运动症状维度，并将符合完整诊断要求的紧张症单独列为诊断。'),R+'R2 rationale.correct exact.')
assert q['glossary'][0]['termEn']=='waxy flexibility'
g.full(b,I,['glossary',0,'defZh'],'检查者轻轻改变患者肢体位置时，可感到轻微而均匀的阻力。',R+'R2 glossary[0].defZh exact.')
# R3 bladder scan
I='gap_50_bcc_12'; q=D[I]
g.full(b,I,['stem'],T("A postoperative adult has been unable to void for the past 6 hours and reports suprapubic pain. A bladder scan shows 350 mL. The unit's nurse-driven urinary retention protocol authorizes intervention at a bladder volume of at least 300 mL with symptoms or at least 500 mL without symptoms. The client has no indication for ongoing bladder drainage. Which initial action is most appropriate?",'一名术后成人患者已连续6小时无法排尿，并诉耻骨上区疼痛。膀胱扫描显示膀胱内尿量为350 mL。本病区的护士主导尿潴留处理规程规定，有症状时膀胱内尿量达到300 mL、无症状时达到500 mL，即可实施干预。患者无持续膀胱引流的指征。护士首先应采取哪项措施？'),R+'R3 stem exact.')
g.full(b,I,['options'],setopt(q,'A','Perform intermittent urinary catheterization.','进行间歇导尿。'),R+'R3 options[A] exact; order C,A,D,B and key A kept.')
r=copy.deepcopy(q['rationale']); r['correct']=T("Suprapubic pain makes this client symptomatic. The bladder volume of 350 mL meets the unit's 300 mL intervention threshold. Intermittent catheterization relieves the retention while avoiding unnecessary indwelling catheter exposure. The 500 mL threshold applies to clients without symptoms.",'耻骨上区疼痛表明患者存在尿潴留症状。膀胱内尿量350 mL已达到本病区针对有症状患者规定的300 mL干预阈值。间歇导尿可解除尿潴留，并避免不必要的导尿管留置。500 mL阈值适用于无症状患者。')
for ref,en,zh in [('A','The symptomatic threshold is met. Intermittent catheterization provides initial drainage without leaving a catheter in place.','患者已达到有症状时的干预阈值。间歇导尿可进行初次引流，无需留置导尿管。'),('B','The client has no indication for continued drainage. An indwelling catheter would introduce unnecessary exposure to catheter-associated complications.','患者无持续引流指征。留置导尿管会带来不必要的导尿管相关并发症风险。')]:
  x=[e for e in r['byChoice'] if e['refId']==ref][0]; x['en']=en; x['zh']=zh
g.full(b,I,['rationale'],r,R+'R3 rationale.correct and byChoice A/B exact; C/D kept.')
print(g.write('MAINT-2026-12-27-FB01-HELD-REDESIGN r2','2026-12-27-fb01-held-redesign-r2','Astra Pro #242 RETURN R1-R3','19ac54e (bank content as 56007ff)'))
