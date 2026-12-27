import sys,os,json,copy
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt12')
g=Gen()
def T(en,zh): return {'en':en,'zh':zh}
R="Held item #16 cue rule (a stem may give numbers the learner cannot know, not the tested actions or their order), Luke 2026-12-27; rule covers queue {src}. "
NN=' New wording by Claude; needs non-Claude review (Luke: the rest checked one at a time with non-Claude review).'
# A6 s29 Q39 gemini_b7_10
I='gemini_b7_10'; b='gemini'; q=load(b)[I]; src='A6 (s29 Q39: keyed option named the complication; distractors plainly unsafe)'
o=copy.deepcopy(q['options'])
for x in o:
  if x['id']=='B': x['en']="Notify the healthcare provider immediately of the change in the client's condition."; x['zh']='立即将患者的病情变化通知医疗服务提供者。'
  if x['id']=='D': x['en']='Document the pain relief and continue routine preoperative monitoring.'; x['zh']='记录疼痛已缓解，并继续常规术前监测。'
g.full(b,I,['options'],o,R.format(src=src)+'B no longer names "suspected perforation"; D (cancel surgery) replaced by a plausible trap; A and C unchanged; key B.'+NN)
r=copy.deepcopy(q['rationale'])
r['correct']=T('Sudden relief of pain in appendicitis can mean the appendix has perforated, relieving the pressure. A rigid, board-like abdomen with guarding then indicates peritonitis, a surgical emergency, so the provider is notified immediately.','阑尾炎患者疼痛突然缓解，可能意味着阑尾已穿孔、压力解除。随后出现腹部僵硬、呈板状并有肌卫，提示腹膜炎，属于外科急症，因此应立即通知医疗服务提供者。')
bc={x['refId']:x for x in r['byChoice']}
bc['D']=dict(bc['D'],en='Pain relief here is not improvement: with a rigid, guarded abdomen it suggests perforation and peritonitis, so routine monitoring delays emergency care.',zh='此时疼痛缓解并非好转：伴腹部僵硬和肌卫，提示穿孔和腹膜炎，继续常规监测会延误急救。')
bc['B']=dict(bc['B'],en='Correct. Sudden pain relief with a rigid, board-like abdomen suggests perforation with peritonitis, an emergency the provider must know about now.',zh='正确。疼痛突然缓解伴腹部僵硬呈板状，提示穿孔合并腹膜炎，属于紧急情况，必须立即通知医疗服务提供者。')
bc['A']=dict(bc['A'],en='Ambulating to pass gas treats this as a minor problem and delays care for a suspected perforation.',zh='让患者走动以排气是把病情当作小问题处理，会延误对疑似穿孔的救治。')
r['byChoice']=[bc[x['refId']] for x in r['byChoice']]
g.full(b,I,['rationale'],r,R.format(src=src)+'rationale and B/D/A feedback rewritten (A no longer mentions heat, which is not in the option); C unchanged.'+NN)
g.full(b,I,['testTakingStrategy'],T('Sudden pain relief in a known inflammatory abdominal condition, together with a rigid abdomen, is a warning sign of rupture, not improvement.','已知腹部炎症性疾病的患者疼痛突然缓解，同时腹部僵硬，是破裂的警示信号，而不是好转。'),R.format(src=src)+'strategy without "silent killer"/"almost always".'+NN)
# s29 Q17 theophylline
I='gpt_u6_matrix_cloze_2026_06_09_cloze_theophylline_toxicity_16'; b='gpt'; q=load(b)[I]; src='A6 (s29 Q17: unrelated distractors gave away all three blanks)'
d=copy.deepcopy(q['dropdowns'])
new={('1','o2'):('an allergic reaction to the new antibiotic','对新抗生素的过敏反应'),('1','o3'):('anxiety related to the new illness','与新发疾病相关的焦虑'),
 ('2','o2'):('chest x-ray','胸部X线检查'),('2','o3'):('sputum culture','痰培养'),
 ('3','o2'):('hearing loss and kidney injury','听力丧失和肾损伤'),('3','o3'):('constipation and drowsiness','便秘和嗜睡')}
for dd in d:
  for x in dd['options']:
    k=(dd['id'],x['id'])
    if k in new: x['en'],x['zh']=new[k]
g.full(b,I,['dropdowns'],d,R.format(src=src)+'distractors replaced with plausible alternatives (allergy, anxiety; chest x-ray, sputum culture; aminoglycoside-type ototoxicity/nephrotoxicity, opioid-type effects); keyed options and key unchanged.'+NN)
r=copy.deepcopy(q['rationale']); bc={x['refId']:x for x in r['byChoice']}
bc['1']=dict(bc['1'],en='The symptom cluster after starting an interacting antibiotic fits theophylline toxicity; an allergic reaction would bring rash, hives or airway symptoms, and anxiety does not explain the timing.',zh='开始服用可相互作用的抗生素后出现这一组症状，符合茶碱中毒；过敏反应应表现为皮疹、荨麻疹或气道症状，焦虑也不能解释发病时间。')
bc['2']=dict(bc['2'],en='A serum theophylline concentration confirms whether the drug level is elevated; a chest x-ray or sputum culture does not measure the drug.',zh='血清茶碱浓度可确认药物水平是否升高；胸部X线和痰培养无法测定药物浓度。')
bc['3']=dict(bc['3'],en='Theophylline toxicity stimulates the heart and central nervous system, so dysrhythmias and seizures are the priority; hearing loss with kidney injury fits aminoglycosides, and drowsiness with constipation fits opioids.',zh='茶碱中毒会兴奋心脏和中枢神经系统，因此应优先监测心律失常和癫痫发作；听力丧失伴肾损伤见于氨基糖苷类药物，嗜睡伴便秘见于阿片类药物。')
r['byChoice']=[bc[x['refId']] for x in r['byChoice']]
g.full(b,I,['rationale'],r,R.format(src=src)+'feedback now explains the new distractors; rationale.correct unchanged.'+NN)
# s29 Q25 transfusion highlight
I='gpt_format15_transfusion_anaphylaxis_cues_highlight'; b='gpt'; src='A6 (s29 Q25: "respiratory or cardiovascular" category restriction gave away the keyed segments)'
g.full(b,I,['stem'],T('A reaction begins minutes after a plasma-containing blood component is started. Highlight the 3 findings that distinguish an anaphylactic transfusion reaction from an isolated mild allergic reaction.','开始输注含血浆的血液成分数分钟后出现反应。请标出 3 项可将输血相关严重过敏反应与单纯轻度过敏反应区分开的发现。'),R.format(src=src)+'stem drops "respiratory or cardiovascular".'+NN)
# A5 s21 Q52 stroke bowtie
I='gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_bowtie'; b='hard-cases'; q=load(b)[I]; src='A5 (s21 Q52: "nicardipine is being titrated" and the systolic target echoed a keyed action and parameter)'
st=q['stem']
e1=' The client is intubated, warfarin reversal has been ordered, and nicardipine is being titrated to the provider’s stat systolic BP target.'
z1='患者已行气管插管。医师已下达逆转华法林抗凝作用的医嘱，目前正在调节尼卡地平输注速度，以达到紧急医嘱规定的收缩压目标。'
assert st['en'].endswith(e1) and st['zh'].endswith(z1)
g.full(b,I,['stem'],T(st['en'][:-len(e1)]+' The client is intubated, and emergency medication orders are in place.',st['zh'][:-len(z1)]+'患者已行气管插管，紧急用药医嘱已开立。'),R.format(src=src)+'last sentence keeps an order basis without naming the keyed BP action or target (same approach as Astra s30 Q38).'+NN)
# B1 s22 Q23 GBS bowtie
I='gpt_case_gbs_respiratory_compromise_01_bowtie'; b='hard-cases'; q=load(b)[I]; src='B1 (s22 Q23: stem said "confirmed Guillain-Barre syndrome", giving the condition slot)'
st=q['stem']
e0='A 32-year-old client with confirmed Guillain-Barre syndrome after recent Campylobacter enteritis has progressive quadriparesis,'
z0='一名32岁患者近期空肠弯曲杆菌肠炎后确诊格林-巴利综合征，出现进行性四肢轻瘫、'
assert st['en'].startswith(e0) and st['zh'].startswith(z0)
g.full(b,I,['stem'],T('A 32-year-old client developed symmetric weakness that began in the legs and ascended over 5 days, with absent deep tendon reflexes, starting 2 weeks after Campylobacter enteritis. The client now has progressive quadriparesis,'+st['en'][len(e0):],'一名32岁患者在空肠弯曲杆菌肠炎2周后出现从双下肢开始、5天内逐渐上升的对称性无力，深腱反射消失。患者现出现进行性四肢轻瘫、'+st['zh'][len(z0):]),R.format(src=src)+'diagnosis replaced by its defining findings (ascending symmetric weakness, areflexia, post-infectious onset) so the condition must be inferred; rest of stem and all tokens unchanged.'+NN)
for x in g.write('MAINT-2026-12-27-FB01-CUE-REST','2026-12-27-fb01-cue-rest','cue rule, items without reviewer wording (A5, A6, B1)','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
