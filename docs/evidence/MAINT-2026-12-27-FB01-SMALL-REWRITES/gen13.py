import sys,os,json,copy
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt13')
g=Gen()
def T(en,zh): return {'en':en,'zh':zh}
S="Astra Pro S26 adjudication (2026-12-25) {c}, exact text; owner docket v4 item {n}; Luke approved #20 bundle 2026-12-27."
I='gen_bcc_batch2_5'; b='gemini'; q=load(b)[I]
st=q['stem']; e0='For each condition, indicate whether heat therapy or cold therapy is the appropriate intervention.'; z0='对于每种情况，请指出热疗或冷疗是否为合适的干预措施。'
assert st['en'].endswith(e0) and st['zh'].endswith(z0)
g.full(b,I,['stem'],T(st['en'][:-len(e0)]+'For each condition, select the more appropriate therapy for the stated treatment goal.',st['zh'][:-len(z0)]+'对于每种情况，请根据所述治疗目标，选择热疗或冷疗中更合适的一项。'),S.format(c='M10 instruction',n=11)+' First sentence unchanged.')
m=copy.deepcopy(q['matrix'])
for r in m['rows']:
  if r['id']=='r2': r['en'],r['zh']='Chronic osteoarthritis with joint stiffness before gentle movement, without acute swelling.','慢性骨关节炎患者在进行轻柔活动前感到关节僵硬，无急性肿胀。'
  if r['id']=='r4': r['en'],r['zh']='Recurrent lower-back muscle spasm with stiffness, without recent injury, swelling or acute inflammation.','反复出现腰背部肌肉痉挛并伴僵硬，近期无外伤、肿胀或急性炎症。'
g.full(b,I,['matrix','rows'],m['rows'],S.format(c='R8.4 r2 and r4',n=11)+' Keys c2,c1,c2,c1 unchanged.')
g.full(b,I,['testTakingStrategy'],T('Match the intervention to the treatment goal. Cold may help reduce acute swelling, while heat may relieve muscle spasm and stiffness. Check for contraindications before either treatment.','根据治疗目标选择措施。冷疗有助于减轻急性肿胀，热疗有助于缓解肌肉痉挛和僵硬。采用任何一种治疗前均应评估有无禁忌证。'),S.format(c='R8.4 strategy',n=11))
I='gpt_gap_2026_06_10_fib_smart_goal_09'; b='gpt'; q=load(b)[I]
st=q['stem']; e0=' This is an example of a _____ goal.'; z0='这是一个_____目标的例子。'
assert st['en'].endswith(e0) and st['zh'].endswith(z0)
g.full(b,I,['stem'],T(st['en'][:-len(e0)]+' Which five-letter English acronym describes the goal-setting framework illustrated by this revised goal? Enter the acronym.',st['zh'][:-len(z0)]+'这个修订后的目标体现了哪一种目标设定框架？请填写由五个英文字母组成的英文缩写。'),S.format(c='C7 prompt',n=14)+' Acceptable list unchanged.')
g.full(b,I,['blanks',{'id':'b1'},'prompt'],T('Goal-setting acronym','目标设定框架的英文缩写'),S.format(c='C7 blank prompt',n=14))
for x in g.write('MAINT-2026-12-27-FB01-SMALL-REWRITES','2026-12-27-fb01-small-rewrites','small rewrites with reviewer wording (docket 11, 14)','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
