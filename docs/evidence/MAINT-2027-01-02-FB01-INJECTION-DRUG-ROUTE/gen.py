import json,os
W='/tmp/d27/wt-f'
T=lambda e,z:dict(en=e,zh=z)
O=lambda i,e,z:dict(id=i,en=e,zh=z)
F=lambda i,e,z:dict(refId=i,en=e,zh=z)
cap=T("Diagram of a needle and its planned position in a cross-section of the skin.","皮肤横截面示意图，显示针头的计划位置。")
opts=[O('A',"Give the injection as planned because the tip will rest in the correct tissue.","按计划注射，因为针尖所在的组织层正确。"),
 O('B',"Use a shallower angle so that the tip will rest in the dermis.","减小进针角度，使针尖停留在真皮内。"),
 O('C',"Use a 90-degree angle and a needle long enough for the tip to reach muscle.","以 90 度角进针，并选用足够长的针头，使针尖到达肌肉。"),
 O('D',"Redirect the needle so that the tip will enter a vein.","调整进针方向，使针尖进入静脉。")]
def item(i,stem,key,rat,by,strat,gl,src,sig,just):
  return dict(id=i,itemType='multiple_choice',category='Pharmacological and Parenteral Therapies',topic='Medication Safety & Admin',difficulty='medium',ngnSkill='take_action',stem=stem,visual=dict(kind='injection_site',route='subcutaneous',caption=cap),options=opts,correct=[key],rationale=dict(correct=rat,byChoice=by),testTakingStrategy=strat,glossary=gl,
   meta=dict(visual_justification=just,tier='strictest',source=src,skill_signature=sig,expected=dict(route='subcutaneous',target='subcutaneous',vesselEntry=False)))
SC=dict(termEn='Subcutaneous tissue',termZh='皮下组织',defZh='位于真皮下方、肌肉上方的脂肪和结缔组织层。')
J="The stem does not say which tissue the tip reaches. The learner must read it from the diagram and match it to the drug. With an intramuscular diagram the keyed answer would change."
q=[item('inj_claude_2027_01_02_heparin_placement_01',
 T("An adult in the hospital is prescribed heparin 5,000 units every 8 hours to prevent venous thromboembolism. The diagram shows the needle position the nurse plans to use in the abdomen. What should the nurse do?","一名住院成人的医嘱为每 8 小时注射肝素 5,000 单位，以预防静脉血栓栓塞。下图显示护士计划在腹部采用的针头位置。护士应如何处理？"),
 'A',
 T("Heparin for prevention is given by deep subcutaneous injection, commonly into abdominal fat. The diagram shows the tip in the subcutaneous tissue, above the muscle, so the plan is correct. Heparin is not given intramuscularly because it can cause a hematoma.","预防用肝素应深部皮下注射，常用部位为腹部脂肪层。图中针尖位于肌肉上方的皮下组织，因此计划正确。肝素不应肌内注射，因为可能引起血肿。"),
 [F('A',"The tip rests in subcutaneous fat, which is the correct tissue for this dose.","针尖位于皮下脂肪内，这正是本次用药应到达的组织。"),
  F('B',"The dermis is too shallow. Preventive heparin goes into the deeper fat layer.","真皮层过浅。预防用肝素应注入更深的脂肪层。"),
  F('C',"Reaching muscle would increase the risk of a hematoma.","针尖到达肌肉会增加血肿风险。"),
  F('D',"Some heparin doses are given intravenously, but this preventive dose is injected into subcutaneous fat.","某些情况下肝素经静脉给药，但本次预防剂量应注入皮下脂肪。")],
 T("Decide which tissue the drug needs, then check where the tip rests in the diagram.","先确定该药物应注入哪一层组织，再查看图中针尖的位置。"),
 [SC,dict(termEn='Hematoma',termZh='血肿',defZh='血液在血管外的组织内积聚形成的肿块。')],
 'FDA heparin sodium injection label, sections 2.1 and 2.7 (DailyMed).','inj:match-drug-to-placement/heparin-subcutaneous',J),
 item('inj_claude_2027_01_02_hepatitis_b_placement_02',
 T("An adult is due for a dose of hepatitis B vaccine. The diagram shows the needle position the nurse plans to use over the deltoid. What should the nurse do?","一名成人需接种一剂乙型肝炎疫苗。下图显示护士计划在三角肌部位采用的针头位置。护士应如何处理？"),
 'C',
 T("Hepatitis B vaccine is given to adults by intramuscular injection. The diagram shows the tip stopping in subcutaneous tissue, above the muscle. Use a 90-degree angle and choose a needle length that suits the client's size, so that the vaccine reaches the deltoid muscle. A dose given by another route does not count and should be repeated.","成人乙型肝炎疫苗应肌内注射。图中针尖停留在肌肉上方的皮下组织。应以 90 度角进针，并根据患者体型选择合适的针头长度，使疫苗进入三角肌。经其他途径接种的剂次无效，需要补种。"),
 [F('A',"The tip stops in subcutaneous fat. This vaccine must reach muscle.","针尖停留在皮下脂肪内，而该疫苗必须进入肌肉。"),
  F('B',"The dermis is even farther from the muscle.","真皮层离肌肉更远。"),
  F('C',"This placement delivers the vaccine into the deltoid muscle.","这样可将疫苗注入三角肌。"),
  F('D',"Hepatitis B vaccine is never given intravenously.","乙型肝炎疫苗不得静脉注射。")],
 T("Decide which tissue the drug needs, then check where the tip rests in the diagram.","先确定该药物应注入哪一层组织，再查看图中针尖的位置。"),
 [SC,dict(termEn='Deltoid muscle',termZh='三角肌',defZh='覆盖肩部外侧的肌肉，是成人疫苗肌内注射的常用部位。')],
 'CDC General Best Practice Guidelines for Immunization, Vaccine Administration.','inj:match-drug-to-placement/hepatitis-b-intramuscular',J.replace('With an intramuscular diagram the keyed answer would change.','With an intramuscular diagram the nurse would proceed as planned.'))]
B='/tmp/d27/wt-f/banks/'
c=json.load(open(B+'claude-canonical.json'))
os.makedirs(B+'banks-raw',exist_ok=True)
raw=dict(meta=dict(schemaVersion=c['meta']['schemaVersion'],count=2,exam='NCLEX-RN',topic='injection placement matched to the drug',category='Pharmacological and Parenteral Therapies',difficulty='medium'),questions=q)
json.dump(raw,open(B+'banks-raw/claude-injection-drug-route.json','w'),ensure_ascii=False,indent=2)
L='MAINT-2027-01-02-FB01-INJECTION-DRUG-ROUTE'
open(W+'/scripts/patches/maint-2027-01-02-fb01-injection-drug-route-gpt.ts','w').write(f'''// {L} · retire two read-the-diagram questions (gpt-canonical)
// Preconditions from dec70ef. Replacements are in claude-canonical.
import {{ removeQuestion, runPatch }} from "../patch-raw";

runPatch([
  removeQuestion({{
    id: "gpt_injection_smoke_2026_06_15_mc_subcutaneous_02",
    reason: "S24 D4, approved by Luke: replaced by inj_claude_2027_01_02_heparin_placement_01",
  }}),
  removeQuestion({{
    id: "gpt_injection_smoke_2026_06_15_mc_layer_highlight_05",
    reason: "S24 D4, approved by Luke: replaced by inj_claude_2027_01_02_hepatitis_b_placement_02",
  }}),
]);
''')
