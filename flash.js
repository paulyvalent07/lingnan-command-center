/* ---------- Review sheets (one ultra-short card per chapter) + Blank page (recall the points from a keyword) ----------
   Data: FLASH['BUS2105:4']={t:'short title',k:[[keyword,[point,...]],...]}  (see flashdata*.js) */
const FLS={tab:'sheets',course:'BUS2105',all:false,open:{},bpc:'BUS2105',bpch:'all',run:null};
const flT=()=>{if(!S.fl)S.fl={bp:{}};S.fl.bp=S.fl.bp||{};return S.fl};
const flMerge=(a,b)=>{const bp=Object.assign({},a&&a.bp);Object.entries((b&&b.bp)||{}).forEach(([k,v])=>{const y=bp[k];if(!y||(v.ts||0)>=(y.ts||0))bp[k]=v});return {bp}};
const flShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function flChapters(course){
 const out=[];Object.keys(typeof FLASH==='undefined'?{}:FLASH).forEach(k=>{const [c,n]=k.split(':');if(c!==course)return;out.push({key:k,c,n:+n,d:FLASH[k]})});
 return out.sort((x,y)=>x.n-y.n)}
function flTitle(c,n){const L=(typeof CONTENT!=='undefined'&&CONTENT.courses[c]&&CONTENT.courses[c].lessons[n]);return L?L.title:'Chapter '+n}
function flTotal(c){return (typeof CONTENT!=='undefined'&&CONTENT.courses[c])?Object.keys(CONTENT.courses[c].lessons).length:0}
function flCount(){let n=0;COURSES.forEach(c=>n+=flChapters(c.id).length);return n}
function flTileSub(){const n=flCount();return n?n+' sheets · blank page':'Sheets and blank page'}
const flPts=d=>d.k.reduce((s,x)=>s+x[1].length,0);
/* ----- sheets ----- */
const FLTONE=[['#EEEDFE','#26215C','#534AB7'],['#E1F5EE','#04342C','#0F6E56'],['#FAEEDA','#412402','#854F0B'],['#E6F1FB','#042C53','#185FA5'],['#FBEAF0','#4B1528','#993556'],['#FCEBEB','#501313','#A32D2D']];
function flPoint(p){const i=p.indexOf(' => ');if(i<0)return `<li>${esc(p)}</li>`;return `<li class="flpr"><span class="flg">${esc(p.slice(0,i))}</span><span>${esc(p.slice(i+4))}</span></li>`}
function flSheet(ch){
 const d=ch.d,col=C(ch.c).color;
 let h='';
 if(d.f)h+=`<div class="flf"><div class="fle">Core formula</div><div class="flfx">${esc(d.f[0])}</div>${d.f[1]?`<div class="flfn">${esc(d.f[1])}</div>`:''}</div>`;
 h+='<div class="flgr">'+d.k.map(([w,p,t],i)=>{const T=FLTONE[(t===undefined?i:t)%FLTONE.length];return `<div class="flk" style="background:${T[0]};color:${T[1]}"><b style="color:${T[2]}">${esc(w)}</b><ul>${p.map(flPoint).join('')}</ul></div>`}).join('')+'</div>';
 if(d.ex)h+=`<div class="flex"><b>Exam example</b>${esc(d.ex)}</div>`;
 h+=`<button class="btn tint fllnk" data-act="open" data-v="lesson" data-p="${ch.key}">${ic('book')} Go deeper: open the full lesson</button><div class="flnt">Time spent reading it counts as review time.</div>`;
 return h}
function flCard(ch,open){
 const col=C(ch.c).color,id=ch.key;
 const head=`<button class="flh" data-act="flopen" data-k="${id}"><span class="flb" style="background:${col}">${ch.n}</span><span class="flt"><b>${esc(ch.d.t||flTitle(ch.c,ch.n))}</b><span>${ch.d.k.length} keywords</span></span>${ic(open?'chevd':'chev','chev')}</button>`;
 if(!open)return `<div class="card flc">${head}</div>`;
 return `<div class="card flc open">${head}<div class="flbd">${flSheet(ch)}</div></div>`}
function flSheets(){
 const chips=`<div class="chips" style="margin:0 0 12px;overflow-x:auto">${COURSES.map(c=>`<button class="chip ${FLS.course===c.id?'on':''}" style="--c:${c.color}" data-act="flcourse" data-k="${c.id}"><i></i>${c.short}</button>`).join('')}</div>`;
 const chs=flChapters(FLS.course),tot=flTotal(FLS.course);
 const bar=`<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 2px 10px"><span class="mute small">${chs.length} of ${tot} chapters${chs.length?' · '+chs.reduce((s,c)=>s+flPts(c.d),0)+' points':''}</span>${chs.length?`<button class="btn sm gray" data-act="flall">${FLS.all?'Collapse all':'Read whole course'}</button>`:''}</div>`;
 const list=chs.length?chs.map(ch=>flCard(ch,FLS.all||FLS.open[ch.key])).join(''):`<div class="empty"><b>No sheet yet</b><span class="mute small">This course is being written.</span></div>`;
 return chips+bar+list}
/* ----- the matching part of the full lesson, shown under a revealed blank page ----- */
const FLSTOP=new Set(['the','and','for','with','theory','model','vs','how','what','are','its','not','your','that','this','from','into','one','two','all','use','using','about']);
function flTok(t){return String(t||'').toLowerCase().replace(/[^a-z0-9→ ]+/g,' ').split(/\s+/).filter(w=>w.length>2&&!FLSTOP.has(w))}
function flSections(c,n){
 const d=typeof courseDoc==='function'?courseDoc(c):null,L=d&&d.lessons&&d.lessons[n];if(!L||!L.notes)return [];
 const FR=typeof LMS!=='undefined'&&LMS.fr&&typeof LESSFR!=='undefined'&&LESSFR[c+':'+n];
 const out=[];let cur=null;
 const TR=typeof FLS!=='undefined'&&FLS.run&&FLS.run.lm&&typeof lmTrim==='function',SRC=FR||L.notes;
 (TR?lmTrim(c+':'+n,SRC):SRC).forEach(b=>{if(b.t==='h'&&b.l<=2){cur={h:b.x,b:[b]};out.push(cur)}else{if(!cur){cur={h:'',b:[]};out.push(cur)}cur.b.push(b)}});
 return out.filter(x=>x.b.length>1||x.h)}
function flCourseText(it){
 const secs=flSections(it.c,it.n);if(!secs.length)return '';const FRM=typeof LMS!=='undefined'&&LMS.fr;
 const body=x=>`<div class="doc flcrs">${blocksHtml(x.b,{})}</div>`;
 const tk=flTok(it.kw||it.w);let best=[];
 if(it.kind!=='ch'&&tk.length){
  best=secs.map((x,i)=>{const h=flTok(x.h),t=flTok(x.b.map(b=>b.x||'').join(' '));let s=0;tk.forEach(w=>{if(h.includes(w))s+=6;s+=Math.min(t.filter(y=>y===w).length,6)});return {x,i,s}}).filter(y=>y.s>0).sort((a,b)=>b.s-a.s).slice(0,2).sort((a,b)=>a.i-b.i)}
 const L=flTitle(it.c,it.n);
 const rel=best.map((y,k)=>`<details class="flrel" ${k===0?'open':''}><summary>${esc(y.x.h?String(y.x.h).replace(/\*\*/g,''):'Related part')}</summary>${body(y.x)}</details>`).join('');
 const whole=`<details class="flrel"><summary>${FRM?(best.length?'Chapitre entier':'Le chapitre complet'):(best.length?'Whole chapter':'The full chapter')} · ${esc(L)}</summary>${secs.map(body).join('')}</details>`;
 return `<div class="card" style="margin-top:12px"><div class="card-h"><h3>${FRM?'Du cours':'From the course'}</h3><span class="mute small">${FRM?'pour comprendre ce que tu as raté':'to understand what you missed'}</span></div>${rel}${whole}</div>`}
/* ----- blank page ----- */
function flPool(course,chn){
 const items=[];
 (course==='all'?COURSES.map(c=>c.id):[course]).forEach(c=>{
  flChapters(c).forEach(ch=>{
   if(chn!=='all'&&String(ch.n)!==String(chn))return;
   const t=ch.d.t||flTitle(c,ch.n);
   items.push({id:ch.key+':*',c,n:ch.n,kind:'ch',w:t,pts:ch.d.k.map(x=>x[0])});
   ch.d.k.forEach((x,i)=>items.push({id:ch.key+':'+i,c,n:ch.n,kind:'th',w:x[0],pts:x[1],ctx:t}))})});
 return items}
function flPick(items,n){
 if(typeof lrIsHid==='function')items=items.filter(x=>!lrIsHid(x.id));
 const B=flT().bp,day=today();
 const sc=it=>{const r=B[it.id];if(!r)return -1+Math.random()*.5;const age=(Date.now()-(r.ts||0))/864e5;return r.s*100+Math.min(age,30)*-1+Math.random()*8-(day===dkey(r.ts)?60:0)};
 return items.map(it=>({it,s:sc(it)})).sort((a,b)=>a.s-b.s).slice(0,n).map(x=>Object.assign({},x.it,{got:{},open:false,txt:''}));
}
function flBp(){
 const R=FLS.run;
 if(R&&R.done)return flEnd(R);
 if(R)return flRun(R);
 const pool=flPool(FLS.bpc,FLS.bpch),B=flT().bp,seen=pool.filter(x=>B[x.id]).length;
 const chips=`<div class="chips" style="margin:0 0 12px;overflow-x:auto">${COURSES.map(c=>`<button class="chip ${FLS.bpc===c.id?'on':''}" style="--c:${c.color}" data-act="flbpc" data-k="${c.id}"><i></i>${c.short}</button>`).join('')}<button class="chip ${FLS.bpc==='all'?'on':''}" style="--c:var(--accent)" data-act="flbpc" data-k="all"><i></i>All</button></div>`;
 const chs=FLS.bpc==='all'?[]:flChapters(FLS.bpc);
 const sel=FLS.bpc==='all'?'':`<select data-flsel="1" style="width:100%;margin:0 0 12px;padding:11px 12px;border-radius:12px;border:0;background:var(--card);color:var(--label);font-size:16px"><option value="all">All chapters</option>${chs.map(c=>`<option value="${c.n}" ${String(FLS.bpch)===String(c.n)?'selected':''}>Ch ${c.n} · ${esc(c.d.t||flTitle(c.c,c.n))}</option>`).join('')}</select>`;
 const wk=pool.filter(x=>B[x.id]&&B[x.id].s<.6).length;
 return `<p class="mute" style="margin:0 2px 12px">We give you a title or a theory. You write everything you would put on the exam page, then check yourself against the sheet.</p>${chips}${sel}
 <div class="card"><div class="stats" style="margin-bottom:12px"><div class="stat"><b>${pool.length}</b><span>prompts</span></div><div class="stat"><b>${seen}</b><span>tried</span></div><div class="stat"><b>${wk}</b><span>to redo</span></div></div>
 <button class="btn" data-act="flstart" ${pool.length?'':'disabled'} style="width:100%">${pool.length?'Start · 8 prompts (weakest first)':'No sheet yet for this choice'}</button></div>`}
function flRun(R){
 const it=R.items[R.i],col=C(it.c).color,tot=it.pts.length,got=it.pts.filter((_,i)=>it.got[i]).length;
 const cen=typeof LMLASTM!=='undefined'&&LMLASTM[it.c]&&(LMLASTM[it.c].central?String(it.id).startsWith('LR:'):(LMLASTM[it.c].model&&String(it.id).startsWith('LR:rec')));
 const ph=cen?'Write the answer from memory, in full sentences, exactly as you would write it on the exam page. Then reveal the model answer and tick each part you had.':it.kind==='kn'?'Write everything you know on this topic: definitions, lists, pros and cons, steps…':it.kind==='ch'?'Write every keyword, theory and formula you would think of for this chapter…':it.kind==='ask'?'Write the answer plan you would put on the exam page: theory, steps, links to the case…':'Write every point you must remember for this keyword…';
 const head=`<div class="wexh" style="margin-bottom:10px"><div><b>${R.i+1} / ${R.items.length}</b><span class="mute small"> · ${C(it.c).short}${it.n?' · Ch '+it.n:''}</span></div><span style="display:flex;gap:6px"><button class="btn sm gray" data-act="lrdel">Remove</button><button class="btn sm gray" data-act="rdpause">Pause</button><button class="btn sm gray" data-act="flquit">Stop</button></span></div>`;
 const prompt=`<div class="card" style="border-left:5px solid ${col};margin-bottom:12px"><div class="eyebrow">${cen?(/^(Write|Recite)/.test(it.w)?it.w.split(':')[0]:'Blank page'):it.kind==='ch'?'Chapter':it.kind==='ask'?'Exam question':it.kind==='kn'?'Knowledge':'Keyword'}${it.ctx?' · '+esc(it.ctx):''}</div><h1 class="lt" style="margin:4px 0 0;font-size:${it.kind==='ask'||it.kind==='kn'?'20':'26'}px">${esc(cen?it.w.replace(/^(Write the answer|Recite):\s*/,'').replace(/^./,m=>m.toUpperCase()):it.w)}</h1></div>`;
 const ta=`<textarea class="pcta bpta" data-flta="1" rows="7" ${it.th?`style="height:${it.th}px"`:''} placeholder="${ph}">${esc(it.txt)}</textarea>`;
 if(!it.open)return `<div class="view">${navbar('Blank page')}${head}${prompt}${ta}<div style="margin-top:12px;display:flex;gap:8px"><button class="btn" data-act="flreveal" style="flex:1">${cen?'Reveal the model answer':'Reveal the sheet'}</button></div></div>`;
 const rows=it.pts.map((p,i)=>`<button class="flp ${it.got[i]?'ok':''}" data-act="flgot" data-i="${i}"><span class="flx">${it.got[i]?ic('check'):''}</span><span>${esc(p)}</span></button>`).join('');
 return `<div class="view">${navbar('Blank page')}${head}${prompt}${ta}
 <div class="card" style="margin-top:12px"><div class="card-h"><h3>${cen?'The model answer':'The sheet'}</h3><span class="mute small">${got} of ${tot} had</span></div><p class="mute small" style="margin:0 0 8px">${cen?'Tap each part you had written. Anything left grey counts as missed. Then read the whole answer aloud once.':'Tap what you wrote down. Anything left grey counts as missed.'}</p>${rows}</div>
 ${flCourseText(it)}
 <div style="margin-top:12px"><button class="btn" data-act="flnext" style="width:100%">${R.i<R.items.length-1?'Next':'Finish'}</button></div></div>`}
function flEnd(R){
 const rs=R.items.filter(x=>x.open),avg=rs.length?rs.reduce((s,x)=>s+x.pts.filter((_,i)=>x.got[i]).length/x.pts.length,0)/rs.length:0;
 const rows=rs.map(x=>{const g=x.pts.filter((_,i)=>x.got[i]).length;return `<div class="cell"><span class="t"><b>${esc(x.w)}</b><span>${C(x.c).short}${x.n?' · Ch '+x.n:''} · ${g} of ${x.pts.length}</span></span><span class="badge ${g/x.pts.length<.6?'red':''}">${Math.round(g/x.pts.length*100)} %</span></div>`}).join('');
 return `<div class="view">${navbar('Blank page')}<div class="done-card" style="padding:22px 16px"><div class="tick">${ic('check')}</div><h1 class="lt" style="margin:0;font-size:26px">${Math.round(avg*100)} % recalled</h1><p class="mute" style="margin:6px 0 0">${rs.length} prompts · the weak ones come back first</p></div>
 <div class="grp" style="margin-top:14px">${rows}</div>${(typeof sesEndBar==='function'&&sesEndBar(R))||`<div style="margin-top:14px;display:flex;gap:8px"><button class="btn" data-act="flagain" style="flex:1">Another round</button><button class="btn gray" data-act="flend" style="flex:1">Done</button></div>`}</div>`}
function vFl(){
 const tabs=`<div class="segc" style="margin:8px 0 14px">${[['sheets','Sheets'],['bp','Blank page']].map(([k,l])=>`<button class="${FLS.tab===k?'on':''}" data-act="fltab" data-k="${k}">${l}</button>`).join('')}</div>`;
 if(FLS.run)return FLS.tab==='bp'?flBp():'';
 return `<div class="view">${navbar('Hub')}${title('Review sheets','One card per chapter, then test yourself')}${tabs}${FLS.tab==='sheets'?flSheets():flBp()}</div>`}
function flSave(R){const it=R.items[R.i];if(!it.open)return;const g=it.pts.filter((_,i)=>it.got[i]).length,B=flT().bp;B[it.id]={n:((B[it.id]&&B[it.id].n)||0)+1,s:g/it.pts.length,ts:Date.now()};save()}
function flKeep(){const R=FLS.run,ta=document.querySelector('textarea[data-flta]');if(R&&ta&&R.items[R.i])R.items[R.i].th=ta.offsetHeight}
document.addEventListener('input',e=>{const el=e.target;if(!el||!el.dataset)return;if(el.dataset.flta&&FLS.run)FLS.run.items[FLS.run.i].txt=el.value});
document.addEventListener('change',e=>{const el=e.target;if(el&&el.dataset&&el.dataset.flsel){FLS.bpch=el.value;render()}});
Object.assign(A,{
 flgo(el){FLS.tab='sheets';FLS.course=el.dataset.c;FLS.all=false;FLS.open=el.dataset.k?{[el.dataset.k]:true}:{};FLS.run=null;hist.push([view,param]);view='fl';render();window.scrollTo(0,0)},
 fltab(el){FLS.tab=el.dataset.k;render()},
 flcourse(el){FLS.course=el.dataset.k;FLS.all=false;render()},
 flopen(el){const k=el.dataset.k;FLS.open[k]=!FLS.open[k];render()},
 flall(){FLS.all=!FLS.all;if(!FLS.all)FLS.open={};render()},
 flbpc(el){FLS.bpc=el.dataset.k;FLS.bpch='all';render()},
 flstart(){const it=flPick(flPool(FLS.bpc,FLS.bpch),8);if(!it.length)return;FLS.run={items:it,i:0,done:false,t0:Date.now()};render();window.scrollTo(0,0)},
 flreveal(){const R=FLS.run;flKeep();R.items[R.i].open=true;const y=window.scrollY;render();window.scrollTo(0,y)},
 flgot(el){const it=FLS.run.items[FLS.run.i],i=+el.dataset.i;flKeep();it.got[i]=!it.got[i];const y=window.scrollY;render();window.scrollTo(0,y)},
 flnext(){const R=FLS.run;flSave(R);if(R.i<R.items.length-1){R.i++;render();window.scrollTo(0,0)}else{if(R.lm&&R.lm.ses&&typeof A.sesnext==='function'){A.sesnext();return}R.done=true;render();window.scrollTo(0,0)}},
 flquit(){const R=FLS.run;if(R&&R.lm&&R.lm.ses&&typeof A.sesfinish==='function'){if(R.items[R.i]&&R.items[R.i].open)flSave(R);A.sesfinish();return}R.items=R.items.slice(0,R.i+(R.items[R.i].open?1:0)).filter(x=>x.open);if(R.items.length){R.items.forEach((x,i)=>{R.i=i;flSave(R)});R.i=0;R.done=true}else FLS.run=null;render();window.scrollTo(0,0)},
 flagain(){const L=FLS.run&&FLS.run.lm;if(L&&L.lr){A.lrgo({dataset:{c:L.c,k:L.lr}});return}if(L){A.lmbp({dataset:{c:L.c,k:L.k||''}});return}FLS.run=null;A.flstart()},
 flend(){FLS.run=null;render();window.scrollTo(0,0)}
});
VMAP.fl=vFl;
