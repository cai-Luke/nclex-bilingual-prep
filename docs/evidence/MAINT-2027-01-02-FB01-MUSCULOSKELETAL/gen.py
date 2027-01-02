import sys
sys.path.insert(0,'/tmp/d27/py')
from lib import Gen
W='/tmp/d27/wt-d'
def sub(f,a,b):
  s=open(f'{W}/{f}').read();assert s.count(a)==1,(f,a,s.count(a));open(f'{W}/{f}','w').write(s.replace(a,b))
sub('src/topics.ts','  EYE_SENSORY_DISORDERS: "Eye & Sensory Disorders",\n','  EYE_SENSORY_DISORDERS: "Eye & Sensory Disorders",\n  MUSCULOSKELETAL_DISORDERS: "Musculoskeletal Disorders",\n')
sub('src/topics.ts','    TOPICS.EYE_SENSORY_DISORDERS,\n','    TOPICS.EYE_SENSORY_DISORDERS,\n    TOPICS.MUSCULOSKELETAL_DISORDERS,\n')
l='| Eye & Sensory Disorders | STRICT | added 2026-12-27 (Luke, FB01 held item #20: add a topic only where nothing fits; eye) |\n'
sub('TOPIC-VOCABULARY-DECISIONS.md',l,l+'| Musculoskeletal Disorders | STRICT | added 2027-01-02 (Luke, December 27 picks: arthritis question had no fitting topic) |\n')
g=Gen(W);g.put('hard-cases','sa_arthritis_matrix_01',['topic'],'Musculoskeletal Disorders','Owner-approved topic: rheumatoid arthritis versus osteoarthritis')
print(g.write('MAINT-2027-01-02-FB01-MUSCULOSKELETAL','maint-2027-01-02-fb01-musculoskeletal','Musculoskeletal Disorders topic','dec70ef'))
