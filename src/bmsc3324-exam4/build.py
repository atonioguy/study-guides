"""Assemble bmsc3324-exam4.html from the parts in this folder. Run figs.py first if figures changed.
Lecture notes for the student-question pop-out live in lectures/bmsc3324-exam4/m<N>.json (fetched when opened);
the build lists which modules have a file so the page only shows the button for those.
"""
import glob, json, os, re
D = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(D, '..', '..')
R = lambda f: open(os.path.join(D, f), encoding='utf-8').read()
bank_fns = """const BANK = [];
function Q(t, k, q, o, ex, x = {}) { BANK.push(Object.assign({ t, k, type: 'mc', q, o, ex }, x)); }
function TF(t, k, q, val, ex, x = {}) { BANK.push(Object.assign({ t, k, type: 'tf', q, o: ['True', 'False'], ans: val ? 0 : 1, ex, fixed: 1 }, x)); }
const SBANK = [];
function SQ(id, j, g, q, o, key, x = {}) { SBANK.push(Object.assign({ id, j, g, t: 'j' + j, type: 'mc', q, o, ans: key, ex: '', stu: 1 }, x)); }
"""
lec = sorted(int(m) for m in (re.match(r'm(\d+)\.json$', os.path.basename(p)).group(1)
             for p in glob.glob(os.path.join(ROOT, 'lectures', 'bmsc3324-exam4', 'm*.json'))
             if re.match(r'm\d+\.json$', os.path.basename(p))))
lec_js = 'const LECMODS = ' + json.dumps(lec) + ';\n'
out = (R('head.html') + R('figs.js') + R('sheet.js') + R('cards.js') + bank_fns + R('bank_m7.js') + R('bank_m8.js')
       + R('bank_student.js') + lec_js + R('hl.js') + R('helpers.js') + R('app.js'))
dst = os.path.join(ROOT, 'bmsc3324-exam4.html')
open(dst, 'w', encoding='utf-8').write(out)
print('wrote', os.path.relpath(dst), len(out), '| lecture notes for modules:', lec or 'none yet')
