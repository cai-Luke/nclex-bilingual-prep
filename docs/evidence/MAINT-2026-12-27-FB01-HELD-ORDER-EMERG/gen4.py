import sys,os,json
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt4')
g=Gen(); log=[]
def T(en,zh): return {'en':en,'zh':zh}
def put(b,i,key,after,note):
  rec=load(b)[i]; before=rec.get(key,DEL); assert before!=after
  g.ops.setdefault(b,[]).append(dict(id=i,path=[key],before=before,after=after,note=note)); log.append((i,key))
# ---------- s31 Q11 chest tube -> single best answer (Luke #14; Astra S31 B2 recommended redesign)
C='gemini_jun05_a_or_chest_tube_disconnection_13'
na='Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S31 B2 recommended redesign: '
nn=' Other text is NEW WORDING by Claude; needs non-Claude review.'
put('gemini',C,'itemType','multiple_choice',na+'ordered_response -> single best answer (multiple_choice).')
put('gemini',C,'stem',T("A client's chest tube remains in the pleural space but has disconnected from the drainage tubing. Help has been summoned. Immediate safe reconnection is unavailable, and the unit's emergency procedure permits a temporary water seal. Which action should the nurse take to reestablish the seal while a replacement system is prepared?",
 '患者的胸腔引流管仍位于胸膜腔内，但已与引流系统管路脱开。护士已呼叫协助，目前无法立即安全地重新连接，且本科室应急流程允许建立临时水封。在准备新的引流系统期间，护士应采取哪项措施重新建立水封？'),na+'stem, exact EN/ZH.')
put('gemini',C,'options',[
 {'id':'C','en':'Cover the open end of the chest tube with a dry sterile gauze dressing','zh':'用干燥的无菌纱布覆盖胸腔引流管的开放端'},
 {'id':'A','en':'Immerse the open end of the patient-side chest tube below the surface of sterile water to the depth specified by the emergency procedure','zh':'按照应急流程规定的深度，将患者侧胸腔引流管的开放端浸入无菌水液面以下'},
 {'id':'D','en':'Ask the client to hold their breath until the replacement system is connected','zh':'让患者屏住呼吸，直到新的引流系统连接好'},
 {'id':'B','en':'Clamp the chest tube close to the chest wall until the replacement system is connected','zh':'在新的引流系统连接好之前，在靠近胸壁处夹闭胸腔引流管'}],na+'option A is Astra\'s intended correct concept, exact EN/ZH; options B, C, D are new distractors.'+nn)
put('gemini',C,'correct',['A'],na+'key A (Astra\'s concept).')
put('gemini',C,'rationale',{'correct':T("Submerging the open end of the patient-side tube below the surface of sterile water creates a temporary water seal: air and fluid can leave the pleural space, but outside air cannot be drawn in, which protects against a recurrent or tension pneumothorax. Use the depth the procedure specifies (often about 2 cm below the surface). At the same time, the nurse promptly assesses breathing and breath sounds, makes sure the provider is notified, and restores a sealed drainage system as soon as possible. Prolonged clamping is avoided.",
 '将患者侧引流管的开放端浸入无菌水液面以下可形成临时水封：空气和液体可以排出胸膜腔，但外界空气无法被吸入，从而防止气胸复发或张力性气胸。浸入深度按流程规定（通常约在液面下 2 cm）。与此同时，护士应及时评估呼吸和呼吸音，确保已通知医生，并尽快恢复密闭引流系统。应避免长时间夹闭引流管。'),
 'byChoice':[
 {'refId':'A','en':'A temporary water seal lets air escape but stops outside air from entering the pleural space until drainage is restored.','zh':'临时水封可让空气排出，同时阻止外界空气进入胸膜腔，直到恢复引流。'},
 {'refId':'B','en':'Clamping traps air that is still leaking into the pleural space and can cause a tension pneumothorax; it is not a routine way to bridge a disconnection.','zh':'夹闭会使仍在漏入胸膜腔的空气无法排出，可能引起张力性气胸；不能作为处理脱开的常规过渡方法。'},
 {'refId':'C','en':'Gauze does not form a one-way seal, so it neither keeps outside air out reliably nor lets trapped air escape safely.','zh':'纱布无法形成单向密封，既不能可靠阻止外界空气进入，也不能让积聚的空气安全排出。'},
 {'refId':'D','en':'Breath-holding cannot be sustained and does not create a seal; the tube needs a water seal now.','zh':'屏气无法持续，也不能形成密封；引流管需要立即建立水封。'}]},na+'rationale reflects Astra\'s required content (prompt assessment, assistance, notification, definitive restoration, no prolonged clamping; depth per procedure).'+nn)
put('gemini',C,'testTakingStrategy',T('For a disconnected chest tube, think "keep air out, let air escape": a temporary water seal does both, while clamping and occlusive covers can trap air.','胸腔引流管脱开时，记住“阻止空气进入、让空气排出”：临时水封两者兼顾，而夹闭或封闭覆盖可能使空气积聚。'),na.rstrip(': ')+'.'+nn)
# ---------- s28 Q51 cord prolapse -> single best answer (Luke #14; Astra S28 Q51 recommended redesign)
P='gpt_canonical_or_cord_prolapse_078'
na='Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S28 Q51 recommended redesign: '
put('gpt',P,'itemType','multiple_choice',na+'ordered_response -> role-specific single best answer (multiple_choice).')
put('gpt',P,'stem',T('After rupture of membranes, the fetal heart rate suddenly falls and the umbilical cord is visible at the vaginal opening. Another nurse is activating the obstetric emergency response, and the team is preparing for urgent birth. What should the bedside nurse do immediately to relieve cord compression manually?',
 '胎膜破裂后，胎心率突然下降，阴道口可见脐带。另一名护士正在启动产科急救响应，团队正准备紧急分娩。床旁护士应立即采取哪项手法缓解脐带受压？'),na+'stem, exact EN/ZH.')
put('gpt',P,'options',[
 {'id':'B','en':'Gently push the cord back into the vagina above the presenting part','zh':'将脐带轻轻推回阴道内、先露部上方'},
 {'id':'D','en':'Help the client sit upright in high Fowler\'s position','zh':'协助患者取高坐卧位（端坐）'},
 {'id':'A','en':'Use a gloved hand to elevate the presenting part and maintain decompression while the team prepares for birth','zh':'用戴手套的手托起胎儿先露部，在团队准备分娩期间持续减轻脐带受压'},
 {'id':'C','en':'Leave the bedside to call the provider directly','zh':'离开床旁，直接打电话通知医生'}],na+'option A is Astra\'s intended correct concept, exact EN/ZH; B, C, D are new distractors (B and C follow the distractor types named in S28-HOLDS-REDESIGN-OPTIONS).'+nn)
put('gpt',P,'correct',['A'],na+'key A (Astra\'s concept).')
put('gpt',P,'rationale',{'correct':T('Umbilical cord prolapse threatens fetal oxygenation. Calling for help, relieving compression, positioning and preparing for birth happen at the same time, not in sequence. With help already being summoned, the bedside nurse\'s job is manual decompression: a gloved hand lifts the presenting part off the cord and stays in place until birth. Handle the cord as little as possible, because handling can cause it to spasm. Knee-chest or a head-down left lateral position helps reduce compression.',
 '脐带脱垂威胁胎儿氧合。呼叫帮助、减轻压迫、调整体位和准备分娩应同时进行，而非依次进行。既然已有人呼叫支援，床旁护士的任务是手法减压：用戴手套的手将先露部从脐带上托起，并持续保持直至分娩。应尽量少触碰脐带，因为触碰可引起脐血管痉挛。膝胸位或头低左侧卧位有助于减轻压迫。'),
 'byChoice':[
 {'refId':'A','en':'Elevating the presenting part relieves pressure on the cord directly and is maintained until birth.','zh':'托起先露部可直接解除脐带受压，并持续至分娩。'},
 {'refId':'B','en':'Pushing the cord back is not the nurse\'s action; handling the cord can cause vasospasm and delays relieving compression.','zh':'将脐带推回不是护士应采取的措施；触碰脐带可引起血管痉挛，并延误解除压迫。'},
 {'refId':'C','en':'Help is already being activated; leaving the bedside abandons decompression when the fetus needs it.','zh':'已有人在启动急救响应；离开床旁会中断胎儿急需的减压。'},
 {'refId':'D','en':'Sitting upright lets gravity push the presenting part down onto the cord, increasing compression.','zh':'端坐会使先露部在重力作用下压向脐带，加重受压。'}]},na+'rationale reflects Astra\'s required content (concurrent actions, minimal cord handling, knee-chest or head-down left lateral positioning).'+nn)
put('gpt',P,'testTakingStrategy',T('In cord prolapse the actions are simultaneous. When help is already on the way, choose the action that relieves pressure on the cord now.','脐带脱垂时各项措施同时进行。若已有人呼叫支援，应选择能立即解除脐带受压的措施。'),na.rstrip(': ')+'.'+nn)
from collections import Counter
print(Counter(i for i,_ in log)); json.dump(log,open('/tmp/w35/log4.json','w'))
for x in g.write('MAINT-2026-12-27-FB01-HELD-ORDER-EMERG','2026-12-27-fb01-held-order-emerg','held-item owner dispositions, batch 4a (ordering family: emergencies)','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
