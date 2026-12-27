# FB01 #244 r2: Astra Pro RETURN at f0792a4, exact EN/ZH (Q45 byChoice D; Q34 activation context and G/H punctuation).
import sys,os,copy
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt5')
g=Gen(); R='Astra Pro #244 RETURN at f0792a4, '
I='gpt_canonical_or_enteral_feeding_046'; q=load('gpt')[I]
r=copy.deepcopy(q['rationale']['byChoice']); x=[e for e in r if e['refId']=='D'][0]
x['en']='Starting the feeding before confirming placement risks delivering formula into the lungs. A misplaced tube may cause coughing during insertion or no coughing at all.'
x['zh']='未确认管道位置就开始喂养，可能使营养液进入肺内。管道误入气道时，患者可能在置管过程中就出现咳嗽，也可能完全不咳嗽。'
g.full('gpt',I,['rationale','byChoice'],r,R+'Q45 byChoice D exact (coughing is not a late sign).')
I='gpt_fresh_2026_06_22_moc_08'; q=load('gpt')[I]
g.sub('gpt',I,['stem','en'],' Which actions should the emergency department charge nurse coordinate',' Their number and injury severity are expected to exceed the department’s current capacity. Hospital policy designates the charge nurse to initiate the emergency response. Which actions should the emergency department charge nurse coordinate',R+'Q34 activation context inserted before the question sentence, exact.')
g.sub('gpt',I,['stem','zh'],'在准备接收即将到达的伤员时','根据预计的伤员人数和伤情严重程度，救治需求将超出急诊科目前的接诊能力。按本院规定，由当班负责护士启动应急响应。在准备接收即将到达的伤员时',R+'Q34 activation context ZH inserted before the question sentence, exact.')
o=copy.deepcopy(q['options'])
for e in o:
  if e['id'] in ('G','H'):
    assert not e['en'].endswith('.') and not e['zh'].endswith('。'); e['en']+='.'; e['zh']+='。'
g.full('gpt',I,['options'],o,R+'Q34 options G/H get terminal . / 。 like the keyed options (punctuation no longer separates key from distractors).')
print(g.write('MAINT-2026-12-27-FB01-HELD-ORDER-S28 r2','2026-12-27-fb01-held-order-s28-r2','Astra Pro #244 RETURN','f0792a4'))
