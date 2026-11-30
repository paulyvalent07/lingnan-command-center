/* Daily English spellchecker: red wavy underline only on real English mistakes (US or UK spelling), tap a word for fixes.
   Independent of the browser dictionary. Modes (Settings): daily (default) | browser | off. */
(function(){
 if(typeof Worker==='undefined')return;
 const mode=()=>{try{const v=localStorage.getItem('lu-spell');return v==='off'||v==='browser'?v:'daily'}catch(e){return 'daily'}};
 const EXTRA=new Set('lingnan kowloon shatin mekong hofstede fifo lifo lcnrv ppp fdi ipo ielts pwa cupge essec escp deadweight tradeoff tradeoffs ok okay vs eg ie etc covid pdf app apps email emails online offline login website startup startups cashflow spillover spillovers outsourcing offshoring microeconomics macroeconomics wechat tiktok instagram linkedin whatsapp youtube google amazon apple tesla'.split(' '));
 const userDict=()=>{try{return new Set(JSON.parse(localStorage.getItem('lu-spell-dict')||'[]'))}catch(e){return new Set()}};
 const addWord=w=>{try{const s=userDict();s.add(w.toLowerCase());localStorage.setItem('lu-spell-dict',JSON.stringify([...s]))}catch(e){}};
 let W=null,W2=null,seq=0;const waits={};
 function mk(){let w;try{w=new Worker('spell/worker.js')}catch(e){return false}
  w.onmessage=e=>{const m=e.data,f=waits[m.id];if(m.op==='error'){console.warn('spell',m.err);return}if(f){delete waits[m.id];f(m)}};w.onerror=()=>{};return w}
 function worker(){if(W===null||W===undefined)W=mk();return W}
 function worker2(){if(W2===null||W2===undefined)W2=mk();return W2}   // suggestions run in their own worker: a slow suggestion never delays underlining
 const ask=(msg,cb)=>{const w=msg.op==='suggest'?worker2():worker();if(!w)return;const id=++seq;waits[id]=cb;w.postMessage(Object.assign({id},msg))};
 const cache=new Map(); // token -> true (misspelled) / false
 const pending=new Set();let flushT=0;
 const TOK=/[\p{L}]+(?:['’][\p{L}]+)*/gu;
 function tokens(text){
  const skip=[];for(const m of text.matchAll(/(?:https?:\/\/|www\.)\S+|\S+@\S+\.\S+/g))skip.push([m.index,m.index+m[0].length]);
  const out=[];
  for(const m of text.matchAll(TOK)){const w=m[0],s=m.index,e=s+w.length;
   if(w.length<2)continue;
   if(skip.some(r=>s>=r[0]&&s<r[1]))continue;
   const pc=text[s-1]||'',nc=text[e]||'';
   if(/[\d@#_]/.test(pc)||/[\d_]/.test(nc))continue;
   if(w===w.toUpperCase())continue;                       // acronyms
   if(/[A-Z]/.test(w.slice(1)))continue;                   // camelCase, iPhone
   if(/^[A-Z]/.test(w)){const before=text.slice(0,s).replace(/[\s"'“‘(\[*_-]+$/,'');
    if(before&&!/[.!?:]$/.test(before))continue}            // proper noun mid-sentence
   out.push({w,s,e});}
  return out}
 const isBad=w=>{const k=w.toLowerCase().replace(/’/g,"'");if(EXTRA.has(k)||userDict().has(k))return false;return cache.get(w)===true};
 function queue(ws){let n=0;for(const w of ws)if(!cache.has(w)&&!pending.has(w)){pending.add(w);n++}if(n&&!flushT)flushT=setTimeout(flush,60)}
 function flush(){flushT=0;const words=[...pending];pending.clear();if(!words.length)return;
  ask({op:'check',words},m=>{for(const [w,b] of m.res)cache.set(w,!!b);all.forEach(paint)})}
 // ---- overlay per textarea
 const all=new Set();
 const STY=['fontFamily','fontSize','fontWeight','fontStyle','lineHeight','letterSpacing','wordSpacing','textTransform','textIndent','textAlign','direction','tabSize','wordBreak','overflowWrap'];
 function attach(t){
  if(t._sp)return;const box=document.createElement('div');box.className='spm';box.setAttribute('aria-hidden','true');
  const inner=document.createElement('div');box.appendChild(inner);t.parentNode.insertBefore(box,t);
  const st={t,box,inner};t._sp=st;all.add(st);
  new ResizeObserver(()=>sync(st)).observe(t);
  t.addEventListener('input',()=>{paint(st);hideChips();later(st)});
  t.addEventListener('scroll',()=>{inner.style.transform='translateY('+(-t.scrollTop)+'px)'});
  ['keyup','click','focus'].forEach(ev=>t.addEventListener(ev,()=>{paint(st);chips(st)}));
  t.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==t)hideChips()},180));
  sync(st);paint(st)}
 let tm=0;function later(st){clearTimeout(tm);tm=setTimeout(()=>{paint(st);chips(st)},350)}
 function sync(st){const {t,box,inner}=st;if(!t.isConnected){box.remove();all.delete(st);return}
  const c=getComputedStyle(t);for(const k of STY)box.style[k]=c[k];
  const bl=parseFloat(c.borderLeftWidth)||0,br=parseFloat(c.borderRightWidth)||0,bt=parseFloat(c.borderTopWidth)||0,bb=parseFloat(c.borderBottomWidth)||0;
  const sb=Math.max(0,t.offsetWidth-t.clientWidth-bl-br);
  box.style.cssText+=`;left:${t.offsetLeft}px;top:${t.offsetTop}px;width:${t.offsetWidth}px;height:${t.offsetHeight}px;box-sizing:border-box;`+
   `border:solid transparent;border-width:${bt}px ${br}px ${bb}px ${bl}px;padding:${c.paddingTop} ${parseFloat(c.paddingRight)+sb}px ${c.paddingBottom} ${c.paddingLeft}`;
  inner.style.transform='translateY('+(-t.scrollTop)+'px)';paint(st)}
 function paint(st){const {t,inner}=st;if(!t.isConnected)return;if(mode()!=='daily'){inner.textContent='';return}
  const v=t.value,caret=(document.activeElement===t&&t.selectionStart===t.selectionEnd)?t.selectionStart:-1;
  const toks=tokens(v);queue(toks.map(x=>x.w));const bad=toks.filter(x=>isBad(x.w)&&caret!==x.e);   // word still being typed is not underlined
  inner.textContent='';let p=0;
  for(const x of bad){if(x.s>p)inner.appendChild(document.createTextNode(v.slice(p,x.s)));const u=document.createElement('u');u.textContent=v.slice(x.s,x.e);inner.appendChild(u);p=x.e}
  inner.appendChild(document.createTextNode(v.slice(p)+'​'))}
 // ---- suggestion chips
 let bar=null,cur=null;
 function hideChips(){if(bar)bar.style.display='none';cur=null}
 function chips(st){if(mode()!=='daily')return hideChips();const t=st.t;if(document.activeElement!==t)return hideChips();
  const pos=t.selectionStart;if(pos!==t.selectionEnd)return hideChips();
  const x=tokens(t.value).find(k=>isBad(k.w)&&pos>=k.s&&pos<=k.e&&!(pos===k.e&&k.e===t.value.length));
  if(!x)return hideChips();
  cur={st,x};
  ask({op:'suggest',word:x.w,fr:isFr(t.value,x)},m=>{if(!cur||cur.x!==x)return;show(st,x,m.res)})}
 const FRW=new Set('le la les des une un est et pour dans que qui ne pas avec sur au aux du ce cette ces sont nous vous il elle ils elles je tu on mais ou donc car par plus comme aussi très être avoir fait peut entre sans sous chez leur leurs son sa ses mon ma mes ton ta tes notre votre'.split(' '));
 const ENW=new Set('the of and to in is that for with on are this was as it by be an at from or have has not but they their we you he she his her its our which will would can could there been were than then them these those into more also very'.split(' '));
 function isFr(v,x){if(/[àâçéèêëîïôûùüÿœ]/i.test(x.w))return true;const a=Math.max(0,x.s-120),ctx=v.slice(a,x.e+120).toLowerCase().match(/[\p{L}]+/gu)||[];let f=0,e=0;ctx.forEach(w=>{if(FRW.has(w))f++;if(ENW.has(w))e++});return f>e}
 function fit(w,s){return /^[A-Z]/.test(w)?s[0].toUpperCase()+s.slice(1):s}
 function show(st,x,sugs){
  if(!bar){bar=document.createElement('div');bar.className='spbar';document.body.appendChild(bar);
   bar.addEventListener('mousedown',e=>e.preventDefault());bar.addEventListener('touchstart',e=>{},{passive:true})}
  bar.textContent='';const t=st.t;
  for(const s of sugs.slice(0,4)){const b=document.createElement('button');b.type='button';b.textContent=fit(x.w,s);
   b.onclick=()=>{t.focus();t.setRangeText(fit(x.w,s),x.s,x.e,'end');t.dispatchEvent(new Event('input',{bubbles:true}));hideChips()};bar.appendChild(b)}
  const a=document.createElement('button');a.type='button';a.className='add';a.textContent='Add to dictionary';
  a.onclick=()=>{addWord(x.w);all.forEach(paint);hideChips();t.focus()};bar.appendChild(a);
  bar.style.display='flex';
  const r=t.getBoundingClientRect(),vh=(window.visualViewport?visualViewport.height:innerHeight),bh=bar.offsetHeight;
  let top=r.bottom+6;if(top+bh>vh-6)top=Math.max(6,r.top-bh-6);
  bar.style.top=Math.min(top,vh-bh-6)+'px';bar.style.left=Math.max(8,Math.min(r.left,innerWidth-bar.offsetWidth-8))+'px'}
 // ---- wiring
 document.addEventListener('focusin',e=>{const t=e.target;if(!t||!t.tagName)return;
  if(mode()==='daily'){
   if(t.tagName==='TEXTAREA'||(t.tagName==='INPUT'&&(!t.type||/^(text|search)$/.test(t.type)))){t.setAttribute('spellcheck','false');t.setAttribute('autocorrect','off')}
   if(t.tagName==='TEXTAREA')attach(t)}},true);
 window.dailySpell={refresh(){all.forEach(st=>{sync(st)});hideChips()},warm(){worker()}};
 setTimeout(()=>worker(),1500);
})();
