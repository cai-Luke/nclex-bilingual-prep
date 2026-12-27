import sys,os,json
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt5')
g=Gen(); log=[]
def T(en,zh): return {'en':en,'zh':zh}
def put(b,i,key,after,note):
  rec=load(b)[i]; before=rec.get(key,DEL); assert before!=after
  g.ops.setdefault(b,[]).append(dict(id=i,path=[key],before=before,after=after,note=note)); log.append((i,key))
def O(i,en,zh): return {'id':i,'en':en,'zh':zh}
def F(i,en,zh): return {'refId':i,'en':en,'zh':zh}
NN=' Other text is NEW WORDING by Claude; needs non-Claude review.'
# ---------- s28 Q45 enteral feeding -> single best answer
E='gpt_canonical_or_enteral_feeding_046'
na='Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q45 preferred redesign: '
put('gpt',E,'itemType','multiple_choice',na+'ordered_response -> single best answer.')
put('gpt',E,'stem',T('The nurse has verified the prescribed formula and feeding amount and elevated the head of the bed. A newly inserted nasogastric tube, placed blindly at the bedside in an adult client, has not yet had its initial placement confirmed. What should the nurse do before beginning the first feeding?',
 '护士已核对医嘱规定的营养配方及喂养量，并抬高床头。为成年患者在床旁盲插的新鼻胃管尚未完成首次位置确认。开始第一次喂养前，护士应采取什么措施？'),na+'stem, Astra EN/ZH, with one clause added per Astra\'s own condition ("specify a blindly inserted adult NG tube"): "placed blindly at the bedside in an adult client" / "为成年患者在床旁盲插的" (added wording flagged).'+NN)
put('gpt',E,'options',[
 O('C','Inject 30 mL of air through the tube and listen over the stomach for a rush of air','经管注入 30 mL 空气，并在胃部听诊是否有气过水声'),
 O('A','Obtain x-ray confirmation of the tube\'s position, per facility policy, before using it','按机构政策，先通过 X 线确认管道位置，再开始使用'),
 O('D','Start the feeding slowly and stop it if the client begins to cough','缓慢开始喂养，若患者开始咳嗽则停止'),
 O('B','Confirm that the client can speak clearly and has no respiratory distress, then begin the feeding','确认患者能清楚说话且无呼吸窘迫后，开始喂养')],na+'single best answer on initial placement confirmation.'+NN)
put('gpt',E,'correct',['A'],na+'key A (radiographic confirmation of a blindly inserted tube before first use).')
put('gpt',E,'rationale',{'correct':T('A blindly inserted feeding tube can end up in the airway without obvious signs, so its initial position is confirmed by x-ray before the first use, as facility policy directs. Listening for injected air and watching for coughing or distress are not reliable ways to rule out misplacement. Raising the head of the bed and checking the formula are done, but they do not replace placement confirmation.',
 '盲插的喂养管可能误入气道而无明显征象，因此首次使用前应按机构政策通过 X 线确认其位置。听诊注入的空气、观察咳嗽或呼吸窘迫，都不能可靠排除置管错位。抬高床头和核对配方已完成，但不能替代位置确认。'),
 'byChoice':[F('A','X-ray is the reliable way to confirm the initial position of a blindly inserted tube before it is used.','X 线是首次使用前确认盲插管道位置的可靠方法。'),
  F('B','A tube can sit in the airway while the client still speaks and breathes comfortably, so this does not confirm placement.','管道误入气道时，患者仍可能说话、呼吸平稳，因此这不能确认位置。'),
  F('C','The sound of injected air can be heard even when the tube is in the lung or esophagus; this method is not reliable.','即使管道位于肺部或食管内，也可能听到注气声；该方法不可靠。'),
  F('D','Starting the feed before confirming placement risks putting formula into the lungs; coughing is a late and unreliable sign.','未确认位置就开始喂养，可能使营养液进入肺部；咳嗽是迟发且不可靠的征象。')]},na.rstrip(': ')+'.'+NN)
put('gpt',E,'testTakingStrategy',T('Before anything goes into a newly placed feeding tube, its position must be confirmed by a reliable method. Bedside signs that "seem fine" are not confirmation.','新置入的喂养管在注入任何物质前，必须用可靠方法确认位置。床旁“看起来正常”的征象不能作为确认依据。'),na.rstrip(': ')+'.'+NN)
# ---------- s28 Q34 disaster prep -> select all
M='gpt_fresh_2026_06_22_moc_08'; rec=load('gpt')[M]; old={o['id']:o for o in rec['options']}
na='Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q34 recommended conversion: '
put('gpt',M,'itemType','select_all',na+'ordered_response -> select_all.')
put('gpt',M,'stem',T('The emergency department is notified that a bus crash will bring multiple clients within 15 minutes. Which actions should the emergency department charge nurse coordinate while preparing for the incoming casualties? Select all that apply.',
 '急诊科接到通知，15 分钟内会有多名公交车事故伤者到达。在准备接收即将到达的伤员时，急诊科当班负责护士应协调哪些措施？选择所有适用项。'),na+'question sentence is Astra\'s exact EN/ZH; first sentence kept from the original; "Select all that apply." added.')
put('gpt',M,'options',[old['D'],O('G','Hold all discharges until every incoming casualty has been triaged','在所有到达伤员完成分诊之前，暂停一切出院'),old['B'],
 O('H','Send arriving clients straight to open beds without disaster triage to save time','为节省时间，让到达的伤者不经灾难分诊直接进入空床'),old['C'],old['A']],na+'keeps original actions A, B, C, D as correct options (unchanged text); removes E (arrival triage) and F (ongoing updates, not a discrete preparation step) to fit the 5-6 option limit; adds distractors G, H.'+NN)
put('gpt',M,'correct',['A','B','C','D'],na+'key A,B,C,D.')
put('gpt',M,'rationale',{'correct':T('In the minutes before a mass-casualty surge, the charge nurse works within the facility disaster plan and incident command: activating the plan, finding available beds, staff and equipment, moving stable clients who meet criteria to free space, and assigning roles. These happen in parallel, not in a fixed order. Holding discharges and skipping triage work against surge capacity and safety.',
 '在大批伤员到达前的几分钟内，当班负责护士应在机构灾难预案和事件指挥体系内工作：启动预案，确认可用床位、人员和设备，将符合条件的稳定患者转出以腾出空间，并分派角色。这些措施并行开展，没有固定顺序。暂停出院或跳过分诊，会削弱扩容能力并危及安全。'),
 'byChoice':[F('A','Activating the plan and joining incident command starts the coordinated response.','启动预案并加入事件指挥体系，是协调应对的开始。'),
  F('B','Knowing available beds, staff, supplies and equipment shows how much surge the unit can absorb.','了解可用床位、人员、物资和设备，可判断科室能承受多大的扩容。'),
  F('C','Moving stable clients who meet criteria frees space and staff for the casualties.','将符合条件的稳定患者转出，可为伤员腾出空间和人手。'),
  F('D','Clear role assignments let the team work in parallel when clients arrive.','明确分工可让团队在伤者到达时并行工作。'),
  F('G','Holding discharges keeps beds full when the unit needs to make room.','暂停出院会使床位继续被占用，而科室此时需要腾出空间。'),
  F('H','Disaster triage sorts clients by need; skipping it risks missing the most critical clients.','灾难分诊按需要对伤者分类；跳过分诊可能遗漏最危重的患者。')]},na.rstrip(': ')+'.'+NN)
put('gpt',M,'testTakingStrategy',T('In a mass-casualty alert, choose actions that create capacity and coordination within the disaster plan; reject actions that bypass triage or block capacity.','在大批伤员预警中，应选择能在灾难预案框架内增加容量和加强协调的措施；排除绕过分诊或占用容量的措施。'),na.rstrip(': ')+'.'+NN)
# ---------- s28 Q28 LTC transfer -> select all (readiness check)
L='gemini_d5_02'; rec=load('gemini')[L]; old={o['id']:o for o in rec['options']}
na='Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q28 preferred redesign (readiness assessment): '
put('gemini',L,'itemType','select_all',na+'ordered_response -> select_all.')
put('gemini',L,'stem',T('Before transferring a client to a long-term care facility, which actions should the nurse verify have been completed to support continuity of care? Select all that apply.',
 '将患者转往长期护理机构前，护士应确认哪些措施已经完成，以保障护理的连续性？选择所有适用项。'),na+'stem, Astra exact EN/ZH plus "Select all that apply."')
put('gemini',L,'options',[O('C','The discharge summary is complete and all necessary documentation is organized','出院摘要已完成，转院所需的全部病历资料已整理妥当'),O('F','The admission home-medication list has been sent as the current medication list','已将入院时的居家用药清单作为当前用药清单发送'),
 O('D','The client\'s medications have been reconciled','已完成患者的用药核对'),O('A','The receiving facility has confirmed an available bed and is ready for the client','接收机构已确认有空床位，并已为患者做好准备'),
O('B','A summary of the client\'s current status and care needs has been given to the receiving nurse','已向接收护士交接患者当前状态和护理需求的摘要'),
 O('E','The reconciled medication list has been sent to the receiving facility','已将核对后的用药清单发送给接收机构')],na+'A, B, C keep their meaning, reworded as completed states to fit the stem; D split by Astra\'s finding (reconcile vs send) into D and E; distractor F new (one distractor, to fit the 5-6 option limit).'+NN)
put('gemini',L,'correct',['A','B','C','D','E'],na+'key A,B,C,D,E.')
put('gemini',L,'rationale',{'correct':T('A safe transfer needs a receiving facility that is ready, organized documentation, medications that have been reconciled, the reconciled list sent with the client, and a handoff of current status and care needs. These steps overlap; the one true dependency is that the medication list is reconciled before it is sent. An outdated home list breaks continuity of care.',
 '安全转院需要：接收机构已做好准备，病历资料已整理，用药已核对，核对后的清单随患者一并发送，并就当前状况和护理需求完成交接。这些步骤相互交叉；唯一真正的先后关系是：用药清单须先核对再发送。使用过时的居家用药清单会破坏护理的连续性。'),
 'byChoice':[F('A','The receiving facility must be ready for the client before the transfer happens.','转院前，接收机构必须已为患者做好准备。'),
  F('B','A handoff to the receiving nurse passes on current status and care needs.','向接收护士交接可传递患者当前状况和护理需求。'),
  F('C','Organized documentation gives the receiving team the information it needs.','整理好的病历资料可为接收团队提供所需信息。'),
  F('D','Reconciliation resolves differences between home, hospital and discharge medications.','用药核对可解决居家、住院和出院用药之间的差异。'),
  F('E','The receiving facility needs the reconciled list, not an earlier version.','接收机构需要的是核对后的清单，而不是早期版本。'),
  F('F','The admission list may not reflect changes made during the hospital stay, so it is not a safe current list.','入院清单可能未反映住院期间的用药调整，因此不能作为安全的当前清单。')]},na.rstrip(': ')+'.'+NN)
put('gemini',L,'testTakingStrategy',T('For transfers, check readiness on both ends: the receiving site, the information that travels with the client, and a reconciled medication list.','对于转院，要检查两端的准备情况：接收机构、随患者转交的信息，以及经过核对的用药清单。'),na.rstrip(': ')+'.'+NN)
from collections import Counter
print(Counter(i for i,_ in log)); json.dump(log,open('/tmp/w35/log5.json','w'))
for x in g.write('MAINT-2026-12-27-FB01-HELD-ORDER-S28','2026-12-27-fb01-held-order-s28','held-item owner dispositions, batch 4b (ordering family: s28 Q45/Q34/Q28)','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
