import sys,os,json,copy
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt9')
g=Gen()
def T(en,zh): return {'en':en,'zh':zh}
A='Astra Pro S26 adjudication (ASTRA-PRO-S26-INDEPENDENT-ADJUDICATION-2026-12-25.md) '
L='Held item #17 (visual necessity), Luke 2026-12-27: keep the picture and make the text depend on it. '
NN=' New wording by Claude; needs non-Claude review.'
# ---- Q10 io bowel prep
I='io_matrix_bowel_prep_deficit_08'; b='io'; q=load(b)[I]
g.full(b,I,['stem'],T('A client is completing bowel preparation for a colonoscopy. Using the displayed intake and output record, classify each proposed nursing action as appropriate or inappropriate for this shift.','一名患者正在为结肠镜检查进行肠道准备。根据所示出入量记录，判断以下各项护理措施是否适合本班次的情况。'),L+A+'C9.1 stem exact; first sentence kept.')
m=copy.deepcopy(q['matrix'])
m['rows']=[{'id':'r1','en':'Report that measured output exceeded intake by 1,210 mL and assess for volume depletion.','zh':'报告记录的出量比入量多 1,210 mL，并评估有无体液不足。'},
 {'id':'r2','en':'Identify liquid stool as the largest recorded source of fluid loss.','zh':'指出稀便是记录中最大的液体丢失来源。'},
 {'id':'r3','en':'Document a positive fluid balance of 1,210 mL.','zh':'记录本班次液体净平衡为正 1,210 mL。'},
 {'id':'r4','en':'Include the 750 mL of maintenance IV fluid when reviewing the recorded intake.','zh':'核对记录的入量时计入 750 mL 静脉维持液。'}]
g.full(b,I,['matrix'],m,L+A+'C9.1 replacement rows exact; columns and key c1,c1,c2,c1 unchanged.')
g.full(b,I,['rationale'],{'correct':T('The record shows intake of 1,290 mL (540 mL clear liquids plus 750 mL IV fluid) and output of 2,500 mL (2,200 mL liquid stool plus 300 mL urine), a net balance of −1,210 mL. Liquid stool is the largest loss. Stool output is expected with bowel preparation, but a 1,210 mL deficit still needs to be reported and the client assessed for volume depletion. Documenting a positive balance would misstate the record.','记录显示入量为 1,290 mL（清流质 540 mL 加静脉补液 750 mL），出量为 2,500 mL（稀便 2,200 mL 加尿量 300 mL），净平衡为 −1,210 mL。稀便是最大的丢失来源。肠道准备时排便增多属预期情况，但 1,210 mL 的负平衡仍需报告，并评估患者有无体液不足。记录为正平衡会歪曲记录。'),
 'byChoice':[{'refId':'r1','en':'Appropriate. Output exceeded intake by 1,210 mL, which warrants reporting and assessment for volume depletion.','zh':'适当。出量比入量多 1,210 mL，需要报告并评估有无体液不足。'},
  {'refId':'r2','en':'Appropriate. Liquid stool (2,200 mL) is by far the largest recorded loss.','zh':'适当。稀便（2,200 mL）是记录中最大的丢失来源。'},
  {'refId':'r3','en':'Inappropriate. Output exceeded intake, so the balance is negative 1,210 mL, not positive.','zh':'不适当。出量多于入量，因此净平衡为负 1,210 mL，而不是正值。'},
  {'refId':'r4','en':'Appropriate. IV maintenance fluid is part of intake; leaving it out would overstate the deficit.','zh':'适当。静脉维持液属于入量；漏算会夸大体液不足。'}]},L+'Astra C9.1: "Revise explanations … together"; rationale and feedback.'+NN)
g.full(b,I,['testTakingStrategy'],T('Read the record before judging each statement: add every intake and output source, compare the totals, and check the sign of the balance.','先阅读记录再判断各项陈述：把所有入量和出量来源相加，比较合计值，并核对净平衡的正负。'),L+'strategy now requires reading the record.'+NN)
meta=copy.deepcopy(q['meta']); meta['visual_justification']='Each row is judged against the displayed record: the size and sign of the net balance (r1, r3), the largest loss source (r2) and the IV intake entry (r4).'
g.full(b,I,['meta'],meta,L+'Astra C9.1: visual justification revised (the old one claimed totals were not shown; the renderer prints them).'+NN)
# ---- Q14 capnography
I='cap_gpt_2026_07_02_t03_005'; b='gpt'; q=load(b)[I]
st=q['stem']
en=st['en'].replace(' For each finding, decide whether it supports readiness for continued routine recovery monitoring.',' Review the displayed capnogram and the clinical assessment. For each statement, decide whether it is supported by the available findings.')
zh=st['zh'].replace('请逐项判断下列表现或说法能否支持患者继续接受常规恢复期监测。','请查看所示呼气末二氧化碳波形图和临床评估资料，判断以下各项陈述是否得到现有资料的支持。')
assert en!=st['en'] and zh!=st['zh']
g.full(b,I,['stem'],T(en,zh),L+A+'C9.2 task sentence exact; clinical context sentences kept.')
m=copy.deepcopy(q['matrix'])
m['rows']=[{'id':'r1','en':'The waveform returns to baseline between breaths.','zh':'每次呼吸之间，波形均回到基线。'},
 {'id':'r2','en':'The displayed end-tidal carbon dioxide value is within the expected adult range.','zh':'图示呼气末二氧化碳值处于成人预期范围内。'},
 {'id':'r3','en':'The oxygen saturation alone establishes adequate ventilation.','zh':'仅凭血氧饱和度即可确认通气充分。'},
 {'id':'r4','en':'The tracing shows a persistent expiratory pattern suggestive of airflow obstruction.','zh':'图中持续出现提示呼气气流受阻的波形。'}]
m['columns']=[{'id':'does_not_support','en':'Not supported by the findings','zh':'现有资料不支持'},{'id':'supports','en':'Supported by the findings','zh':'现有资料支持'}]
g.full(b,I,['matrix'],m,L+A+'C9.2 rows and column labels exact; column IDs, order and key unchanged.')
r=copy.deepcopy(q['rationale'])
r['correct']=T('The displayed capnogram has a rectangular waveform that returns to baseline and an EtCO₂ of 38 mmHg. These findings support adequate ventilation in this context. Supplemental oxygen can maintain a normal oxygen saturation despite hypoventilation, so oxygen saturation alone is insufficient.','图中呼气末二氧化碳波形呈矩形并回到基线，EtCO₂ 为 38 mmHg。结合本例，这些表现支持患者通气充分。即使通气不足，补充氧气也可能使血氧饱和度维持正常，因此不能仅凭血氧饱和度判断通气是否充分。')
bc={x['refId']:x for x in r['byChoice']}
bc['r1']=dict(bc['r1'],en='Supported. The waveform is rectangular and returns to baseline between breaths.',zh='支持。波形呈矩形，每次呼吸之间均回到基线。')
bc['r2']=dict(bc['r2'],en='Supported. The displayed EtCO₂ of 38 mmHg is within the commonly expected adult range.',zh='支持。图示 EtCO₂ 为 38 mmHg，处于成人常见的预期范围内。')
bc['r3']=dict(bc['r3'],en='Not supported. Oxygen saturation can remain normal on supplemental oxygen despite hypoventilation, so capnography is still needed.',zh='不支持。吸氧时，即使通气不足，血氧饱和度也可能保持正常，因此仍需监测呼气末二氧化碳波形。')
bc['r4']=dict(bc['r4'],en='Not supported. The displayed waveform has a square upstroke and flat plateau, not the sloped shark-fin shape that suggests airflow obstruction.',zh='不支持。图示波形上升支陡直、平台平坦，并非提示气流受阻的斜坡状鲨鱼鳍样波形。')
r['byChoice']=[bc[x['refId']] for x in r['byChoice']]
g.full(b,I,['rationale'],r,L+A+'R6a rationale.correct exact; feedback relabelled to the new columns (r1, r2, r4 restated from the displayed waveform).'+NN)
meta=copy.deepcopy(q['meta']); meta['visual_justification']='Rows r1, r2 and r4 describe waveform features (baseline return, the EtCO₂ value, presence of an obstructive shape) that can be judged only from the displayed capnogram.'
g.full(b,I,['meta'],meta,L+A+'C9.2: visual justification revised.'+NN)
# ---- Q39 SVT
I='ekg_b2_mc_04'; b='visual'; q=load(b)[I]
g.full(b,I,['stem'],T('An adult develops abrupt palpitations. The cardiac monitor tracing is shown. The client is alert, has a pulse and is hemodynamically stable, with BP 112/74 mm Hg. Initial assessment and monitoring are complete. Which action should the nurse attempt first while preparing for further treatment if needed?','一名成年患者突然出现心悸，心电监护波形如图所示。患者意识清醒，有脉搏，血流动力学稳定，血压为 112/74 mm Hg。初步评估和监测已完成。如有需要将进一步治疗，护士首先应尝试哪项措施？'),L+A+'C9.3 stem exact.')
v=copy.deepcopy(q['visual']); v['caption']={'en':'Cardiac monitor tracing','zh':'心电监护波形'}
g.full(b,I,['visual'],v,L+A+'C9.3 caption exact; strip spec unchanged.')
o=copy.deepcopy(q['options'])
for x in o:
  if x['id']=='B': x['en']='Coach the client to perform a Valsalva maneuver.'; x['zh']='指导患者进行瓦尔萨尔瓦动作（Valsalva 动作）。'
g.full(b,I,['options'],o,L+A+'C9.3 option B exact; others unchanged.')
r=copy.deepcopy(q['rationale'])
r['correct']=T('The tracing shows a regular narrow-complex tachycardia at about 195/min with no visible P waves, consistent with SVT. In a hemodynamically stable client, non-pharmacological vagal maneuvers (such as the Valsalva maneuver, bearing down as if having a bowel movement) are first-line. These maneuvers stimulate the vagus nerve, which slows conduction through the AV node and may terminate the arrhythmia. If vagal maneuvers fail in a stable client, adenosine may be given as indicated.',
 '心电波形显示规则的窄QRS波心动过速，频率约为每分钟195次，未见P波，符合室上性心动过速（SVT）。对于血流动力学稳定的患者，非药物性迷走神经刺激动作（如瓦尔萨尔瓦动作，即像排便一样向下用力）是首选治疗方法。这些动作可刺激迷走神经，减慢房室结传导，有可能终止心律失常。若血流动力学稳定的患者经迷走神经刺激动作处理后仍未恢复，可根据指征给予腺苷。')
bc={x['refId']:x for x in r['byChoice']}
bc['B']=dict(bc['B'],en='Correct. A coached Valsalva maneuver is the first-line, least invasive intervention for stable SVT.',zh='正确。指导患者进行瓦尔萨尔瓦动作是稳定型SVT的首选、侵入性最小的干预措施。')
bc['A']=dict(bc['A'],zh=bc['A']['zh'].replace('迷走神经反射','迷走神经刺激动作'))
bc['D']=dict(bc['D'],en='Adenosine 6 mg IV push is the first-line drug for SVT, but it is given after vagal maneuvers fail.',zh='快速静脉注射腺苷 6 mg 是SVT的首选药物，但应在迷走神经刺激动作无效后使用。')
bc['C']=dict(bc['C'],en='Immediate synchronized cardioversion is indicated for instability attributable to the tachycardia. It may also be needed if appropriate initial treatment fails or is contraindicated.',zh='若心动过速导致血流动力学不稳定，应立即进行同步电复律。适当的初始治疗无效或存在禁忌证时，也可能需要同步电复律。')
assert '迷走神经刺激动作' in bc['A']['zh']
r['byChoice']=[bc[x['refId']] for x in r['byChoice']]
g.full(b,I,['rationale'],r,L+A+'C9.3 C feedback exact; M3 adenosine sentence exact; 迷走神经刺激动作 standardized and asterisks removed per M3. First rationale sentence (reading the strip), B and D feedback wording new.'+NN)
g.full(b,I,['testTakingStrategy'],T('Read the strip first: a regular, narrow, very fast rhythm without visible P waves points to SVT. In a stable client, start with the least invasive treatment, a vagal maneuver, before drugs (adenosine, beta-blockers) or electricity (cardioversion).','先读心电波形：规则、窄QRS、频率很快且看不到P波，提示SVT。患者稳定时，应先从侵入性最小的迷走神经刺激动作开始，再考虑药物（腺苷、β受体阻滞剂）或电复律。'),L+'strategy now starts from reading the strip; 迷走神经刺激动作 per M3.'+NN)
gl=copy.deepcopy(q['glossary'])
for x in gl:
  if x['termEn']=='vagal maneuvers': x['termZh']='迷走神经刺激动作'
  if x['termEn']=='Valsalva maneuver': x['termZh']='瓦尔萨尔瓦动作'
g.full(b,I,['glossary'],gl,L+A+'M3: glossary standardized (迷走神经刺激动作; 瓦尔萨尔瓦动作 to match option B).')

S24='S24 held decision (S24-HELD-DECISIONS-2026-12-24.md) '
W10='W10 docket D / s32 C2 visual-necessity family: '
# ---- rhy_afib_001 (s24 D1): keep strip, remove ECG summary (Neon), Workasaurus caveats
I='rhy_afib_001'; b='visual'; q=load(b)[I]
g.full(b,I,['stem'],T('A client is admitted with the rhythm shown on the strip. For each assessment finding, indicate whether it is an anticipated finding for this rhythm or one that requires immediate provider notification or emergency escalation.','一名患者入院时呈现心律条所示的心律。请针对每一项评估结果，判断它属于该心律的预期表现，还是需要立即通知医生或紧急升级处理的表现。'),L+S24+'D1 recommendation: keep the strip and remove the parenthetical ECG summary (Neon); column wording per Workasaurus caveat.'+NN)
m=copy.deepcopy(q['matrix'])
for c in m['columns']:
  if c['id']=='c2': c['en']='Requires immediate provider notification or emergency escalation'; c['zh']='需立即通知医生或紧急升级处理'
g.full(b,I,['matrix'],m,L+S24+'D1: c2 label becomes immediate provider notification / emergency escalation (Workasaurus); rows and key unchanged.'+NN)
r=copy.deepcopy(q['rationale'])
r['correct']=T('The strip shows no organized P waves, a fibrillatory baseline and an irregularly irregular narrow-complex ventricular response at about 134/min: atrial fibrillation with a rapid ventricular response. An irregularly irregular pulse, a pulse deficit (not every ventricular contraction perfuses to the radial artery) and palpitations are all anticipated. Findings that signal a complication demand urgent escalation: new focal neurologic deficits mean a suspected acute stroke (atrial fibrillation raises the risk of clot-related stroke), and hypotension with lightheadedness and diaphoresis indicates hemodynamic instability.','心律条显示无规整P波、基线呈颤动波、窄QRS心室反应绝对不规则、心率约134次/分，即心房颤动伴快速心室反应。脉搏绝对不规则、脉搏短绌（并非每次心室收缩都能灌注到桡动脉）和心悸都属于预期表现。提示并发症的表现需要紧急升级处理：新发局灶性神经功能缺损提示疑似急性卒中（心房颤动会增加血栓相关卒中的风险），而低血压伴头晕、出汗提示血流动力学不稳定。')
bc={x['refId']:x for x in r['byChoice']}
bc['r2']=dict(bc['r2'],en='Requires immediate escalation. New unilateral weakness, facial droop and slurred speech indicate a suspected acute stroke, a major complication associated with atrial fibrillation, and are time-critical.',zh='需立即升级处理。新发单侧肢体无力、面部下垂和言语含糊提示疑似急性卒中，这是与心房颤动相关的重大并发症，具有时间紧迫性。')
bc['r4']=dict(bc['r4'],en='Requires immediate escalation. Hypotension with lightheadedness and diaphoresis signals hemodynamic instability and needs prompt evaluation of whether the rapid rhythm is the cause.',zh='需立即升级处理。低血压伴头晕和出汗提示血流动力学不稳定，需要及时评估快速心律是否为其原因。')
r['byChoice']=[bc[x['refId']] for x in r['byChoice']]
g.full(b,I,['rationale'],r,L+S24+'D1 with Workasaurus caveats (suspected acute stroke, not necessarily embolic; instability attributed to the rhythm only after evaluation); rationale now starts from the strip.'+NN)
g.full(b,I,['testTakingStrategy'],T('Identify the rhythm from the strip first. Then separate the defining features of the rhythm itself (irregular pulse, pulse deficit, palpitations) from signs of its complications (stroke, hemodynamic instability). Expected rhythm features are documented; complication signs are escalated.','先从心律条判断心律。然后把心律本身的特征（脉搏不规则、脉搏短绌、心悸）与其并发症的体征（卒中、血流动力学不稳定）区分开来。心律的预期特征予以记录，并发症体征则需升级处理。'),L+'strategy now starts from reading the strip.'+NN)
# ---- ekg_b2_matrix_10 (s24 D2): keep the flutter strip; matrix now reads the displayed strip
I='ekg_b2_matrix_10'; b='visual'; q=load(b)[I]
g.full(b,I,['stem'],T("The nurse reviews a client's telemetry strip. For each feature, indicate whether it is present or not present on the displayed strip.",'护士查看一名患者的遥测心律条。请判断以下每项特征在所示心律条上是否存在。'),L+S24+'D2 overridden by Luke #17 (keep the strip, make the text depend on it): the matching task (which named its answers in the rows) becomes a strip-reading matrix; the PSVT label question no longer arises.'+NN)
v=copy.deepcopy(q['visual']); v['caption']={'en':'Telemetry strip','zh':'遥测心律条'}
g.full(b,I,['visual'],v,L+'caption neutralized; strip spec unchanged (atrial flutter, atrial 300/min, 3:1, ventricular 100/min).'+NN)
g.full(b,I,['matrix'],{'rows':[
  {'id':'r1','en':'Regular sawtooth atrial waves between the QRS complexes','zh':'QRS波群之间有规整的锯齿状心房波'},
  {'id':'r2','en':'A chaotic baseline with an irregularly irregular QRS rhythm','zh':'基线杂乱，QRS节律绝对不规则'},
  {'id':'r3','en':'A regular ventricular (QRS) rhythm','zh':'心室（QRS）节律规则'},
  {'id':'r4','en':'More atrial waves than QRS complexes','zh':'心房波多于QRS波群'},
  {'id':'r5','en':'A ventricular rate above 150/min','zh':'心室率高于150次/分'}],
 'columns':[{'id':'c2','en':'Not present on this strip','zh':'此心律条上不存在'},{'id':'c1','en':'Present on this strip','zh':'此心律条上存在'}],
 'selectionMode':'single_per_row'},L+'new rows and columns.'+NN)
g.full(b,I,['correct'],[{'rowId':'r1','columnIds':['c1']},{'rowId':'r2','columnIds':['c2']},{'rowId':'r3','columnIds':['c1']},{'rowId':'r4','columnIds':['c1']},{'rowId':'r5','columnIds':['c2']}],L+'new key: r1 c1, r2 c2, r3 c1, r4 c1, r5 c2 (5 points). Column c3 removed.'+NN)
g.full(b,I,['rationale'],{'correct':T('The strip shows regular sawtooth flutter waves at about 300/min with a regular narrow QRS about every third flutter wave, a ventricular rate of about 100/min: atrial flutter with 3:1 conduction. There is no chaotic baseline or irregularly irregular rhythm (atrial fibrillation), and the ventricular rate is not above 150/min.','心律条显示规整的锯齿状扑动波，频率约300次/分，大约每3个扑动波出现一个规则的窄QRS波群，心室率约100次/分，即心房扑动伴3:1传导。未见杂乱基线或绝对不规则节律（心房颤动），心室率也未超过150次/分。'),
 'byChoice':[{'refId':'r1','en':'Present. Regular sawtooth (flutter) waves fill the baseline between QRS complexes.','zh':'存在。QRS波群之间的基线布满规整的锯齿状（扑动）波。'},
  {'refId':'r2','en':'Not present. The baseline is organized sawtooth waves, and the QRS rhythm is regular; a chaotic baseline with an irregularly irregular rhythm would suggest atrial fibrillation.','zh':'不存在。基线为规整的锯齿波，QRS节律规则；基线杂乱且节律绝对不规则才提示心房颤动。'},
  {'refId':'r3','en':'Present. The R-R intervals are equal.','zh':'存在。R-R间期相等。'},
  {'refId':'r4','en':'Present. About three flutter waves occur for each QRS complex (3:1 conduction).','zh':'存在。每个QRS波群约对应3个扑动波（3:1传导）。'},
  {'refId':'r5','en':'Not present. About 10 QRS complexes in the 6-second strip gives a ventricular rate of about 100/min.','zh':'不存在。6秒心律条内约有10个QRS波群，心室率约100次/分。'}]},L+'rationale and feedback.'+NN)
g.full(b,I,['testTakingStrategy'],T('Read the strip feature by feature: the baseline (sawtooth, chaotic or flat), the regularity of the QRS complexes, the ratio of atrial waves to QRS complexes, and the rate (count the QRS complexes in 6 seconds and multiply by 10).','逐项判读心律条：基线（锯齿状、杂乱或平坦）、QRS波群是否规则、心房波与QRS波群的比例，以及心率（数6秒内的QRS波群数再乘以10）。'),L+'strategy.'+NN)
# ---- ekg_b2_mc_02 (s32 Q45): AF named in stem and caption
I='ekg_b2_mc_02'; b='visual'; q=load(b)[I]
g.full(b,I,['stem'],T("A client with a history of hypertension and type 2 diabetes mellitus has had the rhythm shown on the ECG for several months. The client's heart rate is controlled at 85 beats per minute. Which medication should the nurse anticipate the provider prescribing as a priority long-term therapy to reduce the risk of a major systemic complication of this rhythm?",'一名有高血压和2型糖尿病病史的患者，心电图所示的心律已持续数月。患者的心率控制在每分钟85次。护士预期医生会开具哪种药物作为优先的长期治疗，以降低该心律引起的主要全身性并发症风险？'),L+W10+'s32 Q45: stem no longer names atrial fibrillation.'+NN)
v=copy.deepcopy(q['visual']); v['caption']={'en':'Telemetry recording','zh':'遥测记录'}
g.full(b,I,['visual'],v,L+W10+'s32 Q45: caption no longer names the rhythm; strip spec unchanged.'+NN)
r=copy.deepcopy(q['rationale'])
r['correct']=dict(r['correct'],en='The strip shows an irregularly irregular narrow-complex rhythm with no organized P waves: atrial fibrillation. '+r['correct']['en'],zh='心律条显示窄QRS波节律绝对不规则、无规整P波，即心房颤动。'+r['correct']['zh'])
g.full(b,I,['rationale'],r,L+W10+'s32 Q45: a strip-reading sentence added before the existing rationale; feedback unchanged.'+NN)
g.full(b,I,['testTakingStrategy'],T('Identify the rhythm first: an irregularly irregular rhythm with no organized P waves is atrial fibrillation, whose major systemic risk is ischemic stroke from atrial clots. When the rate is already controlled, focus on preventing thrombus formation and select the anticoagulant.','先判断心律：节律绝对不规则、无规整P波即为心房颤动，其主要全身性风险是心房血栓导致的缺血性脑卒中。心率已得到控制时，应重点防范血栓形成，选择抗凝药。'),L+W10+'strategy starts from reading the strip.'+NN)
# ---- ekg_b4_mc_04 (s32 Q46): VT named in stem
I='ekg_b4_mc_04'; b='visual'; q=load(b)[I]
g.full(b,I,['stem'],T("The nurse enters a client's room and finds the client unresponsive. The cardiac monitor displays the rhythm shown. The nurse is unable to palpate a carotid pulse. After calling for help, which action should the nurse perform first?",'护士进入患者房间，发现患者无反应。心脏监护仪显示如图所示的心律。护士无法触及颈动脉搏动。在呼叫求助后，护士首先应执行哪项操作？'),L+W10+'s32 Q46: stem no longer names ventricular tachycardia or its rate.'+NN)
o=copy.deepcopy(q['options'])
for x in o:
  if x['id']=='D': x['en']='Give epinephrine 1 mg IV and withhold shocks'; x['zh']='静脉注射肾上腺素 1 mg，不予电击'
g.full(b,I,['options'],o,L+W10+'s32 Q46: distractor D (bag-valve-mask ventilation) replaced by the non-shockable pathway, so the strip decides between shock and no shock; key C unchanged.'+NN)
r=copy.deepcopy(q['rationale'])
r['correct']=dict(r['correct'],en='The monitor shows a regular, wide-complex tachycardia at about 170/min: ventricular tachycardia. With no pulse, this is pulseless VT. '+r['correct']['en'],zh='监护仪显示规则的宽QRS波心动过速，心率约170次/分，即室性心动过速。无脉搏时即为无脉性室速。'+r['correct']['zh'])
bc={x['refId']:x for x in r['byChoice']}
bc['D']=dict(bc['D'],en='Epinephrine without a shock is the pathway for non-shockable arrest rhythms (asystole, PEA). This strip shows ventricular tachycardia, a shockable rhythm, so defibrillation comes first.',zh='不电击而给予肾上腺素是不可除颤骤停心律（心室停搏、无脉电活动）的处理路径。此心律条显示室性心动过速，属于可除颤心律，因此应先除颤。')
r['byChoice']=[bc[x['refId']] for x in r['byChoice']]
g.full(b,I,['rationale'],r,L+W10+'s32 Q46: strip-reading sentence added; D feedback rewritten for the new distractor.'+NN)
g.full(b,I,['testTakingStrategy'],T("'Unresponsive' with no carotid pulse means cardiac arrest. Then read the strip: a regular, wide, fast rhythm is ventricular tachycardia, which without a pulse is shockable. The priority for a shockable arrest rhythm (VF or pulseless VT) is immediate unsynchronized defibrillation; epinephrine without a shock is for asystole or PEA.",'“无反应”且无颈动脉搏动意味着心脏骤停。然后判读心律条：规则、宽大、快速的心律为室性心动过速，无脉时属于可除颤心律。可除颤骤停心律（室颤或无脉性室速）的首要处理是立即非同步电除颤；不电击而给予肾上腺素用于心室停搏或无脉电活动。'),L+W10+'strategy now requires reading the strip.'+NN)
# ---- ekg_b4_matrix_10 (W10 D): rows named the rhythms
I='ekg_b4_matrix_10'; b='visual'; q=load(b)[I]
g.full(b,I,['stem'],T("The emergency department nurse is preparing to treat four clients in cardiac arrest. Client 1's monitor strip is shown. Classify each client's presentation by its initial ACLS electrical management.",'急诊科护士正准备抢救四名发生心脏骤停的患者。图中为患者1的监护心律条。请按初始ACLS电学处理对每位患者的表现进行分类。'),L+W10+'ekg_b4_matrix_10: row 1 now depends on the displayed strip.'+NN)
v=copy.deepcopy(q['visual']); v['caption']={'en':'Client 1 monitor strip','zh':'患者1监护心律条'}
g.full(b,I,['visual'],v,L+W10+'caption neutralized; strip spec unchanged (ventricular fibrillation).'+NN)
m=copy.deepcopy(q['matrix'])
for x in m['rows']:
  if x['id']=='r1': x['en']='Client 1: rhythm on the displayed strip, unresponsive, pulseless'; x['zh']='患者1：所示心律条上的心律，无反应，无脉搏'
  if x['id']=='r2': x['en']='Client 2: ventricular tachycardia, unresponsive, pulseless'; x['zh']='患者2：室性心动过速，无反应，无脉搏'
  if x['id']=='r3': x['en']='Client 3: asystole (flat line on monitor), unresponsive, pulseless'; x['zh']='患者3：心室停搏（监护仪平线），无反应，无脉搏'
  if x['id']=='r4': x['en']='Client 4: organized rhythm on the monitor, unresponsive, pulseless (PEA)'; x['zh']='患者4：监护仪上为规整心律，无反应，无脉搏（无脉电活动）'
g.full(b,I,['matrix'],m,L+W10+'row 1 no longer names VF (strip must be read); rows 2-4 relabelled by client; row 4 "normal sinus rhythm" softened to "organized rhythm" (PEA is any organized rhythm without a pulse); columns and key unchanged.'+NN)
r=copy.deepcopy(q['rationale'])
r['correct']=T("Client 1's strip shows chaotic, irregular waves of varying size with no identifiable P waves, QRS complexes or T waves: ventricular fibrillation. In cardiac arrest, ventricular fibrillation (Client 1) and pulseless ventricular tachycardia (Client 2) are shockable rhythms that require immediate unsynchronized defibrillation. Asystole (Client 3) and pulseless electrical activity (Client 4) are non-shockable; shocks are ineffective, and they are treated with high-quality CPR and IV epinephrine.",'患者1的心律条显示大小不一、杂乱不规则的波形，无法辨认P波、QRS波群或T波，即心室颤动。在心脏骤停中，心室颤动（患者1）和无脉性室性心动过速（患者2）是可除颤心律，需要立即非同步电除颤。心室停搏（患者3）和无脉电活动（患者4）属于不可除颤心律，电击无效，应采用高质量CPR和静脉注射肾上腺素治疗。')
bc={x['refId']:x for x in r['byChoice']}
bc['r1']=dict(bc['r1'],en='Shockable. The strip shows ventricular fibrillation, the classic shockable arrest rhythm.',zh='可除颤。心律条显示心室颤动，这是经典的可除颤骤停心律。')
r['byChoice']=[bc[x['refId']] for x in r['byChoice']]
g.full(b,I,['rationale'],r,L+W10+'rationale rewritten around the strip; r1 feedback updated; r2-r4 feedback unchanged.'+NN)
g.full(b,I,['testTakingStrategy'],T("Read Client 1's strip first: chaotic waves with no identifiable QRS complexes are ventricular fibrillation. Then apply the ACLS split: shockable is VF or pulseless VT; non-shockable is asystole or PEA.",'先判读患者1的心律条：杂乱波形、无法辨认QRS波群即为心室颤动。然后按ACLS分类：可除颤为室颤或无脉性室速；不可除颤为心室停搏或无脉电活动。'),L+W10+'strategy.'+NN)
# ---- rhy_sinus_brady_001 (W10 D): stem gave all strip criteria
I='rhy_sinus_brady_001'; b='visual'
g.full(b,I,['stem'],T('A nurse reviews the cardiac monitor for a client on a medical unit. The strip is shown. Which rhythm does the nurse document?','护士查看内科病房一名患者的心电监护，心律条如图所示。护士应记录为何种心律？'),L+W10+'rhy_sinus_brady_001: the stem no longer lists the strip criteria (P waves, PR, QRS, rate); the learner must read them.'+NN)
for x in g.write('MAINT-2026-12-27-FB01-KEPT-VISUALS','2026-12-27-fb01-kept-visuals','kept-visual redesigns (s26 Q10/Q14/Q39, s24 Q11/Q37, s32 Q45/Q46, W10 D)','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
