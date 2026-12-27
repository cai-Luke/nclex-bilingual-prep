import sys,os,json
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt8')
g=Gen()
def T(en,zh): return {'en':en,'zh':zh}
NN=' New wording by Claude; needs non-Claude review.'
H='Held item s26 Q40 (#9), Luke 2026-12-27: new strip with clearly early PVCs, PVC name removed from stem and caption so the strip must be read, key stays potassium. '
I='ekg_b4_mc_02'
v=dict(load('visual')[I]['visual']); v['ectopicCount']=2; v['caption']={'en':'Lead II telemetry strip','zh':'II导联遥测心律条'}
g.full('visual',I,['visual'],v,H+'ectopicCount 2 (two isolated PVCs in 6 s, each premature with a compensatory pause); caption neutralized.'+NN)
g.full('visual',I,['stem'],T("A client's telemetry shows the rhythm in the strip. Which laboratory value should the nurse review first to identify a common reversible trigger for this rhythm change?",'患者的遥测监护显示如图所示的心律。护士应首先查看哪项实验室检查值，以识别引起此心律变化的常见可逆诱因？'),H+'stem no longer names PVCs or their frequency.'+NN)
g.full('visual',I,['rationale','correct'],T('The strip shows sinus rhythm interrupted by two early, wide, bizarre QRS complexes with no preceding P wave, each followed by a compensatory pause: premature ventricular contractions (PVCs). Hypokalemia and hypomagnesemia are common reversible metabolic causes of ventricular irritability, and frequent PVCs can progress to ventricular tachycardia or fibrillation. Reviewing the serum potassium level is the priority.','心律条显示窦性心律中出现两个提前、宽大畸形、前面没有P波的QRS波群，每个之后都有代偿间歇，即室性期前收缩（室早/PVC）。低钾血症和低镁血症是导致心室易激惹的常见可逆性代谢原因，频繁的室早可能进展为室性心动过速或室颤。因此应优先查看血清钾水平。'),H+'rationale now describes what the strip shows.'+NN)
g.full('visual',I,['testTakingStrategy'],T('First read the strip: early, wide QRS complexes with no P wave and a pause afterward are PVCs. Then recall which electrolyte most directly affects ventricular irritability: potassium.','先读心律条：提前出现、宽大、前无P波且随后有间歇的QRS波群是室早。然后回想哪种电解质最直接影响心室易激惹：钾。'),H+'strategy now requires reading the strip.'+NN)
# refeeding stage 2 strip: two PVCs (stem/rationale say "new PVCs", plural)
I='opus26_case_refeeding_syndrome_01'; path=['caseStudy','questions',{'id':'opus26_case_refeeding_syndrome_01_q3'},'visual']
v=dict(get(load('claude')[I],path)); v['ectopicCount']=2
g.full('claude',I,path,v,'Held item s26 Q40 (#9), Luke 2026-12-27: the U6 renderer fix also corrects this strip; ectopicCount 2 so the drawn strip matches the item\'s "new PVCs". Visual spec only; no text change.')
for x in g.write('MAINT-2026-12-27-FB01-PVC-STRIP','2026-12-27-fb01-pvc-strip','PVC strip redraw (s26 Q40) and refeeding strip','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
