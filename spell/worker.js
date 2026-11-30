/* Daily spellcheck worker: English (US + UK) via Typo.js + Hunspell dictionaries */
importScripts('typo.js');
let us=null,gb=null,ready=null;
function load(){if(ready)return ready;
 const g=n=>fetch(n).then(r=>r.text());
 ready=Promise.all([g('us.aff'),g('us.dic'),g('gb.aff'),g('gb.dic')]).then(a=>{us=new Typo('en_US',a[0],a[1]);gb=new Typo('en_GB',a[2],a[3]);});
 return ready}
const ok=w=>{w=w.replace(/’/g,"'");return us.check(w)||gb.check(w)};
onmessage=async e=>{const m=e.data;try{await load();
 if(m.op==='check'){postMessage({id:m.id,op:'check',res:m.words.map(w=>[w,ok(w)?0:1])})}
 else if(m.op==='suggest'){const w=m.word.replace(/’/g,"'");const seen=new Set(),out=[];
  for(const s of [...us.suggest(w,5),...gb.suggest(w,5)]){const k=s.toLowerCase();if(!seen.has(k)&&k!==w.toLowerCase()){seen.add(k);out.push(s)}if(out.length>=5)break}
  postMessage({id:m.id,op:'suggest',word:m.word,res:out})}
}catch(err){postMessage({id:m.id,op:'error',err:String(err)})}};
