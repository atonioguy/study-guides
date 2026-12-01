// node segs.js m6 L2 [b3 b8 ...]  -> each block's text segments as validate_lec splits them (no blocks = whole lesson)
const fs=require('fs');const [mod,les,...bs]=process.argv.slice(2);
const L=JSON.parse(fs.readFileSync('/home/claude/study-guides/lectures/biochem-exam3/'+mod+'.json','utf8')).lessons[les];
const ent=s=>s.replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
const norm=s=>s.replace(/\s+/g,' ').trim();
const SEG=/<\/?(?:p|li|td|th|h4|h5|summary|figcaption|caption|div|ul|ol|table|tr|details|figure)\b[^>]*>/g;
console.log('##',les,L.t);
for(const b of L.b){const id=b.id.split('-').pop();if(bs.length&&!bs.includes(id))continue;
 const img=[...b.h.matchAll(/<img[^>]*alt="([^"]*)"/g)].map(m=>'[IMG '+m[1]+']');
 console.log('--',id,img.join(' '));for(const s of b.h.split(SEG).map(x=>norm(ent(x.replace(/<[^>]+>/g,'')))).filter(Boolean))console.log('  |',s);}
