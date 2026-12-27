import re,sys
def cards(F):
  L=open(F).read().split('\n'); out={}; cur=None
  for i,l in enumerate(L):
    m=re.match(r'#{2,4} (Q\d+|D\d+|[A-Z]\d+)\b',l)
    if m: cur=m.group(1); out.setdefault(cur,[]).append(i)
  return L,out
def outline(F,Q):
  L,C=cards(F)
  for start in C.get(Q,[]):
    print('-----',L[start][:120])
    j=start+1
    while j<len(L) and not re.match(r'#{2,4} ',L[j]):
      l=L[j]
      if l.startswith('**') or l.startswith('[`'): print(j,'  ',l[:150])
      elif l.startswith('| `'): print(j,'      row',l.split('|')[1].strip()[:70])
      j+=1
def block(F,Q,marker,occ=0):
  L,C=cards(F); start=C[Q][occ]; j=start+1; rows=[]; on=False
  while j<len(L) and not re.match(r'#{2,4} ',L[j]):
    l=L[j]
    if l.startswith('**') and marker in l: on=True; rows=[]
    elif on and l.startswith('| `'):
      c=[x.strip() for x in re.split(r'(?<!\\)\|',l)[1:-1]]; rows.append(c)
    elif on and rows and not l.startswith('|'): break
    j+=1
  return rows
if __name__=='__main__':
  outline(sys.argv[1],sys.argv[2])

def pinned(F,Q,stop_marker,occ=0):
  L,C=cards(F); start=C[Q][occ]; j=start+1; rows=[]
  while j<len(L) and not re.match(r'#{2,4} ',L[j]):
    l=L[j]
    if l.startswith('**') and stop_marker in l: break
    if l.startswith('| `'):
      c=[x.strip() for x in re.split(r'(?<!\\)\|',l)[1:-1]]
      if len(c)==3: rows.append(c)
    j+=1
  return rows
