# Browser test for biochem-exam3.html. Run from the repo root after build.py:
#   python3 src/biochem-exam3/tests/test_site.py
# Serves the repo over http (the lecture window fetches lectures/biochem-exam3/*.json, which file:// blocks),
# then runs the same checks at desktop 1280 and mobile 390. Exits non-zero on any failure.
import sys, os, threading, functools, subprocess
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
PORT = 8767
URL = "http://127.0.0.1:%d/biochem-exam3.html" % PORT
fails = []


def check(cond, msg):
    print(("  ok   " if cond else "  FAIL ") + msg)
    if not cond:
        fails.append(msg)


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


class Server(ThreadingHTTPServer):
    def handle_error(self, request, client_address):
        pass  # the browser drops image requests when a lesson is swapped; that's expected


def tap(page, el):
    """Scroll el into the band between the sticky header and a bottom sheet (if open), then click it."""
    el.evaluate("e=>{e.scrollIntoView({block:'start'});scrollBy(0,-110);}")
    el.click()


def serve():
    srv = Server(("127.0.0.1", PORT), functools.partial(Quiet, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def nav(page, t):
    page.click('#nav button[data-t="%s"]' % t)
    page.wait_for_timeout(150)


def rect(page, sel_or_handle):
    el = page.query_selector(sel_or_handle) if isinstance(sel_or_handle, str) else sel_or_handle
    return el.bounding_box() if el else None


def overlap(a, b):
    return not (a["x"] + a["width"] <= b["x"] or b["x"] + b["width"] <= a["x"] or a["y"] + a["height"] <= b["y"] or b["y"] + b["height"] <= a["y"])


def no_hscroll(page, where):
    sw, vw = page.evaluate("[document.documentElement.scrollWidth, innerWidth]")
    check(sw <= vw, "no horizontal scroll %s (%d vs %d)" % (where, sw, vw))


def mark_visible(page):
    return page.evaluate("""()=>{const m=document.querySelector('.lw mark.lwhl, .lw .lwhit');if(!m)return false;
      const b=document.querySelector('.lwbody').getBoundingClientRect(),r=m.getBoundingClientRect();return r.top>=b.top-2&&r.top<=b.bottom-10;}""")


KEY = "bmsc3401-exam3"
MIX_JS = """()=>{const S=JSON.parse(localStorage.getItem('%s'));const by={};MODS.forEach(m=>m.questions.forEach(q=>by[q.id]=q));
  const qs=S.mock.qs.map(r=>by[r.id]);const c={};qs.forEach(q=>{const k=q.mod.short+' '+q.kind;c[k]=(c[k]||0)+1;c[q.mod.short]=(c[q.mod.short]||0)+1;c[q.kind]=(c[q.kind]||0)+1;});
  return {n:qs.length,c,ids:qs.map(q=>q.id),uniq:new Set(qs.map(q=>q.id)).size};}""" % KEY


def by_star(page):
    return page.evaluate("MODS.reduce((a,m)=>a+m.questions.filter(q=>q.star).length,0)")


def start_mock(page):
    page.click("text=Start mock"); page.wait_for_selector("#main .opt")
    m = page.evaluate(MIX_JS)
    q = page.get_by_role("button", name="Quit", exact=True).element_handle(); q.click(); q.click()
    page.wait_for_selector("text=Start mock")
    return m


def mock_mix(page):
    """Mock builder: 25 -> 9 ex / 7 scn / 4 calc / 3 why / 2 fig (10 -> 3/3/2/1/1), each kind split across the modules,
    the odd question rotating M6 -> M7 from one mock to the next; unseen first, then oldest; beyond questions included."""
    nav(page, "mock")
    check("not added yet" not in page.inner_text("#main"), "mock setup has no leftover module note")
    KS = ("ex", "scn", "calc", "why", "fig")
    mix = lambda c: tuple(c.get(k, 0) for k in KS)
    split = lambda c: all(abs(c.get("M6 " + k, 0) - c.get("M7 " + k, 0)) <= 1 and c.get("M6 " + k, 0) + c.get("M7 " + k, 0) == c.get(k, 0) for k in KS)
    m = start_mock(page)
    c = m["c"]
    check(m["n"] == 25 and m["uniq"] == 25, "25-question mock, no repeats")
    check(mix(c) == (9, 7, 4, 3, 2), "25: 9 ex / 7 scn / 4 calc / 3 why / 2 fig %s" % (mix(c),))
    check((c.get("M6"), c.get("M7")) == (13, 12), "25: mock 1 splits M6 13 / M7 12 %s" % c)
    check(split(c), "25: each kind split across M6 and M7")
    page.click("text=10 questions")
    m = start_mock(page); c = m["c"]
    check((m["n"],) + mix(c) + (c.get("M6"), c.get("M7")) == (10, 3, 3, 2, 1, 1, 5, 5), "10: 3/3/2/1/1, 5 per module %s" % c)
    page.click("text=25 questions")
    # high-yield only: every question in the mock is a starred one, still 25 of them
    page.click("text=High-yield only")
    check(" of %d questions" % by_star(page) in page.inner_text("#main"), "high-yield mock counts only the starred questions")
    m = start_mock(page)
    starred = page.evaluate("(ids)=>{const by={};MODS.forEach(m=>m.questions.forEach(q=>by[q.id]=q));return ids.every(i=>by[i].star)}", m["ids"])
    check(m["n"] == 25 and starred, "high-yield-only mock: 25 questions, all starred")
    page.click("#main .seg button:has-text('All')")
    # the next mock gives the extra question to M7 (a quit mock doesn't count, so set the count directly)
    page.evaluate("(key)=>{const S=JSON.parse(localStorage.getItem(key));S.mocks=1;S.mock=null;localStorage.setItem(key,JSON.stringify(S));}", KEY)
    page.reload(); page.wait_for_selector("text=Start mock")
    m = start_mock(page); c = m["c"]
    check((c.get("M6"), c.get("M7")) == (12, 13) and mix(c) == (9, 7, 4, 3, 2) and split(c), "25: mock 2 splits M6 12 / M7 13 %s" % c)
    page.evaluate("(key)=>{const S=JSON.parse(localStorage.getItem(key));S.mocks=0;S.mock=null;localStorage.setItem(key,JSON.stringify(S));}", KEY)
    page.reload(); page.wait_for_selector("text=Start mock")
    # one module only
    page.locator("#main .box input[type=checkbox]").nth(1).uncheck()
    m = start_mock(page); c = m["c"]
    check((m["n"], c.get("M6")) + mix(c) == (25, 25, 9, 7, 4, 3, 2), "M6 only: 25 from M6, same mix %s" % c)
    page.locator("#main .box input[type=checkbox]").nth(1).check()
    # unseen first: every M6 ex question answered except three; mock 1 gives M6 five ex, so it takes those three, then the two oldest
    plan = page.evaluate("""(key)=>{const S=JSON.parse(localStorage.getItem(key));S.q={};S.mock=null;
      const f=MODS[0].questions.filter(q=>q.kind==='ex');const keep=f.slice(0,3).map(q=>q.id);let t=1e12;
      const seen=f.slice(3);seen.forEach((q,i)=>{S.q[q.id]={n:1,t:t+i*1000,c:true};});
      localStorage.setItem(key,JSON.stringify(S));return {keep,oldest:seen.slice(0,2).map(q=>q.id)};}""", KEY)
    page.reload(); page.wait_for_selector("text=Start mock")
    m = start_mock(page); ids = m["ids"]
    m6ex = [i for i in ids if page.evaluate("(id)=>MODS[0].questions.some(q=>q.id===id&&q.kind==='ex')", i)]
    check(sorted(m6ex) == sorted(plan["keep"] + plan["oldest"]), "unseen first, then the oldest answered %s" % m6ex)
    # beyond-lecture questions are in the pool: with every other M6 scn answered, the mock's M6 scn are all beyond ones
    beyond = page.evaluate("""(key)=>{const S=JSON.parse(localStorage.getItem(key));S.q={};S.mock=null;
      const f=MODS[0].questions.filter(q=>q.kind==='scn');f.filter(q=>q.tag!=='beyond').forEach((q,i)=>{S.q[q.id]={n:1,t:1e12+i,c:true};});
      localStorage.setItem(key,JSON.stringify(S));return f.filter(q=>q.tag==='beyond').map(q=>q.id);}""", KEY)
    page.reload(); page.wait_for_selector("text=Start mock")
    m = start_mock(page)
    m6scn = [i for i in m["ids"] if page.evaluate("(id)=>MODS[0].questions.some(q=>q.id===id&&q.kind==='scn')", i)]
    check(len(beyond) == 5 and len(m6scn) >= 2 and all(b in beyond for b in m6scn),
          "beyond-lecture questions can be picked: every M6 scn in the mock is one of the unseen beyond ones %s" % m6scn)
    page.evaluate("(key)=>{const S=JSON.parse(localStorage.getItem(key));S.q={};S.mock=null;S.hist=[];S.mocks=0;localStorage.setItem(key,JSON.stringify(S));}", KEY)
    page.reload(); page.wait_for_selector("text=Start mock")


def new_tools(page):
    """Drills m6d1 (urea ladder), m6d2 (gk map), m7d1 (PPP modes), m7d2 (purine/pyrimidine ladders): each control
    changes the picture and the readout; each fits its card."""
    nav(page, "sheet"); page.wait_for_selector(".card.drill .chl")
    J = lambda sel, js: page.eval_on_selector(sel, "c=>{c=c.closest('.card');" + js + "}")
    btn = "const b=(t)=>[...c.querySelectorAll('button')].find(x=>x.textContent===t);"
    A, F = "#1f4b8f", "#1c1c1c"
    # urea cycle: steps 3-4 are in the cytosol with 1 ATP and aspartate; Back to step 2 (no cells); the last step lights the return
    r = J("#m6-urea ~ .card.drill .chl", btn + "for(let i=0;i<3;i++)b('Next').click();return [c.querySelector('.chl > .sm').textContent,[...c.querySelectorAll('.tal .full b')].map(x=>x.textContent)];")
    check(r[0].startswith("3–4. ") and "Cytosol" in r[0] and r[1] == ["1 ATP", "Aspartate"], "urea cycle: steps 3–4 in the cytosol, %s" % r)
    r = J("#m6-urea ~ .card.drill .chl", btn + "b('Back').click();return [c.querySelector('.chl > .sm').textContent,c.querySelectorAll('.tal .full').length];")
    check(r[0].startswith("2. ") and "Matrix" in r[0] and r[1] == 0, "urea cycle: Back to step 2 in the matrix, no cells lit %s" % r)
    r = J("#m6-urea ~ .card.drill .chl", btn + "b('Next').click();b('Next').click();return [c.querySelector('.chb').style.opacity,!!b('Start over'),c.querySelector('.out').textContent];")
    check(r[0] == "1" and r[1] and "Ornithine is regenerated" in r[2], "urea cycle: step 5 lights ornithine's return, Start over")
    # glucogenic/ketogenic map
    gk = "#m6-gk ~ .card.drill .gk"
    st = "const o=k=>c.querySelector('.gk-n[data-k='+k+']').style.opacity;"
    r = J(gk, btn + st + "b('Leucine').click();return [o('glc'),o('ket'),o('acoa'),o('pyr')];")
    check(r == ["0.45", "1", "1", "0.45"], "gk: leucine lights only the ketone route %s" % r)
    r = J(gk, btn + st + "b('Valine').click();return [o('glc'),o('ket'),o('pyr'),c.querySelector('.out').textContent];")
    check(r[:3] == ["1", "0.45", "1"] and r[3].startswith("Valine. Strictly glucogenic"), "gk: valine lights only the glucose route %s" % r[:3])
    r = J(gk, btn + st + "b('Isoleucine').click();return [o('suc'),o('acoa'),o('pyr'),o('glc'),o('ket')];")
    check(r == ["1", "1", "0.45", "1", "1"], "gk: isoleucine lights succinyl CoA and acetyl CoA, both ends %s" % r)
    # PPP: NADPH mode fades the ribose branch and keeps 0 R5P; ribose mode keeps 3
    pp = "#m7-nonox ~ .card.drill .pp"
    r = J(pp, btn + "b('Cell needs NADPH').click();return [[...c.querySelectorAll('.tal b')].map(x=>x.textContent),c.querySelector('.pp-g[data-g=r5p]').style.opacity,c.querySelector('.pp-g[data-g=f6p]').style.opacity];")
    check(r == [["6", "3", "0"], "0.2", "1"], "ppp: needs NADPH -> 6 NADPH, 3 CO2, 0 R5P, ribose branch faded %s" % r)
    r = J(pp, btn + "b('Cell needs ribose').click();return [[...c.querySelectorAll('.tal b')].map(x=>x.textContent),c.querySelector('.pp-g[data-g=f6p]').style.opacity,c.querySelector('.out').textContent];")
    check(r[0] == ["6", "3", "3"] and r[1] == "0.2" and r[2].startswith("Cell needs ribose."), "ppp: needs ribose -> 3 R5P kept, glycolysis branch faded %s" % r[:2])
    # purine vs pyrimidine: purine step 2 lights the three ring donors; pyrimidine step 3 is PRPP joining
    pv = "#m7-pvp ~ .card.drill"
    lit = "return [...c.querySelectorAll('.chst')].filter(t=>t.getAttribute('fill')==='%s').map(t=>t.textContent);" % A
    r = J(pv, btn + "b('Next').click();b('Next').click();" + lit)
    check(r == ["Glutamine", "Glycine", "Tetrahydrofolate"], "purines: step 2 lights glutamine, glycine, tetrahydrofolate %s" % r)
    r = J(pv, btn + "b('Pyrimidine').click();for(let i=0;i<3;i++)b('Next').click();return [c.querySelector('.chl > .sm').textContent].concat((()=>{" + lit + "})());")
    check(r[0].startswith("3. Onto the ribose") and "Then onto PRPP" in r[0] and r[1:] == ["PRPP"], "pyrimidines: step 3 is PRPP joining the ring %s" % r)
    for sel in ("#m6-urea ~ .card.drill", "#m6-gk ~ .card.drill", "#m7-nonox ~ .card.drill", "#m7-pvp ~ .card.drill"):
        sw = page.eval_on_selector(sel, "k=>[k.scrollWidth,k.clientWidth]")
        check(sw[0] <= sw[1] + 1, "%s fits its card (%d/%d)" % (sel.split()[0], sw[0], sw[1]))
    no_hscroll(page, "guide after the drills")


def drill_link(page, vw):
    """A missed question whose lesson has a drill offers "Practice: ..." in a pop-up; a right answer doesn't."""
    nav(page, "practice")
    q = page.evaluate("""()=>{const q=MODS[0].questions.find(q=>q.ref==='m6-urea'&&q.type==='tf');return {stem:q.stem.replace(/<[^>]+>/g,''),ans:q.ans?'True':'False',no:q.ans?'False':'True'};}""")
    card = page.evaluate_handle("(st)=>[...document.querySelectorAll('.plist .qcard')].find(c=>c.querySelector('.stem').textContent.startsWith(st))", q["stem"][:60]).as_element()
    check(card is not None, "found an m6-urea T/F card")
    card.evaluate("c=>{const m=c.querySelector('.opt.mine');if(m)m.click();}")  # an earlier random mock may have answered it already
    pick = lambda t: card.evaluate("(c,t)=>[...c.querySelectorAll('.opt')].find(b=>b.textContent===t).click()", t)
    pick(q["no"])
    link = card.query_selector(".prac")
    check(link is not None and link.inner_text() == "Practice: The urea cycle, step by step", "missed question shows a Practice link")
    pick(q["ans"])
    check(card.query_selector(".prac") is None, "a right answer shows no Practice link")
    pick(q["no"])
    card.query_selector(".prac").evaluate("e=>e.click()")
    page.wait_for_selector(".modal .chl", timeout=3000)
    check(True, "Practice link opens the drill in a pop-up")
    sw = page.evaluate("[document.querySelector('.modal .mbox').scrollWidth,document.querySelector('.modal .mbox').clientWidth]")
    check(sw[0] <= sw[1] + 1, "drill fits the pop-up (%d/%d)" % tuple(sw))
    page.evaluate("()=>{const b=[...document.querySelectorAll('.modal button')].find(x=>x.textContent==='Next');b.click();}")
    r = page.evaluate("[document.querySelector('.modal .chl > .sm').textContent,[...document.querySelectorAll('.modal .tal .full b')].map(x=>x.textContent)]")
    check(r[0].startswith("1. Carbamoyl phosphate") and r[1] == ["2 ATP", "NH₄⁺"], "Next in the pop-up steps the drill %s" % r)
    page.keyboard.press("Escape")
    check(page.query_selector(".modal") is None, "Escape closes the drill pop-up")
    page.evaluate("(k)=>{const S=JSON.parse(localStorage.getItem(k));S.q={};localStorage.setItem(k,JSON.stringify(S));}", KEY)
    page.reload(); page.wait_for_selector(".qcard")


# answers the question on screen in a one-at-a-time run, right or (miss=True) wrong, using MODS to find the key
ANSWER_JS = """(miss)=>{const v=[...document.querySelectorAll('#main .opt')],st=document.querySelector('#main .stem').innerHTML;
  const T=x=>{const d=document.createElement('div');d.innerHTML=x;return d.textContent.trim();},vt=v.map(e=>e.textContent.trim()).sort().join('|');
  let q=null;MODS.forEach(m=>m.questions.forEach(x=>{const ot=x.type==='tf'?'False|True':x.opts.map(T).sort().join('|');
    if(st.startsWith(x.stem)&&ot===vt&&(!q||x.stem.length>q.stem.length))q=x;}));
  const ans=T(q.type==='tf'?(q.ans?'True':'False'):q.opts[q.ans]);v[v.findIndex(e=>miss?e.textContent.trim()!==ans:e.textContent.trim()===ans)].click();return q.id;}"""


def practice_mode(page):
    """Multi-select objective filter (and migration of the old single value), Shuffle, Repeat missed until right."""
    nav(page, "practice")
    page.evaluate("document.querySelector('.lof').open=true")
    nq = lambda: len(page.query_selector_all(".plist .qcard"))
    by = lambda js: page.evaluate("MODS.reduce((a,m)=>a+m.questions.filter(q=>%s).length,0)" % js)
    summ = lambda: page.inner_text(".lof > summary")
    pill = lambda t: page.click(".lof button:has-text('%s')" % t)
    # the course's Exam 3 objectives: 6.1 to 6.3 (6.4 is a team activity, not on the exam) and 7.1 to 7.4
    los = page.evaluate("[...document.querySelectorAll('.lof .pill')].map(b=>b.textContent.split(' ')[0]).filter(x=>/^\\d\\.\\d$/.test(x))")
    check(los == ["6.1", "6.2", "6.3", "7.1", "7.2", "7.3", "7.4"], "LO filter: one pill per course objective (%s)" % ",".join(los))
    check(page.evaluate("[...document.querySelectorAll('.lof .pill')].some(b=>b.title==='LO 7.4: Apply knowledge of nucleotide metabolism to justify the use of selected anti-cancer drugs')"),
          "LO filter: pill title is the course's LO wording")
    check(by("!MODS.some(m=>m.los.some(l=>l.id===q.lo))") == 0 and all(page.evaluate("MODS.flatMap(m=>m.los.map(l=>l.id)).map(id=>MODS.some(m=>m.questions.some(q=>q.lo===id)))")),
          "LO filter: every question's LO exists and every LO has questions")
    pill("7.4 "); check(nq() == by("q.lo==='7.4'") == 10 and summ() == "Objectives: 7.4", "LO filter: 7.4 has the 10 anticancer drug questions")
    pill("7.4 ")
    # high-yield star: the Practice pill keeps only starred questions; a starred-only mock draws only from them
    page.click(".filters .pill:has-text('High-yield')")
    check(nq() == by("q.star") and by("q.star") >= 60, "high-yield filter shows the %d starred questions" % nq())
    check(page.evaluate("[...document.querySelectorAll('#main .qcard')].every(c=>c.querySelector('.star'))"), "every card in the high-yield filter shows its star")
    page.click(".filters .pill:has-text('High-yield')")
    pill("6.2 "); check(nq() == by("q.lo==='6.2'") and summ() == "Objectives: 6.2", "LO filter: one objective (%d)" % nq())
    pill("7.2 "); check(nq() == by("q.lo==='6.2'||q.lo==='7.2'") and summ() == "Objectives: 6.2, 7.2", "LO filter: two objectives across modules")
    pill("M6: all"); check(nq() == by("q.lo[0]==='6'||q.lo==='7.2'") and summ() == "Objectives: M6, 7.2", "LO filter: module pill adds its objectives")
    pill("M6: all"); check(nq() == by("q.lo==='7.2'"), "LO filter: module pill again removes them")
    pill("7.2 "); check(nq() == by("true") and summ() == "Objectives: All", "LO filter: removing the last one goes back to all")
    # edit storage from another page on the same origin: the app saves its own state on pagehide
    page.goto(URL.rsplit("/", 1)[0] + "/lectures/biochem-exam3/m6.json")
    page.evaluate("""()=>{const s=JSON.parse(localStorage.getItem('bmsc3401-exam3'));s.set.pf.lo='mod:m7';localStorage.setItem('bmsc3401-exam3',JSON.stringify(s));}""")
    page.goto(URL + "#practice"); page.wait_for_selector(".lof")
    page.evaluate("document.querySelectorAll('.tut').forEach(t=>t.remove())")
    check(nq() == by("q.mod.id==='m7'") and summ() == "Objectives: M7", "LO filter: old saved 'mod:m7' carries over")
    check(page.evaluate("Array.isArray(JSON.parse(localStorage.getItem('bmsc3401-exam3')).set.pf.lo)"), "LO filter: saved as a list")
    page.evaluate("document.querySelector('.lof').open=true"); pill("All objectives")
    check(nq() == by("true"), "LO filter: All objectives")
    # shuffle
    ids = lambda: page.evaluate("[...document.querySelectorAll('.plist .qcard .stem')].map(e=>e.innerHTML.slice(0,50))")
    grouped = ids(); page.click(".filters button:has-text('Shuffle')"); a = ids()
    check(page.query_selector(".plist .lohead") is None and len(a) == len(grouped) and a != grouped, "Shuffle: one ungrouped random list")
    page.click(".filters button:has-text('Show all answers')"); page.click(".filters button:has-text('Show all answers')")
    nav(page, "sheet"); nav(page, "practice")
    check(ids() == a, "Shuffle: order stays through Show all answers and a tab switch")
    page.reload(); page.wait_for_selector(".plist .qcard"); page.evaluate("document.querySelectorAll('.tut').forEach(t=>t.remove())")
    check(ids() == a and page.query_selector(".shufbar") is not None, "Shuffle: order stays after a reload")
    page.click(".shufbar button:has-text('Reshuffle')"); b = ids()
    check(b != a and len(b) == len(a), "Shuffle: Reshuffle gives a new order")
    page.click(".filters button:has-text('Unanswered')"); page.click(".filters button:has-text('Unanswered')")
    check(ids() != b, "Shuffle: changing a filter reshuffles")
    page.click(".shufbar button:has-text('Back to normal order')")
    check(page.query_selector(".plist .lohead") is not None and ids() == grouped and page.query_selector(".filters .pill.on:has-text('Shuffle')") is None
          and page.query_selector(".shufbar") is None, "Shuffle: Back to normal order restores the grouped list and turns Shuffle off")
    page.click(".filters button:has-text('Shuffle')"); c = ids(); page.click(".filters button:has-text('Shuffle')")
    check(c != a and c != b and ids() == grouped, "Shuffle pill: off gives the grouped list, on again gives a new order")
    # repeat missed until right, on 6.3 (one miss, the rest right)
    page.evaluate("document.querySelector('.lof').open=true"); pill("6.3 ")
    n41 = by("q.lo==='6.3'")
    page.check(".filters .chk.rep input")
    check(page.evaluate("JSON.parse(localStorage.getItem('bmsc3401-exam3')).set.pf.rep===true"), "Repeat: checkbox saved")
    page.evaluate("[...document.querySelectorAll('.filters .btn.pri')].find(b=>b.textContent.includes('Quiz me')).click()"); page.wait_for_selector("#main .opt")
    missed = page.evaluate(ANSWER_JS, True)
    check(page.inner_text("#main .qhead span").startswith("1 / %d" % (n41 + 1)), "Repeat: a miss adds one showing (%d)" % (n41 + 1))
    again = None
    for k in range(1, n41 + 1):
        page.evaluate("document.querySelector('#main .row .btn.pri').click()"); page.wait_for_timeout(20)
        qid = page.evaluate(ANSWER_JS, False)
        if page.query_selector("#main .qhead .again"):
            again = (k, qid)
    check(again == (4, missed), "Repeat: the missed question comes back 3 later, marked Again (%s)" % (again,))
    page.evaluate("document.querySelector('#main .row .btn.pri').click()"); page.wait_for_selector("#main h1:has-text('done')")
    check("%d / %d correct on the first try" % (n41 - 1, n41) in page.inner_text("#main"), "Repeat: score counts first tries")
    check(page.query_selector("text=Retry the 1 missed") is not None, "Repeat: Retry offers the first-try miss")
    check(page.evaluate("(id)=>JSON.parse(localStorage.getItem('bmsc3401-exam3')).q[id].c", missed) is True, "Repeat: right on the second try updates the record")
    # without the checkbox a miss adds nothing
    nav(page, "practice"); page.uncheck(".filters .chk.rep input")
    page.evaluate("[...document.querySelectorAll('.filters .btn.pri')].find(b=>b.textContent.includes('Quiz me')).click()"); page.wait_for_selector("#main .opt"); page.evaluate(ANSWER_JS, True)
    check(page.inner_text("#main .qhead span").startswith("1 / %d" % n41) and page.query_selector("#main .qhead .again") is None, "Repeat off: a miss adds nothing")
    nav(page, "practice"); page.evaluate("document.querySelector('.lof').open=true"); pill("All objectives")
    nav(page, "mock"); page.wait_for_selector("text=Start mock")  # the rest of run() starts from the mock tab

def tab_spots(p, vw, vh):
    """Each of the study guide and practice keeps its own scroll spot, including when the tab is
    clicked while a trackpad flick is still sending wheel events (they must not scroll the new tab)."""
    ctx = p.chromium.launch().new_context(viewport={"width": vw, "height": vh})
    page = ctx.new_page()
    page.goto(URL + "#sheet"); page.wait_for_selector(".unit")
    page.add_style_tag(content=".tut{display:none!important}")
    page.mouse.move(vw // 2, vh // 2)
    y = lambda: page.evaluate("Math.round(scrollY)")

    def roll(dy):
        for _ in range(dy // 500):
            page.mouse.wheel(0, 500); page.wait_for_timeout(40)
        page.wait_for_timeout(500)

    def coast_to(t):
        for _ in range(8):
            page.mouse.wheel(0, 60); page.wait_for_timeout(16)
        page.evaluate("t=>document.querySelector('#nav button[data-t=\"'+t+'\"]').click()", t)
        for _ in range(30):
            page.mouse.wheel(0, 60); page.wait_for_timeout(16)
        page.wait_for_timeout(500)

    roll(5000); s = y()
    nav(page, "practice"); page.mouse.move(vw // 2, vh // 2); roll(8000); q = y()
    nav(page, "sheet"); check(y() == s, "study guide spot kept after visiting practice (%d, want %d)" % (y(), s))
    nav(page, "practice"); check(y() == q, "practice spot kept after visiting the study guide (%d, want %d)" % (y(), q))
    coast_to("sheet"); check(y() == s, "study guide does not drift when clicked mid-flick (%d, want %d)" % (y(), s))
    coast_to("practice"); check(abs(y() - (q + 480)) <= 1, "practice does not drift when clicked mid-flick (%d, want %d)" % (y(), q + 480))
    check(page.evaluate("document.documentElement.style.overflow") == "", "page scrolls again after the flick ends")
    page.wait_for_timeout(300); y0 = y(); roll(1000)
    check(y() - y0 == 1000, "a fresh scroll after switching moves the page (%d)" % (y() - y0))

    # the study guide comes back as the same page: a drill worked above the spot keeps its state and
    # height, the spot holds, and what practice changed (answered counts) is refreshed
    nav(page, "sheet")
    page.evaluate("()=>{const d=document.querySelector('.gbody .drill');d.__kept=1;[...d.querySelectorAll('button')].slice(0,3).forEach(b=>b.click());d.scrollIntoView();scrollBy(0,d.offsetHeight+2000)}")
    page.wait_for_timeout(400)
    top = "()=>{const c=[...document.querySelectorAll('.gbody .card,.gbody .uhead')].find(e=>e.getBoundingClientRect().bottom>innerHeight*0.3);return [(c.querySelector('h3,h2')||c).textContent.trim(),Math.round(c.getBoundingClientRect().top)]}"
    a = page.evaluate(top); n0 = page.evaluate("document.querySelector('.outline .oprog').textContent")
    nav(page, "practice")
    page.query_selector(".plist .qcard .opt").evaluate("e=>e.click()"); page.wait_for_timeout(200)
    nav(page, "sheet"); page.wait_for_timeout(300)
    check(page.evaluate("!!document.querySelector('.gbody .drill').__kept"), "study guide comes back as the same page (drill state kept)")
    b = page.evaluate(top)
    check(a == b, "study guide reading spot unchanged after practice (%s -> %s)" % (a, b))
    n1 = page.evaluate("document.querySelector('.outline .oprog').textContent")
    check(n1 != n0, "answered count refreshed on return (%s -> %s)" % (n0, n1))
    check(page.evaluate("!!document.querySelector('.outline a.cur')"), "outline highlight still follows the page")
    ctx.browser.close()

    # the header (title and tab buttons) sits in the same place on every tab
    ctx = p.chromium.launch().new_context(viewport={"width": vw, "height": vh})
    page = ctx.new_page(); page.goto(URL + "#mock"); page.wait_for_selector("#nav button")
    where = "[...document.querySelectorAll('.brand,#nav button')].map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width].map(Math.round).join(',')}).join(' ')"
    spots = []
    for t in ("mock", "practice", "sheet", "lab", "lab7", "mock"):
        page.click('#nav button[data-t="%s"]' % t); page.wait_for_timeout(150); spots.append(page.evaluate(where))
    check(len(set(spots)) == 1, "header title and tabs don't move between tabs " + ("" if len(set(spots)) == 1 else str(spots)))
    ctx.browser.close()

    # lesson figures reserve their height before (or without) loading
    ctx = p.chromium.launch().new_context(viewport={"width": vw, "height": vh})
    page = ctx.new_page(); page.route("**/*.webp", lambda r: r.abort())
    page.goto(URL + "#sheet"); page.wait_for_selector(".unit")
    hs = page.evaluate("[...document.querySelectorAll('.gbody img')].map(i=>i.getBoundingClientRect().height)")
    check(hs and min(hs) > 20, "lesson figures keep their height unloaded (%d figures, min %.0f px)" % (len(hs), min(hs) if hs else 0))
    ctx.browser.close()


def sidebar_and_counter(p, vw, vh):
    """Study guide sidebar marks the objective and lesson being read; practice cards number themselves
    within their objective, with the whole-bank answered count in the tooltip."""
    ctx = p.chromium.launch().new_context(viewport={"width": vw, "height": vh})
    page = ctx.new_page(); page.goto(URL + "#sheet"); page.wait_for_selector(".unit")
    page.add_style_tag(content=".tut{display:none!important}")
    if page.evaluate("getComputedStyle(document.querySelector('.gside')).display") != "none":
        page.mouse.move(vw // 2 + 100, vh // 2)
        for n in (8, 40, 60):
            for _ in range(n):
                page.mouse.wheel(0, 500); page.wait_for_timeout(15)
            page.wait_for_timeout(400)
            got = page.evaluate("(()=>{const a=document.querySelector('.outline a.les.cur');const c=[...document.querySelectorAll('.gbody .card[id]')].filter(c=>c.getBoundingClientRect().top<=innerHeight*0.3).pop();"
                                "const h=c&&c.querySelector('h3').cloneNode(true);if(h)h.querySelectorAll('.tag').forEach(x=>x.remove());return [a&&a.textContent,h&&h.textContent.trim(),document.querySelectorAll('.outline a.cur:not(.les)').length,document.querySelector('.gside').scrollTop]})()")
            check(got[0] and got[0] == got[1] and got[2] == 1 and got[3] == 0, "sidebar marks the lesson being read and doesn't scroll itself (%s)" % got)
        page.evaluate("document.querySelector('.gside').scrollTop=500"); sy = page.evaluate("document.querySelector('.gside').scrollTop")
        nav(page, "practice"); nav(page, "sheet")
        check(sy > 0 and page.evaluate("document.querySelector('.gside').scrollTop") == sy, "sidebar keeps its own scroll across a tab switch (%d)" % sy)
        page.evaluate("document.querySelector('.gside').scrollTop=0")
    nav(page, "practice")
    nums = page.evaluate("[...document.querySelectorAll('.plist .qnum')].map(e=>e.textContent)")
    heads = page.evaluate("[...document.querySelectorAll('.plist .lohead .eyebrow')].map(e=>+e.textContent.split('·')[1])")
    first = nums[:heads[0]]
    check(first == ["%d/%d" % (i + 1, heads[0]) for i in range(heads[0])], "practice cards count 1..N within their objective")
    check(len(nums) == sum(heads), "every practice card has a counter (%d of %d)" % (len(nums), sum(heads)))
    page.query_selector_all(".plist .qcard")[0].query_selector(".opt").evaluate("e=>e.click()")
    q = page.query_selector_all(".plist .qnum")[1]; q.scroll_into_view_if_needed(); q.hover()
    t = q.get_attribute("title") or ""
    total = page.evaluate("document.querySelectorAll('.plist .qcard').length")
    check(t.endswith("1 of %d answered in the whole bank" % total) and t.startswith("Question 2 of %d in LO" % heads[0]), "counter tooltip: " + t)
    ctx.browser.close()


def lab_tab(p, vw, vh):
    """Molecule lab (src/biochem-exam3/lab.html, inlined as LAB_SRC): loads in its iframe, sizes to its content,
    builds an amino acid, keeps progress across a tab switch, follows the theme switch."""
    ctx = p.chromium.launch().new_context(viewport={"width": vw, "height": vh})
    page = ctx.new_page(); errs = []; page.on("pageerror", lambda e: errs.append(str(e)))
    page.goto(URL + "#lab"); page.wait_for_selector("#labf"); page.wait_for_timeout(1500)
    fr = page.frame_locator("#labf")
    check(page.evaluate("document.getElementById('labf').offsetHeight") > 500, "lab iframe sizes to its content")
    check(fr.locator("#sv").count() == 1 and not fr.locator("#hints").is_checked(), "lab opens on Build with hints off")
    fr.locator('#aal button[data-aa="ala"]').click(); fr.locator("#show").click(); page.wait_for_timeout(3500)
    page.wait_for_timeout(2500)
    check(fr.locator('#aal button.b[data-aa="ala"]').count() == 1 and fr.locator('#aal button.b[data-aa="glu"]').count() == 1, "lab Show me builds glutamate first, then the selected amino acid")
    nav(page, "sheet"); nav(page, "lab"); page.wait_for_timeout(300)
    check(fr.locator('#aal button.b[data-aa="ala"]').count() == 1, "lab keeps its progress across a tab switch")
    d0 = page.evaluate("document.documentElement.dataset.theme"); page.click("#thm"); page.wait_for_timeout(300)
    check(page.evaluate("document.getElementById('labf').contentDocument.documentElement.dataset.theme") != d0, "lab follows the theme switch")
    page.click("#thm")
    no_hscroll(page, "on the lab tab")
    check(not errs, "no page errors on the lab tab " + ("" if not errs else str(errs[:3])))
    ctx.browser.close()


def lab7_tab(p, vw, vh):
    """M7 visualizer (src/biochem-exam3/lab7.html, inlined as LAB7_SRC): loads in its iframe, sizes to its content,
    keeps a constant height across steps, builds a nucleotide, keeps progress across a tab switch, follows the theme,
    and fits a desktop window without page scroll."""
    ctx = p.chromium.launch().new_context(viewport={"width": vw, "height": vh})
    page = ctx.new_page(); errs = []; page.on("pageerror", lambda e: errs.append(str(e)))
    page.goto(URL + "#lab7"); page.wait_for_selector("#lab7f"); page.wait_for_timeout(1500)
    fr = page.frame_locator("#lab7f"); w = "document.getElementById('lab7f').contentWindow.__lab7"
    check(page.evaluate("document.getElementById('lab7f').offsetHeight") > 500, "M7 visualizer iframe sizes to its content")
    check(fr.locator("#sv").count() == 1 and not fr.locator("#hints").is_checked(), "M7 visualizer opens on the nucleotide board with hints off")
    page.evaluate(w + ".fast(true)")
    fr.locator("#show").click(); page.wait_for_timeout(4000)
    check(page.evaluate(w + ".done.has(0)"), "M7 Show me builds a deoxy triphosphate")
    hs = set()
    for i in range(page.evaluate(w + ".STEPS.length")):
        page.evaluate(w + ".go(%d)" % i); page.wait_for_timeout(250); hs.add(page.evaluate("document.getElementById('lab7f').offsetHeight"))
    if vw >= 700:
        check(len(hs) == 1, "M7 visualizer height stays constant across steps " + str(sorted(hs)))
        check(page.evaluate("document.documentElement.scrollHeight<=innerHeight+1"), "M7 visualizer fits the window (no page scroll)")
    page.evaluate(w + ".go(0)")
    nav(page, "sheet"); nav(page, "lab7"); page.wait_for_timeout(300)
    check(page.evaluate(w + ".done.has(0)"), "M7 visualizer keeps its progress across a tab switch")
    d0 = page.evaluate("document.documentElement.dataset.theme"); page.click("#thm"); page.wait_for_timeout(300)
    check(page.evaluate("document.getElementById('lab7f').contentDocument.documentElement.dataset.theme") != d0, "M7 visualizer follows the theme switch")
    page.click("#thm")
    no_hscroll(page, "on the M7 visualizer tab")
    check(not errs, "no page errors on the M7 visualizer tab " + ("" if not errs else str(errs[:3])))
    ctx.browser.close()


def run_survives_tabs(p, vw, vh):
    """A one-at-a-time quiz (and a drill) keeps its place across a trip to another tab; clicking the
    Practice tab itself, or Back on the summary, leaves it for the list."""
    ctx = p.chromium.launch().new_context(viewport={"width": vw, "height": vh})
    page = ctx.new_page(); page.goto(URL + "#practice"); page.wait_for_selector(".plist .qcard")
    page.add_style_tag(content=".tut{display:none!important}")
    page.click("text=Quiz me one at a time"); page.wait_for_selector("main .bar")
    for _ in range(3):
        page.click("main .opt >> nth=0"); page.click("main .row .btn.pri")
    where = lambda: (page.evaluate("document.querySelector('main .qhead span').textContent"), page.evaluate("document.querySelector('main').innerText.slice(0,300)"))
    a = where()
    for t in ("sheet", "mock"):
        nav(page, t); nav(page, "practice")
        check(where() == a, "quiz keeps its place after visiting the %s tab (%s)" % (t, a[0]))
    page.click("main .opt >> nth=0"); page.wait_for_timeout(100)
    check(page.evaluate("!document.querySelector('main .row .btn.pri').disabled"), "quiz still answers after coming back")
    nav(page, "sheet"); nav(page, "practice")
    check(page.evaluate("!!document.querySelector('main .opt.ok,main .opt.bad')") and page.evaluate("!document.querySelector('main .row .btn.pri').disabled"), "an answer given before leaving is still shown")
    page.click("main .row .btn.link")  # End
    page.wait_for_selector("text=Practice done")
    nav(page, "sheet"); nav(page, "practice")
    check(page.evaluate("!!document.querySelector('main h1') && document.querySelector('main h1').textContent==='Practice done'"), "the summary is kept too")
    page.click("main .row >> text=Back"); page.wait_for_selector(".plist .qcard")
    nav(page, "sheet"); nav(page, "practice")
    check(page.evaluate("!!document.querySelector('.plist')"), "after Back, Practice opens on the list")
    page.click("text=Quiz me one at a time"); page.wait_for_selector("main .bar")
    page.click('#nav button[data-t="practice"]'); page.wait_for_timeout(200)
    check(page.evaluate("!!document.querySelector('.plist')"), "clicking the Practice tab during a quiz goes back to the list")
    # a drill keeps its state the same way
    page.evaluate("document.querySelector('details.drills').open=true"); page.click("details.drills .card.link >> nth=0")
    page.wait_for_timeout(200); page.evaluate("document.querySelector('main')._drill=1")
    page.evaluate("()=>{const b=[...document.querySelectorAll('main button')].find(b=>!b.closest('.row')&&!b.disabled);if(b)b.click()}")
    html = page.evaluate("document.querySelector('main').innerHTML.length")
    nav(page, "sheet"); nav(page, "practice")
    check(page.evaluate("document.querySelector('main').innerHTML.length") == html and page.evaluate("!!document.querySelector('main h1') && !document.querySelector('.plist')"), "an open drill keeps its state after visiting another tab")
    ctx.browser.close()


def quiz_shuffle(p, vw, vh):
    """Quiz me one at a time follows the Shuffle pill: off replays answered questions oldest first,
    on is fully random."""
    ctx = p.chromium.launch().new_context(viewport={"width": vw, "height": vh})
    page = ctx.new_page(); page.goto(URL + "#practice"); page.wait_for_selector(".plist .qcard")
    page.add_style_tag(content=".tut{display:none!important}")
    cards = page.query_selector_all(".plist .qcard")
    for c in cards:  # answer every shown question in list order, so answer times follow the list
        c.query_selector(".opt").evaluate("e=>e.click()"); page.wait_for_timeout(3)
    def first(k):
        out = []
        for _ in range(k):
            out.append(page.evaluate("document.querySelector('main').innerText.split('\\n').slice(2,4).join(' ').slice(0,60)"))
            page.click("main .opt >> nth=0"); page.click("main .row .btn.pri")
        page.click("main .row .btn.link") if page.query_selector("main .row .btn.link") else None
        page.click("main .row >> text=Back"); page.wait_for_selector(".plist .qcard")
        return out
    page.click("text=Quiz me one at a time"); page.wait_for_selector("main .bar")
    off = first(8)
    page.click("button.pill:has-text('Shuffle')"); page.wait_for_timeout(100)
    runs = []
    for _ in range(2):
        page.click("text=Quiz me one at a time"); page.wait_for_selector("main .bar"); runs.append(first(8))
    check(runs[0] != runs[1], "Shuffle on: two quizzes come out in different orders")
    check(runs[0] != off and runs[1] != off, "Shuffle on: not the oldest-first order")
    ctx.browser.close()


def run(p, name, vw, vh):
    print("== %s %dx%d" % (name, vw, vh))
    phone = vw <= 640
    br = p.chromium.launch()
    ctx = br.new_context(viewport={"width": vw, "height": vh}, has_touch=phone)
    page = ctx.new_page()
    errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    bad_req = []
    page.on("response", lambda r: bad_req.append(r.url) if r.status >= 400 and "127.0.0.1" in r.url else None)
    page.goto(URL + "#practice")
    page.wait_for_selector(".qcard")
    if phone:
        no_hscroll(page, "practice")

    # existing flow: answer a question, Review highlight
    # (on a phone the tutorial can sit over the first card's options; a tap on it only dismisses it)
    page.evaluate("document.querySelector('.qcard .opt').click()")
    page.evaluate("document.querySelector('.qcard .fb .rev').click()")
    check(page.query_selector(".modal .hl") is not None, "Review opens lesson with .hl highlight")
    page.keyboard.press("Escape")
    check(page.query_selector(".modal") is None, "Escape closes Review modal")

    # tutorial points at the first lecture button and doesn't cover it
    first = page.query_selector(".lecb")
    check(first is not None, "lecture buttons render in Practice")
    first.scroll_into_view_if_needed()
    page.evaluate("window.scrollBy(0,-120)")
    page.wait_for_selector(".tut", timeout=3000)
    tb, fb = rect(page, ".tut"), rect(page, ".lecb")
    check(tb is not None and not overlap(tb, fb), "tutorial shows and doesn't cover the button")
    check(tb["x"] >= 0 and tb["x"] + tb["width"] <= vw, "tutorial fits the viewport")
    if phone:
        no_hscroll(page, "with tutorial")
    page.click(".tut")
    check(page.query_selector(".tut") is None, "tutorial closes on click")
    def tut_after_reload():
        page.reload()
        page.wait_for_selector(".qcard")
        page.query_selector(".lecb").scroll_into_view_if_needed()
        page.evaluate("window.scrollBy(0,-120)")
        try:
            page.wait_for_selector(".tut", timeout=2000); return True
        except Exception:
            return False
    check(page.evaluate("Date.now()-(+localStorage.getItem('bmsc3401-exam3-tut'))<5000"), "dismissing the tutorial saves the time")
    check(not tut_after_reload(), "tutorial stays asleep after a reload within 24 h")
    page.evaluate("localStorage.setItem('bmsc3401-exam3-tut',String(Date.now()-25*3600e3))")
    check(tut_after_reload(), "tutorial shows again once 24 h have passed")
    # dark/light switch: flips the theme, keeps figures on a light panel, and survives a reload
    thm = page.query_selector("#thm")
    check(thm is not None and thm.is_visible() and page.evaluate("document.documentElement.dataset.theme") == "light", "theme switch shows, light by default")
    page.evaluate("document.querySelectorAll('.tut').forEach(t=>t.style.visibility='hidden')")
    thm.click()
    dark = page.evaluate("""(()=>{const bg=e=>getComputedStyle(e).backgroundColor;const f=document.querySelector('.fig');
      return [document.documentElement.dataset.theme,localStorage.getItem('bmsc3401_theme'),bg(document.body),bg(document.querySelector('.qcard')),f?bg(f):'rgb(235, 234, 229)',document.getElementById('thm').getAttribute('aria-checked')]})()""")
    check(dark[0] == "dark" and dark[1] == "dark" and dark[2] == "rgb(20, 21, 25)" and dark[3] == "rgb(29, 31, 36)" and dark[4] == "rgb(235, 234, 229)" and dark[5] == "true",
          "theme switch turns on dark mode, saves it, and keeps figures light %s" % dark)
    if phone:
        no_hscroll(page, "with the theme switch")
    page.reload(); page.wait_for_selector(".qcard")
    check(page.evaluate("document.documentElement.dataset.theme") == "dark", "dark mode survives a reload")
    page.click("#thm")
    check(page.evaluate("document.documentElement.dataset.theme+localStorage.getItem('bmsc3401_theme')") == "lightlight", "theme switch back to light")
    tut_after_reload()

    # open the window from an L1 question
    btns = page.query_selector_all(".lecb")
    tags = [b.inner_text().strip() for b in btns]
    check(all(t[:2] in ("M6", "M7") for t in tags), "only M6/M7 questions have lecture buttons (%d)" % len(btns))
    check(all(any(t.startswith(m) for t in tags) for m in ("M6", "M7")), "M6 and M7 both have lecture buttons")
    nlec = page.evaluate("MODS.reduce((a,m)=>a+m.questions.filter(q=>q.lec).length,0)")
    nbey = page.evaluate("MODS.reduce((a,m)=>a+m.questions.filter(q=>q.tag==='beyond'&&!q.lec).length,0)")
    check(len(btns) == nlec and len(btns) + nbey == len(page.query_selector_all(".plist .qcard")), "every question but the %d beyond-lecture ones has a lecture button" % nbey)
    # LO label: tap shows the full objective; tapping elsewhere closes it
    lot = page.query_selector("#main .lot")
    tap(page, lot); page.wait_for_selector(".lotip", timeout=3000)
    tip = page.inner_text(".lotip")
    check(tip.startswith("LO ") and len(tip) > 20 and page.query_selector(".lw") is None, "tapping an LO label shows its full wording")
    page.mouse.click(5, vh - 5); page.wait_for_timeout(50)
    check(page.query_selector(".lotip") is None, "tapping elsewhere closes the LO popover")
    b1 = btns[tags.index("M6 L1")]
    tap(page, b1)
    page.wait_for_selector(".lw mark.lwhl", timeout=5000)
    check(page.query_selector(".tut") is None, "clicking a lecture button dismisses the tutorial")
    check("M6 L1" in page.inner_text(".lwtitle"), "window shows L1")
    page.wait_for_timeout(200)
    check(mark_visible(page), "highlight scrolled into view (L1)")
    check(len(page.query_selector_all(".lw .lwb")) == 20, "whole lesson rendered (20 blocks)")
    check(page.query_selector(".lw iframe") is None, "no video iframes until clicked")
    if not phone:
        lw = rect(page, ".lw")
        check(not overlap(lw, rect(page, b1)), "window doesn't cover the clicked question tag")
    else:
        check(page.query_selector(".lw.sheet") is not None, "phone uses the bottom sheet")
        sh = rect(page, ".lw")
        check(sh["y"] > vh * 0.3, "question area still visible above the sheet")
        pad = page.evaluate("parseInt(document.body.style.paddingBottom)||0")
        check(abs(pad - sh["height"]) < 2, "page padded so content can scroll above the sheet")
        no_hscroll(page, "with sheet open")

    # play a video, then swap lessons (iframe goes away)
    page.click(".lw .lw-play >> nth=0")
    src = page.get_attribute(".lw iframe", "src") or ""
    check("youtube-nocookie.com/embed/" in src and "autoplay=1" in src, "video click swaps in the nocookie player")
    l4 = [b for b, t in zip(btns, tags) if t == "M6 L4"]
    tap(page, l4[0])
    page.wait_for_function("document.querySelector('.lwtitle').textContent.includes('L4')")
    page.wait_for_selector(".lw mark.lwhl")
    check(page.query_selector(".lw iframe") is None, "swapping lessons removes the player")
    page.wait_for_timeout(200)
    check(mark_visible(page), "highlight scrolled into view (L4)")
    t1 = page.inner_text(".lw mark.lwhl")
    tap(page, l4[3])
    page.wait_for_timeout(300)
    t2 = page.inner_text(".lw mark.lwhl")
    check(t1 != t2 and len(page.query_selector_all(".lw .lwb")) == 20, "same-lesson click just moves the highlight")
    check(mark_visible(page), "moved highlight in view")


    # lecture wording note opens the study-guide note on top
    page.click(".lw .lwnote button >> nth=0")
    check(page.query_selector(".modal .call.note") is not None, "Lecture wording link opens the note")
    page.keyboard.press("Escape")
    check(page.query_selector(".modal") is None and page.query_selector(".lw") is not None, "Escape closes the note, window stays")
    # desktop: Practice sits left of center, leaving the window's default spot free; opening/closing moves nothing
    if not phone:
        lw, mn = rect(page, ".lw"), rect(page, "main")
        check(mn["x"] + mn["width"] <= lw["x"] + 1, "page column leaves room for the lecture window")
        page.keyboard.press("Escape"); page.wait_for_timeout(50)
        check(abs(rect(page, "main")["x"] - mn["x"]) < 1, "closing the window doesn't move the page column")
    # a list of snippets: m6c19 (ubiquitin steps in order) marks all four labels of the drag check
    page.evaluate("""()=>{let e=[...document.querySelectorAll('.stem')].find(s=>s.textContent.includes('steps of ubiquitin-dependent degradation in order'));
      while(e&&!e.querySelector('.lecb'))e=e.parentElement;e.querySelector('.lecb').click();}""")
    page.wait_for_function("document.querySelectorAll('.lw mark.lwhl').length>=4", timeout=5000)
    marks = page.evaluate("[...document.querySelectorAll('.lw mark.lwhl')].map(m=>m.textContent).join(' ')")
    check(all(w in marks for w in ("Binds to ubiquitin to activate it.", "transferase enzyme", "Ligates the ubiquitin onto the protein", "Digests the tagged protein")), "multi-snippet highlight (m6c19)")

    # drag / resize / persist (desktop) or sheet height (phone)
    if not phone:
        h0 = rect(page, ".lwhead")
        page.mouse.move(h0["x"] + 40, h0["y"] + 10); page.mouse.down(); page.mouse.move(h0["x"] - 260, h0["y"] + 70, steps=6); page.mouse.up()
        a = rect(page, ".lw")
        check(abs(a["x"] - (h0["x"] - 1 - 300)) < 6 and abs(a["y"] - (h0["y"] - 1 + 60)) < 6, "drag moves the window")
        r0 = rect(page, ".lwrz")
        page.mouse.move(r0["x"] + 10, r0["y"] + 10); page.mouse.down(); page.mouse.move(r0["x"] + 70, r0["y"] - 80, steps=6); page.mouse.up()
        b = rect(page, ".lw")
        check(abs(b["width"] - (a["width"] + 60)) < 4 and abs(b["height"] - (a["height"] - 90)) < 4, "corner resizes the window")
        y0 = page.evaluate("scrollY"); page.mouse.wheel(0, 900); page.wait_for_timeout(200)
        page.mouse.move(5, 300); page.mouse.wheel(0, 900); page.wait_for_timeout(200)
        c = rect(page, ".lw")
        check(page.evaluate("scrollY") > y0 and abs(c["y"] - b["y"]) < 1, "window stays put while the page scrolls")
        page.reload(); page.wait_for_selector(".lecb")
        page.query_selector(".lecb").click(); page.wait_for_selector(".lw mark.lwhl")
        d = rect(page, ".lw")
        check(all(abs(d[k] - b[k]) < 2 for k in ("x", "y", "width", "height")), "position and size remembered after reload")
    else:
        g = rect(page, ".lwgrip"); s0 = rect(page, ".lw")
        page.dispatch_event(".lwgrip", "pointerdown", {"pointerId": 1, "button": 0, "clientX": g["x"] + 20, "clientY": g["y"] + 5, "isPrimary": True})
        page.dispatch_event(".lwgrip", "pointermove", {"pointerId": 1, "clientX": g["x"] + 20, "clientY": g["y"] - 120, "isPrimary": True})
        page.dispatch_event(".lwgrip", "pointerup", {"pointerId": 1, "clientX": g["x"] + 20, "clientY": g["y"] - 120, "isPrimary": True})
        s1 = rect(page, ".lw")
        check(abs(s1["height"] - (s0["height"] + 125)) < 4, "handle drag resizes the sheet")
        no_hscroll(page, "after sheet resize")
    page.keyboard.press("Escape")
    check(page.query_selector(".lw") is None, "Escape closes the window")

    # drills (open each)
    nav(page, "practice")
    n = len(page.query_selector_all(".drills .card.link"))
    for i in range(n):
        nav(page, "practice")
        page.click(".drills summary")
        page.click(".drills .card.link >> nth=%d" % i)
        page.wait_for_timeout(250)
        if phone:
            no_hscroll(page, "drill %d" % i)
    nd = page.evaluate("MODS.reduce((a,m)=>a+(m.drills||[]).length,0)")
    check(n == nd, "opened %d of %d drills" % (n, nd))

    # quiz me one at a time: button live before and after answering; Next closes the window
    nav(page, "practice")
    page.click("text=Quiz me one at a time"); page.wait_for_selector("#main .opt")
    seen = opened = 0
    for _ in range(6):
        b = page.query_selector("#main .qhead .lecb")
        if b:
            seen += 1
            check(not b.is_disabled(), "quiz: lecture button clickable before answering")
        page.click("#main .opt >> nth=0"); page.wait_for_timeout(50)
        b = page.query_selector("#main .qhead .lecb")
        if b:
            check(not b.is_disabled(), "quiz: lecture button clickable after answering")
            if not opened:
                tap(page, b); page.wait_for_selector(".lw mark.lwhl, .lw .lwhit", timeout=5000); opened = 1
        tap(page, page.query_selector("#main .row .btn.pri")); page.wait_for_timeout(50)
        check(page.query_selector(".lw") is None, "quiz: next question closes the lecture window")
    check(seen > 0 and opened, "quiz showed and opened lecture buttons (%d of 6)" % seen)
    stem = page.inner_text("#main .stem"); page.click("#main .row button:has-text('Back')"); page.wait_for_timeout(50)
    check(page.inner_text("#main .stem") != stem and page.query_selector("#main .fb") is not None
          and page.query_selector("#main .opt:not([disabled])") is None, "quiz: Back shows the previous question answered and locked")
    page.click("#main .row .btn.pri"); page.wait_for_timeout(50)
    check(page.inner_text("#main .stem") == stem and page.query_selector("#main .fb") is None, "quiz: Next returns to the unanswered question")

    # window closes on tab switch; hidden during an active mock
    nav(page, "practice")
    page.query_selector(".lecb").click(); page.wait_for_selector(".lw")
    nav(page, "mock")
    check(page.query_selector(".lw") is None, "tab switch closes the window")
    # instant feedback (default): button greyed until answered, then opens the lecture; Next closes the window
    page.click("text=Start mock")
    page.wait_for_selector("#main .opt")
    seen = opened = 0
    for _ in range(4):
        b = page.query_selector("#main .qhead .lecb")
        if b:
            seen += 1
            check(b.is_disabled(), "mock lecture button greyed before answering")
        page.click("#main .opt >> nth=0"); page.wait_for_timeout(50)
        check(page.query_selector("#main .prac") is None, "no Practice link during a mock")
        b = page.query_selector("#main .qhead .lecb")
        if b:
            check(not b.is_disabled(), "mock lecture button clickable after answering")
            if not opened:
                tap(page, b); page.wait_for_selector(".lw mark.lwhl, .lw .lwhit", timeout=5000)
                opened = 1; check(True, "lecture opens from a mock question with feedback")
        tap(page, page.query_selector("#main .row .btn.pri")); page.wait_for_timeout(50)
        check(page.query_selector(".lw") is None, "next question closes the lecture window")
    check(seen > 0, "mock showed lecture buttons (%d of 4 questions)" % seen)
    page.click("#main .row button:has-text('Back')"); page.wait_for_timeout(50)
    check(page.query_selector("#main .fb") is not None and page.query_selector("#main .opt:not([disabled])") is None, "mock (feedback): Back shows the previous question locked with feedback")
    page.click("#main .row .btn.pri"); page.wait_for_timeout(50)
    nav(page, "sheet"); nav(page, "mock")
    check("Mock" in page.inner_text(".qhead") and "5 / " in page.inner_text(".qhead"), "mock resumes after tab switch")
    page.reload(); page.wait_for_selector("#main .opt")
    check("5 / " in page.inner_text(".qhead"), "mock resumes after reload")
    q = page.get_by_role("button", name="Quit", exact=True).element_handle(); q.click(); q.click()
    page.wait_for_selector("text=Start mock")
    check(page.query_selector(".qhead") is None, "quit returns to mock start")

    # feedback at the end: no lecture button during the mock, even after answering
    page.click("text=At the end"); page.click("text=Start mock"); page.wait_for_selector("#main .opt")
    none = True
    for _ in range(4):
        none = none and page.query_selector("#main .lecb") is None
        page.click("#main .opt >> nth=0"); page.wait_for_timeout(50)
        none = none and page.query_selector("#main .lecb") is None
        page.click("#main .row .btn.pri"); page.wait_for_timeout(50)
    check(none, "no-feedback mock: no lecture button until results")
    q = page.get_by_role("button", name="Quit", exact=True).element_handle(); q.click(); q.click()
    page.wait_for_selector("text=Start mock")
    page.click("text=After each question")

    drill_link(page, vw)
    new_tools(page)
    mock_mix(page)
    practice_mode(page)

    # end a mock early: results page figures and lecture buttons
    page.click("text=Start mock"); page.wait_for_selector("#main .opt")
    page.click("text=End exam"); page.click("text=Finish anyway")
    page.wait_for_selector(".miss")
    ws = page.evaluate("[...document.querySelectorAll('.miss .fig')].map(f=>f.getBoundingClientRect().width)")
    check(all(w <= 460.5 for w in ws), "missed-list figures max 460 px (%d figs)" % len(ws))
    rb = page.query_selector(".miss .lecb")
    check(rb is not None, "results page has lecture buttons")
    if rb:
        tap(page, rb); page.wait_for_selector(".lw mark.lwhl, .lw .lwhit", timeout=5000)
        check(True, "lecture opens from results page")
    if phone:
        no_hscroll(page, "results")

    # fetch failure shows a retry
    ctx2 = br.new_context(viewport={"width": vw, "height": vh})
    p2 = ctx2.new_page()
    p2.route("**/lectures/**", lambda r: r.abort())
    p2.goto(URL + "#practice"); p2.wait_for_selector(".lecb")
    p2.query_selector(".lecb").click()
    p2.wait_for_selector(".lw button:has-text('Try again')", timeout=4000)
    check(True, "fetch failure shows Try again")
    p2.unroute("**/lectures/**")
    p2.click(".lw button:has-text('Try again')"); p2.wait_for_selector(".lw mark.lwhl", timeout=5000)
    check(True, "Try again loads the lecture")
    ctx2.close()

    tab_spots(p, vw, vh)
    sidebar_and_counter(p, vw, vh)
    run_survives_tabs(p, vw, vh)
    lab_tab(p, vw, vh)
    lab7_tab(p, vw, vh)
    quiz_shuffle(p, vw, vh)

    check(not errs, "no page errors " + ("" if not errs else str(errs[:3])))
    check(not bad_req, "no failed local requests " + ("" if not bad_req else str(bad_req[:3])))
    br.close()


if __name__ == "__main__":
    srv = serve()
    with sync_playwright() as p:
        run(p, "desktop", 1280, 800)
        run(p, "mobile", 390, 844)
    srv.shutdown()
    built = open(os.path.join(ROOT, "biochem-exam3.html"), encoding="utf-8").read()
    check(built.count("—") == 0, "no em dashes in built file")
    here = os.path.join(ROOT, "src", "biochem-exam3")
    for v in ("validate_hl.js", "validate_lec.js", "validate_inv.js"):
        check(subprocess.run(["node", os.path.join("tests", v)], cwd=here).returncode == 0, v)
    print("\n%d failure(s)" % len(fails))
    sys.exit(1 if fails else 0)
