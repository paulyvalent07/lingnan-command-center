/* v201 · Sessions for the exam rush (BUS2105): theory pages and problems mixed, topic by topic, then a score at the end.
   A session = for each of up to 3 topics: some theory pages, then one problem. The topics are the weakest ones of the first tier that is not yet at 85 %. */
window.SESMAP={BUS2105:{
 sd:{th:['sd','el','gov'],rec:[1,2,3,4,5,6]},
 pc:{th:['pc'],rec:[7]},
 gt:{th:['gt'],rec:[8]},
 mo:{th:['mo'],rec:[9]},
 ag:{th:['ut','ex'],rec:[11]},
 mc:{th:['mc'],rec:[]},
 co:{th:['co'],rec:[10]}}};
(function(){
const OK=0.85,SH={sd:'Supply, demand and government',pc:'Perfect competition',gt:'Game theory',mo:'Monopoly',ag:'Do you agree? statements',mc:'Monopolistic competition',co:'Cost tables'},sh=t=>SH[t.id]||t.t;
const sesOn=cid=>!!(window.SESMAP&&SESMAP[cid]&&typeof lrxT==='function'&&lrxT(cid));
const mk=ty=>parseFloat(String(ty.marks).replace(/[^0-9.]/g,''))||1;
function sesTheory(cid,tyId){const m=SESMAP[cid]&&SESMAP[cid][tyId];if(!m)return [];const recIds=new Set((m.rec||[]).map(i=>'LR:rec:'+i));
 return lrItems(cid).filter(x=>m.th.includes(x.tid)||recIds.has(x.id))}
function sesPages(cid,tyId){const m=SESMAP[cid]&&SESMAP[cid][tyId];return m?lrItems(cid).filter(x=>m.th.includes(x.tid)):[]}
function sesKnow(cid){if(!sesOn(cid))return null;const K=lrxKnow(cid),T=lrxT(cid);if(!K)return null;const by={},byP={},byT={};let w=0,s=0,w1=0,s1=0;
 T.types.forEach(ty=>{const it=sesPages(cid,ty.id),th=it.length?it.reduce((a,x)=>a+lrCredit(x),0)/it.length:null,pr=(K.by[ty.id]||0)/100,c=th===null?pr:(pr+th)/2;
  by[ty.id]=Math.round(c*100);byP[ty.id]=Math.round(pr*100);byT[ty.id]=th===null?null:Math.round(th*100);const wt=mk(ty);w+=wt;s+=wt*c;if((ty.tier||1)===1){w1+=wt;s1+=wt*c}});
 return {by,byP,byT,prob:K.prob,th:K.th,all:Math.round(s/w*100),safe:w1?Math.round(s1/w1*100):0}}
function sesFocus(cid,max){const T=lrxT(cid),K=sesKnow(cid);if(!K)return [];let ts=null;
 for(const n of [1,2,3,4,5]){const g=T.types.filter(t=>(t.tier||1)===n);if(g.length&&g.some(t=>K.by[t.id]<OK*100)){ts=g;break}}
 if(!ts)ts=T.types.filter(t=>(t.tier||1)===1);
 /* priority = marks on offer x what is still missing (marks already reflect how often it is asked) */
 return ts.slice().sort((a,b)=>mk(b)*(1-K.by[b.id]/100)-mk(a)*(1-K.by[a.id]/100)).slice(0,max||3)}
const real=x=>/33 marks/.test(x.ex.title||'');
function sesProblems(cid,ty,mode,k){const L=lrxList(cid).filter(x=>x.ty===ty);
 const rank=x=>{const tried=lrxTried(x.id),ok=lrxOk(x.id);let r=ok?200:tried?100:0;return r+(tried?(1-lrxScore(x.id))*10:0)};
 return L.map((x,i)=>({x,i,r:rank(x)})).sort((a,b)=>a.r-b.r||a.i-b.i).slice(0,k).map(o=>o.x)}
function sesBuild(cid,mode){const foc=sesFocus(cid,3),R=2,lists=foc.map(ty=>sesProblems(cid,ty,'any',R)),steps=[],used=new Set();
 for(let r=0;r<R;r++)foc.forEach((ty,i)=>{const x=lists[i][r];if(x&&!used.has(x.id)){used.add(x.id);steps.push({k:'p',ty:ty.id,id:x.id,lab:ty.t})}if(sesPages(cid,ty.id).length)steps.push({k:'t',ty:ty.id,n:1,lab:ty.t})});return steps}
const cur=()=>{const s=S.ses;return s&&!s.done?s.steps[s.i]:null};
const tyOf=(cid,id)=>lrxT(cid).types.find(t=>t.id===id);
function themeAvg(R){const rs=R.items.filter(x=>x.open);return rs.length?rs.reduce((s,x)=>s+x.pts.filter((_,i)=>x.got[i]).length/x.pts.length,0)/rs.length:0}
function sesLogStep(){const s=S.ses,st=s.steps[s.i];if(!st)return;let sc=0,note='';
 if(st.k==='t'){const R=FLS.run;sc=R&&R.items?themeAvg(R):0;if(!R||!R.items.some(x=>x.open))note='no page opened'}
 else{const r=(S.exr||{})['b:'+st.id];if(r&&r.ts>=(st.t0||0))sc=lrxScore(st.id);else{sc=0;note='not checked'}}
 s.log.push({k:st.k,ty:st.ty,lab:st.lab,id:st.id||null,sc,note,min:Math.round((Date.now()-(st.t0||Date.now()))/60000)})}
function sesRun(){const s=S.ses;if(!s)return;const st=s.steps[s.i];
 if(!st){sesFinish();return}
 st.t0=Date.now();LMS.course=s.c;LMS.mockv=false;LMS.quiz=null;LMS.lrt=null;
 if(st.k==='t'){const items=lrPick(sesPages(s.c,st.ty),st.n);if(!items.length){s.log.push({k:'t',ty:st.ty,lab:st.lab,sc:0,note:'no pages',min:0});s.i++;sesRun();return}
  LMS.lrx=null;LMS.lr=true;FLS.tab='bp';FLS.run={items,i:0,done:false,t0:Date.now(),lm:{c:s.c,k:'',lr:'*ses',ses:true}}}
 else{FLS.run=null;LMS.lr=false;LMS.lrx=st.id;LMS.lrxT0=Date.now();LMS.fromMock=false}
 save();render();window.scrollTo(0,0)}
function sesFinish(){const s=S.ses;if(!s)return;if(!s.done){s.done=true;const K=sesKnow(s.c);s.k1={safe:K?K.safe:0,all:K?K.all:0};s.te=Date.now();
  S.sesH=S.sesH||[];const sc=s.log.length?s.log.reduce((a,x)=>a+x.sc,0)/s.log.length:0;S.sesH.push({c:s.c,ts:s.te,sc:Math.round(sc*100),n:s.log.length});S.sesH=S.sesH.slice(-30)}
 FLS.run=null;LMS.lrx=null;LMS.lr=false;LMS.sesv=true;save();render();window.scrollTo(0,0)}
const badge=p=>`<span class="badge ${p<60?'red':''}">${p} %</span>`;
function sesBar(p,col){return `<div style="height:7px;border-radius:4px;background:var(--line,#e3e3e8);overflow:hidden;margin-top:5px"><div style="width:${Math.max(2,p)}%;height:100%;background:${col}"></div></div>`}
/* the end-of-session screen */
window.sesEnd=function(){const s=S.ses,cid=s.c,col=C(cid).color,K=sesKnow(cid),T=lrxT(cid);
 const sc=s.log.length?s.log.reduce((a,x)=>a+x.sc,0)/s.log.length:0,pct=Math.round(sc*100),mins=Math.max(1,Math.round(((s.te||Date.now())-s.t0)/60000));
 const rows=s.log.map(x=>`<div class="cell"><span class="t"><b>${x.k==='t'?'Theory':'Exercise'} · ${esc(sh(tyOf(cid,x.ty)||{id:x.ty,t:x.lab}))}</b><span>${x.k==='t'?'blank pages, share of the checklist recalled':'share of the marks'}${x.note?' · '+esc(x.note):''}${x.min?' · '+x.min+' min':''}</span></span>${badge(Math.round(x.sc*100))}</div>`).join('');
 const weak=s.log.filter(x=>x.sc<.6);
 const nxt=sesFocus(cid,3).map(t=>esc(sh(t))),types=T.types.filter(t=>(t.tier||1)===1).map(t=>`<div style="margin-top:10px"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:14px">${esc(sh(t))}</b><b style="white-space:nowrap">${K.by[t.id]} %</b></div><div class="mute small">problems ${K.byP[t.id]} %${K.byT[t.id]!==null?' · theory '+K.byT[t.id]+' %':''}</div>${sesBar(K.by[t.id],col)}</div>`).join('');
 const gain=K.safe-(s.k0?s.k0.safe:0);
 return `<div class="view">${navbar('Hub')}<div class="done-card" style="padding:22px 16px"><div class="tick">${ic('check')}</div><h1 class="lt" style="margin:0;font-size:28px">${pct} % retained</h1><p class="mute" style="margin:6px 0 0">this session · ${s.log.length} steps · about ${mins} min</p></div>
 <div class="card" style="margin-top:12px"><div class="stats"><div class="stat"><b>${K.safe} %</b><span>safe three now${gain>0?' · +'+gain+' this session':''}</span></div><div class="stat"><b>${s.k0?s.k0.safe:0} %</b><span>safe three before</span></div></div><p class="mute small" style="margin:10px 0 0">Safe three = supply and demand with government, perfect competition, game theory: the three questions you answer on Wednesday. Each topic counts half exercises, half theory pages.</p></div>
 <div class="sh">Steps of this session</div><div class="grp">${rows}</div>
 ${weak.length?`<p class="mute" style="margin:10px 2px 0"><b>To redo:</b> ${weak.map(x=>esc(sh(tyOf(cid,x.ty)||{id:x.ty,t:x.lab}))+(x.k==='t'?' (theory)':' (problem)')).join(' · ')}. The next session starts with the weakest topics, so they come back by themselves.</p>`:'<p class="mute" style="margin:10px 2px 0">Nothing under 60 %: the next session moves on to the next weakest topic.</p>'}
 <div class="sh">Where you stand now · safe three</div><div class="card">${types}</div>
 <p class="mute small" style="margin:10px 2px 0">Next session: ${nxt.join(' · ')}</p>
 <div style="margin-top:14px;display:flex;gap:8px"><button class="btn" data-act="sesstart" data-c="${cid}" data-k="all" style="flex:1">Next session</button><button class="btn gray" data-act="sesclose" style="flex:1">Back to the rush</button></div></div>`};
/* the card at the top of the hub */
window.sesCard=function(cid){if(!sesOn(cid))return '';const K=sesKnow(cid),col=C(cid).color,s=S.ses,live=s&&!s.done&&s.c===cid,T=lrxT(cid);
 const foc=sesFocus(cid,3),last=(S.sesH||[]).filter(x=>x.c===cid).slice(-1)[0];let here=null;
 const tiers=[1,2,3].map(n=>{const g=T.types.filter(t=>(t.tier||1)===n);if(!g.length)return null;const w=g.reduce((a,t)=>a+mk(t),0),p=Math.round(g.reduce((a,t)=>a+mk(t)*K.by[t.id],0)/w);if(here===null&&p<OK*100)here=n;return {n,g,p}}).filter(Boolean);
 const bars=tiers.map(t=>`<div style="margin-top:10px;${here!==null&&t.n>here?'opacity:.6':''}"><div style="display:flex;justify-content:space-between;gap:8px"><span style="font-size:14px;font-weight:600">Tier ${t.n}${t.n===here?' · you are here':here!==null&&t.n>here?' · later':''}</span><b style="white-space:nowrap">${t.p} %</b></div><div class="mute small">${t.g.map(sh).join(' · ')}</div>${sesBar(t.p,col)}</div>`).join('');
 return `<div class="card"><div class="eyebrow">Exam rush · one button</div><h2 class="lt" style="margin:2px 0 4px;font-size:21px">Tier 1: ${tiers[0].p} %</h2><p class="mute small" style="margin:0 0 4px">Each session mixes exercises (calculations and questions) with blank pages (theory), topic by topic, ranked by marks and by how often it is asked. Tier 1 first, until it reaches 85 %; then tier 2, then tier 3. Today: finish tier 1.</p>${bars}
 <div style="margin-top:14px">${live?`<button class="btn" data-act="sesresume" style="width:100%">Resume the session · step ${s.i+1} of ${s.steps.length}</button><button class="btn gray" data-act="sesfinish" style="width:100%;margin-top:8px">End it now and see the score</button>`:`<button class="btn" data-act="sesstart" data-c="${cid}" data-k="all" style="width:100%">Start the next session · about 1.5 h</button><p class="mute small" style="margin:6px 2px 0">Next: ${foc.map(t=>esc(sh(t))).join(' · ')}. Exercise, then blank page, topic after topic, twice round. Score at the end.</p>`}</div>${last?`<p class="mute small" style="margin:10px 2px 0">Last session: ${last.sc} % retained (${last.n} steps)</p>`:''}</div>`};
/* the buttons under a problem inside a session */
window.sesProbBar=function(cid,id){const s=S.ses,st=cur();if(!s||s.done||!st||st.k!=='p'||st.id!==id)return '';
 return `<div class="card" id="sesbar" style="margin-top:12px">${sesBarIn()}</div>`};
window.sesBarIn=function(){const s=S.ses,st=cur();if(!s||!st)return '';const r=(S.exr||{})['b:'+st.id],ok=r&&r.ts>=(st.t0||0)&&lrxOk(st.id),last=s.i+1>=s.steps.length;
 return ok?`<div style="color:#1e8e5a;font-weight:700;margin:0 0 8px">✓ Validated · exercise ${s.i+1} of ${s.steps.length}</div><button class="btn" data-act="sesnext" style="width:100%;background:#1e8e5a">${last?'Finish and see the score ›':'Next exercise ›'}</button>`:`<div class="mute small" style="margin:0 0 8px">Exercise ${s.i+1} of ${s.steps.length}. Answer every part and check: over half the marks means validated, then the next one.</div><button class="btn gray" data-act="sesnext" style="width:100%">${last?'Skip and finish ›':'Skip ›'}</button>`};
/* when a check is recorded inside a session, turn the bar green without redrawing the exercise */
if(typeof xrecord==='function'&&!window._sesWrapped){window._sesWrapped=1;const _x=xrecord;window.xrecord=xrecord=function(id,ok,p){const r=_x.apply(this,arguments);try{const st=cur();if(st&&id==='b:'+st.id){const e=document.getElementById('sesbar');if(e)e.innerHTML=sesBarIn()}}catch(e){}return r}}

window.sesEndBar=function(R){const s=S.ses;if(!(R&&R.lm&&R.lm.ses&&s&&!s.done))return '';
 return `<div style="margin-top:14px;display:flex;gap:8px"><button class="btn" data-act="sesnext" style="flex:1">${s.i+1>=s.steps.length?'Finish and see the score ›':'Next step ›'}</button><button class="btn gray" data-act="sesfinish" style="flex:1">End session</button></div><p class="mute small" style="margin:8px 2px 0">Session · step ${s.i+1} of ${s.steps.length}</p>`};
window.sesActive=()=>!!cur();
Object.assign(A,{
 sesstart(el){const c=el.dataset.c||lmCur(),mode='all',steps=sesBuild(c,mode);if(!steps.length)return;const K=sesKnow(c);
  S.ses={c,mode,steps,i:0,t0:Date.now(),k0:{safe:K?K.safe:0,all:K?K.all:0},log:[],done:false};LMS.sesv=false;LMS.course=c;sesRun()},
 sesresume(){sesRun()},
 sesnext(){const s=S.ses;if(!s||s.done)return;sesLogStep();s.i++;if(s.i>=s.steps.length)sesFinish();else sesRun()},
 sesfinish(){const s=S.ses;if(!s||s.done){return}
  const st=s.steps[s.i];const R=FLS.run;if(st&&((st.k==='t'&&R&&R.items&&R.items.some(x=>x.open))||(st.k==='p'&&(S.exr||{})['b:'+st.id]&&S.exr['b:'+st.id].ts>=(st.t0||0))))sesLogStep();sesFinish()},
 sesclose(){LMS.sesv=false;LMS.lrx=null;LMS.lr=false;FLS.run=null;render();window.scrollTo(0,0)}
});
window.sesKnow=sesKnow;window.sesFocus=sesFocus;
})();
