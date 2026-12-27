# FB01 #241 r2: Astra Pro RETURN at def19e7, exact EN/ZH (heparin stem question + byChoice E; COPD stem sentence 3 + rationale.correct).
import sys,os,copy
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt2')
g=Gen(); R='Astra Pro #241 RETURN at def19e7, '
I='trad_batchD_02'; q=load('gemini')[I]
g.sub('gemini',I,['stem','en'],'Which of the following results should the nurse report to the provider? Select all that apply.','Which results should the nurse highlight in an urgent update to the provider about the safety of this infusion? Select all that apply.',R+'heparin final question exact; aPTT 130 s kept.')
g.sub('gemini',I,['stem','zh'],'护士应向医生汇报以下哪些结果？（多项选择）','护士就此次输注的安全性向医生作紧急汇报时，应重点报告以下哪些结果？（多项选择）',R+'heparin final question ZH exact.')
r=copy.deepcopy(q['rationale']['byChoice']); x=[e for e in r if e['refId']=='E'][0]
x['en']='An unexpected fall in hematocrit to 32% from a previously normal baseline may indicate occult bleeding and warrants prompt assessment.'; x['zh']='红细胞压积从既往正常水平意外降至 32%，可能提示隐匿性出血，需立即评估。'
g.full('gemini',I,['rationale','byChoice'],r,R+'heparin byChoice E exact (no blanket 37-52% interval).')
I='gpt_deepen_2026_06_23_bow_01'; q=load('gpt')[I]
g.sub('gpt',I,['stem','en'],'The unit protocol requires urgent respiratory escalation when pH is below 7.30, PaCO₂ is rising and mental status is worsening.','The unit classifies a pH below 7.30 together with rising PaCO₂ and worsening mental status as high risk.',R+'COPD stem sentence three exact (no escalation cue).')
g.sub('gpt',I,['stem','zh'],'科室流程规定，当 pH 低于 7.30、PaCO₂ 持续上升且意识状态恶化时，需紧急升级呼吸支持。','科室流程将 pH 低于 7.30、PaCO₂ 较前升高且意识状态恶化的情况列为高危。',R+'COPD stem sentence three ZH exact.')
g.full('gpt',I,['rationale','correct'],{'en':'Low pH with elevated PaCO₂ indicates respiratory acidosis. Rising PaCO₂ and increasing drowsiness suggest acute deterioration, possibly superimposed on chronic CO₂ retention. Assess the airway and breathing immediately and escalate for ventilatory support. Reassess alertness, respiratory effort and serial blood gases to judge the response.','zh':'pH 降低且 PaCO₂ 升高表明存在呼吸性酸中毒。PaCO₂ 较前升高并伴嗜睡加重，提示病情急性恶化，可能发生在慢性二氧化碳潴留的基础上。应立即评估气道和呼吸，并紧急联系医疗团队升级通气支持。复评意识状态、呼吸费力程度和血气变化，以判断治疗效果。'},R+'COPD rationale.correct exact.')
print(g.write('MAINT-2026-12-27-FB01-HELD-FACTS r2','2026-12-27-fb01-held-facts-r2','Astra Pro #241 RETURN','def19e7'))
