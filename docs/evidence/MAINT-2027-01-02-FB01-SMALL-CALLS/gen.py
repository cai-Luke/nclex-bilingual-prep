import json,re,sys
sys.path.insert(0,'/tmp/d27/py')
from lib import Gen,DEL
g=Gen('/tmp/d27/wt-c')
T=lambda e,z:dict(en=e,zh=z)
O=lambda i,e,z:dict(id=i,en=e,zh=z)
# B6 blood gas, exact text
txt=open('/mnt/project-files/clanker/fullbank-01/repairs/held-2026-12-27/reviews-r1/WORKASAURUS-W10-INDEPENDENT-604054b.md',encoding='utf8').read()
blk=txt[txt.index('## B6'):txt.index('## B7')];i='gemini_d8_08';n='W10 B6: Workasaurus exact wording, approved by Luke'
k=0
for m in re.finditer(r'^- ([\w.\[\]=]+)\.(en|zh): (.+)$',blk,re.M):
  p=[]
  for s in m[1].split('.'):
    q=re.match(r'(\w+)\[(\w+)=(\w+)\]',s)
    p+= [q[1],{q[2]:q[3]}] if q else [s]
  g.put('gemini',i,p+[m[2]],m[3].strip(),n);k+=1
print('B6 leaves',k)
g.put('gemini',i,['glossary',0,'defZh'],'机体通过另一系统的可预测反应使pH趋向正常；pH不一定完全恢复正常，需评估代偿程度是否符合预期。','W10 B6: glossary definition aligned with the reviewer wording (Claude wording)')
# overdue screening
b='gpt';i='gpt_case_overdue_preventive_screening_01_bowtie';n='S24 D3 repair, approved by Luke. NEW CLAUDE WORDING'
R='S24 D3: independent reviewer exact wording (PR 211 review)'
def pair(b,i,p,e,z,n):
  q=g.rec(b,i);c=q
  for s in p: c=next(x for x in c if x[list(s)[0]]==list(s.values())[0]) if isinstance(s,dict) else c[s]
  for l,v in(('en',e),('zh',z)):
    if v and c[l]!=v: g.put(b,i,p+[l],v,n)
q=g.rec(b,i)
pair(b,i,['stem'],q['stem']['en'].replace('at the Stage 3 follow-up visit','at a follow-up visit'),q['stem']['zh'].replace('在第 3 阶段的随访中','在随访中'),'S24 D3: drops the case-stage residue')
fb=lambda r:['rationale','byChoice',{'refId':r}]
pair(b,i,['bowtie','condition','tokens',{'id':'bt_c1'}],"Overdue preventive screening with an unsafe plan to delay reporting new symptoms","预防性筛查逾期，且打算推迟报告新症状，存在安全隐患",n)
pair(b,i,['bowtie','actions','tokens',{'id':'bt_a3'}],"End the teaching session without checking again because the screening appointments are scheduled","因筛查已预约，便结束宣教，不再核实患者的理解",R)
pair(b,i,['rationale','correct'],"Maria's screenings were overdue and are now scheduled, but teach-back shows that she would wait to report new symptoms. This is a gap in one safety instruction. It does not establish noncompliance, a literacy deficit or a chronic disease that needs immediate medication. The priorities are to clarify when to contact the clinic, repeat teach-back, and confirm that the follow-up plan is documented and supported. Then monitor whether she completes the screenings and whether teach-back stays accurate and complete.","玛丽亚的筛查此前已逾期，现已预约，但复述结果显示她会推迟报告新症状。这说明她对一项安全要求的理解还有缺口，不能据此认定她不依从、健康素养不足或患有需要立即用药的慢性病。优先措施是讲清何时应联系诊所，再请她用自己的话复述，并确认随访计划已记录且有相应支持。随后监测她是否按预约完成筛查，以及后续复述是否仍准确完整。",n)
pair(b,i,fb('bt_c1'),"Maria was overdue for screening, and waiting to report new symptoms could delay a needed evaluation.","玛丽亚的筛查已逾期，而推迟报告新症状可能延误必要的评估。",n)
pair(b,i,fb('bt_a3'),"Scheduling an appointment does not confirm that Maria knows when to contact the clinic. Clarify the instructions and repeat teach-back.","预约检查并不能证明玛丽亚知道何时应联系诊所。应讲清相关要求，再请她用自己的话复述。",R)
pair(b,i,fb('bt_c3'),"The information provided does not establish an undiagnosed chronic disease requiring immediate medication.","现有信息不足以认定患者存在需要立即用药的未确诊慢性病。",R)
pair(b,i,fb('bt_p2'),"Repeated teach-back shows whether Maria still understands and remembers the instructions.","反复请玛丽亚复述，可以了解她是否仍理解并记得相关要求。",n)
pair(b,i,fb('bt_p4'),"Glucose is part of routine health maintenance, but it does not measure the success of the screening and teaching plan.","血糖属于常规健康维护的一部分，但不能衡量筛查和宣教计划是否成功。",n)
pair(b,i,['testTakingStrategy'],"Base the condition on what this visit shows, then choose actions and monitoring parameters that close the highest-risk remaining gaps.","先根据本次就诊提供的信息确定核心情况，再选择能弥补剩余最高风险缺口的措施和监测指标。",n)
# coping
b='gemini';i='gemini_c2_09';n='S21 A7 redesign direction, approved by Luke. NEW CLAUDE WORDING'
pair(b,i,['stem'],"Which examples show constructive responses to stress that preserve functioning and safety? Select all that apply.","哪些例子体现了有助于维持正常生活功能和安全的建设性应对方式？请选择所有适用项。",'S21 A7: Workasaurus question text plus the select-all line')
o=lambda r:['options',{'id':r}]
pair(b,i,o('A'),"A student who is tense about an upcoming exam goes for a run, then returns to studying.","一名学生因即将考试而紧张，先去跑步，随后继续复习。",n)
pair(b,i,o('B'),"After missing a promotion, the employee sets the disappointment aside to finish the shift, then asks for feedback.","未获晋升后，这名员工先把失落感放在一边完成当班工作，随后主动征求反馈。",'S21 A7: Workasaurus exact wording')
pair(b,i,o('C'),"After being bullied at school, a child pretends to be a favorite superhero to feel braver, then tells a teacher what happened.","一名儿童在学校受到欺负后，假扮自己喜爱的超级英雄给自己壮胆，随后把事情告诉了老师。",n)
pair(b,i,o('E'),"A client with a serious illness insists that nothing is wrong and cancels the scheduled treatment visits.","一名患有重病的患者坚称自己没有生病，并取消了已预约的治疗。",n)
pair(b,i,['rationale','correct'],"Constructive responses ease distress while the person stays safe and keeps functioning. The student returns to studying, the employee finishes the shift and asks for feedback, and the child gets help from a teacher. Yelling at children harms others. Denying an illness and canceling treatment delays needed care. Judge a response by its result, not by its label.","建设性的应对方式既能缓解痛苦，又能维持安全和正常生活功能。学生随后继续复习，员工完成当班工作并征求反馈，儿童向老师寻求帮助。对孩子大喊大叫会伤害他人。否认患病并取消治疗会延误必要的诊疗。判断应对方式时应看结果，而不是机制的名称。",n)
pair(b,i,fb('A'),"Exercise relieves the tension, and the student then returns to the task. This is healthy coping.","运动缓解了紧张情绪，学生随后又回到学习中。这是健康的应对方式。",n)
pair(b,i,fb('B'),"This is suppression. The employee deliberately postpones the feeling, finishes the work and then seeks information that can help.","这是压制。员工有意识地暂时搁置情绪，完成工作后再主动了解有帮助的信息。",n)
pair(b,i,fb('C'),"Identification with a superhero helps the child feel braver, and telling a teacher brings adult help.","对超级英雄的认同让孩子更有勇气，而告诉老师可以获得成人的帮助。",n)
pair(b,i,fb('E'),"This denial interferes with care. Canceling treatment visits can lead to harm.","这种否认妨碍了诊疗。取消治疗可能造成伤害。",n)
pair(b,i,['testTakingStrategy'],"Look at what happens after the stress. A constructive response relieves it without harming anyone or blocking needed care.","注意压力出现后的结果。建设性的应对方式能缓解压力，同时不伤害他人，也不妨碍必要的诊疗。",n)
g.put(b,i,['glossary'],[dict(termEn='Suppression',termZh='压制',defZh='有意识地暂时把不愉快的想法或情绪放在一边，待合适时再处理。'),dict(termEn='Identification',termZh='认同',defZh='无意识地模仿他人的特质或行为以减轻焦虑。'),dict(termEn='Denial',termZh='否认',defZh='拒绝承认令人痛苦的现实，以避免由此产生的不适。')],n)
print(g.write('MAINT-2027-01-02-FB01-SMALL-CALLS','maint-2027-01-02-fb01-small-calls','blood gas, overdue screening and coping','dec70ef'))
