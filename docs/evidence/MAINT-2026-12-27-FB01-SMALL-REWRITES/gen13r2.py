# FB01 #252 r2: Astra Pro RETURN at b15e307 (Q31 stem only); Q53 accepted, untouched.
import sys,os
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt13')
g=Gen()
g.full('gemini','gen_bcc_batch2_5',['stem'],{'en':'A nurse is caring for a group of clients with various musculoskeletal conditions. For each situation, choose the more appropriate therapy for short-term symptom relief.','zh':'护士正在护理一组患有各种肌肉骨骼疾病的患者。请根据每行所述情况，在冷疗和热疗中选择更适合短期缓解症状的一项。'},'Astra Pro #252 RETURN at b15e307: Q31 stem exact; common objective (short-term symptom relief) replaces the r1 "stated treatment goal" wording. Rows, columns, order, mode and key unchanged.')
print(g.write('MAINT-2026-12-27-FB01-SMALL-REWRITES r2','2026-12-27-fb01-small-rewrites-r2','Astra Pro #252 RETURN','b15e307'))
