import sys,os,json
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt7')
g=Gen(); log=[]
def T(en,zh): return {'en':en,'zh':zh}
def put(b,i,key,after,note):
  rec=load(b)[i]; before=rec.get(key,DEL)
  if before==after: print('unchanged',i,key); return
  g.ops.setdefault(b,[]).append(dict(id=i,path=[key],before=before,after=after,note=note)); log.append((i,key))
def O(i,en,zh): return {'id':i,'en':en,'zh':zh}
def F(i,en,zh): return {'refId':i,'en':en,'zh':zh}
NN=' Other text is NEW WORDING by Claude; needs non-Claude review.'
H='Held-item #14 (ordering family), approved by Luke 2026-12-27; '
# 1. s26 Q8 pressure injury -> select_all
I='gpt_gap_2026_06_10_or_pressure_injury_prevention_04'; old={o['id']:o for o in load('gpt')[I]['options']}
na=H+'Astra Pro S26 C6 (concurrent actions; avoid waiting for a planning meeting before offloading) and M6 (A feedback ZH): '
put('gpt',I,'itemType','select_all',na+'ordered_response -> select_all.')
put('gpt',I,'stem',T('A client with limited sensation and decreased mobility is admitted to a rehabilitation unit with intact skin. Which actions should the nurse include to prevent a pressure injury? Select all that apply.','一名感觉减退且活动能力下降的患者入住康复病区，目前皮肤完整。护士应采取哪些措施预防压力性损伤？选择所有适用项。'),na+'first sentence unchanged; question sentence new.'+NN)
put('gpt',I,'options',[old['C'],O('G','Wait for the care-planning meeting before starting pressure relief','等护理计划会议召开后再开始减压'),old['A'],old['E'],O('H','Massage reddened skin over bony prominences','按摩骨突处发红的皮肤'),old['B']],na+'A, B, C, E text unchanged; D (teaching) removed to fit 4 correct + 2 distractors; G and H new.'+NN)
put('gpt',I,'correct',['A','B','C','E'],na+'key A,B,C,E.')
rec=load('gpt')[I]; bc={f['refId']:f for f in rec['rationale']['byChoice']}
a=dict(bc['A']); a['zh']='基线皮肤状况评估和压力性损伤风险评估有助于确定所需的预防措施。'
put('gpt',I,'rationale',{'correct':T('Pressure-injury prevention combines assessment, immediate pressure relief, an individualized plan and ongoing reassessment. These overlap: pressure relief starts right away while the team builds the plan, and the plan is revised as the skin is reassessed. Waiting for a meeting delays offloading, and massaging reddened skin over bony prominences can damage tissue.','预防压力性损伤包括评估、立即减压、个体化计划和持续复评，这些措施相互交叉：团队制定计划的同时就应开始减压，并根据皮肤复评结果修订计划。等待会议会延误减压，按摩骨突处发红的皮肤可能损伤组织。'),
 'byChoice':[a,bc['B'],bc['C'],bc['E'],F('G','Pressure relief should not wait for a meeting; it starts as soon as risk is identified.','减压不应等待会议，一旦识别风险就应开始。'),F('H','Massaging reddened skin over bony prominences can damage tissue and is not recommended.','按摩骨突处发红的皮肤可能损伤组织，不推荐这样做。')]},na+'A feedback ZH is Astra M6 exact; B, C, E feedback unchanged; main rationale, G and H feedback new.'+NN)
put('gpt',I,'testTakingStrategy',T('Choose actions that assess risk, relieve pressure now and keep the plan under review; reject anything that delays offloading or harms fragile skin.','选择能评估风险、立即减压并持续复评计划的措施；排除延误减压或损伤脆弱皮肤的做法。'),na.rstrip(': ')+'.'+NN)
# 2. s30 Q50 transfusion -> MC (immediate interruption)
I='gpt_gap_jun12_or_transfusion_reaction_01'
na=H+'Astra Pro S30 Q50 owner decision ("prefer testing the immediate interruption alone"; required content per Astra; notification wording per Astra C row): '
put('gpt',I,'itemType','multiple_choice',na+'ordered_response -> single best answer.')
put('gpt',I,'stem',T('A client develops fever, chills, and flank pain 15 minutes after a packed red blood cell transfusion is started. Which action should the nurse take first?','一名患者开始输注浓缩红细胞 15 分钟后出现发热、寒战和腰背部疼痛。护士应首先采取哪项措施？'),na+'first sentence unchanged; question sentence new.'+NN)
put('gpt',I,'options',[O('C','Notify the blood bank and wait for its instructions before changing the transfusion','通知血库，并在更改输血之前等待其指示'),
 O('A','Stop the transfusion immediately','立即停止输血'),
 O('D','Give the prescribed acetaminophen and continue the transfusion','给予医嘱规定的对乙酰氨基酚，并继续输血'),
 O('B','Slow the transfusion and recheck vital signs in 15 minutes','减慢输血速度，15 分钟后复测生命体征')],na+'key concept per Astra (option A).'+NN)
put('gpt',I,'correct',['A'],na+'key A.')
put('gpt',I,'rationale',{'correct':T('Fever, chills and flank pain during a red cell transfusion can signal a serious reaction such as hemolysis or bacterial contamination, so the transfusion is stopped immediately to limit exposure. The nurse then gets urgent help, assesses airway, breathing, circulation and vital signs, keeps IV access open with new tubing without flushing the remaining blood into the client, rechecks the client and unit identification, and immediately notifies the treating clinician, the charge nurse and the transfusion service. The bag and tubing are kept for the investigation, and specimens and documentation follow the facility protocol without delaying care.',
 '输注红细胞期间出现发热、寒战和腰背部疼痛，可能提示溶血或细菌污染等严重反应，因此应立即停止输血以减少暴露。随后护士应呼叫紧急支援，评估气道、呼吸、循环和生命体征，用新的管路保持静脉通路，且不要把残留血液冲入患者体内；重新核对患者和血袋信息，并立即将疑似输血反应报告给负责诊治的医师、带班护士和输血科。保留血袋和管路以供调查，标本采集和记录按机构流程进行，不得延误救治。'),
 'byChoice':[F('A','Stopping the transfusion first limits how much of the implicated blood the client receives.','首先停止输血，可减少患者接受的可疑血液量。'),
  F('B','Slowing the rate still gives more of a product that may be causing a serious reaction.','减慢速度仍会继续输入可能引起严重反应的血制品。'),
  F('C','The transfusion service must be notified, but the transfusion is stopped first; waiting delays protection.','必须通知输血科，但应先停止输血；等待会延误保护措施。'),
  F('D','Treating the fever while continuing the transfusion masks a possible serious reaction and continues exposure.','继续输血同时处理发热，会掩盖可能的严重反应并继续暴露。')]},na.rstrip(': ')+'.'+NN)
put('gpt',I,'testTakingStrategy',T('When a transfusion reaction is suspected, stop the transfusion before anything else; assessment, notification and investigation follow at once.','怀疑输血反应时，首先停止输血；评估、报告和调查随即进行。'),na.rstrip(': ')+'.'+NN)
# 3. s30 Q25 stroke -> MC (urgent activation)
I='gpt_canonical_or_suspected_stroke_072'
na=H+'Astra Pro S30 Q25 owner decision ("test urgent stroke activation"; last-known-well, glucose and imaging in parallel): '
put('gpt',I,'itemType','multiple_choice',na+'ordered_response -> single best answer.')
put('gpt',I,'stem',T('A client suddenly develops facial droop and right arm weakness. Which action should the nurse take first?','一位患者突然出现面瘫和右臂无力。护士应首先采取哪项措施？'),na+'first sentence unchanged; question sentence new.'+NN)
put('gpt',I,'options',[O('B','Check the blood glucose and wait for the result before calling for help','先检查血糖，等结果出来后再呼叫支援'),
 O('D','Have the client lie flat and recheck the neurologic signs in 30 minutes','让患者平卧，30 分钟后复查神经系统体征'),
 O('A','Activate the stroke response or notify the rapid response team','启动卒中急救响应或通知快速反应团队'),
 O('C','Give the client aspirin by mouth','让患者口服阿司匹林')],na+'option A kept in meaning from the original A (EN final period dropped; ZH 卒中响应 → 卒中急救响应, no final 。); B, C, D new distractors.'+NN)
put('gpt',I,'correct',['A'],na+'key A.')
put('gpt',I,'rationale',{'correct':T('Sudden facial droop and arm weakness suggest an acute stroke, and treatment depends on time. The nurse activates the stroke response at once. The team then establishes when the client was last known well, checks blood glucose and prepares for emergent brain imaging, in parallel rather than one after another. Nothing is given by mouth until swallowing is screened, and aspirin is not given before imaging rules out bleeding.',
 '突然出现面瘫和手臂无力提示急性卒中，治疗具有时间依赖性。护士应立即启动卒中急救响应。随后团队同时（而非依次）确定患者最后被确认正常的时间、检查血糖并准备紧急脑部影像检查。在完成吞咽筛查前不经口给予任何东西；影像检查排除出血前不给阿司匹林。'),
 'byChoice':[F('A','Activating the stroke response brings the team and imaging pathway into motion immediately.','启动卒中急救响应可立即调动团队和影像检查流程。'),
  F('B','Glucose is checked promptly, but waiting for the result before calling for help delays stroke care.','应尽快检查血糖，但等结果出来再呼叫支援会延误卒中救治。'),
  F('C','Aspirin is not given before imaging excludes bleeding, and nothing is given by mouth before a swallow screen.','影像检查排除出血前不给阿司匹林，吞咽筛查前也不经口给药。'),
  F('D','Waiting 30 minutes loses time that determines treatment options.','等待 30 分钟会耽误决定治疗方案的关键时间。')]},na.rstrip(': ')+'.'+NN)
put('gpt',I,'testTakingStrategy',T('With sudden stroke signs, choose the action that starts the time-critical team response; other urgent tasks run alongside it.','出现突发卒中征象时，应选择能启动时间关键型团队响应的措施；其他紧急任务同时进行。'),na.rstrip(': ')+'.'+NN)
# 4. s25 Q18 transfer -> select_all readiness
I='gen_bcc_batch1_9'
na=H+'Astra Pro S25 K1 (owner-only redesign; "a readiness matrix would preserve that intent better"): '
put('gemini',I,'itemType','select_all',na+'ordered_response -> select_all readiness check.')
put('gemini',I,'stem',T('A nurse is preparing to transfer a client with left-sided weakness from the bed to a wheelchair using a gait belt. Before helping the client stand, which conditions should the nurse confirm? Select all that apply.','护士准备使用移位腰带将一名左侧肢体无力的患者从床上转移到轮椅上。在协助患者站立之前，护士应确认哪些条件？选择所有适用项。'),na+'new stem.'+NN)
put('gemini',I,'options',[O('E','The client is wearing non-skid footwear','患者已穿好防滑鞋'),O('F','The wheelchair footrests are down so the client can step onto them','轮椅脚踏板已放下，方便患者踩上去'),
 O('C','The bed wheels are locked','床轮已锁好'),O('B','The client is sitting at the edge of the bed, steady and not dizzy','患者坐在床沿，坐姿平稳且无头晕'),
 O('G','The wheelchair is on the client\'s left (weaker) side so the weaker leg leads','轮椅放在患者左侧（患侧），以便患侧腿先移动'),O('A','The wheelchair is on the client\'s right (stronger) side with its brakes locked','轮椅放在患者右侧（健侧），并已锁好刹车')],na+'IDs A, B, C, E keep their meaning as completed conditions (A now includes the wheelchair brakes per Astra); D (stand and pivot) removed; F and G new distractors.'+NN)
put('gemini',I,'correct',['A','B','C','E'],na+'key A,B,C,E.')
put('gemini',I,'rationale',{'correct':T('Before the client stands, the setup must be safe: the bed locked, the wheelchair on the stronger right side with its brakes locked, non-skid footwear on, and the client sitting steadily at the edge of the bed without dizziness. These can be completed in more than one order. Footrests are moved out of the way so the client cannot trip or step on them, and the chair goes on the stronger side so the client pivots on the stronger leg.',
 '在患者站立之前，准备工作必须安全：床已锁好，轮椅放在健侧（右侧）并锁好刹车，患者已穿防滑鞋，且坐在床沿时平稳、无头晕。这些准备可以按不同顺序完成。脚踏板应移开，以免患者绊倒或踩上去；轮椅放在健侧，使患者以健侧腿为支点转身。'),
 'byChoice':[F('A','A chair on the stronger side with locked brakes lets the client pivot on the stronger leg onto a stable seat.','轮椅放在健侧并锁好刹车，患者可以健侧腿为支点转身坐到稳定的座位上。'),
  F('B','Checking sitting balance and dizziness first shows whether it is safe to stand.','先评估坐位平衡和有无头晕，可判断站立是否安全。'),
  F('C','A locked bed will not roll as the client pushes up to stand.','床已锁好，患者撑起站立时床不会滑动。'),
  F('E','Non-skid footwear prevents slipping during the stand and pivot.','防滑鞋可防止站立和转身时滑倒。'),
  F('F','Footrests should be moved out of the way; stepping onto them can tip the chair or cause a fall.','脚踏板应移开；踩在上面可能使轮椅倾翻或导致跌倒。'),
  F('G','The chair belongs on the stronger side; pivoting toward the weaker side increases fall risk.','轮椅应放在健侧；向患侧转身会增加跌倒风险。')]},na.rstrip(': ')+'.'+NN)
put('gemini',I,'testTakingStrategy',T('For a bed-to-chair transfer, check the setup before the client stands: locked surfaces, the chair on the stronger side, safe footwear and a steady, symptom-free client.','进行床到轮椅转移时，应在患者站立前检查准备工作：床和轮椅已锁定、轮椅在健侧、鞋子安全，且患者平稳无不适。'),na.rstrip(': ')+'.'+NN)
# 5. s28 Q40 PPE -> MC (response to contamination)
I='gpt_deepen_2026_06_22_sic_05'
na=H+'Astra Pro S28 Q40 ("test the response to contamination during doffing"; stem first two sentences and correct rationale exact): '
put('gpt',I,'itemType','multiple_choice',na+'ordered_response -> single best answer (held cue fix resolved by testing the contamination response only).')
put('gpt',I,'stem',T('After a splash-risk procedure, a nurse follows a unit protocol that requires removing the gown with ungloved hands while face protection remains in place. The nurse notices contamination on one hand immediately after removing the gown. What should the nurse do next?','完成有液体飞溅风险的操作后，护士按照科室流程，在已脱去手套且仍佩戴面部防护用品的情况下脱去隔离衣。刚脱去隔离衣，护士发现一只手受到污染。护士接下来应怎么做？'),na+'first two sentences Astra exact; question sentence new (replaces "Arrange the listed actions in order").'+NN)
put('gpt',I,'options',[O('D','Put on a new pair of gloves, then remove the face shield','先戴上新手套，再取下面屏'),
 O('A','Perform hand hygiene before touching the face shield or mask','先进行手卫生，再接触面屏或口罩'),
 O('C','Remove the mask by its ties, then clean the hands once all PPE is off','通过系带取下口罩，待全部防护用品脱除后再清洁双手'),
 O('B','Remove the face shield by its strap, then clean the hands','抓住固定带取下面屏，然后清洁双手')],na+'key concept from Astra\'s rationale (option A).'+NN)
put('gpt',I,'correct',['A'],na+'key A.')
put('gpt',I,'rationale',{'correct':T('Remove the gloves and gown using the specified protocol. Clean the contaminated hand immediately before touching face protection. Remove the face shield by its strap and the mask by its ties or loops, then perform hand hygiene again.','按照规定流程脱下手套和隔离衣。发现手部受到污染后，应立即进行手卫生，再接触面部防护用品。抓住固定带取下面屏，通过系带或耳挂取下口罩，最后再次进行手卫生。'),
 'byChoice':[F('A','Cleaning the contaminated hand first keeps contamination off the face shield, mask and face.','先清洁受污染的手，可避免污染面屏、口罩和面部。'),
  F('B','Touching the face shield with a contaminated hand can spread contamination toward the face.','用受污染的手接触面屏，可能将污染带向面部。'),
  F('C','Handling the mask with a contaminated hand risks contaminating the face before hand hygiene.','用受污染的手处理口罩，在手卫生之前就可能污染面部。'),
  F('D','Putting gloves over a contaminated hand traps the contamination; clean the hand first.','在受污染的手上戴手套会把污染封在里面；应先清洁双手。')]},na+'rationale.correct is Astra\'s exact EN/ZH; feedback new.'+NN)
put('gpt',I,'testTakingStrategy',T('If hands become contaminated during doffing, clean them before touching anything near the face.','脱卸防护用品时若双手受到污染，应先清洁双手，再接触面部附近的任何物品。'),na.rstrip(': ')+'.'+NN)
from collections import Counter
print(Counter(i for i,_ in log)); json.dump(log,open('/tmp/w35/log7.json','w'))
for x in g.write('MAINT-2026-12-27-FB01-HELD-ORDER-REST','2026-12-27-fb01-held-order-rest','held-item owner dispositions, batch 4d (ordering family: s26 Q8, s30 Q50/Q25, s25 Q18, s28 Q40)','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
