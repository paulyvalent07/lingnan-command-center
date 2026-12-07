/* Last-minute final exam revision: only the 3-4 chapters that come back every year.
   Each chapter: one-page sheet, short quiz, blank pages (with the full lesson part under what you missed). */
const LMS={course:null,open:{},quiz:null};
const lmT=()=>{if(!S.lm)S.lm={q:{}};S.lm.q=S.lm.q||{};return S.lm};
const lmMerge=(a,b)=>{const q=Object.assign({},a&&a.q);Object.entries((b&&b.q)||{}).forEach(([k,v])=>{const y=q[k];if(!y||(v.ts||0)>=(y.ts||0))q[k]=v});return {q}};
const lmHas=()=>typeof LM!=='undefined';
function lmCourses(){if(!lmHas())return [];const now=Date.now();
 return COURSES.filter(c=>LM[c.id]).sort((a,b)=>{const x=new Date(LM[a.id].date)-now,y=new Date(LM[b.id].date)-now;return (x<0)-(y<0)||x-y})}
function lmCur(){const cs=lmCourses();if(!cs.length)return null;if(!LMS.course||!LM[LMS.course])LMS.course=cs[0].id;return LMS.course}
function lmTileSub(){const cs=lmCourses();if(!cs.length)return 'Core chapters only';const now=Date.now(),n=cs.find(c=>new Date(LM[c.id].date)>now);return n?n.short+' exam in '+countdown(LM[n.id].date):'Final exams done'}
const lmCh=(key)=>{const [c,n]=key.split(':');return {key,c,n:+n,d:(typeof FLASH!=='undefined'&&FLASH[key])||null}};
const lmShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function lmQs(key){return (typeof LMQ!=='undefined'&&LMQ[key])||[]}
/* ----- main screen ----- */
function lmCard(item,rank,open){
 const ch=lmCh(item.k),col=C(ch.c).color,T=ch.d?(ch.d.t||flTitle(ch.c,ch.n)):flTitle(ch.c,ch.n),nq=lmQs(item.k).length,st=lmT().q[item.k];
 const head=`<button class="flh" data-act="lmopen" data-k="${item.k}"><span class="flb" style="background:${col}">${rank}</span><span class="flt"><b>${esc(T)}</b><span>${esc(item.why)}</span></span>${ic(open?'chevd':'chev','chev')}</button>`;
 const ask=item.ask?`<div class="lmask"><b>How the exam asks it</b>${esc(item.ask.w)}</div><details class="flrel lmans" open><summary>Model answer · what to write</summary><ol class="lmpts">${item.ask.pts.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details>`:'';
 const row=`<div class="lmrow">${nq?`<button class="btn sm tint" data-act="lmq1" data-k="${item.k}">Quiz · ${nq}${st?' · '+Math.round(st.s*100)+' %':''}</button>`:''}<button class="btn sm tint" data-act="lmbp" data-c="${ch.c}" data-k="${item.k}">Blank page</button><button class="btn sm gray" data-act="open" data-v="lesson" data-p="${item.k}">Full lesson</button></div>`;
 return `<div class="card flc ${open?'open':''}">${head}<div class="lmin">${ask}${row}</div>${open&&ch.d?`<div class="flbd">${flSheet(ch)}</div>`:''}</div>`}
function lmMain(){
 const cid=lmCur();if(!cid)return `<div class="empty"><b>Nothing here yet</b></div>`;
 const L=LM[cid],cs=lmCourses();
 const chips=`<div class="chips" style="margin:0 0 12px;overflow-x:auto">${cs.map(c=>`<button class="chip ${cid===c.id?'on':''}" style="--c:${c.color}" data-act="lmcourse" data-k="${c.id}"><i></i>${c.short}</button>`).join('')}</div>`;
 const left=countdown(L.date);
 const info=`<div class="card"><div class="eyebrow">${left==='passed'?'Exam done':'Exam in '+left}</div><h2 class="lt" style="margin:2px 0 6px;font-size:21px">${esc(L.when)}</h2><p class="mute" style="margin:0 0 6px">${esc(L.fmt)}</p><p style="margin:0;font-weight:500">${esc(L.tip)}</p></div>`;
 const acts=`<div class="lmgo"><button class="btn" data-act="lmbp" data-c="${cid}" data-k="">Blank pages · core chapters</button><button class="btn tint" data-act="lmq" data-c="${cid}">Quiz · core chapters</button></div>`;
 const list=L.core.map((it,i)=>lmCard(it,i+1,!!LMS.open[it.k])).join('');
 const more=(L.more||[]).filter(k=>typeof FLASH!=='undefined'&&FLASH[k]);
 const mm=more.length?`<div class="sh">If you still have time</div><div class="grp">${more.map(k=>{const ch=lmCh(k);return `<button class="cell has-ico" data-act="flgo" data-c="${ch.c}" data-k="${k}"><span class="sq" style="--c:${C(ch.c).color}">${ic('doc')}</span><span class="t"><b>Ch ${ch.n} · ${esc(ch.d.t||flTitle(ch.c,ch.n))}</b><span>Review sheet</span></span>${ic('chev','chev')}</button>`}).join('')}</div>`:'';
 return chips+info+acts+`<div class="sh">The ${L.core.length} chapters to master, in order</div>`+list+mm+`<p class="mute small" style="margin:14px 2px 0">${esc(L.skip||'Everything else: let it go. Missing those points is the price of a safe pass.')}</p>`}
/* ----- quiz ----- */
function lmBuild(keys,per){
 const items=[];
 keys.forEach(k=>{const qs=lmShuf(lmQs(k)).slice(0,per||99);qs.forEach(x=>{
  const opts=lmShuf([x[1]].concat(x[2]).map((t,i)=>({t,ok:i===0})));
  items.push({key:k,q:x[0],opts,why:x[3],pick:null})})});
 return lmShuf(items)}
function lmQuizView(Q){
 const it=Q.items[Q.i],ch=lmCh(it.key),col=C(ch.c).color,L=['A','B','C','D','E'];
 const head=`<div class="wexh" style="margin-bottom:10px"><div><b>${Q.i+1} / ${Q.items.length}</b><span class="mute small"> · ${C(ch.c).short} · Ch ${ch.n}</span></div><button class="btn sm gray" data-act="lmqquit">Stop</button></div>`;
 const q=`<div class="card" style="border-left:5px solid ${col};margin-bottom:12px"><p style="margin:0;font-size:18px;font-weight:600;line-height:1.4">${esc(it.q)}</p></div>`;
 const opts=it.opts.map((o,i)=>{const done=it.pick!==null,cls=done?(o.ok?'ok':(it.pick===i?'bad':'')):'';return `<button class="flp lmo ${cls}" data-act="lmpick" data-i="${i}" ${done?'disabled':''}><span class="flx lmx">${L[i]}</span><span>${esc(o.t)}</span></button>`}).join('');
 const why=it.pick!==null?`<div class="card" style="margin-top:12px"><div class="card-h"><h3>${it.opts[it.pick].ok?'Correct':'Not quite'}</h3></div><p style="margin:0;line-height:1.45">${esc(it.why)}</p></div><div style="margin-top:12px"><button class="btn" data-act="lmqnext" style="width:100%">${Q.i<Q.items.length-1?'Next':'See the result'}</button></div>`:'';
 return `<div class="view">${navbar('Last-minute')}${head}${q}${opts}${why}</div>`}
function lmQuizEnd(Q){
 const n=Q.items.length,ok=Q.items.filter(x=>x.pick!==null&&x.opts[x.pick].ok).length,by={};
 Q.items.forEach(x=>{const b=by[x.key]||(by[x.key]={n:0,ok:0});b.n++;if(x.pick!==null&&x.opts[x.pick].ok)b.ok++});
 const rows=Object.keys(by).map(k=>{const ch=lmCh(k),b=by[k];return `<div class="cell"><span class="t"><b>${esc(ch.d?ch.d.t:k)}</b><span>${C(ch.c).short} · Ch ${ch.n} · ${b.ok} of ${b.n}</span></span><span class="badge ${b.ok/b.n<.6?'red':''}">${Math.round(b.ok/b.n*100)} %</span></div>`}).join('');
 const wrong=Q.items.filter(x=>x.pick===null||!x.opts[x.pick].ok).length;
 return `<div class="view">${navbar('Last-minute')}<div class="done-card" style="padding:22px 16px"><div class="tick">${ic('check')}</div><h1 class="lt" style="margin:0;font-size:26px">${ok} / ${n}</h1><p class="mute" style="margin:6px 0 0">${wrong?wrong+' to redo. Read the explanation, then try again.':'Clean run.'}</p></div><div class="grp" style="margin-top:14px">${rows}</div>
 <div style="margin-top:14px;display:flex;gap:8px">${wrong?`<button class="btn" data-act="lmqwrong" style="flex:1">Redo the ${wrong} missed</button>`:''}<button class="btn gray" data-act="lmqend" style="flex:1">Done</button></div></div>`}
function lmQSave(Q){const by={};Q.items.forEach(x=>{const b=by[x.key]||(by[x.key]={n:0,ok:0});b.n++;if(x.pick!==null&&x.opts[x.pick].ok)b.ok++});
 const T=lmT().q;Object.keys(by).forEach(k=>{const s=by[k].ok/by[k].n,o=T[k];T[k]={s,b:Math.max(s,(o&&o.b)||0),n:((o&&o.n)||0)+1,ts:Date.now()}});save()}
/* ----- blank page pool ----- */
function lmPool(cid,key){
 const L=LM[cid],keys=key?[key]:L.core.map(x=>x.k),items=[];
 keys.forEach(k=>{const [c,n]=k.split(':');flPool(c,n).forEach(x=>items.push(x));
  const it=L.core.find(x=>x.k===k);if(it&&it.ask)items.push({id:k+':ask',c,n:+n,kind:'ask',w:it.ask.w,kw:it.ask.kw,pts:it.ask.pts,ctx:'Past exam question'})});
 return items}
function vLm(){
 const R=FLS.run;if(R&&R.lm)return R.done?flEnd(R):flRun(R);
 if(LMS.quiz)return LMS.quiz.done?lmQuizEnd(LMS.quiz):lmQuizView(LMS.quiz);
 return `<div class="view">${navbar('Hub')}${title('Final exam rush','Only what comes back every year')}${lmMain()}</div>`}
Object.assign(A,{
 lmgo(el){LMS.course=el.dataset.c||LMS.course;LMS.quiz=null;FLS.run=null;hist.push([view,param]);view='lm';render();window.scrollTo(0,0)},
 lmcourse(el){LMS.course=el.dataset.k;render()},
 lmopen(el){const k=el.dataset.k;LMS.open[k]=!LMS.open[k];render()},
 lmbp(el){const cid=el.dataset.c,key=el.dataset.k||'',pool=lmPool(cid,key);if(!pool.length)return;
  FLS.tab='bp';FLS.run={items:flPick(pool,key?8:10),i:0,done:false,t0:Date.now(),lm:{c:cid,k:key}};render();window.scrollTo(0,0)},
 lmq(el){const cid=el.dataset.c,keys=LM[cid].core.map(x=>x.k).filter(k=>lmQs(k).length),items=lmBuild(keys,3);if(!items.length)return;LMS.quiz={items,i:0,done:false};render();window.scrollTo(0,0)},
 lmq1(el){const items=lmBuild([el.dataset.k]);if(!items.length)return;LMS.quiz={items,i:0,done:false};render();window.scrollTo(0,0)},
 lmpick(el){const Q=LMS.quiz,it=Q.items[Q.i];if(it.pick!==null)return;it.pick=+el.dataset.i;const y=window.scrollY;render();window.scrollTo(0,y)},
 lmqnext(){const Q=LMS.quiz;if(Q.i<Q.items.length-1){Q.i++}else{Q.done=true;lmQSave(Q)}render();window.scrollTo(0,0)},
 lmqquit(){const Q=LMS.quiz;Q.items=Q.items.slice(0,Q.i+(Q.items[Q.i].pick!==null?1:0)).filter(x=>x.pick!==null);if(Q.items.length){Q.done=true;lmQSave(Q)}else LMS.quiz=null;render();window.scrollTo(0,0)},
 lmqwrong(){const Q=LMS.quiz,items=Q.items.filter(x=>x.pick===null||!x.opts[x.pick].ok).map(x=>({key:x.key,q:x.q,opts:lmShuf(x.opts),why:x.why,pick:null}));LMS.quiz={items,i:0,done:false};render();window.scrollTo(0,0)},
 lmqend(){LMS.quiz=null;render();window.scrollTo(0,0)}
});
VMAP.lm=vLm;
