import sys,os,json,copy
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt10')
g=Gen()
def T(en,zh): return {'en':en,'zh':zh}
M=json.load(open('/mnt/project-files/clanker/fullbank-01/repairs/s30/S30-FIELD-MANIFEST-e4161aa.json'))
K='Held item #16 (cue rule: a stem may give numbers the learner cannot know, not the tested actions or their order), Luke 2026-12-27; docket v4 T8 / Astra Pro S30 adjudication lane K, via S30-FIELD-MANIFEST-e4161aa.json. Exact EN/ZH.'
for x in M['fields']:
  if x['lane']!='K': continue
  b=x['bank'].replace('-canonical',''); q=load(b)[x['id']]
  assert q['stem']==x['cur'], x['id']
  g.full(b,x['id'],['stem'],T(x['en'],x['zh']),f"s30 Q{x['q']}: "+K)
NN=' New wording by Claude; needs non-Claude bilingual review.'
I='gpt_gap_2026_06_10_b_fib_lung_screening_07'; b='gpt'
A6="W10 docket A6, Luke's ruling 2026-12-19 05:23Z (keep the key; name USPSTF in stem and rationale; don't present the quit-years cutoff as universal); covered by Luke's #16 approval 2026-12-27. "
g.full(b,I,['stem'],T('The nurse is reviewing lung cancer screening eligibility with an adult who smoked for many years. Complete the eligibility teaching statement for routine low-dose CT screening under the 2021 U.S. Preventive Services Task Force (USPSTF) recommendation.','护士正在与一名多年吸烟史成人复习肺癌筛查资格。请根据美国预防服务工作组（USPSTF）2021 年建议，完成关于常规低剂量 CT 筛查资格的宣教语句。'),A6+'stem names USPSTF 2021.'+NN)
g.full(b,I,['rationale','correct'],T('The 2021 USPSTF recommendation is annual low-dose CT screening for adults ages 50 to 80 who have a 20 pack-year smoking history and currently smoke or quit within the past 15 years. Screening decisions should also consider health status and ability to undergo curative treatment. Other guidelines differ: the American Cancer Society (2023) no longer uses a years-since-quitting limit.','美国预防服务工作组（USPSTF）2021 年建议：50 至 80 岁、吸烟史达 20 包年且目前仍吸烟或在过去 15 年内戒烟的成人，每年进行低剂量 CT 筛查。筛查决定还应考虑健康状况和是否能接受根治性治疗。其他指南的标准不同：美国癌症协会（2023 年）已不再设定戒烟年限。'),A6+'rationale names USPSTF and notes the ACS 2023 difference.'+NN)
g.full(b,I,['rationale','byChoice',{'refId':'b3'},'en'],'Under the USPSTF criteria, former smokers remain eligible if they quit within the past 15 years.',A6+NN)
g.full(b,I,['rationale','byChoice',{'refId':'b3'},'zh'],'按 USPSTF 标准，既往吸烟者如在过去 15 年内戒烟，仍符合筛查条件。',A6+NN)
for x in g.write('MAINT-2026-12-27-FB01-CUE-STEMS','2026-12-27-fb01-cue-stems','cue-rule stems (s30 Q26/Q31/Q38) and lung screening USPSTF','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
