/* Daily spellcheck worker: English (US + UK) and French via Typo.js + Hunspell dictionaries.
   A word is correct if ANY of the three dictionaries accepts it, so mixed English/French notes are not underlined. */
importScripts('typo.js');
let us=null,gb=null,fr=null,ready=null;
function load(){if(ready)return ready;
 const g=n=>fetch(n).then(r=>r.text());
 ready=Promise.all([g('us.aff'),g('us.dic'),g('gb.aff'),g('gb.dic'),g('fr.aff'),g('fr.dic')]).then(a=>{us=new Typo('en_US',a[0],a[1]);gb=new Typo('en_GB',a[2],a[3]);fr=new Typo('fr',a[4],a[5]);});
 return ready}
const any=w=>us.check(w)||gb.check(w)||fr.check(w);
const ok=w=>{w=w.replace(/’/g,"'");if(any(w))return true;
 if(w.includes("'")){const p=w.split("'").filter(x=>x.length>1);return p.length>0&&p.every(x=>any(x))}  // l'ordinateur, d'accord, qu'il
 return false};
onmessage=async e=>{const m=e.data;try{await load();
 if(m.op==='check'){postMessage({id:m.id,op:'check',res:m.words.map(w=>[w,ok(w)?0:1])})}
 else if(m.op==='suggest'){const w=m.word.replace(/’/g,"'");const seen=new Set(),out=[];
  const src=m.fr?[...fr.suggest(w,5)]:[...us.suggest(w,5),...gb.suggest(w,5)];
  for(const s of src){const k=s.toLowerCase();if(!seen.has(k)&&k!==w.toLowerCase()){seen.add(k);out.push(s)}if(out.length>=5)break}
  postMessage({id:m.id,op:'suggest',word:m.word,res:out})}
}catch(err){postMessage({id:m.id,op:'error',err:String(err)})}};
