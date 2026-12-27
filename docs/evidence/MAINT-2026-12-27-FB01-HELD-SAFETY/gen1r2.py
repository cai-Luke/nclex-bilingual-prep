# FB01 #240 r2: Astra Pro RETURN at 813c23e, exact EN/ZH for S32 Q41 stem and S26 Q27 rationale.correct.
import sys,os
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt1')
g=Gen(); R='Astra Pro #240 RETURN at 813c23e, '
g.full('gemini','gap_50_ppt_08',['stem'],{'en':'A client took a single 400 mg dose of a drug 24 hours ago. For this calculation, assume immediate and complete absorption, a constant elimination half-life of 6 hours and no further doses.','zh':'患者于 24 小时前单次服用某药 400 毫克。本题假设药物立即被完全吸收，消除半衰期恒为 6 小时，且此后未再给药。'},R+'S32 Q41 stem exact (expected fingerprint 55c614441bd7dba5).')
g.full('gemini','gemini_d7_06',['rationale','correct'],{'en':'Avoid unnecessary invasive procedures in clients with neutropenia to reduce infection risk. This client has no indication for an indwelling urinary catheter. Avoid rectal temperature measurement and rectal suppositories.','zh':'为降低感染风险，中性粒细胞减少患者应避免不必要的有创操作。该患者没有留置导尿指征。应避免经直肠测温和使用直肠栓剂。'},R+'S26 Q27 rationale.correct exact (fingerprint unchanged).')
print(g.write('MAINT-2026-12-27-FB01-HELD-SAFETY r2','2026-12-27-fb01-held-safety-r2','Astra Pro #240 RETURN','813c23e'))
