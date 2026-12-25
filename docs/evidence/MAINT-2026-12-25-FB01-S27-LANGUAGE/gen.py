import sys,os; sys.path.insert(0,'/tmp/w27'); 
lane=sys.argv[1]; os.chdir(f'/tmp/w27/wt-{lane}')
from parse import *
N='Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) {q} {v}: exact EN/ZH; key, IDs and order unchanged.'
g=Gen(); cnt={}
plan={'safety':[(q,None) for q in ['Q41','Q6','Q9','Q38','Q34','Q25','Q45','Q49','Q11']],
 'language':[(q,None) for q in ['Q1','Q2','Q14','Q24','Q36','Q37','Q47']]+[('Q17',['testTakingStrategy']),('Q43',['rationale.byChoice[2]'])],
 'q21':[('Q21',None)]}[lane]
for q,only in plan: cnt[q]=build(g,q,N.format(q=q,v='REPAIR'+(' (scoped: '+', '.join(only)+' only)' if only else '')),only)
print(cnt, sum(cnt.values()))
L={'safety':'MAINT-2026-12-25-FB01-S27-SAFETY','language':'MAINT-2026-12-25-FB01-S27-LANGUAGE','q21':'MAINT-2026-12-25-FB01-S27-Q21'}[lane]
for x in g.write(L,f'2026-12-25-fb01-s27-{lane}',f's27 {lane}','1b6bef19c346fb70b35d770e7f41b85a3682b3b8'): print(x)
