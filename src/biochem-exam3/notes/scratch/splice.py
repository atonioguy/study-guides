# python3 splice.py l2  -> splices parts/l2_lessons.js, l2_q.js, l2_maps.txt into m6.js
import sys
P='/home/claude/tools/parts/'+sys.argv[1]; F='/home/claude/study-guides/src/biochem-exam3/m6.js'
s=open(F).read()
les=open(P+'_lessons.js').read().strip(); q=open(P+'_q.js').read().strip()
sec={};cur=None
for line in open(P+'_maps.txt'):
    if line.startswith('#'): cur=line[1:].strip(); sec[cur]=[]; continue
    if line.strip(): sec[cur].append(line.strip().rstrip(','))
def rep(old,new):
    global s
    assert s.count(old)==1,(old[:60],s.count(old)); s=s.replace(old,new)
rep("]\n},\n\nquestions:[","],\n"+les+"\n},\n\nquestions:[")
rep("\n],\n\n// Drills",",\n"+q+"\n],\n\n// Drills")
rep("};\nconst M=MODS[MODS.length-1];M.questions.forEach(q=>{if(HL",",\n"+",\n".join(sec['HL'])+"};\nconst M=MODS[MODS.length-1];M.questions.forEach(q=>{if(HL")
rep("};\nconst M=MODS[MODS.length-1];\nM.lecture",",\n"+",\n".join(sec['LEC'])+"};\nconst M=MODS[MODS.length-1];\nM.lecture")
rep("}\n],\n\nguide:{","},\n"+sec['LO'][0]+"\n],\n\nguide:{")
i=s.index("M.lecnotes={");j=s.index("};",i)
if sec.get('NOTES'): s=s[:j]+","+",".join(sec['NOTES'])+s[j:]
open(F,'w').write(s);print('spliced',sys.argv[1])
