const VERSION = 'v1.3';
const ORDER = Object.keys(TOPICS);
const MODS = [7, 8];
const MODNAME = { 7: 'Module 7: Psychological disorders', 8: 'Module 8: Psychological well-being' };
// where each section starts in the notes pop-out (anchors in lectures/bmsc3324-exam4/m<N>.json)
const TOPIC_SEC = { 'm7-hist': 'B', 'm7-humors': 'B', 'm7-dsm': 'C', 'm7-mde': 'D', 'm7-mood': 'D', 'm7-asd': 'E', 'm7-pharm': 'F',
  'm8-health': 'B', 'm8-resp': 'C', 'm8-disease': 'C-disease', 'm8-protect': 'D', 'm8-resil': 'D-resil', 'm8-mind': 'E', 'm8-adv': 'F' };
const MOCK_M = {7:0,8:0}; ORDER.forEach(t => MOCK_M[TOPICS[t].m] += TOPICS[t].quota);
const MOCK_N = 30; // exam: 30 items, half from Modules 7-8 and half from the student jigsaw questions
const _n = {};
BANK.forEach(q => { _n[q.t] = (_n[q.t] || 0) + 1; q.id = q.t + '-' + _n[q.t]; if (q.type === 'mc') q.ans = 0; });
SBANK.forEach(q => { q.mods = [JIG[q.j].m].concat(q.also || []); });
// student questions that overlap the Module 7 notes open the notes at the matching section
SBANK.forEach(q => { if (!q.mods.includes(7)) return; const s = q.q + ' ' + [].concat(q.ans).map(i => q.o[i]).join(' ');
  const sec = /autis|\bASD\b/i.test(s) ? 'E' : /depress|bipolar|mani[ac]|\bmood\b|SSRI|MAOI|tricyclic|\bMDD\b|antidepress/i.test(s) ? 'D'
    : /dopamine|serotonin|norepinephrine|methylphenidate|haloperidol|antipsychotic|clozapine|reuptake|receptor/i.test(s) ? 'F' : /DSM/.test(s) ? 'C' : '';
  if (sec) q.lec = { 7: sec }; });
BANK.forEach(q => { q.mods = [TOPICS[q.t].m]; q.lec = { [TOPICS[q.t].m]: TOPIC_SEC[q.t] || '' }; });
const QBYID = Object.fromEntries(BANK.concat(SBANK).map(q => [q.id, q]));
// a question's section: a cheat-sheet topic (M7/M8) or a jigsaw lecture ('j1'...'j4') for student questions
const tInfo = t => TOPICS[t] || { m: JIG[t.slice(1)].m, name: 'Jigsaw ' + t.slice(1) + ': ' + JIG[t.slice(1)].name };
const isRight = (q, i) => Array.isArray(q.ans) ? q.ans.includes(i) : i === q.ans;
const ansText = q => [].concat(q.ans).map(i => q.o[i]).join(' / ');
const N_LOW = SBANK.filter(q => q.flag).length;
const stuOk = q => !(S.lowHide && q.flag); // the "Hide likely low yield" switch covers mocks, practice, and flashcards
// plain-definition items replaced by a vignette version move to "Recycled" (shown, but not counted)
BANK.forEach(q => { if (!q.replaces) return; const old = BANK.find(x => x !== q && !x.replaces && x.q.startsWith(q.replaces)); if (old) old.rec = 1; else console.warn('replaces: no match for', q.replaces); });
const inUse = (q, inc) => !q.cut && (inc || !q.rec);

// storage
const KEY = 'bmsc3324_exam4_v1';
let S = { mocks: [], cur: null, known: {}, view: 'cards' };
try { const r = localStorage.getItem(KEY); if (r) S = Object.assign(S, JSON.parse(r)); } catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };

const img = k => IMG[k] ? `<img class="fig" src="${IMG[k]}" alt="Figure for this question. Tap to enlarge." onclick="zoom(this.src)">` : '';
function zoom(src) { const z = $('#zoom'); z.innerHTML = `<img src="${src}" alt="">`; z.hidden = false; }
const sheetHTML = t => SHEET[t].replace(/@(o_\w+)/g, (m, k) => IMG[k] || '');

// ---------- nav ----------
// remember where you were on each tab
const SCROLL = {}; let CUR_VIEW = null;
let SIDE_Y = 0;
function go(v) {
  if (CUR_VIEW) SCROLL[CUR_VIEW] = window.scrollY;
  if (CUR_VIEW === 'sheet' && $('#side')) SIDE_Y = $('#side').scrollTop;
  document.body.classList.toggle('wide', v === 'sheet');
  CUR_VIEW = v; S.view = v; save(); stopTimer();
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  if (v === 'cards') { if (QZ) drawQuiz(); else cardsView(); }
  else if (v === 'mock') mockView();
  else if (v === 'practice') practiceView();
  else if (v === 'student') studentView();
  else sheetView();
  const y = (v === 'mock' && S.mock) || (PR && PR.home === v) ? 0 : SCROLL[v] || 0;
  window.scrollTo(0, y); requestAnimationFrame(() => window.scrollTo(0, y));
}

// ---------- option order ----------
function optOrder(q, seed) {
  const idx = q.o.map((_, i) => i);
  if (q.type === 'tf') return idx;
  if (q.stu && q.o.some(s => /\b(above|these)\b|not enough info/i.test(s))) return idx; // "All of the above" etc. keep their place
  if (q.o.every(s => s.length <= 2)) return idx.sort((a, b) => q.o[a].localeCompare(q.o[b]));
  return shuffle(idx, seed + q.id);
}

// ---------- shared question state ----------
// S.q[id] = {n: times answered, t: last answered (ms), c: last answer correct, p: option index picked}
S.q = S.q || {}; S.flag = S.flag || {}; S.hist = S.hist || [];
S.set = Object.assign({ len: MOCK_N, timer: true, fb: 'each', m7: true, m8: true, stu: true, rec: false, mshuf: false }, S.set || {}); delete S.set.mix;
S.pf = Object.assign({ sec: 'all', missed: false, flag: false, un: false, show: false, rec: false, shuf: false, rep: false }, S.pf || {});
const Q_MS = 47 * 60000 / MOCK_N; // same pace as the 47-minute, 30-question exam
function record(q, pick) { const r = S.q[q.id] || { n: 0 }; r.n++; r.t = Date.now(); r.c = isRight(q, pick); r.p = pick; S.q[q.id] = r; save(); }
const age = q => (S.q[q.id] ? S.q[q.id].t : 0);
const FLAG_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path class="fl" d="M5 4h12l-2.5 4.5L17 13H5"/></svg>';
function flagBtn(q) {
  const on = !!S.flag[q.id];
  return `<button class="flagi ${on ? 'on' : ''}" type="button" data-flag="${q.id}" title="${on ? 'Remove flag' : 'Flag for review'}" aria-label="${on ? 'Remove flag' : 'Flag for review'}" aria-pressed="${on}">${FLAG_SVG}</button>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-flag]'); if (!b) return;
  e.stopPropagation(); const id = b.dataset.flag;
  if (S.flag[id]) delete S.flag[id]; else S.flag[id] = 1; save();
  document.querySelectorAll(`[data-flag="${id}"]`).forEach(x => { const on = !!S.flag[id]; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); x.title = on ? 'Remove flag' : 'Flag for review'; });
}, true);
const exText = q => esc(q.type === 'tf' ? q.ex.replace(/^(True|False)[.,] (it is the reverse\. )?/, '') : q.ex);
function fb(q, picked, shown) {
  const ok = picked != null && isRight(q, picked);
  const head = shown ? 'Answer:' : picked == null ? 'Not answered.' : ok ? 'Correct.' : 'Incorrect.';
  const two = Array.isArray(q.ans) ? ' (both are keyed)' : '';
  return `<div class="fb ${shown || ok ? 'ok' : 'bad'}"><b>${head}</b>${!ok || shown || two ? ` ${shown || ok ? '' : 'Answer: '}${esc(ansText(q))}${two}.` : ''}
  ${q.stu ? stuNote(q) : `<p>${exText(q)}</p><a href="#" onclick="peek('${peekTopic(q)}','${q.id}');return false">Review: ${esc(TOPICS[peekTopic(q)].name)}</a> ${lecBtns(q)}`}</div>`;
}
// student questions have no written explanation: the low-yield reason (if any), the source, and the notes button
function stuNote(q) {
  return `${q.flag ? `<p class="lowy"><b>Likely low yield.</b> ${esc(q.flag)}</p>` : ''}<p class="sm mut srcl">${esc(q.id)} · Jigsaw ${q.j}, groups ${q.g} ${lecBtns(q)}</p>`;
}
const modTags = q => q.mods.map((m, i) => `<span class="mtag${i ? ' also' : ''}" title="${i ? 'Also covered in the Module ' + m + ' notes' : 'Jigsaw lecture module'}">M${m}</span>`).join('');
// question body: stem, figure, options. state: picked index or null; reveal: bool
function qBody(q, order, picked, reveal, change) {
  return `<p class="stem">${esc(q.q)}${q.tb ? ' <span class="tbm">textbook</span>' : ''}</p>${q.fig ? img(q.fig) : ''}
  <div class="opts">${order.map(i => {
    let cls = 'opt';
    if (reveal) { if (isRight(q, i)) cls += ' right'; else if (i === picked) cls += ' wrongpick'; if (change && i === picked) cls += ' mine'; }
    else if (i === picked) cls += ' pick';
    return `<button class="${cls}" data-i="${i}" ${reveal && !change ? 'disabled' : ''}>${esc(q.o[i])}</button>`;
  }).join('')}</div>`;
}
const secName = t => `M${tInfo(t).m}: ${tInfo(t).name}`;
function secSelect(id, val) {
  return `<select id="${id}" aria-label="Section"><option value="all" data-l="All sections">All sections</option>
  ${MODS.filter(m => ORDER.some(t => TOPICS[t].m === m)).map(m => `<optgroup label="${esc(MODNAME[m])}"><option value="m${m}" data-l="M${m}: all">M${m}: all</option>${ORDER.filter(t => TOPICS[t].m === m).map(t => `<option value="${t}" data-l="${esc(secName(t))}">${secName(t)}</option>`).join('')}</optgroup>`).join('')}
  </select>`.replace(`value="${val}"`, `value="${val}" selected`);
}
const inSec = (q, v) => v === 'all' || q.t === v || q.t.startsWith(v + '-');
function armBtn(btn, label, fn) { // tap twice to confirm
  btn.onclick = () => { if (!btn.dataset.arm) { btn.dataset.arm = 1; const old = btn.textContent; btn.textContent = label; setTimeout(() => { if (btn.isConnected && btn.dataset.arm) { delete btn.dataset.arm; btn.textContent = old; } }, 3000); return; } fn(); };
}

// ---------- MOCK ----------
let timerH = null;
function stopTimer() { if (timerH) { clearInterval(timerH); timerH = null; } }
const fmtT = ms => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
// pools: M7/M8 questions for the checked modules, and student questions (minus low yield when hidden)
const bankPool = () => BANK.filter(q => S.set['m' + TOPICS[q.t].m] && inUse(q, S.set.rec));
const stuPool = () => S.set.stu ? SBANK.filter(stuOk) : [];
function mockView() {
  if (S.mock) return mockQ();
  const bp = bankPool(), sp = stuPool(), pool = bp.concat(sp); const nRec = BANK.filter(q => q.rec && !q.cut).length;
  const n = Math.min(+S.set.len, pool.length), un = pool.filter(q => !S.q[q.id]).length;
  const hasM = MODS.filter(m => BANK.some(q => TOPICS[q.t].m === m));
  const seg = (key, vals) => `<div class="seg" data-key="${key}">${vals.map(([v, l]) => `<button type="button" data-v="${v}" class="${String(S.set[key]) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const split = mockSplit(+S.set.len, bp.length, sp.length);
  $('#app').innerHTML = `
  <h1>Mock exam</h1>
  <p class="mut sm">Same format as the exam: ${split[0] && split[1] ? `${split[0]} from Modules 7–8 and ${split[1]} from the student jigsaw questions` : split[0] ? 'questions from Modules 7–8' : 'questions from the student jigsaw lectures'}. Questions you haven't answered yet come first. If you leave mid-mock, it picks up where you were and the timer pauses.</p>
  <div class="box">
    ${hasM.map(m => `<label class="chk"><input type="checkbox" data-mod="m${m}" ${S.set['m' + m] ? 'checked' : ''}> ${esc(MODNAME[m])} (${BANK.filter(q => TOPICS[q.t].m === m && inUse(q, S.set.rec)).length})</label>`).join('')}
    <label class="chk"><input type="checkbox" data-mod="stu" ${S.set.stu ? 'checked' : ''}> Student jigsaw questions (${SBANK.filter(stuOk).length})</label>
    <label class="chk"><input type="checkbox" id="lowHide" ${S.lowHide ? 'checked' : ''}> Hide likely low-yield student questions (${N_LOW})</label>
    ${nRec ? `<label class="chk"><input type="checkbox" data-mod="rec" ${S.set.rec ? 'checked' : ''}> Include recycled definition questions (${nRec})</label>` : ''}
    <div class="row"><span class="sm lab">Length</span>${seg('len', [[MOCK_N, MOCK_N + ' questions'], [10, '10 questions']])}</div>
    <div class="row"><span class="sm lab">Timer</span>${seg('timer', [[true, 'On'], [false, 'Off']])}<span class="mut sm">${S.set.timer ? Math.round(n * Q_MS / 60000) + ' min' : ''}</span></div>
    ${split[0] && split[1] ? `<div class="row"><span class="sm lab">Shuffle</span>${seg('mshuf', [[false, 'Off'], [true, 'On']])}<span class="mut sm">${S.set.mshuf ? 'Everything mixed together' : 'Modules 7–8 first, then student questions'}</span></div>` : ''}
    <div class="row"><span class="sm lab">Feedback</span>${seg('fb', [['each', 'After each question'], ['end', 'At the end']])}</div>
    <p class="sm">${un} of ${pool.length} questions unseen.</p>
    <button class="btn pri" id="startMock" ${pool.length ? '' : 'disabled'}>Start mock ${S.hist.length + 1}</button>
  </div>
  <h2>Past mocks</h2>
  ${S.hist.length ? `<p class="sm"><button class="btn link sm" id="clrHist" style="margin-left:0;padding-left:0">Clear mock history</button> <span class="mut">Question answers stay.</span></p>
  <table class="res"><tr><th>#</th><th>Date</th><th>Score</th></tr>${S.hist.slice().reverse().map(x => `<tr><td>${x.n}</td><td>${new Date(x.d).toLocaleDateString()}</td><td>${x.s} / ${x.of}</td></tr>`).join('')}</table>` : '<p class="mut sm">None yet.</p>'}
  <p class="sm mut" style="margin-top:28px"><button class="btn link sm" id="reset" style="margin-left:0;padding-left:0">Reset progress</button> · ${VERSION}</p>`;
  document.querySelectorAll('[data-mod]').forEach(c => c.onchange = () => { S.set[c.dataset.mod] = c.checked; save(); mockView(); });
  $('#lowHide').onchange = e => { S.lowHide = e.target.checked; save(); mockView(); };
  document.querySelectorAll('.seg button').forEach(b => b.onclick = () => { const k = b.parentNode.dataset.key; const v = b.dataset.v; S.set[k] = v === 'true' ? true : v === 'false' ? false : isNaN(+v) ? v : +v; save(); mockView(); });
  $('#startMock').onclick = () => startMock();
  if ($('#clrHist')) armBtn($('#clrHist'), 'Tap again to clear history', () => { S.hist = []; save(); mockView(); });
  armBtn($('#reset'), 'Tap again to erase all answers, flags, and flashcard marks', () => { S = { q: {}, flag: {}, hist: [], mock: null, mark: {}, smark: {}, fc: S.fc, sf: S.sf, set: S.set, pf: S.pf, lowHide: S.lowHide, view: 'mock' }; save(); mockView(); });
}
// how a mock of len splits: [Modules 7-8, student]. Half and half when both pools have questions.
function mockSplit(len, nb, ns) {
  if (!nb) return [0, Math.min(len, ns)];
  if (!ns) return [Math.min(len, nb), 0];
  const b = Math.min(nb, Math.round(len / 2)); return [b, Math.min(ns, len - b)];
}
const pickOld = (pool, k, out, cap) => { // least recently answered first, random among ties
  const r = rng(Date.now() + ':' + pool.length);
  pool.map(q => [age(q), r(), q]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]).forEach(q => {
    if (k <= 0 || out.includes(q)) return; if (q.tb && cap) { if (cap.n <= 0) return; cap.n--; } out.push(q); k--;
  });
  return out;
};
// split k across groups by weight, largest remainders first
function share(k, w) {
  const sum = w.reduce((a, b) => a + b, 0) || 1, raw = w.map(x => x * k / sum), q = raw.map(Math.floor);
  let left = k - q.reduce((a, b) => a + b, 0);
  raw.map((x, i) => [x - q[i], i]).sort((a, b) => b[0] - a[0] || Math.random() - .5).forEach(([, i]) => { if (left > 0) { q[i]++; left--; } });
  return q;
}
function buildMock(len) {
  const bp = bankPool(), sp = stuPool(), [nb, ns] = mockSplit(len, bp.length, sp.length);
  const mods = MODS.filter(m => S.set['m' + m] && bp.some(q => TOPICS[q.t].m === m));
  const tb = { n: 1 };
  // Modules 7-8: split across the chosen modules, then across sections by the quota blueprint
  const wsum = mods.reduce((s, m) => s + MOCK_M[m], 0);
  let res = [];
  mods.forEach((m, mi) => {
    const nm = mi === mods.length - 1 ? nb - res.length : Math.round(nb * MOCK_M[m] / wsum);
    const ts = ORDER.filter(t => TOPICS[t].m === m), q = share(nm, ts.map(t => TOPICS[t].quota));
    let got = [];
    ts.forEach((t, i) => { got = pickOld(bp.filter(x => x.t === t), q[i], got, tb); });
    if (got.length < nm) got = pickOld(bp.filter(x => TOPICS[x.t].m === m), nm - got.length, got, tb);
    res = res.concat(shuffle(got));
  });
  // student questions: spread across the four jigsaw lectures by how many each has
  const js = Object.keys(JIG).map(Number), qj = share(ns, js.map(j => sp.filter(q => q.j === j).length));
  let got = [];
  js.forEach((j, i) => { got = pickOld(sp.filter(q => q.j === j), qj[i], got); });
  if (got.length < ns) got = pickOld(sp, ns - got.length, got);
  res = res.concat(shuffle(got));
  return S.set.mshuf ? shuffle(res) : res;
}
function startMock() {
  const qs = buildMock(+S.set.len); if (!qs.length) return;
  const seed = String(Date.now());
  S.mock = { num: S.hist.length + 1, each: S.set.fb === 'each', i: 0, left: S.set.timer ? qs.length * Q_MS : null, start: Date.now(), qs: qs.map(q => ({ id: q.id, pick: null, lock: false })), seed };
  save(); window.scrollTo(0, 0); mockQ();
}
function mockQ() {
  const M = S.mock; stopTimer();
  const st = M.qs.filter(r => QBYID[r.id]); if (!st.length) { S.mock = null; save(); return mockView(); }
  M.i = Math.min(M.i, st.length - 1);
  const r = st[M.i], q = QBYID[r.id], order = optOrder(q, M.seed);
  const answered = st.filter(x => x.pick != null).length, last = M.i === st.length - 1;
  $('#app').innerHTML = `
  <div class="qhead"><span>Mock ${M.num} · ${M.i + 1} of ${st.length}</span><span id="timer">${M.left != null ? fmtT(M.left) : ''}</span><span>${M.each ? '' : answered + ' answered '}${flagBtn(q)}</span></div>
  <div class="bar"><i style="width:${(M.i + (r.pick != null ? 1 : 0)) / st.length * 100}%"></i></div>
  ${qBody(q, order, r.pick, r.lock, false)}
  <div id="fb">${r.lock ? fb(q, r.pick) : ''}</div>
  <div class="row nav2" id="mnav">
    ${M.i > 0 ? '<button class="btn" id="mback">Back</button>' : ''}
    <button class="btn pri" id="mnext" ${M.each && !r.lock ? 'disabled' : ''}>${last ? 'Finish' : 'Next'}</button>
    <button class="btn link" id="mend">End exam</button><button class="btn link" id="mquit" style="margin-left:0">Quit</button>
  </div>`;
  document.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (r.lock) return; r.pick = +b.dataset.i;
    if (M.each) { r.lock = true; record(q, r.pick); }
    save(); const y = window.scrollY; mockQ(); window.scrollTo(0, y);
    const f = $('#fb'); if (M.each && f && f.getBoundingClientRect().bottom > window.innerHeight) f.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  if ($('#mback')) $('#mback').onclick = () => { M.i--; save(); window.scrollTo(0, 0); mockQ(); };
  $('#mnext').onclick = () => last ? tryFinish() : (M.i++, save(), window.scrollTo(0, 0), mockQ());
  $('#mend').onclick = () => tryFinish();
  armBtn($('#mquit'), 'Tap again to quit (no score saved)', () => { stopTimer(); S.mock = null; save(); mockView(); });
  function tryFinish() {
    const un = st.filter(x => x.pick == null).length;
    if (un && !$('#conf2')) { $('#mnav').insertAdjacentHTML('beforeend', `<span class="sm" id="conf2" style="width:100%">${un} unanswered. <button class="btn sm" id="finAny">Finish anyway</button></span>`); $('#finAny').onclick = mockFinish; return; }
    mockFinish();
  }
  if (M.left != null) {
    let lastT = Date.now();
    timerH = setInterval(() => {
      const now = Date.now(); M.left = Math.max(0, M.left - (now - lastT)); lastT = now; save();
      const t = $('#timer'); if (M.left <= 0) { stopTimer(); return mockFinish(); }
      if (t) { t.textContent = fmtT(M.left); t.classList.toggle('late', M.left < 300000); }
    }, 1000);
  }
}
function mockFinish() {
  stopTimer(); const M = S.mock; if (!M) return mockView();
  const st = M.qs.filter(r => QBYID[r.id]);
  st.forEach(r => { if (!r.lock) record(QBYID[r.id], r.pick); });
  const hit = r => r.pick != null && isRight(QBYID[r.id], r.pick);
  const right = st.filter(hit).length;
  S.hist.push({ n: M.num, d: Date.now(), s: right, of: st.length });
  const seed = M.seed; S.mock = null; save();
  const by = {}; st.forEach(r => { const t = QBYID[r.id].t; by[t] = by[t] || [0, 0]; by[t][1]++; if (hit(r)) by[t][0]++; });
  const miss = st.filter(r => !hit(r));
  const mins = Math.round((Date.now() - M.start) / 60000);
  window.scrollTo(0, 0);
  $('#app').innerHTML = `
  <h1>Mock ${M.num}: ${right} / ${st.length} (${Math.round(right / st.length * 100)}%)</h1>
  <p class="mut sm">Time: ${mins < 1 ? 'under 1 min' : mins + ' min'}</p>
  <h2>By section</h2>
  <table class="res"><tr><th>Section</th><th>Score</th></tr>
  ${ORDER.concat(Object.keys(JIG).map(j => 'j' + j)).filter(t => by[t]).map(t => `<tr class="${by[t][0] / by[t][1] < 0.5 ? 'lo' : ''}"><td>${TOPICS[t] ? `<a href="#" onclick="peek('${t}');return false">${esc(secName(t))}</a>` : esc(secName(t))}</td><td>${by[t][0]}/${by[t][1]}</td></tr>`).join('')}</table>
  <div class="row"><button class="btn pri" id="newMock">New mock</button>${miss.length ? `<button class="btn" id="pracMiss">Practice the ${miss.length} missed</button>` : ''}</div>
  <h2>Missed (${miss.length})</h2>
  ${miss.map(r => { const q = QBYID[r.id]; return `<div class="miss"><div class="qhead"><span>${esc(secName(q.t))}</span>${flagBtn(q)}</div><p class="stem">${esc(q.q)}</p>${q.fig ? img(q.fig) : ''}
    <p class="sm">Your answer: ${r.pick == null ? '(none)' : esc(q.o[r.pick])}<br>Correct: <b>${esc(ansText(q))}</b></p>
    ${q.stu ? stuNote(q) : `<p class="sm mut">${exText(q)} <a href="#" onclick="peek('${peekTopic(q)}','${q.id}');return false">Review</a></p>`}</div>`; }).join('')}`;
  $('#newMock').onclick = () => mockView();
  if ($('#pracMiss')) $('#pracMiss').onclick = () => { const qs = miss.map(r => QBYID[r.id]); go(qs.every(q => q.stu) || !BANK.length ? 'student' : 'practice'); runPractice(qs, `Missed from mock ${M.num}`); };
}

// ---------- PRACTICE ----------
let PR = null; // one-at-a-time run in progress
function prPool(sec) {
  const f = S.pf; sec = sec || f.sec;
  return BANK.filter(q => inUse(q, f.rec) && inSec(q, sec) && (!f.missed || (S.q[q.id] && S.q[q.id].c === false)) && (!f.flag || S.flag[q.id]) && (!f.un || !S.q[q.id]))
    .sort((a, b) => ORDER.indexOf(a.t) - ORDER.indexOf(b.t));
}
function practiceView() {
  if (PR && PR.home === 'practice') return prShow();
  const pill = (k, l) => `<button type="button" class="pill ${S.pf[k] ? 'on' : ''}" data-pf="${k}" aria-pressed="${!!S.pf[k]}">${l}</button>`;
  $('#app').innerHTML = `
  <h1>Practice</h1>
  <p class="mut">Every question the mock exams use, grouped by section. You can change an answer anytime. Tap your answer again to clear it.</p>
  <div class="filters">
    <div class="row">${secSelect('psel', S.pf.sec)}</div>
    <div class="row">${pill('missed', 'Missed')}${pill('flag', 'Flagged')}${pill('un', 'Unanswered')}${pill('show', 'Show all answers')}${pill('rec', 'Include recycled')}${pill('shuf', 'Shuffle')}</div>
    <div class="row"><button class="btn pri" id="pquiz">Quiz me one at a time</button><span class="mut sm" id="pcnt"></span><button class="btn sm" id="pclr" title="Clears your answers to the questions shown with the current filters. Flags and mock history are kept.">Reset answers</button></div>
    <label class="chk rep"><input type="checkbox" id="prep" ${S.pf.rep ? 'checked' : ''}> Repeat missed until right</label>
  </div>
  <div class="plist" id="plist"></div>`;
  $('#psel').onchange = e => { S.pf.sec = e.target.value; save(); prDraw(); };
  document.querySelectorAll('[data-pf]').forEach(b => b.onclick = () => { const k = b.dataset.pf; S.pf[k] = !S.pf[k]; b.classList.toggle('on', S.pf[k]); b.setAttribute('aria-pressed', S.pf[k]); if (k === 'shuf') delete S.pfOrd; save(); prDraw(); });
  $('#prep').onchange = e => { S.pf.rep = e.target.checked; save(); };
  $('#pquiz').onclick = () => runPractice(prPool(), 'Practice', { shuf: S.pf.shuf, rep: S.pf.rep });
  prDraw();
}
function prDraw() {
  const P = prPool(), list = $('#plist'); if (!list) return;
  // each dropdown option shows how many questions it holds under the current filters
  const all = prPool('all');
  document.querySelectorAll('#psel option').forEach(o => { o.textContent = `${o.dataset.l} (${all.filter(q => inSec(q, o.value)).length})`; });
  $('#pcnt').textContent = `${P.length} question${P.length === 1 ? '' : 's'}`; $('#pquiz').disabled = !P.length;
  prClr(P);
  if (!P.length) { list.innerHTML = '<p class="mut">No questions match these filters.</p>'; return; }
  if (S.pf.shuf) {
    const key = JSON.stringify([S.pf.sec, S.pf.missed, S.pf.flag, S.pf.un, S.pf.rec]);
    if (!S.pfOrd || S.pfOrd.k !== key) { S.pfOrd = { k: key, ids: shuffle(P).map(q => q.id) }; save(); }
    const rk = new Map(S.pfOrd.ids.map((id, i) => [id, i])), rank = q => rk.has(q.id) ? rk.get(q.id) : 1e9;
    const sh = P.slice().sort((a, b) => rank(a) - rank(b));
    list.innerHTML = `<p class="shufbar mut sm">Shuffled order <button class="btn link sm" id="reshuf">Reshuffle</button><button class="btn link sm" id="unshuf">Back to normal order</button></p>` +
      sh.map((q, i) => `<div class="qcard" data-q="${q.id}" data-n="${i + 1}"></div>`).join('');
    $('#reshuf').onclick = () => { delete S.pfOrd; save(); prDraw(); };
    $('#unshuf').onclick = () => document.querySelector('[data-pf="shuf"]').click();
    list.querySelectorAll('.qcard').forEach(c => qCard(c, PCTX));
    return;
  }
  delete S.pfOrd;
  let last = null;
  list.innerHTML = P.map(q => { const head = q.t !== last ? `<h2 class="sechead"><span class="mut sm">M${TOPICS[q.t].m} · ${P.filter(x => x.t === q.t).length}</span><br>${esc(TOPICS[q.t].name)}</h2>` : ''; last = q.t; return head + `<div class="qcard" data-q="${q.id}" data-n="${P.indexOf(q) + 1}"></div>`; }).join('');
  if (!S.pf.rec) {
    const R = BANK.filter(q => q.rec && !q.cut && inSec(q, S.pf.sec)).sort((a, b) => ORDER.indexOf(a.t) - ORDER.indexOf(b.t));
    if (R.length) list.insertAdjacentHTML('beforeend', `<details class="recyc"><summary>Recycled: original definition versions (${R.length})</summary><p class="mut sm">Each of these was replaced by a scenario version. They don't count toward the totals or the filters above, and mocks skip them unless you turn them on in the Mock exam tab.</p>${R.map(q => `<div class="qcard" data-q="${q.id}"></div>`).join('')}</details>`);
  }
  list.querySelectorAll('.qcard').forEach(c => qCard(c, PCTX));
}
function prClr(P) {
  const clr = $('#pclr'); if (!clr) return; P = P || prPool();
  const na = P.filter(q => S.q[q.id]).length; delete clr.dataset.arm; clr.textContent = 'Reset answers'; clr.disabled = !na;
  armBtn(clr, `Tap again to reset ${na}`, () => { P.forEach(q => delete S.q[q.id]); save(); prDraw(); });
}
function qTag(q, num) {
  if (q.stu) return `<span class="qn"><b>${num}</b> · ${modTags(q)} Jigsaw ${q.j}${q.flag ? ' <span class="lowb">Likely low yield</span>' : ''}</span>`;
  return `<span class="qn"><b>${num}</b> · M${TOPICS[q.t].m} · ${esc(TOPICS[q.t].name)}</span>`;
}
// ctx: where the card lives. show(): reveal answers before answering; after(): refresh the reset button
const PCTX = { show: () => S.pf.show, after: () => prClr() };
function qCard(c, ctx) {
  const q = QBYID[c.dataset.q], order = optOrder(q, 'list'), r = S.q[q.id];
  const picked = r && r.p != null ? r.p : null;
  c.innerHTML = `<div class="qhead">${qTag(q, c.dataset.n ? 'Q' + c.dataset.n : 'Recycled')}${flagBtn(q)}</div>${qBody(q, order, picked, picked != null, true)}${picked != null ? fb(q, picked) : ctx.show() ? fb(q, null, true) : ''}`;
  c.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (S.q[q.id] && S.q[q.id].p === i) delete S.q[q.id]; else record(q, i);
    save(); qCard(c, ctx); ctx.after();
  });
}
const REP_GAP = 3; // a missed question comes back this many questions later
function runPractice(pool, title, opt) {
  opt = opt || {};
  // Shuffle on: fully random. Off: unanswered first, then the ones answered longest ago
  const qs = opt.shuf ? shuffle(pool) : shuffle(pool).sort((a, b) => age(a) - age(b));
  // one entry per showing; with opt.rep a miss adds another showing of the same question
  PR = { E: qs.map(q => ({ q, pick: undefined, again: false })), n: qs.length, i: 0, right: 0, missed: [], title, opt, seed: String(Date.now()), home: CUR_VIEW };
  window.scrollTo(0, 0); prShow();
}
function prShow() {
  const p = PR, E = p.E;
  if (p.i >= E.length) {
    const miss = p.missed.map(id => QBYID[id]);
    $('#app').innerHTML = `<h1>${esc(p.title)} done</h1><p>${p.right} / ${p.n} correct${p.opt.rep && miss.length ? ' on the first try' : ''}</p>
    <div class="row">${miss.length ? `<button class="btn pri" id="prRetry">Retry the ${miss.length} missed</button>` : ''}<button class="btn" id="prBack">Back to practice</button></div>`;
    if ($('#prRetry')) $('#prRetry').onclick = () => runPractice(miss, 'Retry', p.opt);
    $('#prBack').onclick = () => { PR = null; go(p.home); };
    return;
  }
  const e = E[p.i], q = e.q, order = optOrder(q, p.seed + ':' + p.i), done = e.pick !== undefined, last = p.i === E.length - 1;
  $('#app').innerHTML = `
  <div class="qhead">${qTag(q, (p.i + 1) + ' of ' + E.length)}${e.again ? '<span class="again">Again</span>' : ''}${flagBtn(q)}</div>
  <div class="bar"><i style="width:${p.i / E.length * 100}%"></i></div>
  ${qBody(q, order, done ? e.pick : null, done, false)}
  <div id="fb">${done ? fb(q, e.pick) : ''}</div>
  <div class="row nav2">${p.i > 0 ? '<button class="btn" id="prPrev">Back</button>' : ''}<button class="btn pri" id="prNext" ${done ? '' : 'disabled'}>${last ? 'Finish' : 'Next'}</button><button class="btn link" id="prEnd">End</button></div>`;
  document.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (e.pick !== undefined) return; const i = +b.dataset.i; e.pick = i; const ok = isRight(q, i);
    if (!e.again) { if (ok) p.right++; else p.missed.push(q.id); }
    if (!ok && p.opt.rep) E.splice(Math.min(p.i + 1 + REP_GAP, E.length), 0, { q, pick: undefined, again: true });
    record(q, i); prShow();
    const f = $('#fb'); if (f && f.getBoundingClientRect().bottom > window.innerHeight) f.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  if ($('#prPrev')) $('#prPrev').onclick = () => { p.i--; window.scrollTo(0, 0); prShow(); };
  $('#prNext').onclick = () => { p.i++; window.scrollTo(0, 0); prShow(); };
  $('#prEnd').onclick = () => { p.i = E.length; prShow(); };
}

// ---------- STUDENT QUESTIONS (jigsaw lectures) ----------
// own tab: practice list, one-at-a-time quiz, and question flashcards. Filters: jigsaw lecture, module tag,
// missed/flagged/unanswered, and the shared "Hide likely low yield" switch (S.lowHide).
S.sf = Object.assign({ mode: 'list', j: 'all', m: 'all', missed: false, flag: false, un: false, show: false, shuf: false, rep: false }, S.sf || {});
S.smark = S.smark || {};
const STU_MODS = [...new Set(SBANK.flatMap(q => q.mods))].sort((a, b) => a - b);
function sPool(j, m) {
  const f = S.sf; j = j || f.j; m = m || f.m;
  return SBANK.filter(q => stuOk(q) && (j === 'all' || q.j === +j) && (m === 'all' || q.mods.includes(+m))
    && (!f.missed || (S.q[q.id] && S.q[q.id].c === false)) && (!f.flag || S.flag[q.id]) && (!f.un || !S.q[q.id]));
}
const SCTX = { show: () => S.sf.show, after: () => sClr() };
function studentView() {
  if (PR && PR.home === 'student') return prShow();
  const f = S.sf;
  const pill = (k, l) => `<button type="button" class="pill ${f[k] ? 'on' : ''}" data-sf="${k}" aria-pressed="${!!f[k]}">${l}</button>`;
  const jsel = `<select id="sj" aria-label="Jigsaw lecture"><option value="all" data-l="All jigsaw lectures">All jigsaw lectures</option>${Object.keys(JIG).map(j => `<option value="${j}" data-l="Jigsaw ${j} (M${JIG[j].m}): ${esc(JIG[j].name)}">`).join('')}</select>`;
  const msel = `<select id="sm" aria-label="Module"><option value="all" data-l="Any module">Any module</option>${STU_MODS.map(m => `<option value="${m}" data-l="Module ${m}">`).join('')}</select>`;
  $('#app').innerHTML = `
  <h1>Student questions</h1>
  <p class="mut">Every jigsaw lecture question, worded and keyed the way the groups wrote them. Half of Exam 4 comes from these. Tags show the jigsaw lecture's module, plus any other module whose notes cover the same idea. Tap your answer again to clear it.</p>
  <div class="seg" id="smode"><button type="button" data-v="list" class="${f.mode === 'list' ? 'on' : ''}">Questions</button><button type="button" data-v="cards" class="${f.mode === 'cards' ? 'on' : ''}">Flashcards</button></div>
  <div class="filters">
    <div class="row">${jsel}${msel}</div>
    <div class="row">${f.mode === 'list' ? pill('missed', 'Missed') + pill('flag', 'Flagged') + pill('un', 'Unanswered') + pill('show', 'Show all answers') + pill('shuf', 'Shuffle') : ''}<button type="button" class="pill ${S.lowHide ? 'on' : ''}" id="slow" aria-pressed="${!!S.lowHide}">Hide likely low yield (${N_LOW})</button></div>
    ${f.mode === 'list' ? `<div class="row"><button class="btn pri" id="squiz">Quiz me one at a time</button><span class="mut sm" id="scnt"></span><button class="btn sm" id="sclr" title="Clears your answers to the questions shown with the current filters. Flags and mock history are kept.">Reset answers</button></div>
    <label class="chk rep"><input type="checkbox" id="srep" ${f.rep ? 'checked' : ''}> Repeat missed until right</label>` : ''}
  </div>
  <div id="slist"></div>`;
  $('#sj').value = f.j; $('#sm').value = f.m;
  $('#sj').onchange = e => { f.j = e.target.value; save(); sRedraw(); };
  $('#sm').onchange = e => { f.m = e.target.value; save(); sRedraw(); };
  document.querySelectorAll('#smode button').forEach(b => b.onclick = () => { f.mode = b.dataset.v; save(); SFC.built = false; studentView(); });
  document.querySelectorAll('[data-sf]').forEach(b => b.onclick = () => { const k = b.dataset.sf; f[k] = !f[k]; b.classList.toggle('on', f[k]); b.setAttribute('aria-pressed', f[k]); if (k === 'shuf') delete S.sfOrd; save(); sRedraw(); });
  $('#slow').onclick = () => { S.lowHide = !S.lowHide; save(); SFC.built = false; studentView(); };
  if (f.mode === 'list') {
    $('#srep').onchange = e => { f.rep = e.target.checked; save(); };
    $('#squiz').onclick = () => runPractice(sPool(), 'Student questions', { shuf: f.shuf, rep: f.rep });
  }
  sRedraw();
}
function sRedraw() {
  // each dropdown option shows how many questions it holds under the other filters
  document.querySelectorAll('#sj option').forEach(o => { o.textContent = `${o.dataset.l} (${sPool(o.value, S.sf.m).length})`; });
  document.querySelectorAll('#sm option').forEach(o => { o.textContent = `${o.dataset.l} (${sPool(S.sf.j, o.value).length})`; });
  if (S.sf.mode === 'cards') { SFC.built = false; return sfcDraw(); }
  sDraw();
}
function sDraw() {
  const P = sPool(), list = $('#slist'); if (!list) return;
  $('#scnt').textContent = `${P.length} question${P.length === 1 ? '' : 's'}`; $('#squiz').disabled = !P.length;
  sClr(P);
  if (!P.length) { list.innerHTML = '<p class="mut">No questions match these filters.</p>'; return; }
  if (S.sf.shuf) {
    const key = JSON.stringify([S.sf.j, S.sf.m, S.sf.missed, S.sf.flag, S.sf.un, !!S.lowHide]);
    if (!S.sfOrd || S.sfOrd.k !== key) { S.sfOrd = { k: key, ids: shuffle(P).map(q => q.id) }; save(); }
    const rk = new Map(S.sfOrd.ids.map((id, i) => [id, i])), rank = q => rk.has(q.id) ? rk.get(q.id) : 1e9;
    list.innerHTML = `<p class="shufbar mut sm">Shuffled order <button class="btn link sm" id="sreshuf">Reshuffle</button><button class="btn link sm" id="sunshuf">Back to normal order</button></p>` +
      P.slice().sort((a, b) => rank(a) - rank(b)).map((q, i) => `<div class="qcard" data-q="${q.id}" data-n="${i + 1}"></div>`).join('');
    $('#sreshuf').onclick = () => { delete S.sfOrd; save(); sDraw(); };
    $('#sunshuf').onclick = () => document.querySelector('[data-sf="shuf"]').click();
  } else {
    delete S.sfOrd; let last = null;
    list.innerHTML = P.map((q, i) => { const head = q.j !== last ? `<h2 class="sechead"><span class="mut sm">M${JIG[q.j].m} · ${P.filter(x => x.j === q.j).length}</span><br>Jigsaw ${q.j}: ${esc(JIG[q.j].name)}</h2>` : ''; last = q.j; return head + `<div class="qcard" data-q="${q.id}" data-n="${i + 1}"></div>`; }).join('');
  }
  list.querySelectorAll('.qcard').forEach(c => qCard(c, SCTX));
}
function sClr(P) {
  const clr = $('#sclr'); if (!clr) return; P = P || sPool();
  const na = P.filter(q => S.q[q.id]).length; delete clr.dataset.arm; clr.textContent = 'Reset answers'; clr.disabled = !na;
  armBtn(clr, `Tap again to reset ${na}`, () => { P.forEach(q => delete S.q[q.id]); save(); sDraw(); });
}
// question flashcards: stem on the front (with the choices when the stem needs them), keyed answer on the back
let SFC = { list: [], i: 0, flip: false, built: false };
const needsOpts = q => /following|these|below|\bnot\b|except|_{2,}|respectively|pair/i.test(q.q) || q.o.some(o => /\b(above|these)\b/i.test(o));
function sfcBuild() {
  let l = sPool(); if (S.sf.hideGot) l = l.filter(q => S.smark[q.id] !== 'got');
  SFC = { list: l, i: 0, flip: false, built: true };
}
function sfcDraw() {
  const w = $('#slist'); if (!w) return;
  if (!SFC.built) sfcBuild();
  const P = sPool(), got = P.filter(q => S.smark[q.id] === 'got').length, uns = P.filter(q => S.smark[q.id] === 'unsure').length;
  const ctl = `<div class="row ctl2"><label class="chk"><input type="checkbox" id="sfg" ${S.sf.hideGot ? 'checked' : ''}> Hide "got it"</label><button class="btn" id="sfs">Shuffle</button></div>`;
  if (!SFC.list.length) { w.innerHTML = ctl + `<div class="card empty">No cards in this set.</div>`; sfcWire(); return; }
  const q = SFC.list[SFC.i], m = S.smark[q.id];
  w.innerHTML = ctl + `
  <button class="card ${SFC.flip ? 'back' : ''}" id="scard">
    <span class="cmeta"><span>${modTags(q)} Jigsaw ${q.j}${q.flag ? ' · <span class="lowb">Likely low yield</span>' : ''}${m ? ' · ' + (m === 'got' ? 'got it' : 'unsure') : ''}</span><span>${SFC.i + 1} of ${SFC.list.length}</span></span>
    ${SFC.flip ? `<span class="ctext">${esc(ansText(q))}</span><span class="ctx">${esc(q.q)}</span>${q.flag ? `<span class="ctx lowy"><b>Likely low yield.</b> ${esc(q.flag)}</span>` : ''}`
      : `<span class="ctext sq">${esc(q.q)}</span>${needsOpts(q) ? `<span class="copts">${q.o.map((o, i) => `<span>${'abcde'[i]}. ${esc(o)}</span>`).join('')}</span>` : ''}`}
  </button>
  <div class="row cnav"><button class="btn ${m === 'unsure' ? 'on' : ''}" id="sno">Unsure</button><button class="btn pri" id="syes">Got it</button>
  <button class="btn arr" id="sp" aria-label="Previous card">‹</button><button class="btn arr" id="sn" aria-label="Next card">›</button></div>
  <p class="mut sm">${SFC.list.length} cards · ${got} got it · ${uns} unsure</p><p class="mut sm kbd">Space to flip, ← → to move</p>
  <p class="sm">${lecBtns(q)}</p>`;
  sfcWire();
  $('#scard').onclick = () => { SFC.flip = !SFC.flip; sfcDraw(); };
  $('#sp').onclick = () => sfcMove(-1); $('#sn').onclick = () => sfcMove(1);
  $('#syes').onclick = () => { S.smark[q.id] = 'got'; save(); if (S.sf.hideGot) { SFC.list.splice(SFC.i, 1); if (SFC.i >= SFC.list.length) SFC.i = 0; SFC.flip = false; sfcDraw(); } else sfcMove(1); };
  $('#sno').onclick = () => { S.smark[q.id] = 'unsure'; save(); sfcMove(1); };
}
function sfcWire() {
  $('#sfg').onchange = e => { S.sf.hideGot = e.target.checked; save(); SFC.built = false; sfcDraw(); };
  $('#sfs').onclick = () => { SFC.list = shuffle(SFC.list); SFC.i = 0; SFC.flip = false; sfcDraw(); };
}
function sfcMove(d) { if (!SFC.list.length) return; SFC.i = (SFC.i + d + SFC.list.length) % SFC.list.length; SFC.flip = false; sfcDraw(); }
document.addEventListener('keydown', e => {
  if (S.view !== 'student' || S.sf.mode !== 'cards' || PR || /SELECT|INPUT/.test(e.target.tagName)) return;
  if (e.key === ' ') { e.preventDefault(); SFC.flip = !SFC.flip; sfcDraw(); }
  else if (e.key === 'ArrowRight') sfcMove(1); else if (e.key === 'ArrowLeft') sfcMove(-1);
});

// ---------- lecture notes window ----------
// lectures/bmsc3324-exam4/m<N>.json = {title, html} or {title, sections:[{id, h, html}]}; fetched on first open.
// LECMODS (from build.py) lists the modules that have a file; a question gets a button for its own module and any "also" module.
const LECDIR = 'lectures/bmsc3324-exam4/', LCACHE = {}, LKEY = 'bmsc3324-exam4-lecwin';
const BOOK_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5z"/><path d="M12 6v13.5"/></svg>';
const lecBtns = q => (q.mods || []).filter(m => LECMODS.includes(m)).map(m => `<button class="lecb" type="button" data-lec="${m}" data-sec="${esc((q.lec && q.lec[m]) || '')}" title="Open the Module ${m} notes">${BOOK_SVG}<span>M${m} notes</span></button>`).join('');
document.addEventListener('click', e => { const b = e.target.closest('[data-lec]'); if (!b) return; e.stopPropagation(); openLec(+b.dataset.lec, b.dataset.sec); }, true);
let LW = null;
function lecData(m) { if (!LCACHE[m]) LCACHE[m] = fetch(LECDIR + 'm' + m + '.json').then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).catch(err => { delete LCACHE[m]; throw err; }); return LCACHE[m]; }
function lecGeo() { try { return JSON.parse(localStorage.getItem(LKEY)) || {}; } catch (e) { return {}; } }
function openLec(m, sec) {
  if (!LW) {
    const w = document.createElement('div'); w.className = 'lw'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Lecture notes');
    w.innerHTML = `<div class="lwhead"><span class="lwtitle"></span><button class="btn sm" type="button" aria-label="Close the notes">Close</button></div><div class="lwbody"></div>`;
    document.body.append(w); LW = { w, m: null, title: w.querySelector('.lwtitle'), body: w.querySelector('.lwbody') };
    w.querySelector('button').onclick = closeLec;
    const g = lecGeo(); if (g.x != null && innerWidth > 640) { w.style.left = Math.min(g.x, innerWidth - 320) + 'px'; w.style.top = Math.min(g.y, innerHeight - 200) + 'px'; w.style.right = 'auto'; }
    if (g.w && innerWidth > 640) { w.style.width = g.w + 'px'; w.style.height = g.h + 'px'; }
    // drag the header to move (desktop); the corner resizes (CSS resize); both are remembered
    const head = w.querySelector('.lwhead');
    head.addEventListener('pointerdown', e => {
      if (e.button !== 0 || e.target.closest('button') || innerWidth <= 640) return;
      const x0 = e.clientX - w.offsetLeft, y0 = e.clientY - w.offsetTop; head.setPointerCapture(e.pointerId);
      const mv = ev => { w.style.right = 'auto'; w.style.left = Math.max(0, Math.min(innerWidth - 80, ev.clientX - x0)) + 'px'; w.style.top = Math.max(0, Math.min(innerHeight - 40, ev.clientY - y0)) + 'px'; };
      const up = () => { head.removeEventListener('pointermove', mv); head.removeEventListener('pointerup', up); lecSave(); };
      head.addEventListener('pointermove', mv); head.addEventListener('pointerup', up);
    });
    w.addEventListener('pointerup', () => { if (innerWidth > 640) lecSave(); });
    document.addEventListener('keydown', lecEsc);
  }
  const jump = () => { const t = sec && LW.body.querySelector(`[data-sec="${CSS.escape(sec)}"]`); LW.body.scrollTop = t ? t.offsetTop - 8 : 0; };
  if (LW.m === m && LW.ready) return jump();
  LW.m = m; LW.ready = false; LW.title.textContent = 'Module ' + m + ' notes'; LW.body.innerHTML = '<p class="mut">Loading the notes…</p>';
  lecData(m).then(d => {
    if (!LW || LW.m !== m) return;
    LW.title.textContent = d.title || 'Module ' + m + ' notes';
    LW.body.innerHTML = d.sections ? d.sections.map(s => `<section data-sec="${esc(s.id || '')}">${s.h ? `<h3>${esc(s.h)}</h3>` : ''}${s.html}</section>`).join('') : (d.html || '');
    LW.ready = true; jump();
  }).catch(() => {
    if (!LW || LW.m !== m) return; LW.m = null;
    LW.body.innerHTML = '<p>Couldn\'t load the notes. Check your connection and try again.</p>';
  });
}
function lecSave() { if (!LW) return; try { localStorage.setItem(LKEY, JSON.stringify({ x: LW.w.offsetLeft, y: LW.w.offsetTop, w: LW.w.offsetWidth, h: LW.w.offsetHeight })); } catch (e) { } }
function lecEsc(e) { if (e.key === 'Escape' && $('#peek').hidden && $('#zoom').hidden) closeLec(); }
function closeLec() { if (!LW) return; LW.w.remove(); LW = null; document.removeEventListener('keydown', lecEsc); }

// ---------- peek panel ----------
// ---------- review highlight: find the cheat-sheet line that answers a question ----------
const STOP = new Set('a an the and or of to in on for by with is are was were be been it its this that these those as at from into than then so such not no can may might will would which what who whom whose when where why how most more less very also only both each other their there they them he she his her we you your our i do does did done has have had about after before over under between during while if but because via vs per e g eg one two three four five'.split(' '));
function toks(str) {
  return String(str).toLowerCase().replace(/<[^>]+>/g, ' ').replace(/[’']s\b/g, '').replace(/[^a-z0-9%]+/g, ' ').split(' ')
    .filter(w => w.length > 1 && !STOP.has(w)).map(w => w.length > 4 ? w.replace(/(ing|ed|es|s)$/, '') : w);
}
function chunksOf(root) {
  const out = [];
  root.querySelectorAll('dt').forEach(dt => { const els = [dt]; let n = dt.nextElementSibling; while (n && n.tagName === 'DD') { els.push(n); n = n.nextElementSibling; } out.push(els); });
  root.querySelectorAll('tr').forEach(tr => { if (!tr.querySelector('th')) out.push([tr]); });
  root.querySelectorAll('li, p').forEach(el => out.push([el]));
  return out.map(els => {
    const txt = els.map(e => { const c = e.cloneNode(true); if (e.tagName === 'DD') c.querySelectorAll('li').forEach(li => li.remove()); return c.textContent; }).join(' ');
    return { els, t: toks(txt) };
  }).filter(c => c.t.length);
}
let IDF = null;
function buildIDF() {
  const df = {}; let n = 0;
  ORDER.forEach(t => { const d = document.createElement('div'); d.innerHTML = SHEET[t].replace(/@(o_\w+)/g, ''); chunksOf(d).forEach(c => { n++; new Set(c.t).forEach(w => df[w] = (df[w] || 0) + 1); }); });
  IDF = w => Math.log((n + 1) / ((df[w] || 0) + 0.5));
}
const ovrOf = q => HL_OVR.find(o => q.q.startsWith(o[0]));
const peekTopic = q => { const o = ovrOf(q); return (o && o[1]) || q.t; };
function bestChunks(root, q) {
  const o = ovrOf(q);
  if (o) { const all = chunksOf(root), cs = [].concat(o[2]).map(t => all.find(c => c.els.map(e => e.textContent).join(' ').replace(/\s+/g, ' ').includes(t))).filter(Boolean); if (cs.length) return [...new Set(cs)]; }
  if (!IDF) buildIDF();
  const qw = {};
  toks(q.o[q.ans] + ' ' + q.ex).forEach(w => qw[w] = Math.max(qw[w] || 0, 1));
  if (q.type === 'tf') toks(q.q).forEach(w => qw[w] = Math.max(qw[w] || 0, 0.6)); else toks(q.q).forEach(w => qw[w] = Math.max(qw[w] || 0, 0.5));
  ['true', 'false', 'answer'].forEach(w => delete qw[w]);
  const cs = chunksOf(root).map(c => { const set = new Set(c.t); let sc = 0; set.forEach(w => { if (qw[w]) sc += qw[w] * IDF(w); }); return { c, sc: sc / Math.pow(set.size, 0.35) }; })
    .sort((a, b) => b.sc - a.sc);
  if (!cs.length || cs[0].sc <= 0) return [];
  const pick = [cs[0].c];
  if (cs[1] && cs[1].sc >= cs[0].sc * 0.9) pick.push(cs[1].c);
  return pick;
}
function peek(t, qid) {
  const p = $('#peek');
  p.innerHTML = `<div class="pk"><div class="pkh"><b>${esc(TOPICS[t].name)}</b><button class="btn" onclick="closePeek()">Close</button></div><div class="sheet" id="pks">${sheetHTML(t)}</div></div>`;
  p.hidden = false; document.body.classList.add('noscroll'); p.scrollTop = 0;
  const q = qid && QBYID[qid]; if (!q) return;
  const hits = bestChunks($('#pks'), q);
  hits.forEach(c => c.els.forEach(e => e.classList.add('hl')));
  if (hits.length) { const first = hits[0].els[0]; requestAnimationFrame(() => { const r = first.getBoundingClientRect(); p.scrollTop += r.top - p.clientHeight * 0.3; }); }
}
function closePeek() { $('#peek').hidden = true; document.body.classList.remove('noscroll'); }

// ---------- flashcards ----------
if (!S.mark) { S.mark = {}; Object.keys(S.known || {}).forEach(k => S.mark[k] = 'got'); }
S.fc = Object.assign({ filt: 'all', hideGot: false, blue: false, open: false, defFirst: true, qn: '20' }, S.fc || {});
if (!S.fc.df2) { S.fc.defFirst = true; S.fc.df2 = 1; save(); }
let QZ = null;
let FC = { list: [], i: 0, flip: false, built: false };
function cardKey(c) { return c[2] + '|' + c[0]; }
const markOf = c => S.mark[cardKey(c)];
function fcBuild() {
  const f = S.fc.filt;
  let l = CARDS.filter(c => f === 'all' || (f === 'm7' && c[2].startsWith('m7')) || (f === 'm8' && c[2].startsWith('m8')) || c[2] === f);
  if (S.fc.blue) l = l.filter(c => c[3].includes('b'));
  if (S.fc.hideGot) l = l.filter(c => markOf(c) !== 'got');
  FC.list = l; FC.i = 0; FC.flip = false; FC.built = true;
}
function cardsView() {
  if (!FC.built) fcBuild();
  $('#app').innerHTML = `
  <div class="row ctl"><select id="ff">
    <option value="all">All sections</option><option value="m7">Module 7</option><option value="m8">Module 8</option>
    ${ORDER.map(t => `<option value="${t}">M${TOPICS[t].m}: ${TOPICS[t].name}</option>`).join('')}</select></div>
  <div class="row ctl2">
    <label class="chk"><input type="checkbox" id="fb" ${S.fc.blue ? 'checked' : ''}> Blue terms only</label>
    <label class="chk"><input type="checkbox" id="fn" ${S.fc.hideGot ? 'checked' : ''}> Hide "got it"</label>
    <label class="chk"><input type="checkbox" id="fd" ${S.fc.defFirst ? 'checked' : ''}> Definition first</label></div>
  <div class="row ctl3"><button class="btn" id="fs">Shuffle</button>
    <span class="qz"><button class="btn" id="fq">Quiz</button><select id="fqn" aria-label="Quiz length"><option value="10">10</option><option value="20">20</option><option value="all">All</option></select></span></div>
  <div id="cardwrap"></div>
  <p class="mut sm" id="knownN"></p><p class="mut sm kbd">Space to flip, ← → to move</p>
  <button class="tlh" id="tlh" aria-expanded="${S.fc.open}"></button>
  <div id="terms" ${S.fc.open ? '' : 'hidden'}></div>`;
  $('#ff').value = S.fc.filt;
  $('#ff').onchange = e => { S.fc.filt = e.target.value; save(); fcBuild(); cardsView(); };
  $('#fb').onchange = e => { S.fc.blue = e.target.checked; save(); fcBuild(); cardsView(); };
  $('#fn').onchange = e => { S.fc.hideGot = e.target.checked; save(); fcBuild(); cardsView(); };
  $('#fs').onclick = () => { FC.list = shuffle(FC.list); FC.i = 0; FC.flip = false; drawCard(); drawTerms(); };
  $('#fd').onchange = e => { S.fc.defFirst = e.target.checked; save(); FC.flip = false; drawCard(); };
  $('#fqn').value = S.fc.qn; $('#fqn').onchange = e => { S.fc.qn = e.target.value; save(); };
  $('#fq').onclick = () => startQuiz(FC.list.slice());
  $('#tlh').onclick = () => { S.fc.open = !S.fc.open; save(); $('#terms').hidden = !S.fc.open; drawTerms(); };
  drawCard(); drawTerms();
}
const tag = m => m === 'got' ? '<span class="tk got">got it</span>' : m === 'unsure' ? '<span class="tk uns">unsure</span>' : '';
function drawTerms() {
  const t = $('#terms'); if (!t) return;
  $('#tlh').innerHTML = `${S.fc.open ? 'Hide terms' : 'See all terms'} (${FC.list.length}) <span class="chev ${S.fc.open ? 'up' : ''}">⌄</span>`;
  $('#tlh').setAttribute('aria-expanded', S.fc.open);
  const got = CARDS.filter(c => markOf(c) === 'got').length, uns = CARDS.filter(c => markOf(c) === 'unsure').length;
  $('#knownN').textContent = `${CARDS.length} cards · ${got} got it · ${uns} unsure`;
  if (!S.fc.open) { t.innerHTML = ''; return; }
  t.innerHTML = FC.list.map((c, i) => `<button class="term ${i === FC.i ? 'cur' : ''}" data-i="${i}">
    <span class="tt ${c[3].includes('b') ? 'bt' : ''}">${esc(c[0])}${c[3].includes('t') ? ' <span class="tbm">textbook</span>' : ''}</span>
    <span class="td">${esc(c[1])}</span>${tag(markOf(c))}</button>`).join('');
  t.querySelectorAll('.term').forEach(b => b.onclick = () => { FC.i = +b.dataset.i; FC.flip = false; drawCard(); $('#cardwrap').scrollIntoView({ block: 'center', behavior: 'smooth' }); });
}
function cardFig(front) {
  const cf = CARDFIG[front]; if (!cf || !IMG[cf.f]) return '';
  const el = cf.r.map(r => r[0] === 'r' || r[0] === 'rn'
    ? `<rect class="hl-label ${r[0] === 'rn' ? 'on-color' : ''}" x="${r[1]}" y="${r[2]}" width="${r[3]}" height="${r[4]}" rx="1" vector-effect="non-scaling-stroke"/>`
    : `<ellipse class="hi" cx="${r[0]}" cy="${r[1]}" rx="${r[2] * 1.05}" ry="${r[3] * 1.05}" filter="url(#soft)" vector-effect="non-scaling-stroke"/>`).join('');
  return `<span class="cfig"><img src="${IMG[cf.f]}" alt="Diagram for ${esc(front)}">${el ? `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.35"/></filter></defs>${el}</svg>` : ''}</span>`;
}
function drawCard() {
  const w = $('#cardwrap'); if (!w) return;
  if (!FC.list.length) { w.innerHTML = `<div class="card empty">No cards in this set.</div>`; return; }
  const c = FC.list[FC.i]; const m = markOf(c);
  const showTerm = FC.flip ? S.fc.defFirst : !S.fc.defFirst;
  w.innerHTML = `
  <button class="card ${FC.flip ? 'back' : ''}" id="card">
    <span class="cmeta"><span>${FC.flip && !S.fc.defFirst ? esc(c[0]) : esc(TOPICS[c[2]].name)}${c[3].includes('t') ? ' · textbook' : ''}${m ? ' · ' + (m === 'got' ? 'got it' : 'unsure') : ''}</span><span>${FC.i + 1} of ${FC.list.length}</span></span>
    <span class="ctext ${showTerm && c[3].includes('b') ? 'bt' : ''}">${esc(showTerm ? c[0] : c[1])}</span>
    ${FC.flip && c[4] ? `<span class="ctx"><b>In context:</b> ${esc(c[4])}</span>` : ''}
    ${FC.flip ? cardFig(c[0]) : ''}
  </button>
  <div class="row cnav"><button class="btn ${m === 'unsure' ? 'on' : ''}" id="cno">Unsure</button><button class="btn pri" id="cyes">Got it</button>
  <button class="btn arr" id="cp" aria-label="Previous card">‹</button><button class="btn arr" id="cn" aria-label="Next card">›</button></div>`;
  $('#card').onclick = () => { FC.flip = !FC.flip; drawCard(); };
  $('#cp').onclick = () => fcMove(-1); $('#cn').onclick = () => fcMove(1);
  $('#cyes').onclick = () => { S.mark[cardKey(c)] = 'got'; save(); fcAfterMark(); drawTerms(); };
  $('#cno').onclick = () => { S.mark[cardKey(c)] = 'unsure'; save(); fcMove(1); drawTerms(); };
  document.querySelectorAll('.term').forEach(b => b.classList.toggle('cur', +b.dataset.i === FC.i));
}
function fcAfterMark() { if (S.fc.hideGot) { FC.list.splice(FC.i, 1); if (FC.i >= FC.list.length) FC.i = 0; FC.flip = false; drawCard(); } else fcMove(1); }
function fcMove(d) { if (!FC.list.length) return; FC.i = (FC.i + d + FC.list.length) % FC.list.length; FC.flip = false; drawCard(); document.querySelectorAll('.term').forEach(b => b.classList.toggle('cur', +b.dataset.i === FC.i)); }
// ---------- flashcard quiz (multiple choice from the current deck) ----------
const GROUP_OF = {}; Object.entries(QZ_GROUPS).forEach(([g, ts]) => ts.forEach(t => GROUP_OF[t] = g));
const groupOf = t => GROUP_OF[t] || null;
function qzOptions(c, pool, askTerm) {
  const val = x => askTerm ? x[1] : x[0];
  const seen = new Set([val(c)]); const picks = [];
  const g = groupOf(c[0]);
  const tiers = [g ? CARDS.filter(x => groupOf(x[0]) === g) : [], CARDS.filter(x => x[2] === c[2]), CARDS.filter(x => x[2].slice(0, 2) === c[2].slice(0, 2)), CARDS];
  for (const tier of tiers) {
    for (const x of shuffle(tier)) { if (picks.length >= 3) break; const v = val(x); if (x !== c && !seen.has(v)) { seen.add(v); picks.push(x); } }
    if (picks.length >= 3) break;
  }
  return shuffle([c, ...picks]);
}
function startQuiz(pool) {
  if (!pool.length) return;
  const n = S.fc.qn === 'all' ? pool.length : Math.min(+S.fc.qn, pool.length);
  const askTerm = !S.fc.defFirst; // term shown -> pick the definition; definition shown -> pick the term
  const items = shuffle(pool).slice(0, n).map(c => ({ c, opts: qzOptions(c, pool, askTerm), pick: null }));
  QZ = { items, i: 0, askTerm }; window.scrollTo(0, 0); drawQuiz();
}
function drawQuiz() {
  const it = QZ.items[QZ.i]; if (!it) return quizDone();
  const done = it.pick !== null; const ok = done && it.opts[it.pick] === it.c;
  const prompt = QZ.askTerm ? it.c[0] : it.c[1];
  const optTxt = x => QZ.askTerm ? x[1] : x[0];
  $('#app').innerHTML = `
  <div class="qhead"><span>Flashcard quiz · ${QZ.i + 1} of ${QZ.items.length}</span><a href="#" id="qx" class="quiet">Exit quiz</a></div>
  <div class="bar"><i style="width:${QZ.i / QZ.items.length * 100}%"></i></div>
  <p class="mut sm">${QZ.askTerm ? 'Choose the definition' : 'Choose the term'}</p>
  <p class="stem qzp ${QZ.askTerm && it.c[3].includes('b') ? 'bt' : ''}">${esc(prompt)}</p>
  <div class="opts">${it.opts.map((x, i) => {
    let cls = 'opt'; if (done) { if (x === it.c) cls += ' right'; else if (i === it.pick) cls += ' wrongpick'; }
    return `<button class="${cls}" data-i="${i}" ${done ? 'disabled' : ''}>${esc(optTxt(x))}</button>`; }).join('')}</div>
  <div id="fb">${done ? `<div class="fb ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Correct.' : 'Incorrect.'}</b>${ok ? '' : ` Answer: ${esc(optTxt(it.c))}`}</div>` : ''}</div>
  <div class="row nav2"><button class="btn ${done ? 'pri' : ''}" id="qn">${QZ.i === QZ.items.length - 1 ? 'Finish' : done ? 'Next' : 'Skip'}</button></div>
  <p class="mut sm kbd">1–4 to answer, Enter for next</p>`;
  document.querySelectorAll('.opt').forEach(b => b.onclick = () => qzAnswer(+b.dataset.i));
  $('#qn').onclick = () => { QZ.i++; window.scrollTo(0, 0); drawQuiz(); };
  $('#qx').onclick = e => { e.preventDefault(); QZ = null; cardsView(); };
}
function qzAnswer(i) {
  const it = QZ.items[QZ.i]; if (it.pick !== null) return;
  it.pick = i;
  if (it.opts[i] !== it.c) { S.mark[cardKey(it.c)] = 'unsure'; save(); }
  drawQuiz();
}
function quizDone() {
  const right = QZ.items.filter(it => it.pick !== null && it.opts[it.pick] === it.c);
  const missed = QZ.items.filter(it => !(it.pick !== null && it.opts[it.pick] === it.c));
  const n = QZ.items.length;
  $('#app').innerHTML = `
  <h1>Flashcard quiz: ${right.length}/${n} correct (${Math.round(right.length / n * 100)}%)</h1>
  ${missed.length ? '<p class="mut sm">Missed cards are now marked unsure.</p>' : ''}
  <div class="row"><button class="btn pri" id="qback">Back to flashcards</button>
  ${missed.length ? `<button class="btn" id="qretry">Retry missed (${missed.length})</button>` : ''}<button class="btn" id="qnew">New quiz</button></div>
  ${missed.length ? `<h2>Missed</h2>${missed.map(it => `<div class="miss"><p><b class="${it.c[3].includes('b') ? 'bt' : ''}">${esc(it.c[0])}</b>: ${esc(it.c[1])}</p>${it.pick !== null ? `<p class="sm mut">You picked: ${esc(QZ.askTerm ? it.opts[it.pick][1] : it.opts[it.pick][0])}</p>` : '<p class="sm mut">Skipped</p>'}</div>`).join('')}` : ''}`;
  $('#qback').onclick = () => { QZ = null; cardsView(); };
  $('#qnew').onclick = () => startQuiz(FC.list.slice());
  if (missed.length) $('#qretry').onclick = () => { const keep = S.fc.qn; S.fc.qn = 'all'; startQuiz(missed.map(it => it.c)); S.fc.qn = keep; };
  window.scrollTo(0, 0);
}
document.addEventListener('keydown', e => {
  if (S.view !== 'cards' || e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return;
  if (QZ) {
    const it = QZ.items[QZ.i]; if (!it) return;
    if (/^[1-4]$/.test(e.key) && it.pick === null) qzAnswer(+e.key - 1);
    else if (e.key === 'Enter' && $('#qn')) $('#qn').click();
    return;
  }
  if (e.key === ' ') { e.preventDefault(); FC.flip = !FC.flip; drawCard(); }
  else if (e.key === 'ArrowRight') fcMove(1); else if (e.key === 'ArrowLeft') fcMove(-1);
});

// ---------- cheat sheet ----------
function sheetView() {
  const mods = MODS.filter(m => ORDER.some(t => TOPICS[t].m === m)), mt = m => MODNAME[m].replace(/^Module \d+:?\s*/, '');
  $('#app').innerHTML = `<div class="sgrid">
  <aside id="side" aria-label="Contents">${mods.map(m => `<p class="sidem">Module ${m}</p>` +
    ORDER.filter(t => TOPICS[t].m === m).map(t => `<a href="#s-${t}" data-t="${t}">${esc(TOPICS[t].name)}</a>`).join('')).join('')}
    ${SHEET_X.length ? '<p class="sidem">More</p>' + SHEET_X.map(([id, lab]) => `<a href="#s-x-${id}" data-t="x-${id}">${esc(lab)}</a>`).join('') : ''}</aside>
  <div class="scont">
  <h1>Cheat sheet</h1>
  <p class="mut sm"><b class="bt">Blue</b>: blue terms in the lecture notes. <span class="tbm">textbook</span>: from the textbook only.</p>
  <div class="jump"><select id="jump">${mods.map(m => `<optgroup label="Module ${m}">${ORDER.filter(t => TOPICS[t].m === m).map(t => `<option value="${t}">${TOPICS[t].name}</option>`).join('')}</optgroup>`).join('')}${SHEET_X.length ? `<optgroup label="More">${SHEET_X.map(([id, lab]) => `<option value="x-${id}">${esc(lab)}</option>`).join('')}</optgroup>` : ''}</select></div>
  ${mods.map(m => `<h2 class="mod">Module ${m}${mt(m) ? ': ' + mt(m) : ''}</h2>` +
    ORDER.filter(t => TOPICS[t].m === m).map(t => `<section class="sheet" id="s-${t}"><h3>${TOPICS[t].name}</h3>${sheetHTML(t)}</section>`).join('')).join('')}
  ${SHEET_X.map(([id, , title, html]) => `<section class="sheet" id="s-x-${id}"><h2 class="mod">${esc(title)}</h2>${html}</section>`).join('')}
  </div></div>`;
  const j = $('#jump'), side = $('#side');
  const toSec = t => document.getElementById('s-' + t).scrollIntoView();
  j.onchange = () => toSec(j.value);
  side.querySelectorAll('a').forEach(a => a.onclick = e => { e.preventDefault(); toSec(a.dataset.t); mark(a.dataset.t); });
  side.scrollTop = SIDE_Y;
  function mark(t) {
    j.value = t;
    side.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.t === t));
    const a = side.querySelector('a.on'); if (!a || !side.clientHeight) return;
    // keep the current entry visible inside the sidebar without moving the page
    const top = a.offsetTop - side.offsetTop, bot = top + a.offsetHeight;
    if (top < side.scrollTop + 8) side.scrollTop = top - 8;
    else if (bot > side.scrollTop + side.clientHeight - 8) side.scrollTop = bot - side.clientHeight + 8;
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) mark(en.target.id.slice(2)); }), { rootMargin: '-140px 0px -65% 0px' });
    document.querySelectorAll('section.sheet').forEach(s => io.observe(s));
  }
}

// ---------- boot ----------
document.querySelectorAll('nav button').forEach(b => b.onclick = () => go(b.dataset.v));
const setHH = () => document.documentElement.style.setProperty('--hh', document.querySelector('header').offsetHeight + 'px');
setHH(); window.addEventListener('resize', setHH);
$('#zoom').onclick = () => { $('#zoom').hidden = true; };
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#zoom').hidden) $('#zoom').hidden = true; else if (!$('#peek').hidden) closePeek(); } });
const thm = $('#thm');
const setThm = d => { document.documentElement.dataset.theme = d ? 'dark' : 'light'; thm.setAttribute('aria-checked', d); thm.title = d ? 'Switch to light mode' : 'Switch to dark mode'; };
setThm(document.documentElement.dataset.theme === 'dark');
thm.onclick = () => { const d = document.documentElement.dataset.theme !== 'dark'; setThm(d); try { localStorage.setItem('bmsc3324_theme', d ? 'dark' : 'light'); } catch (e) {} };
// tabs with nothing in them yet stay hidden (Flashcards, Practice, Cheat sheet fill in with the Module 7-8 material)
const HAS = { cards: CARDS.length > 0, practice: BANK.length > 0, sheet: Object.keys(SHEET).length > 0, mock: true, student: true };
document.querySelectorAll('nav button').forEach(b => { b.hidden = !HAS[b.dataset.v]; });
go(HAS[S.view] ? S.view : HAS.cards ? 'cards' : 'student');

</script>
</body>
</html>
