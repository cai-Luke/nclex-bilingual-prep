import sys; sys.path.insert(0,'/tmp/w20')
from lib import *
g=Gen(); F=g.full
n='s26 CONSTRUCT R2: Workasaurus/Astra exact-head review RETURN (WORKASAURUS-ASTRA-PR228-231-REVIEW-2026-12-25.md, sha 0bd01069…): reviewer exact ZH; EN and key/IDs/order unchanged.'
q='gpt_u6_matrix_cloze_2026_06_09_cloze_febrile_neutropenia_10'
F('gpt',q,['clozeStem','zh'],'该患者当前最主要的紧急风险是{{1}}。护士应预计需要{{2}}。同时，{{3}}。',n)
F('gpt',q,['dropdowns',{'id':'2'},'options',{'id':'o1'},'zh'],'在首次给予经验性广谱抗生素前及时从适当部位采集血培养标本，但不得因此延误抗生素治疗',n)
for x in g.write('MAINT-2026-12-25-FB01-S26-CONSTRUCT','2026-12-25-fb01-s26-construct-r2','s26 construct R2 (Q45 ZH)','babeb3ec4ae0af29871d01965f6fa3bb2225ab4b'): print(x)
