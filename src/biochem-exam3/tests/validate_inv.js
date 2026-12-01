// Checks the lecture inventory and, once m6.js / m7.js exist, that the questions cover it.
// Run: node tests/validate_inv.js  (from src/biochem-exam3)
// Inventory: block refs exist; nolec items (and only those) have no block; check items (prompt unless supplied,
//   options, answer, filled words) and main sentences are in their lecture block word for word.
// Questions (in a module whose question file exists): kind is one of KINDS, tags are from TAGS, inv items exist,
//   every core item has a question, every check and main item is listed in some q.k of a question tagged chk/main,
//   a multiple-choice or true/false check has a question with its prompt, options and answer, chk/main questions sit
//   on the check's block, a main question highlights part of the main sentence, every link item has a question
//   tagged link, every item with alt has a question in its lesson that uses one of the names, alt questions use
//   one, ord questions are fixed:true. Kind shares must sit within 5 points of KINDS once the bank is complete.
// Drills: as in Exam 2 (lo in module, les lessons of the module, one guide card, every {t:...} carries known inv).
const fs=require('fs'),path=require('path');
const here=path.join(__dirname,'..');
const INV=require(path.join(here,'inventory.js'));
const KINDS=INV.KINDS,TAGS=INV.TAGS,MODIDS=['m6','m7'];
let bad=0;const fail=(...a)=>{console.log(...a);bad++;};
// text helpers: entities decoded until stable (some lecture text is double-encoded), whitespace collapsed
const ent1=s=>s.replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#0*39;/g,"'").replace(/&amp;/g,'&');
const ent=s=>{let t;do{t=s;s=ent1(s);}while(s!==t);return s;};
const norm=s=>String(s).replace(/\s+/g,' ').trim();
const flat=h=>norm(ent(h.replace(/<\/?(?:b|i|em|strong|span|u|sub|sup|a)\b[^>]*>/g,'').replace(/<[^>]+>/g,' ')));
// one-segment rule, same as validate_lec / the page (single-pass entities)
const SEG=/<\/?(?:p|li|td|th|h4|h5|summary|figcaption|caption|div|ul|ol|table|tr|details|figure)\b[^>]*>/g;
const segs=h=>h.split(SEG).map(x=>norm(ent1(x.replace(/<[^>]+>/g,'')))).filter(Boolean);
const blocks={};
for(const m of MODIDS){const L=JSON.parse(fs.readFileSync(path.join(here,'..','..','lectures','biochem-exam3',m+'.json'),'utf8')).lessons;
  for(const k in L)for(const b of L[k].b)blocks[b.id]={h:b.h,flat:flat(b.h),segs:segs(b.h)};}
const blockId=(L,part)=>{const m=part.match(/^(?:(L\d)\s+)?(b\d+)$/);return m?L.mod+(m[1]||L.lec)+'-'+m[2]:null;};

// ---------------- inventory ----------------
const items={},checks={},mains={},seen=new Set();
for(const L of INV){
  if(seen.has(L.id))fail('duplicate lesson',L.id);seen.add(L.id);
  if(!L.a||!L.h||!L.lo)fail('lesson missing a/h/lo',L.id);
  if(!MODIDS.includes(L.mod))fail('bad mod',L.id,L.mod);
  for(const [cid,t,b,n,o={}] of L.core){
    const id=L.id+'.'+cid;if(items[id])fail('duplicate item',id);
    for(const k in o)if(!['alt','link','nolec'].includes(k))fail('unknown item option',id,k);
    items[id]={L,t,n,o,q:0};
    if(o.nolec){if(b)fail('nolec item has a block ref',id);continue;}
    if(!b)fail('item has no block ref (nolec not set)',id);
    let lec=L.lec;
    for(const part of b.split(/[;,]/).map(s=>s.trim()).filter(Boolean)){
      const m=part.match(/^(?:(L\d)\s+)?(b\d+)$/);if(!m){fail('bad block ref',id,part);continue;}
      if(m[1])lec=m[1];
      if(!blocks[L.mod+lec+'-'+m[2]])fail('no such lecture block',id,L.mod+lec+'-'+m[2]);
    }
    if(o.alt&&(!Array.isArray(o.alt)||!o.alt.length))fail('alt must be a non-empty list',id);
    if('link' in o&&!o.link)fail('empty link',id);
  }
  for(const c of L.chk||[]){
    const [kid,b,prompt,opts,ans,o={}]=c,id=L.id+'.'+kid;
    if(!/^k\d+$/.test(kid))fail('check id must be kN',id);
    if(checks[id])fail('duplicate check',id);
    const type=Array.isArray(opts)?'mc':typeof ans==='boolean'?'tf':'fill';
    checks[id]={L,b,prompt,opts,ans,o,type,qs:[]};
    const B=blocks[blockId(L,b)];if(!B){fail('check block missing',id,b);continue;}
    const has=s=>B.flat.includes(norm(s));
    if(!o.sup&&!has(prompt))fail('check prompt not in block',id,JSON.stringify(prompt));
    if(type==='mc'){for(const x of opts)if(!has(x))fail('check option not in block',id,JSON.stringify(x));
      if(!opts.includes(ans))fail('check answer not among its options',id);}
    else if(type==='fill'){if(!Array.isArray(ans)||!ans.length)fail('fill check needs its filled words',id);
      else for(const w of ans)if(!norm(prompt).includes(norm(w)))fail('filled word not in the completed sentence',id,JSON.stringify(w));}
  }
  for(const [mid,b,s] of L.main||[]){
    const id=L.id+'.'+mid;if(!/^m\d+$/.test(mid))fail('main id must be mN',id);
    if(mains[id])fail('duplicate main',id);mains[id]={L,b,s,qs:[]};
    const B=blocks[blockId(L,b)];if(!B){fail('main block missing',id,b);continue;}
    if(!B.segs.some(x=>x.includes(norm(s))))fail('main sentence not inside one text element of its block',id,JSON.stringify(s));
  }
}

// ---------------- questions ----------------
global.MODS=[];global.FIGS={};const have={};
for(const m of MODIDS){const f=path.join(here,m+'.js');if(fs.existsSync(f)){eval(fs.readFileSync(f,'utf8'));have[m]=1;}}
const kinds=Object.fromEntries(Object.keys(KINDS).map(k=>[k,0]));const tagc=Object.fromEntries(TAGS.map(t=>[t,0]));
let nq=0,ntf=0,ntff=0;
const qtext=q=>[q.stem].concat(q.opts||[]).join(' ‖ ');
const altRe=a=>new RegExp('(^|[^A-Za-z0-9])'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=$|[^A-Za-z0-9])',a===a.toUpperCase()?'':'i');
const usesAlt=(q,alts)=>alts.some(a=>altRe(a).test(qtext(q)));
const byLesson={};
for(const M of MODS)for(const q of M.questions||[]){nq++;
  if(q.type==='tf'){ntf++;if(q.ans===false)ntff++;}
  if(q.kind in kinds)kinds[q.kind]++;else fail('question kind not one of',Object.keys(KINDS).join('|'),q.id,q.kind);
  const t=q.t||[];for(const x of t){if(x in tagc)tagc[x]++;else fail('unknown tag',q.id,x);}
  if(!q.inv||!q.inv.length){if(q.tag!=='beyond')fail('question has no inventory item',q.id);}
  for(const id of q.inv||[]){const it=items[id];if(!it){fail('unknown item',q.id,id);continue;}it.q++;
    (byLesson[it.L.id]=byLesson[it.L.id]||new Set()).add(q);}
  if(q.ref)(byLesson[q.ref]=byLesson[q.ref]||new Set()).add(q);
  const k=q.k||[];
  for(const id of k){
    if(checks[id]){checks[id].qs.push(q);if(!t.includes('chk'))fail('lists a check but has no chk tag',q.id,id);
      if(q.lec&&q.lec.b!==blockId(checks[id].L,checks[id].b))fail('chk question not on its check block',q.id,id,q.lec.b);}
    else if(mains[id]){const mn=mains[id];mn.qs.push(q);if(!t.includes('main'))fail('lists a main sentence but has no main tag',q.id,id);
      if(!q.lec)fail('main question has no lec',q.id);
      else{if(q.lec.b!==blockId(mn.L,mn.b))fail('main question not on its main block',q.id,id,q.lec.b);
        if(![].concat(q.lec.hl).some(h=>norm(mn.s).includes(norm(h))))fail('main question highlight is not from the main sentence',q.id,id);}}
    else fail('unknown check/main id',q.id,id);
  }
  if(t.includes('chk')&&!k.some(id=>checks[id]))fail('chk tag but no check in k',q.id);
  if(t.includes('main')&&!k.some(id=>mains[id]))fail('main tag but no main sentence in k',q.id);
  if(t.includes('link')&&!(q.inv||[]).some(id=>items[id]&&items[id].o.link))fail('link tag but no linked item in inv',q.id);
  if(t.includes('alt')){const alts=(q.inv||[]).flatMap(id=>(items[id]&&items[id].o.alt)||[]);
    if(!alts.length||!usesAlt(q,alts))fail('alt tag but the question uses none of its items\' other names',q.id);}
  if(t.includes('ord')&&!q.fixed)fail('ord question needs fixed:true',q.id);
}
// a multiple-choice / true-false check needs one question with its own wording
const same=(a,b)=>a.length===b.length&&a.map(norm).sort().join('‖')===b.map(norm).sort().join('‖');
for(const id in checks){const c=checks[id];if(!have[c.L.mod])continue;
  if(!c.qs.length){fail('check has no question',id);continue;}
  if(c.type==='mc'&&!c.qs.some(q=>q.type==='mc'&&q.opts&&same(q.opts,c.opts)&&norm(q.opts[q.ans])===norm(c.ans)&&norm(q.stem).includes(norm(c.prompt))))
    fail('no question uses this check\'s prompt, options and answer',id);
  if(c.type==='tf'&&!c.qs.some(q=>q.type==='tf'&&q.ans===c.ans&&norm(q.stem).includes(norm(c.prompt))))
    fail('no true/false question uses this check\'s statement and answer',id);
}
for(const id in mains)if(have[mains[id].L.mod]&&!mains[id].qs.length)fail('main sentence has no question',id);
for(const id in items){const it=items[id];if(!have[it.L.mod])continue;
  if(it.o.link&&![...(byLesson[it.L.id]||[])].some(q=>(q.t||[]).includes('link')&&(q.inv||[]).includes(id)))fail('link item has no link question',id);
  if(it.o.alt&&![...(byLesson[it.L.id]||[])].some(q=>usesAlt(q,it.o.alt)))fail('no question in the lesson uses an other name of',id,JSON.stringify(it.o.alt));
}

// ---------------- drills ----------------
let nd=0;
for(const M of MODS)for(const d of M.drills||[]){nd++;
  if(!(M.los||[]).some(l=>l.id===d.lo))fail('drill lo not in module',d.id,d.lo);
  if(!d.les||!d.les.length)fail('drill has no les',d.id);
  for(const id of d.les||[]){const L=INV.find(x=>x.id===id);if(!L||L.mod!==M.id)fail('drill les not a lesson of',M.id,d.id,id);}
  const cards=Object.values(M.guide||{}).flat().filter(b=>b.drill===d.id).length;if(cards!==1)fail('drill card in guide',cards,'times',d.id);
  const walk=o=>{if(Array.isArray(o))return o.forEach(walk);if(!o||typeof o!=='object')return;
    if(typeof o.t==='string'){const ids=[].concat(o.inv||[]);if(!ids.length)fail('drill text has no inv',d.id,JSON.stringify(o.t));
      for(const id of ids)if(!items[id])fail('drill unknown item',d.id,id);}
    for(const k in o)if(k!=='inv')walk(o[k]);};
  walk(d);
}

// ---------------- report ----------------
const per={};let core=0,target=0,side=0,missing=0;
for(const L of INV){side+=L.side.length;const k=L.mod+' '+L.lec;
  per[k]=per[k]||{lessons:0,core:0,target:0,chk:0,main:0,q:0};per[k].lessons++;per[k].chk+=(L.chk||[]).length;per[k].main+=(L.main||[]).length;
  for(const [cid,,,n] of L.core){const it=items[L.id+'.'+cid];core++;target+=n;per[k].core++;per[k].target+=n;per[k].q+=it.q;
    if(have[L.mod]&&it.q===0){fail('core item has no question',L.id+'.'+cid);missing++;}
    else if(have[L.mod]&&it.q<n)console.log('  thin:',L.id+'.'+cid,it.q+'/'+n);}}
console.table(per);
const ct=t=>Object.values(checks).filter(c=>c.type===t).length;
const opt=k=>Object.values(items).filter(i=>i.o[k]).length;
console.log(INV.length,'lessons,',core,'core items,',side,'side items, question target',target);
console.log(Object.keys(checks).length,'checks ('+ct('mc')+' multiple choice, '+ct('tf')+' true/false, '+ct('fill')+' fill-in/drag),',
  Object.keys(mains).length,'main sentences,',opt('alt'),'items with other names,',opt('link'),'links,',opt('nolec'),'without a lecture block');
console.log(nd,'drills | written',nq,JSON.stringify(kinds),'tags',JSON.stringify(tagc),'| T/F',ntf,'('+ntff+' false)');
// kind shares: enforced once every module file exists and nothing is missing
const complete=MODIDS.every(m=>have[m])&&missing===0&&Object.values(checks).every(c=>c.qs.length)&&Object.values(mains).every(m=>m.qs.length);
if(nq){const sh=Object.keys(KINDS).map(k=>{const p=100*kinds[k]/nq,d=p-KINDS[k];return [k,p,d];});
  console.log('kind shares:',sh.map(([k,p,d])=>k+' '+p.toFixed(1)+'% (plan '+KINDS[k]+', '+(d>=0?'+':'')+d.toFixed(1)+')').join(', '),complete?'':'[not enforced until the bank is complete]');
  if(complete)for(const [k,,d] of sh)if(Math.abs(d)>5)fail('kind share off plan by more than 5 points',k,d.toFixed(1));}
console.log(bad,'problems');process.exit(bad?1:0);
