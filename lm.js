/* Last-minute final exam revision: only the 3-4 chapters that come back every year.
   Each chapter: one-page sheet, short quiz, blank pages (with the full lesson part under what you missed). */
const LMS={course:null,open:{},quiz:null};
const lmT=()=>{if(!S.lm)S.lm={q:{}};S.lm.q=S.lm.q||{};return S.lm};
const lmMerge=(a,b)=>{const q=Object.assign({},a&&a.q);Object.entries((b&&b.q)||{}).forEach(([k,v])=>{const y=q[k];if(!y||(v.ts||0)>=(y.ts||0))q[k]=v});const hid=Object.assign({},a&&a.hid);Object.entries((b&&b.hid)||{}).forEach(([k,v])=>{const y=hid[k];if(!y||(v.ts||0)>=(y.ts||0))hid[k]=v});return {q,hid}};
const lmHas=()=>typeof LM!=='undefined';
const lt=(en,fr)=>LMS.fr?fr:en;
function lmD(cid){const L=LM[cid];if(!LMS.fr||typeof LMFR==='undefined'||!LMFR[cid])return L;const F=LMFR[cid];
 return Object.assign({},L,{when:F.when||L.when,fmt:F.fmt||L.fmt,tip:F.tip||L.tip,skip:F.skip||L.skip,core:L.core.map(it=>{const f=(F.core||[]).find(x=>x.k===it.k);return f?Object.assign({},it,{why:f.why,ask:Object.assign({},it.ask,f.ask)}):it})})}
/* Exam-scope trim: LMEXC[key]={h:[heading regexes to drop],b:[block regexes to drop],r:[table row regexes],s:[[regex,repl]],k:[sheet keyword regexes to drop],p:[sheet point regexes],f:[formula lines],ffr:[..],add:[..],addfr:[..]} */
const lmX=k=>typeof LMEXC!=='undefined'&&LMEXC[k];
function lmTrim(key,bl){const X=lmX(key);if(!X||!bl)return bl;const out=[];let skip=0;
 bl.forEach(b=>{if(b.t==='h'){const lv=b.l||2;if(skip&&lv<=skip)skip=0;if(!skip&&(X.h||[]).some(r=>r.test(String(b.x).replace(/\*\*/g,''))))skip=lv}
  if(skip)return;const tx=b.t==='table'?JSON.stringify(b.rows):String(b.x||'');if((X.b||[]).some(r=>r.test(tx)))return;
  if(b.t==='table'&&X.r){const rows=b.rows.filter((r,i)=>i===0||!X.r.some(q=>q.test(String(r[0]))));if(rows.length!==b.rows.length)b=Object.assign({},b,{rows})}
  if(b.x&&X.s){let x=b.x;X.s.forEach(q=>{x=x.replace(q[0],q[1])});if(x!==b.x)b=Object.assign({},b,{x})}
  out.push(b)});return out}
function lmSheet(key){const d=(LMS.fr&&typeof FLASHFR!=='undefined'&&FLASHFR[key])||(typeof FLASH!=='undefined'&&FLASH[key])||null,X=lmX(key);if(!d||!X)return d;
 const k=(d.k||[]).filter(e=>!(X.k||[]).some(r=>r.test(e[0]))).map(e=>X.p?[e[0],e[1].filter(q=>!X.p.some(r=>r.test(q)))].concat(e.slice(2)):e);
 const o=Object.assign({},d,{k:((LMS.fr?X.topfr:X.top)||[]).concat(k,(LMS.fr?X.addfr:X.add)||[])});const f=LMS.fr&&X.ffr?X.ffr:X.f;if(f)o.f=f;if(X.t)o.t=LMS.fr&&X.tfr?X.tfr:X.t;return o}
function lmLesson(k){if(LMS.fr)return(typeof LESSFR!=='undefined'&&LESSFR[k])?lmTrim(k,LESSFR[k]):null;
 if(!lmX(k))return null;const [c,n]=k.split(':'),d=typeof courseDoc==='function'?courseDoc(c):null,L=d&&d.lessons&&d.lessons[n];return L&&L.notes?lmTrim(k,L.notes):null}
const lmSheetD=ch=>lmSheet(ch.key);
function lmCourses(){if(!lmHas())return [];const now=Date.now();
 return COURSES.filter(c=>LM[c.id]).sort((a,b)=>{const x=new Date(LM[a.id].date)-now,y=new Date(LM[b.id].date)-now;return (x<0)-(y<0)||x-y})}
function lmCur(){const cs=lmCourses();if(!cs.length)return null;if(!LMS.course||!LM[LMS.course])LMS.course=cs[0].id;return LMS.course}
function lmTileSub(){const cs=lmCourses();if(!cs.length)return 'Core chapters only';const now=Date.now(),n=cs.find(c=>new Date(LM[c.id].date)>now);return n?n.short+' exam in '+countdown(LM[n.id].date):'Final exams done'}
const lmCh=(key)=>{const [c,n]=key.split(':');return {key,c,n:+n,d:lmSheet(key)}};
const lmShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function lmQs(key){if(LMS.fr&&typeof LMQFR!=='undefined'&&LMQFR[key])return LMQFR[key];return (typeof LMQ!=='undefined'&&LMQ[key])||[]}
/* ----- main screen ----- */
function lmCard(item,rank,open){
 const LB=lmLesson(item.k),ch=lmCh(item.k),col=C(ch.c).color,T=ch.d?(ch.d.t||flTitle(ch.c,ch.n)):flTitle(ch.c,ch.n),nq=lmQs(item.k).length,st=lmT().q[item.k];if(ch.d)ch.d=lmSheetD(ch);
 const head=`<button class="flh" data-act="lmopen" data-k="${item.k}"><span class="flb" style="background:${col}">${rank}</span><span class="flt"><b>${esc(T)}</b><span>${esc(item.why)}</span></span>${ic(open?'chevd':'chev','chev')}</button>`;
 const ask=item.ask?`<div class="lmask"><b>${lt('How the exam asks it','Comment l\'examen le demande')}</b>${esc(item.ask.w)}</div><details class="flrel lmans" open><summary>${lt('Model answer · what to write','Réponse modèle · quoi écrire')}</summary><ol class="lmpts">${item.ask.pts.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details>`:'';
 const row=`<div class="lmrow">${nq?`<button class="btn sm tint" data-act="lmq1" data-k="${item.k}">${lt('Quiz','Quiz')} · ${nq}${st?' · '+Math.round(st.s*100)+' %':''}</button>`:''}<button class="btn sm tint" data-act="lmbp" data-c="${ch.c}" data-k="${item.k}">${lt('Blank page','Page blanche')}</button>${LB?`<button class="btn sm gray" data-act="lmfull" data-k="${item.k}">${LMS.lf&&LMS.lf[item.k]?lt('Hide lesson','Masquer le cours'):lt('Lesson (exam scope)','Cours complet')}</button>`:`<button class="btn sm gray" data-act="open" data-v="lesson" data-p="${item.k}">${lt('Full lesson','Cours complet')}</button>`}</div>${LB&&LMS.lf&&LMS.lf[item.k]?`<div class="doc flcrs" style="margin-top:10px">${blocksHtml(LB,{})}</div>`:''}`;
 return `<div class="card flc ${open?'open':''}">${head}<div class="lmin">${ask}${row}</div>${open&&ch.d?`<div class="flbd">${flSheet(ch)}</div>`:''}</div>`}
function lmMain(){
 const cid=lmCur();if(!cid)return `<div class="empty"><b>Nothing here yet</b></div>`;
 const L=lmD(cid),cs=lmCourses();
 const chips0=`<div class="chips" style="margin:0 0 12px;overflow-x:auto">${cs.map(c=>`<button class="chip ${cid===c.id?'on':''}" style="--c:${c.color}" data-act="lmcourse" data-k="${c.id}"><i></i>${c.short}</button>`).join('')}</div>`;
 const chips=chips0;if(typeof lrxT==='function'&&lrxT(cid))return chips0+lxHub(cid);
 const left=countdown(L.date);const lang=`<div class="chips" style="margin:0 0 10px"><button class="chip ${LMS.fr?'':'on'}" data-act="lmlang" data-k="en">English</button><button class="chip ${LMS.fr?'on':''}" data-act="lmlang" data-k="fr">Franglais</button></div>`;
 const info=`<div class="card"><div class="eyebrow">${left==='passed'?lt('Exam done','Examen passé'):lt('Exam in ','Examen dans ')+(left==='passed'?'':left)}</div><h2 class="lt" style="margin:2px 0 6px;font-size:21px">${esc(L.when)}</h2><p class="mute" style="margin:0 0 6px">${esc(L.fmt)}</p><p style="margin:0;font-weight:500">${esc(L.tip)}</p></div>`;
 const acts=`<div class="lmgo"><button class="btn" data-act="lmbp" data-c="${cid}" data-k="">${lt('Blank pages · core chapters','Pages blanches · chapitres clés')}</button><button class="btn tint" data-act="lmq" data-c="${cid}">${lt('Quiz · core chapters','Quiz · chapitres clés')}</button></div>`;
 const list=L.core.map((it,i)=>lmCard(it,i+1,!!LMS.open[it.k])).join('');
 const more=(L.more||[]).filter(k=>typeof FLASH!=='undefined'&&FLASH[k]);
 const mm=more.length?`<div class="sh">${lt('If you still have time','S\'il te reste du temps')}</div><div class="grp">${more.map(k=>{const ch=lmCh(k);return `<button class="cell has-ico" data-act="flgo" data-c="${ch.c}" data-k="${k}"><span class="sq" style="--c:${C(ch.c).color}">${ic('doc')}</span><span class="t"><b>Ch ${ch.n} · ${esc(ch.d.t||flTitle(ch.c,ch.n))}</b><span>${lt('Review sheet','Fiche de révision')}</span></span>${ic('chev','chev')}</button>`}).join('')}</div>`:'';
 const central=!!(lrM(cid)&&lrM(cid).central);
 const lr=(typeof LMLAST!=='undefined'&&LMLAST[cid])?`<button class="btn" data-act="lrhub" data-c="${cid}" style="width:100%;margin:0 0 12px;background:${central?'var(--accent,#4f46e5)':'var(--red,#d63a2f)'}">${central?'Blank pages · your exam, question by question':'Last resort · blank pages on every major topic'}</button>`:'';
 const acts2=central?`<div class="lmgo"><button class="btn tint" data-act="lmq" data-c="${cid}">${lt('Quiz · core chapters','Quiz · chapitres clés')}</button></div>`:acts;
 return lang+chips+lr+info+lpCard(cid)+acts2+(central?'':`<div class="sh">${lt('The '+L.core.length+' chapters to master, in order','Les '+L.core.length+' chapitres à maîtriser, dans l\'ordre')}</div>`+list)+mm+`${lrRestoreLine()}<p class="mute small" style="margin:14px 2px 0">${esc(L.skip||lt('Everything else: let it go. Missing those points is the price of a safe pass.','Tout le reste : on lâche. Perdre ces points est le prix d\'une validation sans risque.'))}</p>`}
/* ----- quiz ----- */
function lmBuild(keys,per){
 const items=[];
 keys.forEach(k=>{const qs=lmShuf(lmQs(k)).slice(0,per||99);qs.forEach(x=>{
  const opts=lmShuf([x[1]].concat(x[2]).map((t,i)=>({t,ok:i===0})));
  items.push({key:k,q:x[0],opts,why:x[3],pick:null})})});
 return lmShuf(items)}
function lmQuizView(Q){
 const it=Q.items[Q.i],ch=lmCh(it.key),col=C(ch.c).color,L=['A','B','C','D','E'];
 const head=`<div class="wexh" style="margin-bottom:10px"><div><b>${Q.i+1} / ${Q.items.length}</b><span class="mute small"> · ${C(ch.c).short} · Ch ${ch.n}</span></div><button class="btn sm gray" data-act="lmqquit">${lt('Stop','Stop')}</button></div>`;
 const q=`<div class="card" style="border-left:5px solid ${col};margin-bottom:12px"><p style="margin:0;font-size:18px;font-weight:600;line-height:1.4">${esc(it.q)}</p></div>`;
 const opts=it.opts.map((o,i)=>{const done=it.pick!==null,cls=done?(o.ok?'ok':(it.pick===i?'bad':'')):'';return `<button class="flp lmo ${cls}" data-act="lmpick" data-i="${i}" ${done?'disabled':''}><span class="flx lmx">${L[i]}</span><span>${esc(o.t)}</span></button>`}).join('');
 const why=it.pick!==null?`<div class="card" style="margin-top:12px"><div class="card-h"><h3>${it.opts[it.pick].ok?lt('Correct','Correct'):lt('Not quite','Pas tout à fait')}</h3></div><p style="margin:0;line-height:1.45">${esc(it.why)}</p></div><div style="margin-top:12px"><button class="btn" data-act="lmqnext" style="width:100%">${Q.i<Q.items.length-1?lt('Next','Suivant'):lt('See the result','Voir le résultat')}</button></div>`:'';
 return `<div class="view">${navbar(lt('Last-minute','Dernière minute'))}${head}${q}${opts}${why}</div>`}
function lmQuizEnd(Q){
 const n=Q.items.length,ok=Q.items.filter(x=>x.pick!==null&&x.opts[x.pick].ok).length,by={};
 Q.items.forEach(x=>{const b=by[x.key]||(by[x.key]={n:0,ok:0});b.n++;if(x.pick!==null&&x.opts[x.pick].ok)b.ok++});
 const rows=Object.keys(by).map(k=>{const ch=lmCh(k),b=by[k];return `<div class="cell"><span class="t"><b>${esc(ch.d?ch.d.t:k)}</b><span>${C(ch.c).short} · Ch ${ch.n} · ${b.ok} of ${b.n}</span></span><span class="badge ${b.ok/b.n<.6?'red':''}">${Math.round(b.ok/b.n*100)} %</span></div>`}).join('');
 const wrong=Q.items.filter(x=>x.pick===null||!x.opts[x.pick].ok).length;
 return `<div class="view">${navbar(lt('Last-minute','Dernière minute'))}<div class="done-card" style="padding:22px 16px"><div class="tick">${ic('check')}</div><h1 class="lt" style="margin:0;font-size:26px">${ok} / ${n}</h1><p class="mute" style="margin:6px 0 0">${wrong?wrong+lt(' to redo. Read the explanation, then try again.',' à refaire. Lis l\'explication, puis réessaie.'):lt('Clean run.','Sans faute.')}</p></div><div class="grp" style="margin-top:14px">${rows}</div>
 <div style="margin-top:14px;display:flex;gap:8px">${wrong?`<button class="btn" data-act="lmqwrong" style="flex:1">${lt('Redo the '+wrong+' missed','Refaire les '+wrong+' ratées')}</button>`:''}<button class="btn gray" data-act="lmqend" style="flex:1">${lt('Done','Terminé')}</button></div></div>`}
function lmQSave(Q){const by={};Q.items.forEach(x=>{const b=by[x.key]||(by[x.key]={n:0,ok:0});b.n++;if(x.pick!==null&&x.opts[x.pick].ok)b.ok++});
 const T=lmT().q;Object.keys(by).forEach(k=>{const s=by[k].ok/by[k].n,o=T[k];T[k]={s,b:Math.max(s,(o&&o.b)||0),n:((o&&o.n)||0)+1,ts:Date.now()}});save()}
/* ----- blank page pool ----- */
function lmPool(cid,key){
 const L=lmD(cid),keys=key?[key]:L.core.map(x=>x.k),items=[];
 keys.forEach(k=>{const [c,n]=k.split(':');
  const orig=FLASH[k],sh=lmSheet(k);if(sh)FLASH[k]=sh;
  try{flPool(c,n).forEach(x=>items.push(x))}finally{FLASH[k]=orig}
  const it=L.core.find(x=>x.k===k);if(it&&it.ask)items.push({id:k+':ask',c,n:+n,kind:'ask',w:it.ask.w,kw:it.ask.kw,pts:it.ask.pts,ctx:'Past exam question'})});
 return items}
/* ----- last resort: exam-style blank pages on every major topic (LMLAST) ----- */
const lrTopics=cid=>(typeof LMLAST!=='undefined'&&LMLAST[cid])||[];
const lrHid=()=>{const m=lmT();m.hid=m.hid||{};return m.hid};
const lrIsHid=id=>{const h=lrHid()[id];return !!(h&&h.h)};
const lrM=cid=>(typeof LMLASTM!=='undefined'&&LMLASTM[cid])||null,lrTL=(cid,n)=>(lrM(cid)&&lrM(cid).tiers[n])||LR_TIER[n],lrUnit=cid=>lrM(cid)?lrM(cid).unit:'of past marks';
function lrItems(cid,tid,all){const out=[];lrTopics(cid).forEach(t=>{if(tid&&t.id!==tid)return;t.q.forEach((q,i)=>{const id=q.id||'LR:'+t.id+':'+i;if(!all&&lrIsHid(id))return;out.push({id,c:cid,n:t.n,kind:'kn',w:q.w,kw:t.t+' '+q.w,pts:q.pts,ctx:t.t+' · '+q.ctx,tid:t.id,tier:(q.b&&!(lrM(cid)&&lrM(cid).central))?5:(t.tier||3),mk:t.mk||0,bonus:!!q.b})})});return out}
/* Tiers: 1 = asked in 4 of 4 papers, 2 = 3 of 4, 3 = 2 of 4, 4 = 1 of 4, 5 = bonus pages. You stay on the first tier that still has a page below LR_OK. */
const LR_OK=0.85,LR_TIER={1:'Asked in 4 of 4 papers',2:'Asked in 3 of 4 papers',3:'Asked in 2 of 4 papers',4:'Asked in 1 of 4 papers',5:'Bonus · rare pages, last'};
const lrDone=it=>{const r=flT().bp[it.id];return !!(r&&r.s>=LR_OK)};
function lrTiers(cid){const all=lrItems(cid),tiers=[1,2,3,4,5].map(n=>({n,items:all.filter(x=>x.tier===n)})).filter(t=>t.items.length);
 const a=tiers.find(t=>t.items.some(x=>!lrDone(x)));return {all,tiers,act:a?a.n:null}}
const lrCredit=it=>{const r=flT().bp[it.id];return r?Math.min(1,r.s/LR_OK):0};
/* order: never tried first (in priority order); then the weakest; a page just tried goes behind the others for a few hours */
function lrScore(it,idx){const r=flT().bp[it.id],b=it.tier===5?2000:0;if(!r)return b-1000+idx;const h=(Date.now()-(r.ts||0))/36e5;return b+r.s*100+Math.max(0,60-h*10)+Math.random()*3}
function lrPick(items,n){return items.map((it,i)=>({it,s:lrScore(it,i)})).sort((a,b)=>a.s-b.s).slice(0,n).map(x=>Object.assign({},x.it,{got:{},open:false,txt:'',_s:x.s}))}
/* the run: only the current tier, pages below LR_OK; short runs are filled with the oldest mastered pages for spaced review */
function lrPlan(cid,n,one){const {all,act}=lrTiers(cid),B=flT().bp,ord=new Map(all.map((x,i)=>[x.id,i]));
 const pool=act?all.filter(x=>x.tier===act&&!lrDone(x)):all,sc=x=>lrScore(x,ord.get(x.id));
 let picks;
 if(one){const by={};pool.forEach(x=>{(by[x.tid]=by[x.tid]||[]).push(x)});picks=Object.values(by).map(a=>a.map(x=>({it:x,s:sc(x)})).sort((p,q)=>p.s-q.s)[0]).sort((p,q)=>p.s-q.s)}
 else{picks=pool.map(x=>({it:x,s:sc(x)})).sort((p,q)=>p.s-q.s).slice(0,n);
  if(picks.length<n&&act){const have=new Set(picks.map(p=>p.it.id));all.filter(x=>x.tier<=act&&lrDone(x)&&!have.has(x.id)).sort((a,b)=>(B[a.id].ts||0)-(B[b.id].ts||0)).slice(0,n-picks.length).forEach(x=>picks.push({it:x,s:500}))}}
 return picks.map(p=>Object.assign({},p.it,{got:{},open:false,txt:'',_s:p.s}))}
function lrTopicView(tid){
 const cid=lmCur(),t=lrTopics(cid).find(x=>x.id===tid);if(!t)return lrHubView();const B=flT().bp,col=C(cid).color;
 const all=lrItems(cid,tid,true),vis=all.filter(x=>!lrIsHid(x.id));
 const rows=all.map(x=>{const r=B[x.id],h=lrIsHid(x.id);return `<div class="cell" style="${h?'opacity:.5':''}"><span class="t"><b>${esc(x.w)}</b><span>${h?'Removed':r?(r.s>=LR_OK?'Mastered · ':'Tried · ')+Math.round(r.s*100)+' %':'Not seen yet'}${x.bonus?' · Bonus':''}</span></span><button class="btn sm gray" data-act="lrtog" data-id="${x.id}">${h?'Restore':'Remove'}</button></div>`}).join('');
 return `<div class="view">${navbar('Hub')}${title(t.t,t.why)}
 <div class="chips" style="margin:0 0 12px"><button class="chip" data-act="lrtback">‹ All topics</button></div>
 <div class="card"><button class="btn" data-act="lrgo" data-c="${cid}" data-k="${tid}" style="width:100%" ${vis.length?'':'disabled'}>Start · ${Math.min(8,vis.length)} pages (not seen first)</button></div>
 <div class="sh">Pages in this topic</div><div class="grp">${rows}</div></div>`}
/* ---- BUS1103 exam drills (LMT[cid]): real exam-type problems ranked by marks and likelihood ---- */
let _lrxIdx=null;
function lrxFind(id){if(!_lrxIdx){_lrxIdx={};Object.keys(BUILD).forEach(k=>BUILD[k].forEach(ex=>{_lrxIdx[ex.id]={ex,ch:k.split(':')[1]}}))}return _lrxIdx[id]||null}
const lrxT=cid=>(typeof LMT!=='undefined'&&LMT[cid])||null;
function lrxList(cid){const T=lrxT(cid);if(!T)return [];const out=[];T.types.forEach((ty,ti)=>ty.ids.forEach(id=>{const f=lrxFind(id);if(f&&!lrIsHid('X:'+id))out.push({id,ex:f.ex,ch:f.ch,ty,ti})}));return out}
const lrxOk=id=>{const r=(S.exr||{})['b:'+id];return !!(r&&(r.ok||(r.p!=null&&r.p>=0.5)))},lrxTried=id=>!!(S.exr||{})['b:'+id];
/* tiers for the drills: a type counts as locked when ty.need problems are done; the run stays on the first tier with an unlocked type */
function lrxAct(cid,L){const T=lrxT(cid);if(!T||!T.types.some(t=>t.need))return null;for(const n of [1,2,3,4,5]){const ts=T.types.filter(t=>(t.tier||1)===n&&L.some(x=>x.ty===t));if(ts.some(t=>{const st=lrxStat(L,t);return st.d<Math.min(st.n,t.need||st.n)}))return n}return null}
const lrxOpen=(L,ty)=>{const st=lrxStat(L,ty);return st.d<Math.min(st.n,ty.need||st.n)};
function lrxNext(cid,after){const L=lrxList(cid);if(!L.length)return null;let todo=L.filter(x=>!lrxOk(x.id)&&x.id!==after);const act=lrxAct(cid,L);
 if(act!==null){const t2=todo.filter(x=>(x.ty.tier||1)===act&&lrxOpen(L,x.ty));if(t2.length)todo=t2}
 if(todo.length){/* rounds: one problem per type in rank order, then again; a type skipped without success waits for the next turn */
  const af=after?L.find(x=>x.id===after):null,key=ti=>L.filter(x=>x.ti===ti&&lrxOk(x.id)).length+(af&&af.ti===ti&&!lrxOk(af.id)?0.5:0),tis=[...new Set(todo.map(x=>x.ti))];
  const t=tis.sort((p,q)=>key(p)-key(q)||p-q)[0];return todo.find(x=>x.ti===t&&!lrxTried(x.id))||todo.find(x=>x.ti===t)}
 return L.filter(x=>x.id!==after).sort((a,b)=>(((S.exr||{})['b:'+a.id]||{}).ts||0)-(((S.exr||{})['b:'+b.id]||{}).ts||0))[0]||L[0]}
const lrxStat=(L,ty)=>{const it=L.filter(x=>x.ty===ty);return {n:it.length,d:it.filter(x=>lrxOk(x.id)).length,tr:it.filter(x=>lrxTried(x.id)).length}};
const lrNH=()=>Object.keys(lrHid()).filter(k=>lrIsHid(k)).length,lrRestoreLine=()=>lrNH()?`<p class="mute small" style="margin:10px 2px 0">${lrNH()} removed · <a data-act="lrrestore" style="color:var(--accent);cursor:pointer">restore all</a></p>`:'';
/* ---- day-by-day programme (LMPROG[cid]): a suggestion, never imposed ---- */
const lpDone=(cid,b)=>{if(b.go==='topic'){const it=lrItems(cid,b.k);return it.length>0&&it.every(lrDone)}
 if(b.go==='tier'){const it=lrItems(cid).filter(x=>x.tier===+b.k);return it.length>0&&it.every(lrDone)}
 if(b.go==='type'){const T=lrxT(cid),ty=T&&T.types.find(t=>t.id===b.k);if(!ty)return false;const st=lrxStat(lrxList(cid),ty);return st.n>0&&st.d>=Math.min(st.n,b.need||2)}
 return false};
function lpCard(cid){const P=(typeof LMPROG!=='undefined'&&LMPROG[cid])||null;if(!P)return '';
 const nd=new Date(),tk=nd.getFullYear()+'-'+String(nd.getMonth()+1).padStart(2,'0')+'-'+String(nd.getDate()).padStart(2,'0');
 const days=P.days.filter(d=>d.date>=tk||P.days.every(x=>x.date<tk));let shown=0;
 const col=C(cid).color;
 const html=days.map(d=>{const today=d.date===tk,open=today||(!days.some(x=>x.date===tk)&&shown===0);shown++;
  const tot=d.b.filter(b=>b.min).reduce((a,b)=>a+b.min,0);
  const rows=d.b.map(b=>{const dn=lpDone(cid,b),mn=b.min?b.min+' min':'';
   const tag=b.go&&b.go!=='text'?`data-act="lrpgo" data-c="${cid}" data-go="${b.go}" data-k="${b.k||''}"`:'';
   return `<${tag?'button':'div'} class="cell ${tag?'has-ico':''}" ${tag} style="${dn?'opacity:.55':''}"><span class="sq" style="--c:${dn?'#2e9e5b':col};font-weight:700">${dn?'✓':(b.go&&b.go!=='text'?'›':'·')}</span><span class="t"><b>${esc(b.t)}</b><span style="white-space:normal">${[mn,b.s].filter(Boolean).map(esc).join(' · ')}</span></span>${tag?ic('chev','chev'):''}</${tag?'button':'div'}>`}).join('');
  return `<div class="sh">${esc(d.d)}${today?' · today':''} · about ${Math.round(tot/6)/10} h${d.note?' · '+esc(d.note):''}</div><div class="grp" style="${open?'':'opacity:.8'}">${rows}</div>`}).join('');
 return `<div class="card" style="margin-top:12px"><div class="eyebrow">Programme · day by day</div><p class="mute small" style="margin:2px 0 4px">${esc(P.note)}</p></div>${html}`}
/* ---- exam knowledge %: per type = average of the best `need` scores (unsolved = 0), weighted by marks; plus theory pages ---- */
const lrxScore=id=>{const r=(S.exr||{})['b:'+id];return r?(r.p!=null?Math.min(1,r.p):(r.ok?1:0)):0};
function lrxKnow(cid){const T=lrxT(cid),L=lrxList(cid);if(!T||!T.types.some(t=>t.need))return null;const by={};let w=0,s=0;
 T.types.forEach(ty=>{const sc=L.filter(x=>x.ty===ty).map(x=>lrxScore(x.id)).sort((a,b)=>b-a),need=Math.min(ty.need||3,sc.length)||1,p=sc.slice(0,need).reduce((a,b)=>a+b,0)/need,wt=parseFloat(String(ty.marks).replace(/[^0-9.]/g,''))||1;by[ty.id]=Math.round(p*100);w+=wt;s+=wt*p});
 const prob=Math.round(s/w*100);let th=null;if(typeof LMLAST!=='undefined'&&LMLAST[cid]){const T2=lrTopics(cid),all=lrItems(cid),tot=T2.reduce((a,t)=>a+(t.mk||0),0)||1;th=Math.round(T2.reduce((a,t)=>{const it=all.filter(x=>x.tid===t.id),cr=it.length?it.reduce((q,x)=>q+lrCredit(x),0)/it.length:0;return a+(t.mk||0)*cr},0)/tot*100)}
 return {by,prob,th,all:th===null?prob:Math.round(prob*.7+th*.3)}}
/* ---- course part linked to a problem (full chapters, tap to read) ---- */
const LRX_CH={sd:[3,6,4,5],pc:[12,11],gt:[15],mo:[13],ag:[8,5,6],mc:[14,12],co:[11]};
function lrxChapters(ex,tyId){const id=String(ex.id),txt=(ex.title+' '+JSON.stringify(ex.stem||'')).toLowerCase(),out=[],add=n=>{if(!out.includes(n))out.push(n)};
 if(/^gv-(tax|sub|ctl)/.test(id)){add(6);add(3);add(5)}else if(/^gv-el/.test(id))add(4);else if(/^gv-pc/.test(id)){add(12);add(11)}else if(/^gv-gt/.test(id))add(15);else if(/^gv-mo/.test(id))add(13);
 else{if(/elasticit/.test(txt))add(4);if(/\btax|subsid|price (floor|ceiling)|minimum wage|quota|rent control|price control/.test(txt))add(6);if(/surplus|efficien|deadweight|equity/.test(txt))add(5);
  if(/oligopoly|game theory|nash|cartel|duopoly|payoff|prisoner/.test(txt))add(15);if(/monopolistic competition/.test(txt))add(14);else if(/monopol/.test(txt))add(13);
  if(/perfect(ly)? compet|shutdown|price.taker/.test(txt))add(12);if(/marginal cost|cost table|total cost|fixed cost/.test(txt))add(11);if(/utility|indifference|budget/.test(txt))add(8)}
 (LRX_CH[tyId]||[]).forEach(add);return out.slice(0,3)}
function lrxCourse(cid,ex,tyId){const d=typeof courseDoc==='function'&&courseDoc(cid);if(!d||!d.lessons)return '';const ls=lessonsOf(cid);
 const parts=lrxChapters(ex,tyId).map(n=>{const doc=d.lessons[n];if(!doc||!doc.notes||!doc.notes.length)return '';const l=ls.find(x=>String(x.num)===String(n)),lid=l?l.id:cid+':'+n;
  return `<details class="card" style="margin-top:10px"><summary style="cursor:pointer;font-weight:600">Course · Ch ${n} · ${esc(doc.title)}<br><span class="mute small" style="font-weight:400">Tap to read the whole chapter</span></summary><div class="doc" style="margin-top:10px">${blocksHtml(doc.notes,{lid,k:'notes',course:cid,num:String(n)})}</div></details>`}).join('');
 return parts?`<div class="sh">Course for this problem · reread it if you are stuck</div>${parts}`:''}
function lxHub(cid){const KN=(typeof sesKnow==='function'&&sesKnow(cid))||lrxKnow(cid),T=lrxT(cid),L=lrxList(cid),col=C(cid).color,LD=lmD(cid),left=countdown(LD.date),nx=lrxNext(cid),done=L.filter(x=>lrxOk(x.id)).length;
 const info=`<div class="card"><div class="eyebrow">${left==='passed'?'Exam done':'Exam in '+left}</div><h2 class="lt" style="margin:2px 0 6px;font-size:21px">${esc(LD.when)}</h2><p class="mute" style="margin:0 0 6px">${esc(LD.fmt)}</p><p style="margin:0 0 12px;font-weight:500">${esc(T.src)}</p>${KN?`<div class="stats"><div class="stat"><b>${KN.all} %</b><span>all topics${KN.th!==null?' (problems '+KN.prob+' %, theory '+KN.th+' %)':''}</span></div></div>`:''}<div class="stats" style="margin-top:8px"><div class="stat"><b>${done}/${L.length}</b><span>problems done (half marks or more)</span></div><div class="stat"><b>${nx?nx.ty.q:'-'}</b><span>next: ${nx?esc(nx.ty.t):'all done'}</span></div></div><button class="btn ${typeof sesCard==='function'&&sesCard(cid)?'tint':''}" data-act="lrxgo" data-c="${cid}" style="width:100%;margin-top:12px">Next problem only · tier by tier, highest marks first</button>${cid==='BUS2105'?`<button class="btn tint" data-act="lrxmock" data-c="${cid}" style="width:100%;margin-top:8px">${S.mock&&S.mock.c===cid?'Back to the mock exam':'Mock exam · 2 hours, choose 3 of 5'}</button>`:''}</div>`;
 const rows=T.types.map((ty,i)=>{const st=lrxStat(L,ty),cur=nx&&nx.ty===ty;return `<button class="cell has-ico" data-act="lrxtype" data-c="${cid}" data-k="${ty.id}" style="${nx&&nx.ti<i?'opacity:.7':''}"><span class="sq" style="--c:${col};font-weight:700">${i+1}</span><span class="t"><b>${esc(ty.t)}</b><span>${ty.tier?'Tier '+ty.tier+' · ':''}${ty.q!=='?'?ty.q+' · ':''}${esc(ty.marks)} marks · ${esc(ty.like)} · ${st.d} of ${st.n} solved${ty.need?' (goal '+Math.min(ty.need,st.n)+')':''}${KN?' · '+KN.by[ty.id]+' % known':''}${cur?' · you are here':''}${typeof sesCard==='function'&&ty.tier>1&&sesCard(cid)?' · skip until the safe three are at 85 %':''}</span></span>${ic('chev','chev')}</button>`}).join('');
 const mcq=(T.mcq&&typeof lmQs==='function'&&lmD(cid).core&&lmD(cid).core.length)?`<div class="sh">${esc(T.mcq.h)}</div><div class="grp"><button class="cell has-ico" data-act="lmq" data-c="${cid}"><span class="sq" style="--c:${col}">?</span><span class="t"><b>${esc(T.mcq.t)}</b><span>${esc(T.mcq.s)}</span></span>${ic('chev','chev')}</button></div>`:'';
 const th=(typeof LMLAST!=='undefined'&&LMLAST[cid])?`<div class="sh">Theory</div><div class="grp"><button class="cell has-ico" data-act="lrhub" data-c="${cid}"><span class="sq" style="--c:${col}">T</span><span class="t"><b>Theory pages · blank pages on every topic</b><span>Explain-and-draw parts, most likely topics first</span></span>${ic('chev','chev')}</button></div>`:'';
 return (typeof sesCard==='function'?sesCard(cid):'')+info+lpCard(cid)+`<div class="sh">Problems by priority: marks first, then likelihood</div><div class="grp">${rows}</div>${mcq}${th}${T.foot?`<p class="mute small" style="margin:14px 2px 0">${esc(T.foot)}</p>`:''}${lrRestoreLine()}`}
function lrExView(){const cid=lmCur(),L=lrxList(cid),T=lrxT(cid),back=`<div class="chips" style="margin:0 0 12px">${LMS.fromMock&&S.mock?'<button class="chip" data-act="lrxmocklist">‹ Mock exam</button>':'<button class="chip" data-act="lrxback">‹ Exam drills</button>'}${LMS.lrx!=='list'?'<button class="chip" data-act="lrxlist" data-c="'+cid+'">All problems</button>':''}</div>`;
 if(LMS.lrx==='list'){const only=LMS.lrxk,ts=T.types.filter(t=>!only||t.id===only);const G=ts.map(ty=>{const it=L.filter(x=>x.ty===ty),st=lrxStat(L,ty);return `<div class="sh">${esc(ty.t)} · ${st.d} of ${st.n} solved</div><div class="grp">${it.map(x=>`<button class="cell has-ico" data-act="lrxopen" data-id="${x.id}"><span class="t"><b>${esc(x.ex.title)}</b><span>${lrxOk(x.id)?(((S.exr||{})['b:'+x.id]||{}).ok?'Solved':'Done · over half the marks'):lrxTried(x.id)?'Tried, under half the marks':'Not tried'}${x.ex.min?' · target ~'+x.ex.min+' min':''}</span></span>${ic('chev','chev')}</button>`).join('')}</div>`}).join('');
  return `<div class="view">${navbar('Hub')}${title(only?ts[0].t:'All exam problems',only?ts[0].marks+' marks · '+ts[0].like:'Ranked by marks')}${back}${only?`<p class="mute small" style="margin:0 2px 8px">${esc(ts[0].why)}</p>`:''}${G}</div>`}
 const f=lrxFind(LMS.lrx);if(!f)return `<div class="view">${navbar('Hub')}${title('Exam drills','')}${back}<p class="mute">Problem not found.</p></div>`;
 const it=L.find(x=>x.id===LMS.lrx),pos=it?L.filter(x=>x.ty===it.ty).findIndex(x=>x.id===LMS.lrx)+1:0,np=it?L.filter(x=>x.ty===it.ty).length:0;
 const card=bCard(f.ex,{course:cid,num:Number(f.ch)||0,lt:'Exam drills',sec:f.ex.title});
 const tm=`<div class="mute small" style="margin:0 2px 8px">Target ${f.ex.min||'?'} min · <b id="lrxt">0:00</b> elapsed</div>`;
 const hd=`<div class="wexh" style="margin-bottom:10px"><div><b>${pos} / ${np}</b><span class="mute small"> · ${it?esc(it.ty.q):''}</span></div><span style="display:flex;gap:6px"><button class="btn sm gray" data-act="lrxdel" data-c="${cid}">Remove</button><button class="btn sm gray" data-act="rdpause">Pause</button><button class="btn sm gray" data-act="lrxstop">Stop</button></span></div>`;
 return `<div class="view">${navbar('Hub')}${title(it?it.ty.t:'Exam problem',it?(it.ty.q!=='?'?it.ty.q+' · ':'')+it.ty.marks+' marks · problem '+pos+' of '+np:'')}${hd}${back}${tm}${card}${lrxCourse(cid,f.ex,it?it.ty.id:'')}${(typeof sesProbBar==='function'&&sesProbBar(cid,LMS.lrx))||`<div class="card" style="margin-top:12px"><button class="btn" data-act="lrxnext" data-c="${cid}" style="width:100%">Next problem ›</button></div>`}</div>`}
setInterval(()=>{const e=document.getElementById('lrxt');if(e&&LMS.lrxT0){const s=Math.floor(((rd.paused?rd.pa:Date.now())-LMS.lrxT0)/1000);e.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}},1000);
function lrHubView(){
 const cid=lmCur(),T=lrTopics(cid),B=flT().bp,col=C(cid).color,{all,tiers,act}=lrTiers(cid);
 const tried=all.filter(x=>B[x.id]),nh=Object.keys(lrHid()).filter(k=>lrIsHid(k)).length;
 const totMk=T.reduce((a,t)=>a+(t.mk||0),0)||1;
 const topicStat=t=>{const it=all.filter(x=>x.tid===t.id),m=it.filter(lrDone).length,cr=it.length?it.reduce((a,x)=>a+lrCredit(x),0)/it.length:0;return {it,m,cr}};
 const know=Math.round(T.reduce((a,t)=>a+(t.mk||0)*topicStat(t).cr,0)/totMk*100);
 const rowOf=(t,i,later)=>{const st=topicStat(t),p=Math.round((t.mk||0)/totMk*100);
  return `<button class="cell has-ico" data-act="lrtopic" data-k="${t.id}" style="${later?'opacity:.62':''}"><span class="sq" style="--c:${col};font-weight:700">${i+1}</span><span class="t"><b>${esc(t.t)}</b><span>${p} % ${lrUnit(cid)} · ${st.m} of ${st.it.length} pages mastered${st.it.some(x=>x.bonus)?' (incl. bonus)':''}</span></span>${ic('chev','chev')}</button>`};
 const idx={};T.forEach((t,i)=>idx[t.id]=i);
 const groups=tiers.filter(g=>g.n<5).map(g=>{const ts=T.filter(t=>(t.tier||3)===g.n),mine=g.items,m=mine.filter(lrDone).length,pc=Math.round(ts.reduce((a,t)=>a+(t.mk||0),0)/totMk*100),later=act!==null&&g.n>act,here=g.n===act;
  return `<div class="sh">Tier ${g.n} · ${lrTL(cid,g.n)} · ${pc} % ${lrM(cid)?'of the weight':'of marks'}${here?' · you are here':later?' · later':' · done'}</div><p class="mute small" style="margin:-4px 2px 8px">${m} of ${mine.length} pages mastered</p><div class="grp">${ts.map(t=>rowOf(t,idx[t.id],later)).join('')}</div>`}).join('');
 const bn=all.filter(x=>x.tier===5),bg=bn.length?`<div class="sh">${lrTL(cid,5)}</div><div class="grp"><button class="cell has-ico" data-act="lrgo" data-c="${cid}" data-k="*bonus" style="${act!==null&&act<5?'opacity:.62':''}"><span class="sq" style="--c:${col};font-weight:700">+</span><span class="t"><b>${bn.length} bonus pages</b><span>${bn.filter(lrDone).length} mastered · vocabulary and rarely asked points. Start a run of 8</span></span>${ic('chev','chev')}</button></div>`:'';
 const nOne=act?T.filter(t=>all.some(x=>x.tid===t.id&&x.tier===act&&!lrDone(x))).length:T.length;
 return `<div class="view">${navbar('Hub')}${title('Last resort','Blank pages, most likely topics first')}
 <div class="chips" style="margin:0 0 12px"><button class="chip" data-act="lrback">‹ Back to the rush</button></div>
 <p class="mute" style="margin:0 2px 12px">Each page is a topic, not a case. Write everything you know, reveal the checklist, tick what you had. ${lrM(cid)?lrM(cid).note+' ':''}The runs stay on the first tier that still has a page below ${Math.round(LR_OK*100)} %${lrM(cid)?': tier 1 first, then tier 2, then tier 3':': topics asked in 4 of 4 papers first, then 3 of 4, 2 of 4, 1 of 4, and the bonus pages last'}. Inside a tier: new pages first, then the weakest. Mastered pages come back later for review. You can remove pages and open any topic yourself.</p>
 <div class="card"><div class="stats" style="margin-bottom:12px"><div class="stat"><b>${know} %</b><span>of the exam knowledge</span></div><div class="stat"><b>${tried.length}/${all.length}</b><span>pages tried</span></div><div class="stat"><b>${act?'Tier '+act:'All done'}</b><span>current focus</span></div></div>
 <div style="display:flex;gap:8px"><button class="btn" data-act="lrgo" data-c="${cid}" data-k="*one" style="flex:1">One per topic · ${nOne}</button><button class="btn tint" data-act="lrgo" data-c="${cid}" data-k="*weak" style="flex:1">Next 10${act?' · Tier '+act:''}</button></div></div>
 ${nh?`<p class="mute small" style="margin:10px 2px 0">${nh} removed · <a data-act="lrrestore" style="color:var(--accent);cursor:pointer">restore all</a></p>`:''}
 ${groups}${bg}</div>`}
function vLm(){LMS.fr=(view==='lmfr')&&!lrxT(LMS.course);
 if(LMS.sesv&&S.ses&&S.ses.done&&typeof sesEnd==='function')return sesEnd();const R=FLS.run;if(R&&R.lm)return R.done?flEnd(R):flRun(R);
 if(LMS.mockv&&S.mock)return mockView();
 if(LMS.quiz)return LMS.quiz.done?lmQuizEnd(LMS.quiz):lmQuizView(LMS.quiz);
 if(LMS.lrx)return lrExView();
 if(LMS.lr)return LMS.lrt?lrTopicView(LMS.lrt):lrHubView();
 return `<div class="view">${navbar('Hub')}${lrxT(lmCur())?title('Exam drills','Real exam-type problems, highest marks first'):title(lt('Final exam rush','Dernière minute'),lt('Only what comes back every year','Seulement ce qui revient chaque année'))}${lmMain()}</div>`}
/* ---- mock exam (BUS2105): 5 real problems, choose 3, 2 hours; the best three count ---- */
function lrxMockPick(cid){const L=lrxList(cid),sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]),want=['sd','sd','pc','gt','mo'],used=new Set(),out=[];
 want.forEach(t=>{const c=L.filter(x=>x.ty.id===t&&/^me-/.test(x.id)&&/33 marks/.test(x.ex.title)&&!used.has(x.id)),fresh=sh(c.filter(x=>!lrxTried(x.id))),pool=fresh.length?fresh:sh(c);if(pool.length){used.add(pool[0].id);out.push(pool[0].id)}});
 ['ag','mc','co'].forEach(t=>{if(out.length<5){const c=sh(L.filter(x=>x.ty.id===t&&/^me-/.test(x.id)&&!used.has(x.id)));if(c.length){used.add(c[0].id);out.push(c[0].id)}}});return out}
function mockView(){const M=S.mock,cid=M.c,col=C(cid).color,items=M.ids.map(id=>lrxFind(id)).filter(Boolean);
 const sc=id=>{const r=(S.exr||{})['b:'+id];return r?(r.p!=null?r.p:(r.ok?1:0)):null},sc2=items.map(f=>sc(f.ex.id)).filter(v=>v!==null).sort((a,b)=>b-a).slice(0,3),tot=sc2.length?Math.round(sc2.reduce((a,b)=>a+b,0)/3*100):null;
 const rows=items.map((f,i)=>{const s=sc(f.ex.id);return `<button class="cell has-ico" data-act="lrxmockopen" data-id="${f.ex.id}"><span class="sq" style="--c:${col};font-weight:700">${i+1}</span><span class="t"><b>${esc(f.ex.title)}</b><span>${s===null?'Not opened':'Score '+Math.round(s*100)+' %'} · about 33 marks</span></span>${ic('chev','chev')}</button>`}).join('');
 return `<div class="view">${navbar('Hub')}${title('Mock exam','5 real problems, choose 3, 2 hours')}<div class="chips" style="margin:0 0 12px"><button class="chip" data-act="lrxback">‹ Exam drills</button><button class="chip" data-act="lrxmockend">New mock</button></div>
 <div class="card"><div class="eyebrow">Time left</div><h2 class="lt" id="mkt" style="margin:2px 0 8px;font-size:30px">2:00:00</h2><p class="mute" style="margin:0">Like the paper: read all 5, choose the 3 you can start at once, about 36 minutes each, draw every diagram on paper. Open a problem, answer in the app and press check. The best 3 count.</p><div class="stats" style="margin-top:12px"><div class="stat"><b>${tot===null?'-':tot+' %'}</b><span>best 3 so far</span></div></div></div>
 <div class="sh">The 5 questions</div><div class="grp">${rows}</div></div>`}
setInterval(()=>{const e=document.getElementById('mkt');if(e&&S.mock){const s=Math.max(0,7200-Math.floor((Date.now()-S.mock.t0)/1000));e.textContent=Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}},1000);
Object.assign(A,{lrxstop(){if(typeof sesActive==='function'&&sesActive()){A.sesfinish();return}if(LMS.fromMock&&S.mock)A.lrxmocklist();else A.lrxback()},
 lrxmock(el){const c=el.dataset.c||lmCur();if(!S.mock||S.mock.c!==c){S.mock={c,ids:lrxMockPick(c),t0:Date.now()};save()}LMS.mockv=true;LMS.lrx=null;LMS.fromMock=false;render();window.scrollTo(0,0)},
 lrxmocklist(){LMS.lrx=null;LMS.mockv=true;LMS.fromMock=false;render();window.scrollTo(0,0)},
 lrxmockopen(el){LMS.mockv=false;LMS.fromMock=true;LMS.lrx=el.dataset.id;LMS.lrxT0=Date.now();render();window.scrollTo(0,0)},
 lrxmockend(){S.mock=null;save();A.lrxmock({dataset:{c:lmCur()}})},
 lrxdel(el){const c=el.dataset.c||lmCur(),id=LMS.lrx,n=lrxNext(c,id);lrHid()['X:'+id]={h:true,ts:Date.now()};save();if(n&&n.id!==id){LMS.lrx=n.id;LMS.lrxT0=Date.now()}else LMS.lrx=null;render();window.scrollTo(0,0)},
 lrpgo(el){const c=el.dataset.c,go=el.dataset.go,k=el.dataset.k;LMS.course=c;LMS.quiz=null;FLS.run=null;
  if(go==='drill'){A.lrxgo({dataset:{c}});return}
  if(go==='mock'){A.lrxmock({dataset:{c}});return}
  if(go==='session'){A.sesstart({dataset:{c,k}});return}
  if(go==='type'){LMS.lrx='list';LMS.lrxk=k;render();window.scrollTo(0,0);return}
  if(go==='tier'){A.lrgo({dataset:{c,k:'*t'+k}});return}
  if(go==='topic'){A.lrgo({dataset:{c,k}});return}
  if(go==='theory'){A.lrhub({dataset:{c}});return}},
 lrxgo(el){const c=el.dataset.c||lmCur(),n=lrxNext(c);if(!n)return;LMS.lrx=n.id;LMS.lrxT0=Date.now();render();window.scrollTo(0,0)},lrxlist(el){LMS.lrx='list';LMS.lrxk=null;render();window.scrollTo(0,0)},lrxtype(el){LMS.lrx='list';LMS.lrxk=el.dataset.k;render();window.scrollTo(0,0)},lrxopen(el){LMS.lrx=el.dataset.id;LMS.lrxT0=Date.now();render();window.scrollTo(0,0)},lrxback(){LMS.mockv=false;LMS.fromMock=false;LMS.lrx=null;LMS.lrxk=null;render();window.scrollTo(0,0)},lrxnext(el){const n=lrxNext(el.dataset.c||lmCur(),LMS.lrx);if(!n)return;LMS.lrx=n.id;LMS.lrxT0=Date.now();render();window.scrollTo(0,0)},lrhub(el){LMS.course=el.dataset.c||LMS.course;LMS.lr=true;LMS.lrt=null;LMS.lrx=null;LMS.quiz=null;FLS.run=null;render();window.scrollTo(0,0)},
 lrback(){LMS.lr=false;LMS.lrt=null;LMS.lrx=null;FLS.run=null;render();window.scrollTo(0,0)},
 lrgo(el){const cid=el.dataset.c,k=el.dataset.k;let items;
  if(k==='*one'){items=lrPlan(cid,12,true)}
  else if(k==='*weak'){items=lrPlan(cid,10)}
  else if(/^\*t\d$/.test(k)){const n=+k[2];let p=lrItems(cid).filter(x=>x.tier===n&&!lrDone(x));if(!p.length)p=lrItems(cid).filter(x=>x.tier===n);items=lrPick(p,10)}
  else if(k==='*bonus'){items=lrPick(lrItems(cid).filter(x=>x.tier===5),8)}
  else{items=lrPick(lrItems(cid,k),8)}
  if(!items.length)return;FLS.tab='bp';FLS.run={items,i:0,done:false,t0:Date.now(),lm:{c:cid,k:'',lr:k}};render();window.scrollTo(0,0)},
 lrtopic(el){LMS.lrt=el.dataset.k;render();window.scrollTo(0,0)},
 lrtback(){LMS.lrt=null;render();window.scrollTo(0,0)},
 lrtog(el){const id=el.dataset.id,h=lrHid();h[id]={h:!lrIsHid(id),ts:Date.now()};save();const y=window.scrollY;render();window.scrollTo(0,y)},
 lrrestore(){const h=lrHid();Object.keys(h).forEach(k=>{if(h[k].h)h[k]={h:false,ts:Date.now()}});save();render()},
 lrdel(){const R=FLS.run,it=R.items[R.i];lrHid()[it.id]={h:true,ts:Date.now()};R.items.splice(R.i,1);save();
  if(!R.items.length)FLS.run=null;else if(R.i>=R.items.length){R.i=R.items.length-1;R.done=true}
  render();window.scrollTo(0,0)},
 lmfull(el){LMS.lf=LMS.lf||{};LMS.lf[el.dataset.k]=!LMS.lf[el.dataset.k];render()},
 lmgo(el){LMS.course=el.dataset.c||LMS.course;LMS.lr=false;LMS.quiz=null;FLS.run=null;hist.push([view,param]);view='lm';render();window.scrollTo(0,0)},
 lmlang(el){LMS.fr=el.dataset.k==='fr';LMS.quiz=null;FLS.run=null;view=LMS.fr?'lmfr':'lm';render()},
 lmgofr(el){LMS.course=el.dataset.c||LMS.course;LMS.quiz=null;FLS.run=null;hist.push([view,param]);view='lmfr';render();window.scrollTo(0,0)},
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
VMAP.lm=vLm;VMAP.lmfr=vLm;
