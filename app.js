'use strict';
/* Lingnan Command Center · Apple-style rebuild
   Today (one big Deep Work button) -> pick lessons -> session screen opens the course page */
const KEY='lu-command-center-v1';
const COURSES=[
 {id:'BUS1103',name:'Financial Accounting',short:'Accounting',color:'var(--s1)',ic:'calc'},
 {id:'BUS2108',name:'Global Business Environment',short:'GBE',color:'var(--s2)',ic:'globe'},
 {id:'BUS2205',name:'Marketing Management',short:'Marketing',color:'var(--s3)',ic:'target'},
 {id:'BUS2105',name:'Microeconomics',short:'Micro',color:'var(--s4)',ic:'trend'},
 {id:'BUS2202',name:'Organisational Behaviour',short:'OB',color:'var(--s5)',ic:'people'}
];
const KINDS={L:{n:'Lesson',color:'var(--s1)',ic:'doc'},E:{n:'Exercises',color:'var(--s2)',ic:'clip'},M:{n:'Mock / review',color:'var(--s3)',ic:'flag'},A:{n:'Assignment',color:'var(--s4)',ic:'pen'},F:{n:'Free work',color:'var(--l2)',ic:'timer'}};
const GRADES=['A+','A','A-','B+','B','B-','C+','C'];
const STAGES=[1,3,7,14,30];
const WORK=50*60,BREAK=10*60;
const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const uid=()=>Math.random().toString(36).slice(2,10);
const dkey=d=>new Date(d).toLocaleDateString('sv');
const today=()=>dkey(Date.now());
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const C=id=>COURSES.find(c=>c.id===id)||{id,short:'All',name:'All courses',color:'var(--l2)',ic:'book'};
const fmt=m=>{m=Math.round(m);return Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')};
const fmtMS=s=>{s=Math.max(0,Math.ceil(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const fmtHMS=s=>{s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return [h,m,x].map(n=>String(n).padStart(2,'0')).join(':')};
const FOCUS={1:'😕',2:'🙂',3:'🔥'};
const $=id=>document.getElementById(id);

/* ---------- icons (custom line icons in the SF Symbols style) ---------- */
const IC={
 play:'<path d="M8 5.3v13.4a.7.7 0 001.05.6l11-6.7a.7.7 0 000-1.2l-11-6.7A.7.7 0 008 5.3z"/>',
 timer:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4.2l2.6 1.6M9.5 3h5"/>',
 book:'<path d="M5 4.5A1.5 1.5 0 016.5 3H19v15H6.5A1.5 1.5 0 005 19.5zM5 19.5A1.5 1.5 0 006.5 21H19v-3"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="3.2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 chart:'<path d="M6 20v-8M12 20V5M18 20v-5" stroke-width="2.6"/>',
 more:'<circle cx="12" cy="12" r="9"/><path d="M8 12h.01M12 12h.01M16 12h.01" stroke-width="2.8"/>',
 check:'<path d="M5.5 12.5l4.2 4.2L18.5 7.5"/>',
 chev:'<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
 chevl:'<path d="M14.5 5.5L8 12l6.5 6.5"/>',
 chevd:'<path d="M5.5 9.5L12 16l6.5-6.5"/>',
 x:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 doc:'<path d="M7 3h7l4.5 4.5V20a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z"/><path d="M14 3v4.5h4.5M9 12.5h6M9 16h6"/>',
 grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>',
 pawn:'<circle cx="12" cy="7.5" r="3"/><path d="M9.5 12.5h5M10.3 12.5c0 3-1.8 4-1.8 6.5h7c0-2.5-1.8-3.5-1.8-6.5M7.5 21h9"/>',
 cards:'<rect x="3.5" y="7" width="13" height="13" rx="2.5"/><path d="M7.5 4h11a2 2 0 012 2v11"/>',
 clip:'<rect x="5" y="4.5" width="14" height="16.5" rx="3"/><path d="M9 3.5h6v3H9zM9 12h6M9 16h3.5"/>',
 flag:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.2"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.4"/><circle cx="12" cy="12" r=".6"/>',
 pen:'<path d="M4.5 19.5l.9-4L16.8 4.2a1.7 1.7 0 012.4 0l.6.6a1.7 1.7 0 010 2.4L8.5 18.6z"/>',
 calc:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" stroke-width="2.4"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 trend:'<path d="M3.5 17l5.5-6 4 4 7-8M15.5 7H20.5V12"/>',
 bulb:'<path d="M9.5 18h5M10.5 21h3M12 3.2a6 6 0 0 0-3.7 10.7c.4.3.7.8.7 1.3V16h6v-.8c0-.5.3-1 .7-1.3A6 6 0 0 0 12 3.2z"/>',
 people:'<circle cx="9" cy="8.5" r="3"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M16 5.8a3 3 0 010 5.4M18.5 14c1.6.7 2.5 2.3 2.5 4.5"/>',
 flame:'<path d="M12 3c1 3.5 5.5 5.5 5.5 10.2a5.5 5.5 0 01-11 0c0-2.2 1-3.4 2.2-4.4.2 1.4.9 2.2 2 2.4-.6-3 0-5.2 1.3-8.2z"/>',
 redo:'<path d="M20 12a8 8 0 11-2.4-5.7M20 4v4.6h-4.6"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
 cap:'<path d="M2.5 9.5L12 5l9.5 4.5L12 14zM6.5 11.8V16c0 1 2.5 2.5 5.5 2.5s5.5-1.5 5.5-2.5v-4.2"/>',
 cup:'<path d="M5 9h11v5a4 4 0 01-4 4H9a4 4 0 01-4-4zM16 10h1.5a2.5 2.5 0 010 5H16M8 3.5v2M12 3.5v2"/>',
 sync:'<path d="M4 12a8 8 0 0113.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 01-13.7 5.6L4 15.5M4 20v-4.5h4.5"/>',
 down:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8h.01" stroke-width="2.4"/>'
};
const FILLED=new Set(['play']);
const ic=(n,extra='')=>`<svg class="ic ${FILLED.has(n)?'f':''} ${extra}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;

/* ---------- state ---------- */
function mergeDl(saved,hide,ed){
 hide=hide||{};ed=ed||{};const off=new Set(DEADLINES.map(x=>x.id)),seen=new Set();
 const ov=x=>ed[x.id]&&ed[x.id].f?Object.assign({},x,ed[x.id].f):x,gone=x=>ed[x.id]&&ed[x.id].del;
 const out=DEADLINES.filter(x=>!hide[x.id]&&!gone(x)).map(x=>ov(Object.assign({},x,{off:1})));
 (saved||[]).forEach(x=>{if(!off.has(x.id)&&!x.off&&!seen.has(x.id)&&!gone(x)){seen.add(x.id);out.push(ov(x))}});
 return out;
}
let S=load();
function load(){
 let d={};
 try{d=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
 const st=Object.assign({daily:4,weekly:24,theme:'auto',target:{},confidence:{},quota:{0:6,1:3,2:0,3:6,4:6,5:6,6:6}},d.settings||{});
 if(st.weekly===20)st.weekly=24;
 COURSES.forEach(c=>{if(!st.target[c.id])st.target[c.id]='A-';if(st.confidence[c.id]==null)st.confidence[c.id]=0});
 const s=Object.assign({sessions:[],redo:[],deadlines:[],active:null,course:'BUS1103',planDone:{},extraPlan:[],brk:null,auto:{},mod:0,reads:[],mast:{},cards:{},xcards:[],flags:{},edits:{},exr:{},pedit:{},eff:{},dedit:{}},d,{settings:st});
 if(!s.mig2){const q=st.quota;Object.keys(q).forEach(k=>{if(q[k]===5)q[k]=6});s.extraPlan=(s.extraPlan||[]).filter(p=>!(p.course==='BUS2202'&&p.lid&&!(s.planDone||{})[p.id]));Object.keys(s.auto||{}).forEach(k=>{if(k.indexOf('BUS2202:')===0)delete s.auto[k]});s.mig2=1}
 Object.keys(s.mast||{}).forEach(k=>{if(s.mast[k]&&s.mast[k].p<100&&s.planDone[k])delete s.planDone[k]});
 s.dlHide=s.dlHide||{};s.dedit=s.dedit||{};s.deadlines=mergeDl(s.deadlines,s.dlHide,s.dedit);
 if(s.active&&s.active.mode==='block'&&!s.active.items){s.active.items=[s.active.planId];s.active.cur=s.active.planId;s.active.tab='lesson'}
 return s;
}
function tomb(id){S.del=S.del||{};S.del[id]=Date.now()} /* deletion record: synced so a deleted item never comes back from another device */
function save(){S.mod=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(typeof schedulePush==='function')schedulePush()}

let view='today',param=null,hist=[],insR='d',insM='all',lTab='lesson',wakeLock=null,sessOpen=false,P=null,hud=false;
const TABS=[['today','Today','timer'],['courses','Courses','book'],['insights','Insights','chart'],['hub','Hub','grid'],['more','More','more']];
const SUB=['redo','plan','sessions','targets','data'];
function tabOn(k){return view===k||(k==='hub'&&['cards','study','timetable','tage','tmrun','deb','wri','wex','wfb','crit','news','nstory','orals','oral','stage','ielts','hk','fl','lm','lmfr'].includes(view))||(k==='courses'&&(view==='course'||view==='lesson'))||(k==='more'&&SUB.includes(view))}
function setTheme(t){S.settings.theme=t;document.documentElement.dataset.theme=t;save()}
function tabbar(){$('tabbar').innerHTML=TABS.map(([k,l,i])=>`<button data-tab="${k}" class="${tabOn(k)?'on':''}" aria-label="${l}">${ic(i)}<span>${l}</span></button>`).join('')}

/* ---------- time helpers ---------- */
function minsOn(day,course){return S.sessions.filter(s=>dkey(s.start)===day&&(!course||s.course===course)).reduce((a,s)=>a+s.minutes,0)}
const mastOf=id=>S.mast&&S.mast[id]?S.mast[id].p:null;
const mastTxt=id=>{const m=mastOf(id);return m==null?'':' · '+m+'%'};
function readMin(day,course){return Math.floor(S.reads.filter(r=>r.day===day&&(!course||r.course===course)).reduce((a,r)=>a+r.sec,0)/60)}
function weekStart(d=new Date()){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function weekDays(off=0){const w=weekStart();w.setDate(w.getDate()+off*7);return [...Array(7)].map((_,i)=>{const d=new Date(w);d.setDate(w.getDate()+i);return dkey(d)})}
function streak(){let n=0,d=new Date();if(!minsOn(dkey(d)))d.setDate(d.getDate()-1);while(minsOn(dkey(d))>0){n++;d.setDate(d.getDate()-1)}return n}
function activeSecs(){const a=S.active;return a?((a.endTs||a.pausedAt||Date.now())-a.startTs-(a.pms||0))/1000:0}
function nextDeadline(course){const now=Date.now();return S.deadlines.filter(d=>(d.course===course||d.course==='ALL')&&new Date(d.when)>now).sort((a,b)=>new Date(a.when)-new Date(b.when))[0]}
function countdown(when){const ms=new Date(when)-Date.now();if(ms<0)return'passed';const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5);return d>0?`${d} d ${h} h`:`${h} h`}
function urgent(when){const ms=new Date(when)-Date.now();return ms>0&&ms<4*864e5}
function whenLabel(date){
 const t=today();if(date===t)return'Today';
 const tm=new Date();tm.setDate(tm.getDate()+1);if(date===dkey(tm))return'Tomorrow';
 const l=new Date(date+'T12:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
 return date<t?'Overdue · '+l:l;
}

/* ---------- plan, lessons, "most behind" ---------- */
function planAll(){const E=S.pedit||{};return (typeof PLAN!=='undefined'?PLAN:[]).concat(S.extraPlan||[]).filter(p=>!(E[p.id]&&E[p.id].del)).map(p=>E[p.id]&&E[p.id].f?Object.assign({},p,E[p.id].f):p)}
function itemsOn(day){return planAll().filter(p=>p.date===day)}
function overdue(){const t=today();return planAll().filter(p=>p.date<t&&!S.planDone[p.id])}
function todayList(){return overdue().concat(itemsOn(today()))}
function nextBlock(){
 const l=todayList().find(p=>!S.planDone[p.id]);if(l)return l;
 return planAll().filter(p=>p.date>today()&&!S.planDone[p.id]).sort((a,b)=>a.date.localeCompare(b.date))[0];
}
function quotaOf(day){const q=(S.settings.quota||{})[new Date(day+'T12:00').getDay()];return q==null?5:q}
function exSet(key){return key&&typeof EXERCISES!=='undefined'?EXERCISES[key]:null}
const cleanTitle=t=>String(t).replace(/\s*·\s*official.*$/,'').replace(/\s*\(\d\/\d\)\s*$/,'').replace(/^Ch\.[\d\-& ]+\s*·\s*/,'').replace(/\s*·\s*exercises$/,'');
const noOff=t=>String(t).replace(/\s*·\s*official.*$/,'');
const shortTitle=t=>noOff(t).replace(/\s*\(\d\/\d\)\s*$/,'');
const pLids=p=>p.lids||(p.lid?[p.lid]:[]);
function lessonsOf(course){
 const m=new Map();
 planAll().filter(p=>p.course===course).sort((a,b)=>a.date.localeCompare(b.date)).forEach(p=>{
  pLids(p).forEach(lid=>{
   if(!m.has(lid))m.set(lid,{id:lid,course,num:lid.split(':')[1],title:null,L:[],E:[]});
   const l=m.get(lid);(p.kind==='L'?l.L:l.E).push(p);
   if(p.kind==='L'&&!l.title)l.title=cleanTitle(p.title);
  });
 });
 const doc=courseDoc(course);
 if(doc&&doc.lessons)Object.keys(doc.lessons).forEach(num=>{const id=course+':'+num;if(!m.has(id))m.set(id,{id,course,num,title:doc.lessons[num].title,L:[],E:[],unplanned:true})});
 const rank=l=>/^\d+$/.test(l.num)?+l.num:/^x/.test(l.num)?900:500;
 return [...m.values()].map(l=>{if(!l.title)l.title=(/^\d+$/.test(l.num)?'Chapter '+l.num:'Lesson');return l}).sort((a,b)=>rank(a)-rank(b));
}
const lessonName=l=>(/^\d+$/.test(l.num)?'Ch.'+l.num+' · ':'')+l.title;
function lessonProg(l){const n=(a)=>a.filter(p=>S.planDone[p.id]).length;return {Lt:l.L.length,Ld:n(l.L),Et:l.E.length,Ed:n(l.E)}}
function courseStat(cid){
 const t=today(),b=planAll().filter(p=>p.course===cid),nd=nextDeadline(cid),ndDay=nd?dkey(nd.when):null;
 const over=b.filter(p=>p.date<t&&!S.planDone[p.id]).length;
 const rem=b.filter(p=>!S.planDone[p.id]&&(!ndDay||p.date<=ndDay)).length;
 const days=nd?Math.max(1,Math.ceil((new Date(nd.when)-Date.now())/864e5)):30;
 return {over,rem,nd,pressure:rem/days,done:b.filter(p=>S.planDone[p.id]).length,total:b.length};
}
/* the course you are most behind on, and the block to start with */
function suggest(){
 const un=planAll().filter(unfinished).sort((x,y)=>S.mast[x.id].p-S.mast[y.id].p||S.mast[x.id].ts-S.mast[y.id].ts)[0];
 if(un)return {course:un.course,item:un,why:`To finish · ${S.mast[un.id].p}% mastered`,behind:false,unfinished:true};
 const st=COURSES.map(c=>Object.assign({c},courseStat(c.id)));
 const behind=st.filter(x=>x.over>0).sort((a,b)=>b.over-a.over||b.pressure-a.pressure)[0];
 if(behind){
  const it=planAll().filter(p=>p.course===behind.c.id&&!S.planDone[p.id]).sort((a,b)=>a.date.localeCompare(b.date))[0];
  return {course:behind.c.id,item:it,why:`${behind.over} block${behind.over>1?'s':''} behind schedule`,behind:true};
 }
 const nb=nextBlock();
 if(!nb)return null;
 const s=courseStat(nb.course);
 return {course:nb.course,item:nb,why:nb.date===today()?"On today's plan":(s.nd?`${s.nd.title} in ${countdown(s.nd.when)}`:'Next in your plan'),behind:false};
}
const unfinished=p=>!!(S.mast&&S.mast[p.id]&&S.mast[p.id].p<100);
function pickItems(cid){
 return planAll().filter(p=>p.course===cid&&(!S.planDone[p.id]||unfinished(p))).sort((a,b)=>(unfinished(b)-unfinished(a))||(unfinished(a)&&unfinished(b)?(S.mast[a.id].p-S.mast[b.id].p||S.mast[a.id].ts-S.mast[b.id].ts):0)||a.date.localeCompare(b.date)).slice(0,14);
}

/* ---------- content from the Word files ---------- */
const MOCKD={};
function courseDoc(cid){const d=(typeof CONTENT!=='undefined'&&CONTENT.courses&&CONTENT.courses[cid])||null;
 if(typeof MOCKS==='undefined'||!MOCKS[cid])return d;
 if(!MOCKD[cid]||MOCKD[cid].base!==d)MOCKD[cid]={base:d,doc:Object.assign({},d||{},{lessons:Object.assign({},(d&&d.lessons)||{},{xmock:MOCKS[cid]})})};
 return MOCKD[cid].doc}
function blocksHtml(arr,ctx){
 let out='',ul=false,ti=0,pend='';
 for(const b of arr){
  if(b.t!=='li'&&ul){out+='</ul>';ul=false}
  if(b.t==='h'){out+=pend;pend=ctx&&ctx.course&&typeof mfFor==='function'?mfFor(ctx.course,ctx.num,b.x):'';out+=b.l<=2?`<h4>${md(b.x)}</h4>`:`<h5>${md(b.x)}</h5>`}
  else if(b.t==='p')out+=`<p>${md(b.x)}</p>`;
  else if(b.t==='li'){if(!ul){out+='<ul>';ul=true}out+=`<li>${md(b.x)}</li>`}
  else if(b.t==='a')out+=`<details><summary>Show answer</summary>${String(b.x).split('\n').map(s=>`<p>${md(s)}</p>`).join('')}</details>`;
  else if(b.t==='table'){out+=`<div class="tw"><table>${b.rows.map(r=>`<tr>${r.map(c=>`<td>${md(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;ti++}
 }
 return out+(ul?'</ul>':'')+pend;
}
function syncLine(cid){
 const d=courseDoc(cid);
 if(!d||!d.file)return'No Word file linked';
 const n=Object.keys(d.lessons||{}).length;
 return n?`${d.file} · updated ${d.mtime||'?'}`:`${d.file} · not synced yet`;
}
function lessonBody(l){
 const d=courseDoc(l.course),doc=d&&d.lessons&&d.lessons[l.num];
 const todo=l.L.map(p=>`<div class="cell"><button class="chk green ${S.planDone[p.id]?'on':''}" data-act="pdone" data-id="${p.id}" aria-label="Done">${ic('check')}</button><span class="t"><b>${esc(p.title)}</b><span>${whenLabel(p.date)}${mastTxt(p.id)}</span></span></div>`).join('');
 const hasEx=l.E.length||(doc&&doc.ex&&doc.ex.length),nxt=hasEx&&l.L.some(p=>S.planDone[p.id])?`<div class="nxtrow"><button class="nxt" data-act="goex">Exercises ${ic('chev','')}</button></div>`:'';
 if(doc&&doc.notes&&doc.notes.length)return `<div class="doc">${blocksHtml(doc.notes,{lid:l.id,k:'notes',course:l.course,num:l.num})}</div><div class="sh">Study blocks</div><div class="grp">${todo}</div>${nxt}`;
 return `<div class="empty">${ic('doc')}<b>Lesson text not synced yet</b>The synthesis for this lesson will appear here from ${esc(d&&d.file||'your Word file')} after the next sync.</div>
 <div class="sh">Study blocks</div><div class="grp">${todo||'<div class="cell"><span class="t mute">No study block planned.</span></div>'}</div>`;
}
function officialOf(p){const m=/official (.+?)(?: \+ practice set)?$/.exec(p.title);return m?m[1]:(/·\s*(.+)$/.exec(p.title)||[])[1]||''}
function exFix(l,ex){const X=typeof EXTRA!=='undefined'&&EXTRA[l.id];if(!X)return ex;
 const i=ex.findIndex(b=>b.t==='h'&&b.x.startsWith(X.from));if(i<0)return ex;let j=ex.findIndex((b,k)=>k>i&&b.t==='h'&&b.x.startsWith(X.to));if(j<0)j=ex.length;
 return ex.slice(0,i+1).concat(X.blocks,ex.slice(j))}
function exBody(l){
 const d=courseDoc(l.course),doc=d&&d.lessons&&d.lessons[l.num];
 let out='';
 if(l.E.length)out+=`<div class="grp">${l.E.map(p=>`<div class="cell"><button class="chk green ${S.planDone[p.id]?'on':''}" data-act="pdone" data-id="${p.id}" aria-label="Done">${ic('check')}</button><span class="t"><b>${esc(p.title.split(' · ')[0])}</b><span>${esc(officialOf(p))}${officialOf(p)?' · ':''}${whenLabel(p.date)}${mastTxt(p.id)}</span></span></div>`).join('')}</div>`;
 const keys=[...new Set(l.E.map(p=>p.ex).filter(Boolean))];
 keys.forEach(k=>{const s=exSet(k);if(!s)return;
  out+=`<div class="sh">${esc(s.title)}</div>${s.items.map((it,i)=>{const q={n:String(i+1),t:[{t:'p',x:it.q}],ans:[{t:'a',x:it.a}]};CD.classify(q);return qCard(q,{course:k.split(':')[0],num:'s'+CD.hash(k),lt:s.title,sec:''})}).join('')}${s.note?`<div class="sf">${esc(s.note)}</div>`:''}`});
 const hasB=typeof BUILD!=='undefined'&&!!BUILD[l.id];
 if(hasB&&!BREPLACE(l))out+=`<div class="sh">Active drills · you build the answer</div><div class="doc">${builderHtml(l)}</div>`;
 if(doc&&doc.ex&&doc.ex.length||BREPLACE(l))out+=`<div class="sh">${BREPLACE(l)?'Exercises · you build every answer':l.num==='xmock'?'Mock final exam':'From your Word file'}</div><div class="doc">${exHtml(l,exFix(l,(doc&&doc.ex)||[]))}</div>`;
 const has=keys.some(k=>exSet(k))||(doc&&doc.ex&&doc.ex.length)||hasB;
 if(!has)out+=`<div class="empty" style="margin-top:12px">${ic('clip')}<b>No practice set written yet</b>Do the official exercises above. Original practice questions are added by the weekly update.</div>`;
 return out+`<div class="finrow"><button class="btn" data-act="exfin">${ic('check')} Finish exercises</button></div>`;
}
function briefBody(p){
 const extras=(courseDoc(p.course)||{}).extras||[];
 const msg=p.kind==='M'?'Closed book, 50 minutes. Then mark every mistake and add it to "Exercises to redo".':'Work in your own document. Keep the brief and the rubric open next to it.';
 return `<div class="empty">${ic(KINDS[p.kind].ic)}<b>${esc(KINDS[p.kind].n)}</b>${msg}</div>${p.kind==='M'&&extras.length?`<div class="sh">Checklist and mixed test</div><div class="doc">${blocksHtml(extras)}</div>`:''}`;
}
function lessonsFor(p){const all=lessonsOf(p.course);return pLids(p).map(id=>all.find(l=>l.id===id)).filter(Boolean)}

/* ---------- rows ---------- */
function planRow(p,ed){
 const x=C(p.course),done=!!S.planDone[p.id],od=p.date<today()&&!done;
 return `<div class="cell has-ico ${done?'done':''}" style="--c:${x.color}">
  <button class="chk ${done?'on':''}" data-act="pdone" data-id="${p.id}" aria-label="Mark done">${ic('check')}</button>
  <button class="t" style="text-align:left;flex:1;min-width:0" data-act="prow" data-id="${p.id}"><b>${esc(p.title)}</b><span>${x.short} · ${KINDS[p.kind].n}${mastTxt(p.id)}${od?` · <i class="late" style="font-style:normal">${whenLabel(p.date)}</i>`:''}</span></button>
  ${ed?`<button class="pen" data-act="pedit" data-id="${p.id}" aria-label="Edit this block">${ic('pen')}</button>`:''}<span class="sq" style="--c:${x.color}">${ic(KINDS[p.kind].ic)}</span></div>`;
}
const navbar=(back,right='')=>`<div class="navbar">${back?`<button class="back" data-act="back">${ic('chevl')}${esc(back)}</button>`:'<span></span>'}${right}</div>`;
const title=(t,eb)=>`${eb?`<div class="eyebrow" style="margin-top:10px">${eb}</div>`:''}<h1 class="lt">${t}</h1>`;
const ringSvg=(size,r,w,pct,color)=>{const c=2*Math.PI*r;return `<svg class="ring" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle class="tr" cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${w}"/><circle class="pg" cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${w}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c*(1-Math.min(1,Math.max(0,pct)))).toFixed(1)}"${color?` style="stroke:${color}"`:''}/></svg>`};

/* ---------- views ---------- */
function vToday(){
 const day=today(),el=S.active?activeSecs():0;
 const mins=minsOn(day)+(S.active&&S.active.mode==='free'?Math.floor(el/60):0);
 const g=S.settings.daily*60,pct=mins/g;
 const list=todayList(),sg=suggest();
 const due=S.redo.filter(r=>r.due<=day).length,st=streak();
 let btn,lab;
 if(S.active){
  const free=S.active.mode==='free',left=free?el:WORK-el;
  btn=`<button class="go" data-act="sopen" aria-label="Open session"><span id="htimer" style="font-size:34px;font-weight:700;font-variant-numeric:tabular-nums">${free?fmtHMS(el):(left<0?'+'+fmtMS(-left):fmtMS(left))}</span></button>`;
  lab=`<div class="lab">In session</div><div class="sub">Tap to open your course</div>`;
 }else{
  btn=`<button class="go" data-act="pstart" aria-label="Start Deep Work">${ic('play')}</button>`;
  lab=`<div class="lab">Start Deep Work</div><div class="sub">${fmt(mins)} of ${S.settings.daily} h${st?` · ${ic('flame','')} ${st}-day streak`:''}</div>${readMin(day)?`<div class="sub" style="margin-top:2px">+ ${fmt(readMin(day))} of review</div>`:''}`;
 }
 const brk=(!S.active&&S.brk&&Date.now()<S.brk.until)?`<div class="grp" style="margin-top:14px"><div class="cell"><span class="sq" style="--c:var(--orange)">${ic('cup')}</span><span class="t"><b>Break</b><span>Back to it when the timer ends</span></span><b id="brk" class="v" style="font-size:20px;color:var(--label)">${fmtMS((S.brk.until-Date.now())/1000)}</b><button class="btn tint sm" data-act="skipbrk">Skip</button></div></div>`:'';
 let sug='';
 if(!S.active&&sg&&sg.item){
  const x=C(sg.course);
  sug=`<div class="sug"><div class="sh" style="margin-top:0">Suggested next</div><div class="grp"><button class="cell has-ico" data-act="pstart" style="--c:${x.color}"><span class="sq big" style="--c:${x.color}">${ic(x.ic)}</span><span class="t"><b>${esc(shortTitle(sg.item.title))}</b><span>${x.short} · ${KINDS[sg.item.kind].n}</span><span class="why">${esc(sg.why)}</span></span>${ic('chev','chev')}</button></div></div>`;
 }else if(!S.active&&!sg){
  sug=`<div class="sug"><div class="grp"><div class="cell"><span class="t"><b>Plan complete</b><span>Start a free session or add a lesson.</span></span></div></div></div>`;
 }
 return `<div class="view">${title('Today',new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}))}
 <div class="hero"><div class="ringwrap">${ringSvg(252,112,14,pct)}${btn}</div>${lab}</div>
 ${brk}${sug}
 <div class="sh">Today's plan · ${list.filter(p=>S.planDone[p.id]).length}/${list.length}</div>
 <div class="grp">${list.length?list.map(planRow).join(''):'<div class="cell"><span class="t"><b>Nothing planned today</b><span>Start Deep Work to get ahead.</span></span></div>'}</div>
 ${(()=>{const r=!S.active&&LAST();if(!r)return'';const cid=String(r.id).split(':')[0],l=COURSES.some(c=>c.id===cid)?lessonsOf(cid).find(x=>x.id===r.id):null;if(!l)return'';const x=C(cid);return `<div class="grp" style="margin-top:14px"><button class="cell has-ico" data-act="resume" style="--c:${x.color}"><span class="sq" style="--c:${x.color}">${ic('play')}</span><span class="t"><b>Resume</b><span>${x.short} · ${esc(lessonName(l))} · ${r.tab==='ex'?'Exercises':'Lesson'}</span></span>${ic('chev','chev')}</button></div>`})()}
 <div class="grp" style="margin-top:14px"><button class="cell has-ico" data-act="freeopen"><span class="sq" style="--c:var(--accent)">${ic('timer')}</span><span class="t"><b>Free session</b></span>${ic('chev','chev')}</button><button class="cell has-ico" data-act="lessonopen"><span class="sq" style="--c:var(--green)">${ic('plus')}</span><span class="t"><b>Add a lesson</b></span>${ic('chev','chev')}</button>
 ${cardsRow()}
 ${due?`<button class="cell has-ico" data-v="redo" data-act="open"><span class="sq" style="--c:var(--orange)">${ic('redo')}</span><span class="t"><b>${due} exercise${due>1?'s':''} to redo</b></span>${ic('chev','chev')}</button>`:''}</div></div>`;
}

function vCourses(){
 const rows=COURSES.map(c=>{const s=courseStat(c.id);
  return `<button class="cell has-ico" data-act="open" data-v="course" data-p="${c.id}" style="--c:${c.color}"><span class="sq big" style="--c:${c.color}">${ic(c.ic)}</span><span class="t"><b>${c.name}</b><span>${s.done}/${s.total} blocks${s.nd?' · '+esc(s.nd.title)+' in '+countdown(s.nd.when):''}</span></span>${s.over?`<span class="badge red">${s.over} behind</span>`:''}${ic('chev','chev')}</button>`}).join('');
 const synced=typeof CONTENT!=='undefined'&&CONTENT.synced;
 return `<div class="view">${title('Courses','Lingnan · 5 courses')}<div class="grp">${rows}</div>
 <div class="sf">${synced?'Lessons synced from your Word files on '+esc(CONTENT.synced)+'.':'Linked to your 5 Word synthesis files. Lessons appear here after the next sync.'}</div></div>`;
}
function vCourse(){
 const c=C(param),s=courseStat(c.id),ls=lessonsOf(c.id);
 const other=planAll().filter(p=>p.course===c.id&&(p.kind==='M'||p.kind==='A')).sort((a,b)=>a.date.localeCompare(b.date));
 const lrow=l=>{if(l.unplanned)return `<div class="cell has-ico"><button class="t" style="text-align:left;flex:1;min-width:0" data-act="open" data-v="lesson" data-p="${l.id}"><b>${esc(lessonName(l))}</b><span>New from your Word file · not planned yet</span></button><button class="btn sm tint" data-act="plannew" data-id="${l.id}">Add to plan</button></div>`;const g=lessonProg(l);const full=g.Lt&&g.Ld===g.Lt&&(!g.Et||g.Ed===g.Et);
  return `<button class="cell has-ico" data-act="open" data-v="lesson" data-p="${l.id}"><span class="chk green ${full?'on':''}" style="pointer-events:none">${ic('check')}</span><span class="t"><b>${esc(lessonName(l))}</b><span>${g.Lt?`Lesson ${g.Ld}/${g.Lt}`:''}${g.Et?` · Exercises ${g.Ed}/${g.Et}`:''}</span></span>${ic('chev','chev')}</button>`};
 return `<div class="view">${navbar('Courses')}${title(c.name,c.id)}
 <div class="stats" style="margin:10px 0 14px"><div class="stat"><b>${s.done}/${s.total}</b><span>blocks done</span></div><div class="stat"><b style="${s.over?'color:var(--red)':''}">${s.over}</b><span>behind</span></div><div class="stat"><b>${s.nd?countdown(s.nd.when).split(' ').slice(0,2).join(' '):'–'}</b><span>${s.nd?'to '+esc(s.nd.title.split(' (')[0].slice(0,16)):'no deadline'}</span></div></div>
 <button class="btn" data-act="pstart" data-course="${c.id}">${ic('play')} Work on ${c.short}</button>
 <div class="sh">Lessons</div><div class="grp">${ls.map(lrow).join('')||'<div class="cell"><span class="t mute">No lesson planned.</span></div>'}</div>
 ${typeof lmCourses==='function'&&lmCourses().some(x=>x.id===c.id)?`<div class="sh">Last-minute</div><div class="grp"><button class="cell has-ico" data-act="lmgo" data-c="${c.id}"><span class="sq" style="--c:var(--red)">${ic('flame')}</span><span class="t"><b>Final exam rush</b><span>${LM[c.id].core.length} chapters that come back every year · sheet, quiz, blank page</span></span>${ic('chev','chev')}</button><button class="cell has-ico" data-act="lmgofr" data-c="${c.id}"><span class="sq" style="--c:var(--red)">${ic('flame')}</span><span class="t"><b>Dernière minute · franglais</b><span>Mots-clés en anglais, explications en français</span></span>${ic('chev','chev')}</button></div>`:''}
 <div class="sh">Review sheets</div>${typeof flChapters==='function'&&flChapters(c.id).length?`<div class="grp"><button class="cell has-ico" data-act="flgo" data-c="${c.id}"><span class="sq" style="--c:${c.color}">${ic('doc')}</span><span class="t"><b>Review sheets</b><span>${flChapters(c.id).length} one-page chapter cards · blank page</span></span>${ic('chev','chev')}</button></div>`:''}
 ${other.length?`<div class="sh">Reviews and assignments</div><div class="grp">${other.map(planRow).join('')}</div>`:''}
 <div class="sh">Word synthesis</div><div class="grp"><div class="cell has-ico"><span class="sq" style="--c:var(--accent)">${ic('doc')}</span><span class="t"><b>${esc(syncLine(c.id))}</b></span></div></div>
 <div class="row c" style="margin-top:8px"><button class="link" data-act="lessonopen" data-course="${c.id}">Add a lesson</button></div></div>`;
}
function readChip(l){
 const day=today(),t=readMin(day,l.course),all=Math.floor(S.reads.filter(r=>r.lid===l.id).reduce((a,r)=>a+r.sec,0)/60);
 return `<div class="sf" style="margin:10px 0 0">${ic('clock','')} Reading mode: no session needed. Time is tracked as review (${t?fmt(readMin(day)):'0 min'} today${all?` · ${fmt(all)} on this chapter`:''}).</div>`;
}
function LAST(){try{return JSON.parse(localStorage.getItem('lu-last')||'null')}catch(e){return null}}
function setLast(id,tab,y){try{localStorage.setItem('lu-last',JSON.stringify({id,tab,y:y||0,ts:Date.now()}))}catch(e){}}
let lastT=0;document.addEventListener('scroll',()=>{if(view!=='lesson'||S.active||Date.now()-lastT<800)return;lastT=Date.now();setLast(param,lTab,window.scrollY)},{passive:true,capture:true});
function vLesson(){
 const cid=String(param).split(':')[0],l=lessonsOf(cid).find(x=>x.id===param),c=C(cid);
 if(!l)return `<div class="view">${navbar('Back')}${title('Lesson')}<div class="empty">Lesson not found.</div></div>`;
 const g=lessonProg(l);if(!S.active)setLast(l.id,lTab,0);
 return `<div class="view">${navbar(c.short)}${title(esc(l.title),(/^\d+$/.test(l.num)?'Chapter '+l.num+' · ':'')+c.name)}
 <div class="segc tabs-s" style="margin-top:10px"><button class="${lTab==='lesson'?'on':''}" data-act="ltab" data-k="lesson">Lesson ${g.Lt?g.Ld+'/'+g.Lt:''}</button><button class="${lTab==='ex'?'on':''}" data-act="ltab" data-k="ex">Exercises ${g.Et?g.Ed+'/'+g.Et:''}</button></div>
 ${readChip(l)}
 ${typeof FLASH!=='undefined'&&FLASH[l.id]?`<button class="btn tint" style="margin:10px 0 0;width:100%" data-act="flgo" data-c="${cid}" data-k="${l.id}">${ic('doc')} Review sheet · one page</button>`:''}
 ${lTab==='lesson'?lessonBody(l):exBody(l)}
 <div style="margin-top:18px"><button class="btn tint" data-act="pstart" data-course="${c.id}" data-ids="${[...l.L,...l.E].filter(p=>!S.planDone[p.id]).map(p=>p.id).slice(0,1).join(',')}">${ic('play')} Study this now</button></div></div>`;
}
function vTimetable(){
 const off=S.tw||0,days=weekDays(off);
 const all=days.flatMap(itemsOn),dn=all.filter(p=>S.planDone[p.id]).length;
 const rows=days.map(d=>{const it=itemsOn(d),dt=new Date(d+'T12:00');
  const lab=dt.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short'});
  const dls=S.deadlines.filter(x=>String(x.when).slice(0,10)===d).map(x=>`<div class="cell"><span class="sq" style="--c:var(--red)">${ic('flag')}</span><span class="t"><b>${esc(x.title)}</b><span>${esc(C(x.course).short)} · ${new Date(x.when).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}</span></span></div>`).join('');
  return `<div class="sh shr">${lab}${d===today()?' · today':''}<button class="pen add" data-act="padd" data-d="${d}" aria-label="Add a block on this day">${ic('plus')}</button></div><div class="grp">${dls}${it.length?it.map(p=>planRow(p,true)).join(''):(dls?'':`<div class="cell"><span class="t mute">${dt.getDay()===2?'Rest day':'Free'}</span></div>`)}</div>`}).join('');
 return `<div class="view">${navbar('Hub')}${title('Week',dn+' of '+all.length+' blocks done')}
 <div class="row sp" style="margin:8px 0 6px"><div class="segc" style="flex:1"><button data-act="tprev">←</button><button class="${off===0?'on':''}" data-act="tnow">This week</button><button data-act="tnext">→</button></div></div>
 <div class="bar" style="margin:12px 4px 0"><i style="width:${all.length?dn/all.length*100:0}%"></i></div>${rows}
 <div class="row c" style="margin-top:14px"><button class="link" data-act="padd">Add a block</button><button class="link" data-act="lessonopen" style="margin-left:18px">Add a lesson</button></div></div>`;
}

/* ----- insights ----- */
function bucketKey(r,ts){const d=new Date(ts);if(r==='d')return dkey(d);if(r==='w')return dkey(weekStart(d));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
function buckets(r){
 const out=[],now=new Date();now.setHours(0,0,0,0);
 if(r==='d')for(let i=29;i>=0;i--){const d=new Date(now);d.setDate(d.getDate()-i);out.push({key:dkey(d),label:String(d.getDate()),full:d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}),goal:S.settings.daily*60})}
 if(r==='w'){const ws=weekStart();for(let i=11;i>=0;i--){const d=new Date(ws);d.setDate(d.getDate()-i*7);const l=d.toLocaleDateString('en-GB',{day:'numeric',month:'short'});out.push({key:dkey(d),label:l,full:'Week of '+l,goal:S.settings.weekly*60})}}
 if(r==='m')for(let i=5;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);out.push({key:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),label:d.toLocaleDateString('en-GB',{month:'short'}),full:d.toLocaleDateString('en-GB',{month:'long',year:'numeric'}),goal:0})}
 return out;
}
const fmtAx=m=>m>=60?(m%60?(m/60).toFixed(1):m/60)+'h':m+'m';
function yTicks(max,H){
 const steps=[5,10,15,30,60,120,180,240,300,600,1200,2400],st=steps.find(s=>max/s<=4)||2400;let h='';
 for(let v=0;v<=max+0.01;v+=st)h+=`<div class="yt" style="bottom:${v/max*H}px"><span>${fmtAx(v)}</span></div>`;
 return `<div class="yts" style="height:${H}px">${h}</div>`;
}
const ywrap=(max,H,inner)=>`<div class="ywrap">${yTicks(max,H)}${inner}</div>`;
/* insight items for the chosen mode: deep work (sessions + modules), review (reading, sheets, rush, cards) or total */
function insItems(){
 const out=[];
 if(insM!=='rv'){S.sessions.forEach(x=>out.push({ts:x.start,k:x.course,m:x.minutes}));modEvents().forEach(e=>out.push({ts:e.ts,k:e.m,m:e.min}))}
 if(insM!=='dw')(S.reads||[]).forEach(r=>{if(r.sec>0)out.push({ts:new Date(r.day+'T12:00').getTime(),k:r.course,m:r.sec/60})});
 return out;
}
function trendChart(){
 const bs=buckets(insR),idx={};bs.forEach((b,i)=>{idx[b.key]=i;b.t=0});
 insItems().forEach(e=>{const i=idx[bucketKey(insR,e.ts)];if(i!=null)bs[i].t+=e.m});
 const w=insR==='d'?7:insR==='w'?3:2,H=130,n=bs.length;
 const avg=bs.map((b,i)=>{const sl=bs.slice(Math.max(0,i-w+1),i+1);return sl.reduce((x,y)=>x+y.t,0)/sl.length});
 const goal=bs[0].goal,max=Math.max(60,goal*1.1,...bs.map(x=>x.t));
 const X=i=>n>1?(i+0.5)/n*100:50,Y=v=>H-v/max*H;
 const pts=f=>bs.map((b,i)=>`${X(i).toFixed(2)},${Y(f(b,i)).toFixed(1)}`).join(' ');
 const area=`0,${H} ${bs.map((b,i)=>`${X(i).toFixed(2)},${Y(avg[i]).toFixed(1)}`).join(' ')} 100,${H}`;
 const every=insR==='d'?5:insR==='w'?2:1;
 const labs=bs.map((x,i)=>`<span>${(n-1-i)%every===0?x.label:''}</span>`).join('');
 const act=bs.filter(b=>b.t>0),tot=bs.reduce((x,y)=>x+y.t,0),unit=insR==='d'?'day':insR==='w'?'week':'month';
 const first=bs.slice(0,Math.ceil(n/2)).reduce((x,y)=>x+y.t,0),second=bs.slice(Math.ceil(n/2)).reduce((x,y)=>x+y.t,0);
 const trend=first>0?Math.round((second-first)/first*100):null;
 const best=bs.reduce((m,b)=>b.t>m.t?b:m,bs[0]);
 const msg=tot?`Average ${fmt(tot/n)} per ${unit} · best ${best.full} (${fmt(best.t)})${trend==null?'':` · ${trend>=0?'+':''}${trend}% vs the first half`}`:'Finish a few blocks to see your curve.';
 return ywrap(max,H,`<div class="chart" style="height:${H}px"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" class="trend">${goal?`<line x1="0" x2="100" y1="${Y(goal).toFixed(1)}" y2="${Y(goal).toFixed(1)}" class="tg"/>`:''}<polygon points="${area}" class="ta"/><polyline points="${pts(b=>b.t)}" class="tr0"/><polyline points="${pts((b,i)=>avg[i])}" class="tr1"/></svg></div><div class="axis">${labs}</div>`)+`<div class="tipline mute small">${msg}</div><div class="legend"><span class="lg"><i style="background:var(--l3)"></i>${unit==='day'?'Daily':unit==='week'?'Weekly':'Monthly'} total</span><span class="lg"><i style="background:var(--accent)"></i>${w}-${unit} average</span></div>`;
}
function stackChart(){
 const bs=buckets(insR),idx={};bs.forEach((b,i)=>idx[b.key]=i);
 const MK=INSMOD.map(m=>m[0]),mo=k=>INSMOD.find(m=>m[0]===k);
 const keys=COURSES.map(c=>c.id).concat(insM==='rv'?[]:MK);
 const col=k=>mo(k)?mo(k)[2]:C(k).color;
 const nm=k=>mo(k)?mo(k)[1]:C(k).short;
 bs.forEach(b=>{b.v={};b.t=0});
 insItems().forEach(e=>{const i=idx[bucketKey(insR,e.ts)];if(i==null||!keys.includes(e.k))return;const b=bs[i];b.v[e.k]=(b.v[e.k]||0)+e.m;b.t+=e.m});
 const goal=bs[0].goal,max=Math.max(60,goal*1.1,...bs.map(x=>x.t)),H=150;
 const cols=bs.map(x=>{const segs=keys.filter(k=>x.v[k]).map(k=>`<div class="seg" style="height:${Math.max(2,x.v[k]/max*H)}px;background:${col(k)}"></div>`).join('');
  const tip=`${x.full}: ${fmt(x.t)}`+keys.filter(k=>x.v[k]).map(k=>` · ${nm(k)} ${fmt(x.v[k])}`).join('');
  return `<div class="bcol" data-act="tip" data-tip="${esc(tip)}" title="${esc(tip)}"><div class="stk">${segs}</div></div>`}).join('');
 const every=insR==='d'?5:insR==='w'?2:1;
 const labs=bs.map((x,i)=>`<span>${(bs.length-1-i)%every===0?x.label:''}</span>`).join('');
 const tot=bs.reduce((a,x)=>a+x.t,0);
 const rows=bs.slice().reverse().map(x=>`<tr><td>${esc(x.full)}</td><td>${fmt(x.t)}</td>${keys.map(k=>`<td>${x.v[k]?fmt(x.v[k]):'–'}</td>`).join('')}</tr>`).join('');
 return ywrap(max,H,`<div class="chart" style="height:${H}px">${goal?`<div class="goal" style="bottom:${goal/max*H}px"><span>goal</span></div>`:''}<div class="cols">${cols}</div></div>
 <div class="axis">${labs}</div>`)+`<div class="tipline mute small" id="tipline">Tap a bar for details · total ${fmt(tot)}</div>
 <div class="legend">${keys.map(k=>`<span class="lg"><i style="background:${col(k)}"></i>${nm(k)}</span>`).join('')}</div>
 <details><summary class="mute small">Table</summary><div style="overflow:auto"><table class="tbl"><tr><th>Period</th><th>Total</th>${keys.map(k=>`<th>${nm(k)}</th>`).join('')}</tr>${rows}</table></div></details>`;
}
function hourData(){
 const m=Array(24).fill(0),f=Array(24).fill(0),n=Array(24).fill(0);
 S.sessions.forEach(s=>{let t=s.start,rem=s.minutes,g=0;
  while(rem>0&&g++<48){const d=new Date(t);const toNext=Math.max(0.01,60-d.getMinutes()-d.getSeconds()/60);const use=Math.min(rem,toNext);m[d.getHours()]+=use;rem-=use;t+=use*60000}
  if(s.focus){const h=new Date(s.start).getHours();f[h]+=s.focus;n[h]++}});
 return {m,f,n};
}
function hourChart(){
 const {m,f,n}=hourData(),max=Math.max(30,...m),H=110;
 const cols=m.map((v,h)=>{const tip=`${String(h).padStart(2,'0')}:00 · ${fmt(v)}`;
  return `<div class="bcol" data-act="tip2" data-tip="${esc(tip)}" title="${esc(tip)}"><div class="stk">${v?`<div class="seg" style="height:${Math.max(2,v/max*H)}px;background:var(--s1)"></div>`:''}</div></div>`}).join('');
 const labs=m.map((_,h)=>`<span>${h%6===0?h:''}</span>`).join('');
 let best=-1,bv=0;n.forEach((c,h)=>{if(c>=2&&f[h]/c>bv){bv=f[h]/c;best=h}});
 const msg='Tap a bar to see the time worked in that hour.';
 return ywrap(max,H,`<div class="chart" style="height:${H}px"><div class="cols">${cols}</div></div><div class="axis">${labs}</div>`)+`<div class="tipline mute small" id="tipline2">${msg}</div>`;
}
function weekdayChart(){
 const m=Array(7).fill(0);S.sessions.forEach(s=>{m[(new Date(s.start).getDay()+6)%7]+=s.minutes});modEvents().forEach(e=>{m[(new Date(e.ts).getDay()+6)%7]+=e.min});(S.reads||[]).forEach(r=>{m[(new Date(r.day+'T12:00').getDay()+6)%7]+=r.sec/60});
 const max=Math.max(60,...m),H=110,names=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
 return ywrap(max,H,`<div class="chart" style="height:${H}px"><div class="cols">${m.map((v,i)=>`<div class="bcol wide" title="${names[i]} ${fmt(v)}"><div class="stk">${v?`<div class="seg" style="height:${Math.max(2,v/max*H)}px;background:var(--s1)"></div>`:''}</div></div>`).join('')}</div></div>
 <div class="axis">${names.map(x=>`<span>${x}</span>`).join('')}</div>`);
}
/* ----- effective time in the other modules ----- */
const EFFM=[['tage','Tage Mage','#af52de'],['wri','Writing','#a1795a'],['deb','Debate','#30b0c7'],['crit','Critical thinking','#34c759'],['news','News','#0f766e'],['orals','Orals','#c2410c'],['stage','Internship prep','#0e7490'],['ielts','IELTS','#e11d48'],['hk','Hong Kong','#2563eb']];
function effDev(){try{let d=localStorage.getItem('lu-dev');if(!d){d=Math.random().toString(36).slice(2,6);localStorage.setItem('lu-dev',d)}return d}catch(e){return 'x'}}
function effAdd(m,sec){if(!(sec>0))return;S.eff=S.eff||{};const day=today(),k=m+':'+day+':'+effDev(),e=S.eff[k]||{m,day,sec:0};e.sec=Math.round((e.sec+sec)*10)/10;e.ts=Date.now();S.eff[k]=e}
const INSMOD=[['tage','Tage Mage','#af52de'],['wri','Writing','#a1795a'],['orals','Orals','#c2410c']];
function modEvents(){return effEvents().filter(e=>INSMOD.some(m=>m[0]===e.m)).map(e=>({m:e.m,ts:e.ts,min:e.sec/60}))}
const modMinOn=day=>modEvents().filter(e=>dkey(e.ts)===day).reduce((s,e)=>s+e.min,0);
function effEvents(){
 const ev=[],T=S.tage;
 if(T&&T.att)T.att.forEach(a=>Object.keys(a.secs||{}).forEach(k=>{const t=a.secs[k].t;if(t>0)ev.push({m:'tage',ts:a.ts,sec:t})}));
 Object.values(S.eff||{}).forEach(e=>ev.push({m:e.m,ts:new Date(e.day+'T12:00').getTime(),sec:e.sec}));
 return ev;
}
function vInsights(){
 const seg=(opts,cur,act)=>`<div class="segc" style="flex:1">${opts.map(([k,l])=>`<button class="${cur===k?'on':''}" data-act="${act}" data-k="${k}">${l}</button>`).join('')}</div>`;
 const st=streak(),week=weekDays(0).reduce((a,d)=>a+minsOn(d)+readMin(d)+modMinOn(d),0);
 return `<div class="view">${title('Insights','Your work')}
 <div class="stats" style="margin:10px 0 14px"><div class="stat"><b>${fmt(minsOn(today())+readMin(today())+modMinOn(today()))}</b><span>today</span></div><div class="stat"><b>${fmt(week)}</b><span>this week</span></div><div class="stat"><b>${st}</b><span>day streak</span></div></div>
 <div class="card"><div class="card-h"><h3>Time worked</h3><span class="mute small">${insM==='dw'?'sessions, Tage Mage, Writing, Orals':insM==='rv'?'reading, sheets, rush, cards':'deep work + review'}</span></div>
 <div class="stack" style="margin-bottom:14px">${seg([['dw','Deep work'],['rv','Review'],['all','Total']],insM,'insm')}${seg([['d','30 days'],['w','12 weeks']],insR,'insr')}</div>${stackChart()}</div>
 <div class="card" style="margin-top:14px"><div class="card-h"><h3>Progress curve</h3><span class="mute small">${insM==='dw'?'deep work':insM==='rv'?'review':'all your work'} over time</span></div>${trendChart()}</div>
 <div class="card" style="margin-top:14px"><div class="card-h"><h3>When you work</h3><span class="mute small">hour of day</span></div>${hourChart()}</div>
 <div class="card" style="margin-top:14px"><div class="card-h"><h3>Which days</h3></div>${weekdayChart()}</div>
 </div>`;
}

/* ----- more + sub views ----- */
window.__gridIc=ic('grid');
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let calM=0,calSel=null;
function calendarCard(){
 const now=new Date(),base=new Date(now.getFullYear(),now.getMonth()+calM,1),y=base.getFullYear(),m=base.getMonth();
 const first=(base.getDay()+6)%7,dim=new Date(y,m+1,0).getDate(),tk=today();
 const by={};S.deadlines.forEach(d=>{const k=dkey(d.when);(by[k]=by[k]||[]).push(d)});
 const cells=[];for(let i=0;i<first;i++)cells.push('<i class="cd e"></i>');
 for(let d=1;d<=dim;d++){const k=`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,L=by[k]||[];
  const dots=L.slice(0,3).map(x=>`<u style="background:${C(x.course).color}"></u>`).join('');
  cells.push(`<button class="cd ${k===tk?'tdy':''} ${k===calSel?'sel':''} ${L.length?'has':''}" data-act="calday" data-d="${k}"><span>${d}</span><em>${dots}</em></button>`)}
 const mname=base.toLocaleDateString('en-GB',{month:'long',year:'numeric'});
 const fmtD=x=>new Date(x.when).toLocaleString('en-GB',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
 let list,head;
 if(calSel){list=(by[calSel]||[]);head=new Date(calSel+'T12:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}
 else{list=S.deadlines.filter(d=>new Date(d.when)>now).sort((a,b)=>new Date(a.when)-new Date(b.when)).slice(0,4);head='Coming up'}
 const rows=list.sort((a,b)=>new Date(a.when)-new Date(b.when)).map(d=>{const x=C(d.course);return `<div class="cell has-ico"><span class="sq" style="--c:${x.color}">${ic(x.ic)}</span><span class="t"><b>${esc(d.title)}</b><span>${x.id==='ALL'?'All courses':x.short} · ${fmtD(d)}</span></span><span class="badge ${urgent(d.when)?'red':''}">${countdown(d.when)}</span><button class="pen" data-act="dledit" data-id="${d.id}" aria-label="Edit this event">${ic('pen')}</button></div>`}).join('')||'<div class="cell"><span class="t mute">Nothing on this day.</span></div>';
 return `<div class="calc"><div class="calh"><button class="xbtn" data-act="calprev" aria-label="Previous month">${ic('chev','flip')}</button><b>${mname}</b><button class="xbtn" data-act="calnext" aria-label="Next month">${ic('chev')}</button></div>
 <div class="calw"><i>M</i><i>T</i><i>W</i><i>T</i><i>F</i><i>S</i><i>S</i></div><div class="calg">${cells.join('')}</div></div>
 <div class="sh shr">${head}<button class="pen add" data-act="dladd" data-d="${calSel||''}" aria-label="Add an event">${ic('plus')}</button></div><div class="grp">${rows}</div>`;
}
function vHub(){
 const app=(t,i,col,siteTxt,web,sc,img)=>{const ig=img?`<span class="tq im"><img src="icons/${img}.png" alt=""></span>`:`<span class="tq">${ic(i)}</span>`;return IOS?`<a class="tile" href="shortcuts://run-shortcut?name=${sc}" style="--c:${col}">${ig}<b>${t}</b><span>Opens the app</span></a>`
  :web?`<a class="tile" href="${web}" target="_blank" rel="noopener" style="--c:${col}">${ig}<b>${t}</b><span>Opens ${siteTxt}</span></a>`
  :`<div class="tile off" style="--c:${col}">${ig}<b>${t}</b><span>iPhone app only</span></div>`}
 const q=cardQueue(),n=q.all.length,days=weekDays(S.tw||0),all=days.flatMap(itemsOn),dn=all.filter(p=>S.planDone[p.id]).length;
 const tile=(tag,attrs,col,i,t,sub,badge)=>`<${tag} class="tile" ${attrs} style="--c:${col}"><span class="tq">${ic(i)}</span>${badge?`<span class="badge red tb">${badge}</span>`:''}<b>${t}</b><span>${sub}</span></${tag}>`;
 return `<div class="view">${title('Hub')}${calendarCard()}<div class="tiles" style="margin-top:18px">
 ${tile('button','data-act="open" data-v="cards"','#8b5cf6','cards','Cards',n?q.due.length+' due · '+q.fresh.length+' new':'Nothing due',q.due.length||'')}
 ${tile('button','data-act="open" data-v="tage"','#e11d48','target','Tage Mage',typeof tmNextSub==='function'?tmNextSub():'Test prep')}
 ${tile('button','data-act="open" data-v="news"','#0f766e','globe','News',typeof nwTile==='function'?nwTile():'Newsletter',typeof nwUnread==='function'?nwUnread()||'':'')}

 ${tile('button','data-act="open" data-v="stage"','#0e7490','cap','Stage',typeof stTileSub==='function'?stTileSub():'Interview prep',typeof stDue==='function'?(stDue()+(typeof stFu==='function'?stFu():0))||'':'')}
 ${tile('button','data-act="open" data-v="ielts"','#e11d48','globe','IELTS',typeof ieTileSub==='function'?ieTileSub():'Target band 8',typeof ieDue==='function'?ieDue()||'':'')}
 ${tile('button','data-act="open" data-v="hk"','#2563eb','flag','Hong Kong',typeof hkTileSub==='function'?hkTileSub():'Fiches and jury questions','')}
 ${tile('button','data-act="open" data-v="orals"','#c2410c','flag','Orals',typeof orTileSub==='function'?orTileSub():'Texts to learn')}
 ${tile('button','data-act="open" data-v="wri"','#b45309','pen','Writing',typeof vocDue==='function'?vocDue().length+' words due':'EN · IT · ES')}
 ${tile('button','data-act="open" data-v="timetable"','#0a84ff','cal','Week',dn+' of '+all.length+' blocks done')}
 <a class="tile" href="https://ankiweb.net/decks/" target="_blank" rel="noopener" style="--c:#2f6fed"><span class="tq im" id="ankiq"><img src="https://www.google.com/s2/favicons?domain=ankiweb.net&sz=128" alt="" referrerpolicy="no-referrer" onerror="this.parentNode.className='tq';this.parentNode.innerHTML=window.__gridIc"></span><b>Anki</b><span>Open your AnkiWeb decks</span></a>
 ${app('Chess','pawn','#5a8f29','chess.com','https://www.chess.com/home','Chess','chess')}
 ${app('Learning','play','#0a66c2','linkedin.com/learning','https://www.linkedin.com/learning/','Learning','learning')}
 ${app('El País','doc','#6b6b70','elpais.com','https://elpais.com/','ElPais','elpais')}
 ${app('Guess The Country','globe','#0f9d8a','','','GuessTheCountry','guess')}
 ${app('Mental Arithmetic','calc','#ff7a1a','','','Mentalarithmetic','mental')}
 </div><div class="sf">On iPhone the app tiles run a Shortcut with the app's name without spaces (Shortcuts > New shortcut > Open App). On a computer they open the website.</div></div>`;
}
function vMore(){
 const due=S.redo.filter(r=>r.due<=today()).length;
 const it=(v,t,s,i,col,badge)=>`<button class="cell has-ico" data-act="open" data-v="${v}"><span class="sq" style="--c:${col}">${ic(i)}</span><span class="t"><b>${t}</b><span>${s}</span></span>${badge||''}${ic('chev','chev')}</button>`;
  return `<div class="view">${title('More')}<div class="grp">${it('redo','Exercises to redo','Spaced repetition','redo','var(--orange)',due?`<span class="badge red">${due}</span>`:'')}${it('plan','Deadlines','Exams and assignments','flag','var(--red)')}${it('sessions','Sessions','History, add or edit','clock','var(--accent)')}${it('targets','Targets','Grade goals per course','cap','var(--green)')}${it('data','Settings','Goals, theme, backup','gear','#8e8e93')}</div></div>`;
}
function vRedo(){
 const day=today(),all=[...S.redo].sort((a,b)=>a.due.localeCompare(b.due));
 const row=r=>{const x=C(r.course),isDue=r.due<=day;
  return `<div class="cell has-ico"><span class="sq" style="--c:${x.color}">${ic(x.ic)}</span><span class="t"><b>${esc(r.title)}</b><span>${x.short} · step ${r.stage+1}/${STAGES.length}${isDue?'':' · '+r.due}</span></span>${isDue?`<button class="btn sm" data-act="rok" data-id="${r.id}">Got it</button><button class="btn sm gray" data-act="rko" data-id="${r.id}">Missed</button>`:''}<button class="xbtn" data-act="rdel" data-id="${r.id}" aria-label="Delete">${ic('x')}</button></div>`};
 return `<div class="view">${navbar('More')}${title('To redo')}<div class="grp">${all.map(row).join('')||'<div class="cell"><span class="t mute">Empty. Add the exercises you got wrong.</span></div>'}</div>
 <div class="sf">"Got it" moves it to the next interval (1, 3, 7, 14, 30 days). "Missed" brings it back tomorrow.</div><div style="margin-top:16px"><button class="btn tint" data-act="newredo">${ic('plus')} New exercise</button></div></div>`;
}
function vPlan(){
 const list=[...S.deadlines].sort((a,b)=>new Date(a.when)-new Date(b.when));
 return `<div class="view">${navbar('More')}${title('Deadlines')}<div class="grp">${list.map(d=>{const x=C(d.course),past=new Date(d.when)<Date.now();
  return `<div class="cell has-ico" style="${past?'opacity:.45':''}"><span class="sq" style="--c:${x.color}">${ic(x.ic)}</span><span class="t"><b>${esc(d.title)}</b><span>${x.id==='ALL'?'All':x.id} · ${new Date(d.when).toLocaleString('en-GB',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</span></span><span class="badge ${urgent(d.when)?'red':''}">${countdown(d.when)}</span><button class="xbtn" data-act="dldel" data-id="${d.id}" aria-label="Delete">${ic('x')}</button></div>`}).join('')}</div>
 <div style="margin-top:16px"><button class="btn tint" data-act="newdl">${ic('plus')} Add deadline</button></div></div>`;
}
function vSessions(){
 const all=[...S.sessions].sort((a,b)=>b.start-a.start);
 const row=s=>{const x=C(s.course);
  return `<div class="cell has-ico"><span class="sq" style="--c:${x.color}">${ic(x.ic)}</span><span class="t"><b>${x.short} · ${fmt(s.minutes)} ${s.focus?FOCUS[s.focus]:''}</b><span>${new Date(s.start).toLocaleString('en-GB',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} · ${KINDS[s.kind||'F'].n}${s.title?' · '+esc(s.title):''}</span></span><button class="btn sm gray" data-act="sedit" data-id="${s.id}">Edit</button><button class="xbtn" data-act="sdel" data-id="${s.id}" aria-label="Delete">${ic('x')}</button></div>`};
 return `<div class="view">${navbar('More')}${title('Sessions',all.length+' sessions')}<div class="grp">${all.map(row).join('')||'<div class="cell"><span class="t mute">No session yet.</span></div>'}</div><div style="margin-top:16px"><button class="btn tint" data-act="manual">${ic('plus')} Add a finished session</button></div></div>`;
}
function vTargets(){
 const rows=COURSES.map(c=>{const nd=nextDeadline(c.id),conf=S.settings.confidence[c.id]||0,tot=S.sessions.filter(s=>s.course===c.id).reduce((a,s)=>a+s.minutes,0);
  return `<div class="sh">${c.short}</div><div class="grp fgrp"><div class="cell"><label>Target grade</label><select data-act="target" data-id="${c.id}">${GRADES.map(g=>`<option ${S.settings.target[c.id]===g?'selected':''}>${g}</option>`).join('')}</select></div>
  <div class="cell"><label>Confidence ${conf}%</label><input type="range" min="0" max="100" step="5" value="${conf}" data-act="conf" data-id="${c.id}" style="max-width:50%"></div>
  <div class="cell"><label>Total worked</label><span class="v">${fmt(tot)}</span></div>${nd?`<div class="cell"><label>Next</label><span class="v">${esc(nd.title.slice(0,24))} · ${countdown(nd.when)}</span></div>`:''}</div>`}).join('');
 return `<div class="view">${navbar('More')}${title('Targets')}${rows}</div>`;
}
function vData(){
 const q=S.settings.quota,th=S.settings.theme;
 return `<div class="view">${navbar('More')}${title('Settings')}
 <div class="sh">Appearance</div><div class="segc"><button class="${th==='auto'?'on':''}" data-act="theme" data-k="auto">Auto</button><button class="${th==='light'?'on':''}" data-act="theme" data-k="light">Light</button><button class="${th==='dark'?'on':''}" data-act="theme" data-k="dark">Dark</button></div>
 <div class="sh">Spell check in text boxes</div><div class="segc">${[["daily","Daily EN + FR"],["browser","Browser"],["off","Off"]].map(([k,l])=>`<button class="${(typeof spellMode==='function'?spellMode():'daily')===k?'on':''}" data-act="spell" data-k="${k}">${l}</button>`).join("")}</div><div class="mute small" style="margin:6px 4px 0">Daily spell check knows English (US and UK) and French, so only real mistakes are underlined, even in mixed notes. Tap an underlined word for fixes. It does not depend on your browser language.</div>
 <div class="sh">Goals</div><div class="grp fgrp"><div class="cell"><label>Daily work goal (hours)</label><input type="number" step="0.5" min="1" max="12" value="${S.settings.daily}" data-act="daily" style="width:70px"></div><div class="cell"><label>Weekly work goal (hours)</label><input type="number" step="1" min="1" max="80" value="${S.settings.weekly}" data-act="weekly" style="width:70px"></div></div>
 <div class="sh">Blocks per weekday</div><div class="card"><div class="flexw">${[1,2,3,4,5,6,0].map(d=>`<div class="quota"><div class="mute small" style="text-align:center;margin-bottom:4px">${WD[d]}</div><input type="number" min="0" max="9" value="${q[d]}" data-act="quota" data-d="${d}"></div>`).join('')}</div></div><div class="sf">Used when you add a lesson: 50 min per block.</div>
 <div class="sh">Data</div><div class="grp"><button class="cell has-ico" data-act="notif"><span class="sq" style="--c:var(--red)">${ic('flag')}</span><span class="t"><b>Enable alerts</b></span></button><button class="cell has-ico" data-act="export"><span class="sq" style="--c:var(--accent)">${ic('down')}</span><span class="t"><b>Export backup</b></span></button><label class="cell has-ico"><span class="sq" style="--c:var(--green)">${ic('sync')}</span><span class="t"><b>Import backup</b></span><input type="file" accept=".json" id="imp" hidden></label></div>
 <div class="sh">Cloud sync (phone + laptop)</div>${CL.token&&CL.gid
 ?`<div class="grp"><div class="cell"><span class="t"><b>Connected</b><span>${esc(CL.status||'')}</span></span></div><button class="cell has-ico" data-act="csync"><span class="sq" style="--c:var(--green)">${ic('sync')}</span><span class="t"><b>Sync now</b></span></button><button class="cell has-ico" data-act="ccopy"><span class="sq" style="--c:var(--accent)">${ic('down')}</span><span class="t"><b>Copy token for another device</b></span></button><button class="cell has-ico" data-act="cdisc"><span class="sq" style="--c:var(--red)">${ic('flag')}</span><span class="t"><b>Disconnect this device</b></span></button></div>`
 :`<div class="grp fgrp"><div class="cell"><input id="cl-token" type="password" placeholder="Sync code (copied from your other device)" autocomplete="off" style="flex:1;width:100%;max-width:none;text-align:left;font-size:17px;border:0;outline:0;background:transparent"></div><button class="cell has-ico" data-act="cconnect"><span class="sq" style="--c:var(--accent)">${ic('sync')}</span><span class="t"><b>Connect</b><span>${esc(CL.status||'Same token on every device')}</span></span></button></div><div class="sf">Stored only on this device. Your progress is saved in a private GitHub gist, never in the public repo.</div>`}
 <div class="sf">Backups remain available below.</div>
 <div style="margin-top:22px"><button class="btn red" data-act="reset">Erase everything</button></div></div>`;
}
const VMAP={hub:vHub,cards:vCards,study:vStudy,today:vToday,courses:vCourses,course:vCourse,lesson:vLesson,timetable:vTimetable,insights:vInsights,more:vMore,redo:vRedo,plan:vPlan,sessions:vSessions,targets:vTargets,data:vData};
function render(){
 const f=document.activeElement,id=f&&f.id,val=f&&f.value,sy=window.scrollY;
 tabbar();$('main').innerHTML=(VMAP[view]||vToday)();
 if(sy)window.scrollTo(0,sy);
 if(id){const n=$(id);if(n&&n.tagName==='INPUT'){n.value=val;n.focus()}}
 renderMini();
}

/* ---------- sheets ---------- */
function openSheet(ttl,body,foot){
 $('layer').innerHTML=`<div class="dim" data-act="sclose"></div><div class="sheet" role="dialog" aria-label="${esc(ttl)}"><div class="grab"></div><div class="sb"><h3>${ttl}</h3><button class="xbtn" data-act="sclose" aria-label="Close">${ic('x')}</button></div><div class="sc" id="sc">${body}</div>${foot!==undefined?`<div class="sf2" id="sf">${foot}</div>`:''}</div>`;
}
function setSheet(body,foot){const a=$('sc');if(a)a.innerHTML=body;const f=$('sf');if(f&&foot!==undefined)f.innerHTML=foot}
function closeSheet(){
 const L=$('layer'),d=L.querySelector&&L.querySelector('.dim'),s=L.querySelector&&L.querySelector('.sheet');
 if(!s){L.innerHTML='';return}
 d.classList.add('out');s.classList.add('out');setTimeout(()=>{if(L.querySelector('.sheet')===s)L.innerHTML=''},300);
}
const courseSel=(v,id='m-course')=>`<select id="${id}">${COURSES.map(c=>`<option value="${c.id}" ${c.id===v?'selected':''}>${c.short}</option>`).join('')}</select>`;
const fld=(label,inner)=>`<div class="cell"><label>${label}</label>${inner}</div>`;
const localDT=ms=>{const d=new Date(ms-new Date(ms).getTimezoneOffset()*6e4);return d.toISOString().slice(0,16)};

/* picker: Start Deep Work -> suggestion + choose lessons for this 50 min block */
function openPicker(course,pre){
 const sg=suggest();
 course=course||(sg&&sg.course)||S.course;
 let sel=[];
 if(pre&&pre.length)sel=pre.slice();
 else if(sg&&sg.course===course&&sg.item)sel=[sg.item.id];
 else{const f=pickItems(course)[0];if(f)sel=[f.id]}
 P={course,sel};
 openSheet('Deep Work',pickerBody(sg),pickerFoot());
}
function pickerBody(sg){
 sg=sg||suggest();
 const items=pickItems(P.course),st=courseStat(P.course);
 const chips=COURSES.map(c=>{const s=courseStat(c.id);return `<button class="chip ${c.id===P.course?'on':''}" data-act="pcourse" data-id="${c.id}" style="--c:${c.color}"><i></i>${c.short}${s.over?` <b>${s.over}</b>`:''}</button>`}).join('');
 const why=sg&&sg.course===P.course?sg.why:(st.over?`${st.over} block${st.over>1?'s':''} behind schedule`:(st.nd?`${st.nd.title} in ${countdown(st.nd.when)}`:''));
 const rows=items.map(p=>{const on=P.sel.includes(p.id),od=p.date<today();
  return `<button class="cell has-ico" data-act="ptoggle" data-id="${p.id}"><span class="chk ${on?'on':''}">${ic('check')}</span><span class="t"><b>${esc(noOff(p.title))}</b><span>${KINDS[p.kind].n}${unfinished(p)?` · <i style="font-style:normal;color:var(--orange)">${S.mast[p.id].p}% mastered</i>`:''} · ${od?`<i class="late" style="font-style:normal">${whenLabel(p.date)}</i>`:whenLabel(p.date)}</span></span><span class="sq" style="--c:${C(p.course).color}">${ic(KINDS[p.kind].ic)}</span></button>`}).join('');
 return `<div class="chips">${chips}</div><div class="sh" style="margin-top:0">${C(P.course).name}${why?' · '+esc(why):''}</div><div class="grp">${rows||'<div class="cell"><span class="t mute">Everything planned is done for this course.</span></div>'}</div>
 <div class="sf">Tick the lessons or exercises for this 50 minute block. The course page opens as soon as you start.</div>
 <div class="row c" style="margin-top:6px"><button class="link" data-act="freeopen">Free session instead</button></div>`;
}
function pickerFoot(){const n=P.sel.length;return `<button class="btn" data-act="pgo" ${n?'':'disabled'}>${ic('play')} Start · 50 min${n>1?' · '+n+' selected':''}</button>`}
function freeModal(){openSheet('Free session',`<div class="grp fgrp">${fld('Course',courseSel(S.course))}${fld('Topic','<input type="text" id="m-title" placeholder="Optional" style="text-align:right">')}</div>`,`<button class="btn" data-act="freego">${ic('play')} Start</button>`)}
function lessonModal(cid){openSheet('Add a lesson',`<div class="sf" style="margin:0 0 10px">The app finds the free blocks before the next deadline of this course, adds the lesson, then its exercises.</div>
 <div class="grp fgrp">${fld('Course',courseSel(cid||S.course))}${fld('Lesson','<input type="text" id="m-title" placeholder="e.g. Ch.10 · Perfect competition" style="text-align:right">')}${fld('Lesson blocks','<select id="m-n"><option>1</option><option selected>2</option><option>3</option></select>')}${fld('Exercises block after','<select id="m-ex"><option value="1" selected>Yes</option><option value="0">No</option></select>')}</div>`,`<button class="btn" data-act="lessongo">Add to plan</button>`)}
function sessionModal(s){
 const e=!!s;s=s||{course:S.course,kind:'F',start:Date.now()-3600e3,minutes:50,title:'',focus:0};
 openSheet(e?'Edit session':'Add a finished session',`<div class="grp fgrp">${fld('Course',courseSel(s.course))}${fld('Type',`<select id="m-kind">${Object.keys(KINDS).map(k=>`<option value="${k}" ${(s.kind||'F')===k?'selected':''}>${KINDS[k].n}</option>`).join('')}</select>`)}${fld('Start',`<input type="datetime-local" id="m-start" value="${localDT(s.start)}">`)}${fld('Minutes',`<input type="number" id="m-min" value="${Math.round(s.minutes)}" min="1" style="width:80px">`)}</div>
 <div class="grp fgrp" style="margin-top:12px">${fld('What',`<input type="text" id="m-title" value="${esc(s.title||'')}" placeholder="Optional" style="text-align:right">`)}</div>`,`<button class="btn" data-act="msave" data-id="${e?s.id:''}">Save</button>`);
}
function redoModal(){openSheet('New exercise to redo',`<div class="grp fgrp">${fld('Course',courseSel(S.course))}${fld('Exercise','<input type="text" id="m-title" placeholder="e.g. E6-3 sales returns" style="text-align:right">')}</div>`,`<button class="btn" data-act="rsave">Add</button>`)}
function dlForm(d){return `<div class="grp fgrp"><div class="cell"><textarea id="m-title" class="wtopic" rows="2" placeholder="Title">${esc(d.title||'')}</textarea></div>${fld('Course',`<select id="m-course">${COURSES.map(c=>`<option value="${c.id}" ${c.id===d.course?'selected':''}>${c.short}</option>`).join('')}<option value="ALL" ${d.course==='ALL'?'selected':''}>All courses</option></select>`)}${fld('When',`<input type="datetime-local" id="m-when" value="${String(d.when||'').slice(0,16)}">`)}</div>`}
function dlRead(){const t=(($('m-title')||{}).value||'').trim(),w=($('m-when')||{}).value||'',c=($('m-course')||{}).value;if(!t||!w){alert('Add a title and a date.');return null}return {title:t,when:w,course:c}}
function dlModal(){openSheet('New deadline',`<div class="grp fgrp">${fld('Course',`<select id="m-course">${COURSES.map(c=>`<option value="${c.id}">${c.short}</option>`).join('')}<option value="ALL">All courses</option></select>`)}${fld('Title','<input type="text" id="m-title" style="text-align:right">')}${fld('When','<input type="datetime-local" id="m-when">')}</div>`,`<button class="btn" data-act="dlsave">Add</button>`)}
function addLesson(course,ttl,n,withEx,lidOverride,opt){
 opt=opt||{};
 const nd=nextDeadline(course),start=opt.start?new Date(opt.start):new Date();start.setHours(0,0,0,0);
 let limit=new Date(start);limit.setDate(limit.getDate()+14);
 if(nd){const l=new Date(nd.when);l.setHours(0,0,0,0);l.setDate(l.getDate()-1);if(l>=start)limit=l}
 if(opt.limit&&opt.limit>=start)limit=new Date(opt.limit);
 const days=[];for(let d=new Date(start);d<=limit;d.setDate(d.getDate()+1))days.push(dkey(d));
 const spare=d=>quotaOf(d)-itemsOn(d).length,made=[],lid=lidOverride||course+':x'+uid();
 const place=(from,kind,t)=>{let i=days.findIndex((d,ix)=>ix>=from&&spare(d)>0);if(i<0)i=Math.max(0,days.length-1);
  const p={id:'x'+uid(),date:days[i],course,kind,title:t,lid};S.extraPlan.push(p);made.push(p);return i};
 let last=Math.min(opt.from||0,Math.max(0,days.length-1));
 for(let i=0;i<n;i++)last=place(last,'L',ttl+(n>1?` (${i+1}/${n})`:''));
 if(withEx){const after=days.findIndex((d,ix)=>ix>last&&spare(d)>0);place(after>=0?after:last,'E',ttl+' · exercises')}
 save();return made;
}

/* ---------- automatic planning (new lessons from the Word files, new dates) ---------- */
const dayAdd=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const d0=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x};
function finalsStart(){const f=S.deadlines.filter(x=>/final exam/i.test(x.title)).map(x=>+d0(x.when));return f.length?new Date(Math.min(...f)):dayAdd(d0(Date.now()),60)}
function autoPlan(){
 S.auto=S.auto||{};let ch=false;const now=d0(Date.now()),horizon=dayAdd(finalsStart(),-1);
 // 1) lessons that exist in the Word files but not in the plan
 COURSES.forEach(c=>{
  const un=lessonsOf(c.id).filter(l=>l.unplanned&&!S.auto[l.id]).sort((a,b)=>(+a.num||99)-(+b.num||99));
  if(!un.length)return;
  const own=planAll().filter(p=>p.course===c.id&&(p.kind==='L'||p.kind==='E')).map(p=>p.date).sort();
  let start=own.length?dayAdd(new Date(own[own.length-1]+'T12:00'),1):now;if(start<now)start=now;
  const days=Math.max(un.length,Math.round((horizon-start)/864e5)),step=own.length?Math.max(1,Math.floor(days/un.length)):0;
  un.forEach((l,i)=>{addLesson(c.id,lessonName(l),2,true,l.id,{start,limit:horizon,from:i*step});S.auto[l.id]=1;ch=true});
 });
 // 2) preparation blocks for deadlines nobody planned yet (starts ~10 days before)
 const spreadOn=(course,kind,title,n,from,to,dl)=>{
  const days=[];for(let d=d0(from);d<=to;d=dayAdd(d,1))days.push(dkey(d));if(!days.length)days.push(dkey(to));
  const spare=d=>quotaOf(d)-itemsOn(d).length;
  for(let i=0;i<n;i++){
   const tgt=Math.min(days.length-1,Math.floor(i*days.length/n));
   let j=days.findIndex((d,ix)=>ix>=tgt&&spare(d)>0);if(j<0)j=tgt;
   S.extraPlan.push({id:'x'+uid(),date:days[j],course,kind,title:title+(n>1?` (${i+1}/${n})`:''),dl});
  }
  ch=true;
 };
 S.deadlines.forEach(dl=>{
  const when=new Date(dl.when);if(when<=now||/final exam/i.test(dl.title)||dl.course==='ALL')return;
  const key='dl:'+dl.id;if(S.auto[key])return;S.auto[key]=1;
  const lo=dayAdd(d0(when),-12),has=planAll().some(p=>p.course===dl.course&&(p.kind==='M'||p.kind==='A')&&new Date(p.date+'T12:00')>=lo&&new Date(p.date+'T12:00')<=d0(when));
  if(has)return;
  const t=dl.title,exam=/mid-?term|test|quiz|exam/i.test(t),pres=/presentation|debate|pitch/i.test(t);
  const n=exam?3:pres?4:5;
  spreadOn(dl.course,exam?'M':'A',t+' · prep',n,new Date(Math.max(+now,+dayAdd(d0(when),-10))),dayAdd(d0(when),-1),dl.id);
 });
 // 3) final exam review, 4 blocks per course in the 2 weeks before the finals
 COURSES.forEach(c=>{const key='final:'+c.id;if(S.auto[key]||finalsStart()<=now)return;S.auto[key]=1;
  spreadOn(c.id,'M','Final exam review · '+c.short,4,new Date(Math.max(+now,+dayAdd(finalsStart(),-14))),horizon,'final');});
 if(ch)save();return ch;
}

/* ---------- cloud sync: one private GitHub gist shared by phone and laptop ---------- */
const CKEY='lu-cc-cloud',GDESC='Lingnan Command Center sync';
let CL=(()=>{try{return JSON.parse(localStorage.getItem(CKEY))||{}}catch(e){return{}}})(),pushT=null,syncing=false,pulledOK=false;
const saveCL=()=>{try{localStorage.setItem(CKEY,JSON.stringify(CL))}catch(e){}};
const snap=()=>{const x=Object.assign({},S);delete x.active;delete x.brk;return x};
async function gh(path,opt){
 const r=await fetch('https://api.github.com'+path,Object.assign({cache:'no-store'},opt,{headers:{'Authorization':'Bearer '+CL.token,'Accept':'application/vnd.github+json','Content-Type':'application/json'}}));
 if(!r.ok){let m='';try{m=((await r.json()).message||'').slice(0,140)}catch(e){}const rl=r.headers.get('x-ratelimit-remaining');throw new Error('HTTP '+r.status+(m?' - '+m:'')+(rl!==null?' [rate left '+rl+']':''))}return r.json();
}
function mergeState(r){
 const L=S,newer=(r.mod||0)>(L.mod||0)?r:L,older=newer===r?L:r;
 const o=Object.assign({},older,newer);
 const m=new Map();[...(older.sessions||[]),...(newer.sessions||[])].forEach(x=>m.set(x.id,x));
 o.sessions=[...m.values()].sort((a,b)=>a.start-b.start);
 o.planDone=Object.assign({},older.planDone,newer.planDone);
 o.auto=Object.assign({},older.auto,newer.auto);
 const rm=new Map();[...(older.reads||[]),...(newer.reads||[])].forEach(x=>{const y=rm.get(x.id);if(!y||x.sec>y.sec)rm.set(x.id,x)});o.reads=[...rm.values()];
 o.mast=Object.assign({},older.mast);Object.entries(newer.mast||{}).forEach(([k,v])=>{const y=o.mast[k];if(!y||v.ts>=y.ts)o.mast[k]=v});
 o.cards=Object.assign({},older.cards);Object.entries(newer.cards||{}).forEach(([k,v])=>{const y=o.cards[k];if(!y||(v.ts||0)>=(y.ts||0))o.cards[k]=v});
 o.vc=Object.assign({},older.vc);Object.entries(newer.vc||{}).forEach(([k,v])=>{const y=o.vc[k];if(!y||(v.ts||0)>=(y.ts||0))o.vc[k]=v});
 o.edits=Object.assign({},older.edits);Object.entries(newer.edits||{}).forEach(([k,v])=>{const y=o.edits[k];if(!y||(v.ts||0)>=(y.ts||0))o.edits[k]=v});
 o.flags=Object.assign({},older.flags);Object.entries(newer.flags||{}).forEach(([k,v])=>{const y=o.flags[k];if(!y||(v.ts||0)>=(y.ts||0))o.flags[k]=v});
 const xm=new Map();[...(older.xcards||[]),...(newer.xcards||[])].forEach(x=>xm.set(x.id,x));o.xcards=[...xm.values()];
 o.exr=Object.assign({},older.exr);Object.entries(newer.exr||{}).forEach(([k,v])=>{const y=o.exr[k];if(!y||(v.ts||0)>=(y.ts||0))o.exr[k]=v});
 o.dlHide=Object.assign({},older.dlHide,newer.dlHide);
 o.pedit=Object.assign({},older.pedit);Object.entries(newer.pedit||{}).forEach(([k,v])=>{const y=o.pedit[k];if(!y||(v.ts||0)>=(y.ts||0))o.pedit[k]=v});
 o.eff=Object.assign({},older.eff);Object.entries(newer.eff||{}).forEach(([k,v])=>{const y=o.eff[k];if(!y||(v.ts||0)>=(y.ts||0))o.eff[k]=v});
 {const um=new Map();[...(older.extraPlan||[]),...(newer.extraPlan||[])].forEach(x=>{if(/^ux/.test(x.id))um.set(x.id,x)});o.extraPlan=(newer.extraPlan||[]).filter(x=>!/^ux/.test(x.id)).concat([...um.values()])}
 o.tage=typeof tmMerge==='function'?tmMerge(older.tage,newer.tage):(newer.tage||older.tage);
 if(typeof pcMerge==='function'){o.deb=pcMerge(older.deb,newer.deb);o.wri=pcMerge(older.wri,newer.wri)}
 if(typeof ctMerge==='function')o.crit=ctMerge(older.crit,newer.crit);
 if(typeof flMerge==='function')o.fl=flMerge(older.fl,newer.fl);
 if(typeof lmMerge==='function')o.lm=lmMerge(older.lm,newer.lm);
 if(typeof nwMerge==='function')o.news=nwMerge(older.news,newer.news);
 if(typeof stMerge==='function')o.stage=stMerge(older.stage,newer.stage);
 if(typeof ieMerge==='function')o.ielts=ieMerge(older.ielts,newer.ielts);
 if(typeof hkMerge==='function')o.hk=hkMerge(older.hk,newer.hk);
 o.gone=Object.assign({},older.gone,newer.gone);
 /* deletions win everywhere: remove every item that has a deletion record */
 o.del=Object.assign({},older.del,newer.del);
 {const dead=x=>!(x&&o.del[x.id]);
  o.sessions=(o.sessions||[]).filter(dead);o.xcards=(o.xcards||[]).filter(dead);
  if(o.wri){o.wri.list=(o.wri.list||[]).filter(dead);o.wri.vocab=(o.wri.vocab||[]).filter(dead)}
  if(o.deb&&o.deb.list)o.deb.list=o.deb.list.filter(dead);
  if(o.crit&&o.crit.list)o.crit.list=o.crit.list.filter(dead);
  Object.keys(o.vc||{}).forEach(k=>{if(k.startsWith('v:')&&o.del[k.slice(2)])delete o.vc[k]})}
 o.settings=newer.settings||older.settings;
 o.active=L.active;o.brk=L.brk;o.mod=Math.max(L.mod||0,r.mod||0);
 o.dedit=Object.assign({},older.dedit);Object.entries(newer.dedit||{}).forEach(([k,v])=>{const y=o.dedit[k];if(!y||(v.ts||0)>=(y.ts||0))o.dedit[k]=v});
 o.deadlines=mergeDl([...(older.deadlines||[]),...(newer.deadlines||[])],o.dlHide,o.dedit);
 return o;
}
function setCS(t,ok){CL.status=t;CL.ok=ok!==false;saveCL();if(view==='data')render()}
async function cloudPull(){
 if(!CL.token||!CL.gid||syncing||typeof fetch==='undefined')return;
 syncing=true;
 try{
  CL.status='';CL.ok=true;
  const g=await gh('/gists/'+CL.gid),f=g.files&&g.files['state.json'];
  let txt=f&&f.content;if(f&&f.truncated&&f.raw_url)txt=await (await fetch(f.raw_url)).text();
  const remote=txt?JSON.parse(txt):null;
  if(remote){
   const before=JSON.stringify(snap());
   S=mergeState(remote);autoPlan();pulledOK=true;
   try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
   if(JSON.stringify(snap())!==before&&!S.active&&!sessOpen)render();
   if(JSON.stringify(snap())!==JSON.stringify(remote))await cloudPush(true);
  }else{pulledOK=true;await cloudPush(true)}
  if(CL.ok===false&&/^Not synced/.test(CL.status||''))throw new Error(CL.status);
  setCS('Synced '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}));
 }catch(e){setCS('Offline or token problem ('+e.message+')',false)}
 syncing=false;
}
async function cloudPush(now){
 if(!CL.token||!CL.gid||typeof fetch==='undefined')return;
 if(!pulledOK&&!now){await cloudPull();return}  /* never overwrite the cloud copy before this device has read it */
 try{await gh('/gists/'+CL.gid,{method:'PATCH',body:JSON.stringify({files:{'state.json':{content:JSON.stringify(snap())}}})});if(!now)setCS('Synced '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}))}
 catch(e){setCS('Not synced yet ('+e.message+')',false)}
}
function schedulePush(){if(!CL.token||!CL.gid)return;clearTimeout(pushT);pushT=setTimeout(()=>cloudPush(),2500)}
let CLERR='';
async function cloudConnect(token,gid){
 CL={token:token.trim()};CLERR='';
 try{
  let g=null;
  if(gid){try{g=await gh('/gists/'+gid)}catch(e){if(!/HTTP 404/.test(e.message))throw e;g=null}}
  if(!g){for(let p=1;p<=10&&!g;p++){const list=await gh('/gists?per_page=100&page='+p);g=list.find(x=>x.description===GDESC);if(list.length<100)break}}
  if(!g&&gid)throw new Error('HTTP 404');
  if(!g)g=await gh('/gists',{method:'POST',body:JSON.stringify({description:GDESC,public:false,files:{'state.json':{content:JSON.stringify(snap())}}})});
  else if(!(S.sessions&&S.sessions.length)&&!Object.keys(S.planDone||{}).length)S.mod=0;
  CL.gid=g.id;saveCL();await cloudPull();
  return true;
 }catch(e){CLERR=e.message||'error';CL={};saveCL();return false}
}

/* ---------- session screen (opens the course page) ---------- */
function curItem(){const a=S.active;return a&&a.items?planAll().find(p=>p.id===a.cur):null}
function sessRing(pct,color){return `<div class="tr">${ringSvg(92,40,7,pct,color).replace('class="pg"','class="pg" id="sring"')}<span class="timer" id="stimer" style="font-size:21px"></span></div>`}
function recapHtml(a){const v=Object.values(a.xrm||{});if(!v.length)return'';const ok=v.filter(Boolean).length,ko=v.length-ok;
 return `<div class="recap"><div><b>${ok}</b><span>right</span></div><div><b>${ko}</b><span>missed, in flashcards</span></div></div>`}
function noscr(on){try{document.documentElement.classList.toggle('noscroll',on)}catch(e){}}
function renderSession(top){
 const el=$('sess');const oldB=el.querySelector('.sess-b'),oldY=!top&&oldB?oldB.scrollTop:0;try{if(S.active&&S.active.items){const p0=curItem(),l0=p0&&lessonsFor(p0)[0];if(l0)setLast(l0.id,S.active.tab==='ex'?'ex':'lesson',0)}}catch(e){}
 if(!S.active){sessOpen=false;hud=false;noscr(false);el.classList.remove('open','hud');el.innerHTML='';return}
 const a=S.active,x=C(a.course);
 el.classList.toggle('open',sessOpen);el.classList.add('blk');noscr(!!sessOpen);
 const secs=activeSecs(),free=a.mode==='free';
 const fin=!!(a.endTs||(!free&&secs>=WORK&&!a.cont));
 el.classList.toggle('hud',hudOn());
 if(fin){
  const rs=(a.endTs||a.cont)?secs:Math.min(secs,WORK),mins=Math.round(rs/60*10)/10;
  const items=(a.items||[]).map(id=>planAll().find(p=>p.id===id)).filter(Boolean);
  if(!a.mast)a.mast={};
  el.innerHTML=`<div class="sess-h"><div class="sess-top"><span style="width:30px"></span><span class="eyebrow">${x.short} · Deep Work</span><span style="width:30px"></span></div></div>
  <div class="sess-b"><div><div class="done-card"><div class="tick">${ic('check')}</div><h1 class="lt" style="margin:0;font-size:28px">${secs>=WORK?'Block complete':(mins<1?'Under 1 min':fmt(mins)+' logged')}</h1><p class="mute">Tell me how much you took in.</p>${a.endTs?'':`<p class="mute" style="margin-top:6px">Clock still running: <b id="ftimer"></b></p>`}</div>${recapHtml(a)}
  ${items.length?'<div class="sh">How much did you master?</div>':''}${items.map(p=>{const v=(a.mast||{})[p.id],ex=p.kind==='E';return `<div class="mq"><b>${esc(shortTitle(p.title))}</b><span>${ex?'How did the exercises go?':'Share of this lesson you really understood'}</span><div class="pcts">${[0,25,50,75,100].map(n=>`<button class="${v===n?'on':''}" data-act="mpct" data-id="${p.id}" data-p="${n}">${n}%</button>`).join('')}</div></div>`}).join('')}
  <div style="margin-top:16px"><button class="btn" data-act="rate">Validate and finish</button><button class="btn gray" style="margin-top:8px" data-act="keep">Keep working</button></div></div></div>`;
  if(oldY){const nb=el.querySelector('.sess-b');if(nb)nb.scrollTop=oldY}  /* keep the scroll position when tapping a mastery % (it used to jump to the top) */
  return;
 }
 const p=curItem(),ls=p?lessonsFor(p):[];
 const cur=free?'Free work':shortTitle(p?p.title:'');
 let body='';
 if(free){const fl=lessonsOf(a.course),sel=a.flid?fl.find(l=>l.id===a.flid):null;
  if(!sel)body=`<div class="sh" style="margin-top:0">${esc(a.title||'Free work')} · ${x.name}</div><div class="grp">${fl.map(l=>`<button class="cell has-ico" data-act="sflid" data-id="${l.id}"><span class="sq" style="--c:${x.color}">${ic('doc')}</span><span class="t"><b>${esc(lessonName(l))}</b></span>${ic('chev','chev')}</button>`).join('')||'<div class="cell"><span class="t mute">No lesson for this course.</span></div>'}</div><div class="sf">Pick a lesson to read it or do its exercises. The timer keeps running.</div>`;
  else body=`<button class="cell has-ico" data-act="sflid" data-id="" style="margin-bottom:8px"><span class="sq" style="--c:${x.color}">${ic('chevd')}</span><span class="t"><b>Change lesson</b><span>${esc(lessonName(sel))}</span></span></button><div class="segc tabs-s"><button class="${a.tab!=='ex'?'on':''}" data-act="stab" data-k="lesson">${ic('doc')} Lesson</button><button class="${a.tab==='ex'?'on':''}" data-act="stab" data-k="ex">${ic('clip')} Exercises</button></div>${a.tab==='ex'?exBody(sel):lessonBody(sel)}`}
 else{
  const chips=(a.items.length>1)?`<div class="chips">${a.items.map(id=>planAll().find(q=>q.id===id)).filter(Boolean).map(q=>`<button class="chip ${q.id===a.cur?'on':''}" data-act="scur" data-id="${q.id}" style="--c:${x.color}"><i></i>${esc(shortTitle(q.title).slice(0,28))}</button>`).join('')}</div>`:'';
  if(ls.length){
   const tabs=`<div class="segc tabs-s"><button class="${a.tab!=='ex'?'on':''}" data-act="stab" data-k="lesson">${ic('doc')} Lesson</button><button class="${a.tab==='ex'?'on':''}" data-act="stab" data-k="ex">${ic('clip')} Exercises</button></div>`;
   body=chips+tabs+ls.map(l=>`${ls.length>1?`<div class="sh">${esc(lessonName(l))}</div>`:''}${a.tab==='ex'?exBody(l):lessonBody(l)}`).join('');
  }else body=chips+(p?briefBody(p):'');
 }
 const sub=free?'Free session':x.short+' · '+KINDS[p?p.kind:'F'].n+(a.items.length>1?' · '+a.items.length+' selected':'');
 const paused=!!a.pausedAt;
 el.innerHTML=`<div class="sess-h c"><div class="sess-row"><button class="xbtn" data-act="smin" aria-label="Minimize">${ic('chevd')}</button><div class="info"><b>${esc(cur)}</b><span>${esc(sub)}</span></div><button class="tpill ${paused?'p':''}" data-act="spause" aria-label="Pause or resume"><span id="stimer"></span><em>${paused?'Resume':'Pause'}</em></button></div><div class="sbar"><i id="sbar" style="background:${x.color}"></i></div></div>
  <div class="sess-b"><div>${body}</div></div>
  <div class="sess-f"><div><button class="btn gray sm" data-act="stop">${free?'Stop and save':'Finish early'}</button><button class="btn red sm" data-act="cancel" aria-label="Discard">${ic('x')}</button></div></div>
  <div class="sline"><i id="sline" style="background:${x.color}"></i></div><div class="sess-hint">Esc or swipe right for controls</div>`;
 updateTimers();
 if(oldY){const nb=el.querySelector('.sess-b');if(nb)nb.scrollTop=oldY}
}
function hudOn(){const a=S.active;if(!a)return true;const free=a.mode==='free',fin=!!(a.endTs||(!free&&activeSecs()>=WORK&&!a.cont));return hud||(free&&!a.flid)||!!fin||!!a.pausedAt}
let hudT=0,hudXY=null;
function autoHide(){if(hud&&S.active&&sessOpen){hud=false;$('sess').classList.toggle('hud',hudOn())}}
document.addEventListener('wheel',e=>{if(!hud||!sessOpen||!S.active||e.deltaY<=4||Date.now()-hudT<500)return;if(e.target.closest&&e.target.closest('.sess-h,.sess-f'))return;autoHide()},{passive:true});
document.addEventListener('scroll',e=>{const t=e.target;if(!hud||!t||!t.classList||!t.classList.contains('sess-b'))return;const y=t.scrollTop,p=t._sy||0;t._sy=y;if(y-p>12&&Date.now()-hudT>500)autoHide()},true);
function toggleHud(){if(!S.active||!sessOpen)return;hud=!hud;hudT=Date.now();hudXY=null;const el=$('sess');el.classList.toggle('hud',hudOn());if(document.activeElement&&document.activeElement.blur&&/TEXTAREA|INPUT/.test(document.activeElement.tagName))document.activeElement.blur()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.active&&sessOpen){e.preventDefault();toggleHud()}});
let sw0=null;
document.addEventListener('touchstart',e=>{const t=e.touches[0];sw0=e.target.closest&&e.target.closest('#sess')&&!e.target.closest('.tw,textarea,input,select')?{x:t.clientX,y:t.clientY,t:Date.now()}:null},{passive:true});
document.addEventListener('touchend',e=>{if(!sw0)return;const t=e.changedTouches[0],dx=t.clientX-sw0.x,dy=t.clientY-sw0.y,dt=Date.now()-sw0.t;sw0=null;if(dx>70&&Math.abs(dy)<60&&dt<700)toggleHud()},{passive:true});
function updateTimers(){
 const a=S.active;if(!a)return;
 const secs=activeSecs(),free=a.mode==='free',over=!free&&secs>WORK,txt=free?fmtHMS(secs):(over?'+'+fmtMS(secs-WORK):fmtMS(WORK-secs)),pct=free?0:secs/WORK;
 ['stimer','htimer','mtimer'].forEach(id=>{const n=$(id);if(n)n.textContent=id==='stimer'&&free?fmtMS(secs):txt});
 const ft=$('ftimer');if(ft)ft.textContent=fmtMS(Math.min(secs,WORK))+(over?'  (+'+fmtMS(secs-WORK)+')':'');const sb=$('sbar');if(sb)sb.style.width=(Math.min(1,pct)*100).toFixed(1)+'%';const sl=$('sline');if(sl)sl.style.width=(Math.min(1,pct)*100).toFixed(1)+'%';
 [['sring',2*Math.PI*40],['mring',2*Math.PI*15]].forEach(([id,c])=>{const n=$(id);if(n&&n.style)n.style.strokeDashoffset=(c*(1-Math.min(1,pct))).toFixed(1)});
}
function renderMini(){
 const m=$('mini'),a=S.active;
 if(!a||sessOpen){m.innerHTML='';return}
 const x=C(a.course),p=curItem();
 const free=a.mode==='free';
 m.innerHTML=`<div class="mini" data-act="sopen" role="button" aria-label="Open session"><div class="mr">${ringSvg(38,15,4,0,x.color).replace('class="pg"','class="pg" id="mring"')}${`<span style="position:relative;color:${x.color};font-size:15px;display:grid">${ic(x.ic)}</span>`}</div><div class="mt"><b>${esc(free?'Free session':shortTitle(p?p.title:''))}</b><span>${a.pausedAt?'Paused · ':''}${x.short} · tap to open</span></div><span class="tm" id="mtimer"></span></div>`;
 updateTimers();
}
function syncUI(){render();renderSession();renderMini()}

/* ---------- actions ---------- */
function ping(){
 try{navigator.vibrate&&navigator.vibrate([250,120,250])}catch(e){}
 try{const Ctx=window.AudioContext||window.webkitAudioContext;const c=new Ctx();const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=880;g.gain.value=.15;o.start();setTimeout(()=>{o.stop();c.close()},450)}catch(e){}
 try{if('Notification' in window&&Notification.permission==='granted')new Notification('Block done',{body:'Validate your block, then take a '+Math.round(BREAK/60)+' min break.'})}catch(e){}
}
async function keepAwake(on){try{if(on&&'wakeLock' in navigator){wakeLock=await navigator.wakeLock.request('screen')}else if(wakeLock){await wakeLock.release();wakeLock=null}}catch(e){}}
function askNotif(){try{if('Notification' in window&&Notification.permission==='default')Notification.requestPermission()}catch(e){}}
function finishSession(minutes,focus,doneIds){
 const a=S.active;if(!a)return;
 const items=(a.items||[]).map(id=>planAll().find(p=>p.id===id)).filter(Boolean);
 const kind=a.mode==='free'?'F':(items[0]?items[0].kind:'F');
 const parts={};items.forEach(p=>{parts[p.kind]=(parts[p.kind]||0)+minutes/items.length});
 S.sessions.push({id:uid(),course:a.course,kind,title:a.mode==='free'?a.title:items.map(p=>shortTitle(p.title)).join(' + '),start:a.startTs,minutes:Math.round(minutes*10)/10,focus:focus||0,planId:items[0]?items[0].id:null,planIds:items.map(p=>p.id),parts:items.length>1?Object.keys(parts).map(k=>({k,m:Math.round(parts[k]*10)/10})):undefined,mode:a.mode});
 (doneIds||[]).forEach(id=>{S.planDone[id]=true});
 S.active=null;sessOpen=false;keepAwake(false);
}
const A={
 calprev(){calM--;calSel=null;render()},
 calnext(){calM++;calSel=null;render()},
 calday(el){calSel=calSel===el.dataset.d?null:el.dataset.d;render()},
 pstart(el){
  if(S.active){sessOpen=true;syncUI();return}
  askNotif();
  const ids=el&&el.dataset&&el.dataset.ids?el.dataset.ids.split(',').filter(Boolean):null;
  openPicker(el&&el.dataset&&el.dataset.course,ids);
 },
 prow(el){if(S.active){sessOpen=true;syncUI();return}const p=planAll().find(x=>x.id===el.dataset.id);if(p){askNotif();openPicker(p.course,[p.id])}},
 pcourse(el){const sg=suggest();P.course=el.dataset.id;const f=sg&&sg.course===P.course&&sg.item?sg.item:pickItems(P.course)[0];P.sel=f?[f.id]:[];setSheet(pickerBody(sg),pickerFoot())},
 ptoggle(el){const id=el.dataset.id,i=P.sel.indexOf(id);if(i>=0)P.sel.splice(i,1);else P.sel.push(id);setSheet(pickerBody(),pickerFoot())},
 pgo(){
  if(!P||!P.sel.length)return;
  const order=pickItems(P.course).map(p=>p.id);
  const items=P.sel.slice().sort((a,b)=>order.indexOf(a)-order.indexOf(b));
  const first=planAll().find(p=>p.id===items[0]);
  S.active={mode:'block',course:P.course,items,cur:items[0],tab:first&&first.kind==='E'?'ex':'lesson',startTs:Date.now(),alerted:false,fin:null};
  S.brk=null;S.course=P.course;sessOpen=true;P=null;
  closeSheet();save();syncUI();keepAwake(true);
 },
 sclose(){closeSheet()},
 sopen(){sessOpen=true;syncUI()},
 smin(){sessOpen=false;syncUI()},
 scur(el){const a=S.active;a.cur=el.dataset.id;const p=curItem();a.tab=p&&p.kind==='E'?'ex':'lesson';save();renderSession(true)},
 sflid(el){const a=S.active;a.flid=el.dataset.id||null;a.tab='lesson';hud=true;hudT=Date.now();save();renderSession(true)},
 stab(el){S.active.tab=el.dataset.k;save();renderSession(true)},
 ltab(el){lTab=el.dataset.k;render()},
 goex(){if(S.active){S.active.tab='ex';save();renderSession(true);const b=document.querySelector('#sess .sess-b');if(b)b.scrollTop=0}else{lTab='ex';render();window.scrollTo(0,0)}},
 exfin(){if(S.active&&S.active.mode!=='free'){A.stop()}else if(S.active){A.stop()}else{A.back&&A.back()}},
 resume(){const r=LAST();if(!r)return;hist.push([view,param]);view='lesson';param=r.id;lTab=r.tab||'lesson';render();setTimeout(()=>window.scrollTo(0,r.y||0),30)},
 mpct(el){const a=S.active;a.mast=a.mast||{};a.mast[el.dataset.id]=+el.dataset.p;save();renderSession()},
 fitem(el){const a=S.active,id=el.dataset.id,i=a.fin.indexOf(id);if(i>=0)a.fin.splice(i,1);else a.fin.push(id);save();renderSession()},
 sfocus(el){const a=S.active;a.focus=+el.dataset.f;save();renderSession()},
 keep(){const a=S.active;if(!a)return;if(a.endTs){a.pms=(a.pms||0)+Date.now()-a.endTs;a.endTs=null}a.cont=true;a.alerted=true;save();renderSession(true);renderMini()},
 rate(el){const a=S.active;const secs=(a.endTs||a.cont)?activeSecs():Math.min(activeSecs(),WORK),m=a.mast||{},ids=[];
  Object.keys(m).forEach(id=>{S.mast[id]={p:m[id],ts:Date.now()};const p=planAll().find(q=>q.id===id);if(m[id]>=100)ids.push(id);else delete S.planDone[id];
   if(p&&p.kind==='E'&&m[id]<=50){const t=C(p.course).short+' · '+shortTitle(p.title);if(!S.redo.some(r=>r.title===t)){const d=new Date();d.setDate(d.getDate()+1);S.redo.push({id:uid(),course:p.course,title:t,stage:0,due:dkey(d)})}}});
  finishSession(Math.min(180,secs/60),a.focus,ids);if(a.mode!=='free')S.brk={until:Date.now()+BREAK*1000};keepAwake(false);save();syncUI()},
 stop(){
  const a=S.active,m=activeSecs()/60;
  a.endTs=a.pausedAt||Date.now();save();renderSession();renderMini();
 },
 cancel(){if(confirm('Discard this session?')){S.active=null;sessOpen=false;keepAwake(false);save();syncUI()}},
 rdpause(){if(rd.paused)rdResume();else{rd.paused=true;rd.pa=Date.now();rdPill(true)}},
 spause(){const a=S.active;if(!a||a.endTs)return;if(a.pausedAt){a.pms=(a.pms||0)+Date.now()-a.pausedAt;a.pausedAt=null}else a.pausedAt=Date.now();save();renderSession();renderMini()},
 skipbrk(){S.brk=null;save();render()},
 freeopen(){freeModal()},
 freego(){const c=$('m-course').value,t=$('m-title').value.trim();askNotif();
  S.course=c;S.active={mode:'free',course:c,items:[],title:t||'Free work',startTs:Date.now()};S.brk=null;sessOpen=true;closeSheet();save();syncUI();keepAwake(true)},
 pdone(el){S.planDone[el.dataset.id]=!S.planDone[el.dataset.id];save();render();if(S.active)renderSession()},
 lessonopen(el){lessonModal(el&&el.dataset&&el.dataset.course)},
 plannew(el){const cid=el.dataset.id.split(':')[0],l=lessonsOf(cid).find(x=>x.id===el.dataset.id);if(!l)return;
  addLesson(cid,(/^\d+$/.test(l.num)?'Ch.'+l.num+' · ':'')+l.title,2,true,l.id);render()},
 lessongo(){const t=$('m-title').value.trim();if(!t)return;
  const made=addLesson($('m-course').value,t,+$('m-n').value,$('m-ex').value==='1');
  setSheet(`<div class="grp">${made.map(p=>`<div class="cell"><span class="t"><b>${esc(p.title)}</b><span>${new Date(p.date+'T12:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}</span></span></div>`).join('')}</div>`,`<button class="btn" data-act="sclose">Done</button>`);render()},
 open(el){flushRead();hist.push([view,param]);view=el.dataset.v;param=el.dataset.p||null;if(view==='lesson')lTab='lesson';render();window.scrollTo(0,0)},
 back(){flushRead();const h=hist.pop();view=h?h[0]:'today';param=h?h[1]:null;render();window.scrollTo(0,0)},
 tprev(){S.tw=(S.tw||0)-1;save();render()},tnext(){S.tw=(S.tw||0)+1;save();render()},tnow(){S.tw=0;save();render()},
 insr(el){insR=el.dataset.k;render()},insm(el){insM=el.dataset.k;render()},
 tip(el){const t=$('tipline');if(t)t.textContent=el.dataset.tip},
 tip2(el){const t=$('tipline2');if(t)t.textContent=el.dataset.tip},
 theme(el){setTheme(el.dataset.k);render()},
 manual(){sessionModal()},
 sedit(el){sessionModal(S.sessions.find(s=>s.id===el.dataset.id))},
 sdel(el){if(confirm('Delete this session?')){tomb(el.dataset.id);S.sessions=S.sessions.filter(s=>s.id!==el.dataset.id);save();render()}},
 msave(el){
  const v={course:$('m-course').value,kind:$('m-kind').value,start:new Date($('m-start').value).getTime(),minutes:+$('m-min').value||0,title:$('m-title').value.trim()};
  if(!v.minutes||isNaN(v.start))return;
  if(el.dataset.id)Object.assign(S.sessions.find(s=>s.id===el.dataset.id),v);else S.sessions.push(Object.assign({id:uid(),mode:'manual'},v));
  save();closeSheet();render()},
 newredo(){redoModal()},
 rsave(){const t=$('m-title').value.trim();if(!t)return;const d=new Date();d.setDate(d.getDate()+1);
  S.redo.push({id:uid(),course:$('m-course').value,title:t,stage:0,due:dkey(d)});save();closeSheet();render()},
 rok(el){const r=S.redo.find(x=>x.id===el.dataset.id);if(r.stage>=STAGES.length-1){S.redo=S.redo.filter(x=>x!==r)}else{r.stage++;const d=new Date();d.setDate(d.getDate()+STAGES[r.stage]);r.due=dkey(d)}save();render()},
 rko(el){const r=S.redo.find(x=>x.id===el.dataset.id);r.stage=0;const d=new Date();d.setDate(d.getDate()+1);r.due=dkey(d);save();render()},
 rdel(el){S.redo=S.redo.filter(x=>x.id!==el.dataset.id);save();render()},
 newdl(){dlModal()},
 dlsave(){const f=dlRead();if(!f)return;
  S.deadlines.push(Object.assign({id:uid()},f));save();closeSheet();if(typeof calM!=='undefined'){const n=new Date(),w=new Date(f.when);calM=(w.getFullYear()-n.getFullYear())*12+w.getMonth()-n.getMonth();calSel=String(f.when).slice(0,10)}render()},
 dldel(el){const d=S.deadlines.find(x=>x.id===el.dataset.id);if(d&&d.off)S.dlHide[d.id]=1;S.dedit=S.dedit||{};S.dedit[el.dataset.id]={del:true,ts:Date.now()};S.deadlines=S.deadlines.filter(x=>x.id!==el.dataset.id);save();render()},
 dledit(el){const d=S.deadlines.find(x=>x.id===el.dataset.id);if(!d)return;
  openSheet('Edit event',dlForm(d),`<button class="btn" data-act="dlsave2" data-id="${d.id}">Save</button><button class="btn red" style="margin-top:8px" data-act="dlremove" data-id="${d.id}">Delete this event</button>`)},
 dladd(el){const k=(el&&el.dataset&&el.dataset.d)||today();openSheet('New event',dlForm({title:'',course:S.course||COURSES[0].id,when:k+'T12:00'}),`<button class="btn" data-act="dlsave">Add</button>`)},
 dlsave2(el){const f=dlRead();if(!f)return;S.dedit=S.dedit||{};S.dedit[el.dataset.id]={f,ts:Date.now()};S.deadlines=mergeDl(S.deadlines,S.dlHide,S.dedit);save();closeSheet();render()},
 dlremove(el){if(!confirm('Delete this event from the calendar?'))return;A.dldel(el);closeSheet()},
 notif(){askNotif()},
 async cconnect(){const v=(($('cl-token')||{}).value||'').replace(/[\s"']+/g,'');if(v.length<20){alert('Paste your GitHub token first.');return}CL.status='Connecting…';const pr=v.split('~'),ok=await cloudConnect(pr[0],pr[1]);if(!ok){const m=/401/.test(CLERR)?'GitHub rejected the token (HTTP 401): it is wrong or has expired. Create a new one (classic token, only the "gist" permission) or copy the sync code again from your other device.':/403/.test(CLERR)?'GitHub refused the request (HTTP 403): the token lacks the "gist" permission, or GitHub is limiting requests. Wait a minute or create a new token with "gist".\n\nDetail: '+CLERR:/404/.test(CLERR)?'GitHub found no sync gist for this token (HTTP 404). The token may belong to a different GitHub account than the one that holds your progress.':/Failed to fetch|NetworkError|Load failed/i.test(CLERR)?'No connection to GitHub. Check the internet or any blocker on this device, then try again.':'Could not connect ('+CLERR+'). The token needs the "gist" permission only.';alert(m)}render()},
 csync(){cloudPull().then(()=>render())},
 cdisc(){if(confirm('Disconnect this device from the cloud? Your data stays here.')){CL={};saveCL();render()}},
 async ccopy(){try{await navigator.clipboard.writeText((CL.token||'')+'~'+(CL.gid||''));alert('Sync code copied. Paste it on your other device in More > Cloud sync.')}catch(e){alert('Copy failed.')}},
 export(){const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='lingnan-cc-backup-'+today()+'.json';a.click()},
 reset(){if(confirm('Erase ALL data on this device?')){localStorage.removeItem(KEY);S=load();sessOpen=false;syncUI()}}
};
document.addEventListener('click',e=>{
 const tb=e.target.closest('[data-tab]');
 if(tb){flushRead();view=tb.dataset.tab;param=null;hist=[];if(S.tw&&view==='timetable'){}render();window.scrollTo(0,0);return}
 const el=e.target.closest('[data-act]');
 if(el&&A[el.dataset.act]&&!['SELECT','INPUT'].includes(el.tagName))A[el.dataset.act](el,e);
});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='imp'){const f=el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);localStorage.setItem(KEY,JSON.stringify(d));S=load();syncUI();alert('Backup imported.')}catch(x){alert('Invalid file.')}};r.readAsText(f);return}
 const a=el.dataset&&el.dataset.act;if(!a)return;
 if(a==='target'){S.settings.target[el.dataset.id]=el.value;save()}
 if(a==='daily'){S.settings.daily=+el.value||4;save()}
 if(a==='weekly'){S.settings.weekly=+el.value||24;save()}
 if(a==='quota'){S.settings.quota[el.dataset.d]=Math.max(0,+el.value||0);save()}
 if(a==='conf'){S.settings.confidence[el.dataset.id]=+el.value;save();render()}
});

/* ---------- reading time (automatic, separate from focus sessions) ---------- */
let rd={act:Date.now(),carry:0};
['scroll','click','touchstart','keydown','mousemove'].forEach(ev=>document.addEventListener(ev,()=>{rd.act=Date.now()},{passive:true}));
function rdCtx(){const st=view==='study'&&STUDY&&STUDY.queue.length?cardById(STUDY.queue[0]):null,rl=rdRush();return {st,rl,on:!!(st||rl||(view==='lesson'&&param))}}
/* the pill: Pause / Resume, only visible while review time is really counting (never in the menus) */
function rdPill(on){let p=document.getElementById('rdpill');
 if(on&&!rd.paused&&document.querySelector('.view [data-act="rdpause"]'))on=false;
 if(!on&&!rd.paused){if(p)p.remove();document.body.classList.remove('rdpaused');return}
 if(!p){p=document.createElement('button');p.id='rdpill';p.setAttribute('data-act','rdpause');document.body.appendChild(p)}
 const t=rd.paused?'Paused · tap to resume':'Pause';if(p.textContent!==t)p.textContent=t;p.className='rdpill'+(rd.paused?' on':'');document.body.classList.toggle('rdpaused',!!rd.paused)}
function rdResume(){const d=Date.now()-(rd.pa||Date.now());if(typeof LMS!=='undefined'&&LMS.lrxT0)LMS.lrxT0+=d;rd.paused=false;rd.act=Date.now();rdPill(false)}
function readTick(){
 if(S.active||document.hidden){rdPill(false);return}
 const c=rdCtx();
 if(!c.on){if(rd.paused)rdResume();rdPill(false);return}
 rdPill(true);
 if(rd.paused)return;
 if(Date.now()-rd.act>120000)return;
 rd.carry++;rd.lid=c.st?c.st.c+':cards':c.rl||String(param);
 if(rd.carry>=30){addRead(rd.lid,rd.carry);rd.carry=0}
}
function addRead(lid,sec){
 const id=today()+'|'+lid;let r=S.reads.find(x=>x.id===id);
 if(!r){r={id,course:lid.split(':')[0],lid,day:today(),sec:0};S.reads.push(r)}
 r.sec+=sec;save();
}
/* the rush (Final exam rush, English and franglais) and the review sheets / blank pages count as review time for their course */
function rdRush(){try{
 if(view==='lm'||view==='lmfr'){const R=FLS.run;if(R&&R.lm)return R.done?null:LMS.course+':rush';if(LMS.quiz)return LMS.quiz.done?null:LMS.course+':rush';if(LMS.lrx&&LMS.lrx!=='list')return LMS.course+':rush';return null}
 if(view==='fl'){const R=FLS.run;if(R)return R.done?null:(FLS.tab==='bp'?FLS.bpc:FLS.course)+':sheets';if(FLS.tab==='sheets'&&FLS.open&&Object.values(FLS.open).some(Boolean))return FLS.course+':sheets';return null}
}catch(e){}return null}
function flushRead(){if(rd.carry>=5&&rd.lid&&(view==='lesson'||view==='study'||rdRush()))addRead(rd.lid,rd.carry);rd.carry=0}

/* ---------- ticking ---------- */
function tick(){
 readTick();
 const a=S.active;
 if(a){
  if(a.mode==='block'&&!a.endTs&&!a.alerted&&activeSecs()>=WORK){a.alerted=true;sessOpen=true;save();ping();syncUI();return}
  updateTimers();
 }else if(S.brk){
  const left=(S.brk.until-Date.now())/1000;
  if(left<=0){S.brk=null;save();ping();if(view==='today')render()}
  else{const b=$('brk');if(b)b.textContent=fmtMS(left)}
 }
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();render();renderSession();if(S.active)keepAwake(true);cloudPull()}});

/* ---------- flashcards ---------- */
const NEWDAY=20;
const CD=window.CARDS||{};
let STUDY=null,DECK=null;
function deck(){if(!DECK)DECK=(CD.buildDeck&&typeof CONTENT!=='undefined')?CD.buildDeck(CONTENT):[];return DECK}
function allCards(){const E=S.edits||{},G=S.gone||{};return deck().concat(S.xcards||[]).filter(c=>!G[c.id]).map(c=>E[c.id]&&!E[c.id].del?Object.assign({},c,{q:E[c.id].q,a:E[c.id].a,ed:1}):c)}
function cardById(id){return (String(id).startsWith('v:')&&typeof vocCard==='function'?vocCard(id):null)||allCards().find(c=>c.id===id)}
const cst=id=>String(id).startsWith('v:')?(S.vc=S.vc||{}):S.cards;
function unlocked(){const t=today(),set=new Set();planAll().forEach(p=>{if(p.date<=t||S.planDone[p.id])pLids(p).forEach(l=>set.add(l))});return set}
const nfl=()=>Object.values(S.flags||{}).filter(f=>f.on).length;
const flagged=id=>S.flags&&S.flags[id]&&S.flags[id].on;
function cardQueue(course){
 const now=Date.now(),un=unlocked(),all=allCards().filter(c=>(!course||c.c===course)&&!flagged(c.id));
 const dueC=all.filter(c=>S.cards[c.id]&&S.cards[c.id].due<=now).sort((a,b)=>S.cards[a.id].due-S.cards[b.id].due);
 const introduced=Object.values(S.cards).filter(s=>s.fd===today()).length;
 const left=Math.max(0,NEWDAY-introduced);
 const fresh=all.filter(c=>!S.cards[c.id]);
 const err=fresh.filter(c=>c.src==='e');
 let pool=fresh.filter(c=>c.src!=='e'&&(un.size?un.has(c.l):true));
 /* round-robin across courses so one subject does not take all new cards */
 const by={};pool.forEach(c=>(by[c.c]=by[c.c]||[]).push(c));
 const rr=[];let more=true;while(more){more=false;Object.keys(by).forEach(k=>{if(by[k].length){rr.push(by[k].shift());more=true}})}
 const nw=err.concat(rr.slice(0,course?Math.min(left,NEWDAY):left));
 return {due:dueC,fresh:nw,all:dueC.concat(nw)};
}
function cardsRow(){
 const q=cardQueue(),n=q.all.length;if(!n)return'';
 return `<button class="cell has-ico" data-v="cards" data-act="open"><span class="sq" style="--c:var(--accent)">${ic('cards')}</span><span class="t"><b>Flashcards</b><span>${q.due.length} due · ${q.fresh.length} new · ~${Math.max(1,Math.round(n/4))} min</span></span>${ic('chev','chev')}</button>`;
}
function vCards(){
 const q=cardQueue(),day=today();
 const doneToday=Object.values(S.cards).filter(s=>s.ts&&dkey(s.ts)===day).length;
 const rows=COURSES.map(c=>{const k=cardQueue(c.id);const tot=allCards().filter(x=>x.c===c.id).length,seen=allCards().filter(x=>x.c===c.id&&S.cards[x.id]).length;
  return `<button class="cell has-ico" data-act="cstart" data-course="${c.id}" ${k.all.length?'':'disabled'} style="--c:${c.color}"><span class="sq big" style="--c:${c.color}">${ic(c.ic)}</span><span class="t"><b>${esc(c.short)}</b><span>${k.due.length} due · ${k.fresh.length} new · ${seen}/${tot} learned</span></span>${ic('chev','chev')}</button>`}).join('');
 const xc=(S.xcards||[]).length;
 return `<div class="view">${navbar('Hub')}${title('Flashcards')}
 <div class="grp"><div class="cell"><span class="t"><b>${q.due.length} due · ${q.fresh.length} new</b><span>About ${Math.max(1,Math.round(q.all.length/4))} min · ${doneToday} reviewed today · counts as extra review time</span></span></div></div>
 <div style="margin:14px 0"><button class="btn" data-act="cstart" ${q.all.length?'':'disabled'}>${ic('play')} Study all</button></div>
 <div class="sh">By course</div><div class="grp">${rows}</div>
 ${nfl()?`<div class="grp" style="margin-top:14px"><button class="cell has-ico" data-act="cflagged"><span class="sq" style="--c:var(--orange)">⚑</span><span class="t"><b>To rework</b><span>${nfl()} flagged card${nfl()>1?'s':''}, hidden from study</span></span>${ic('chev','chev')}</button></div>`:''}
 <div class="sf">Tap a card to flip it. Swipe right if you knew it, left if not (it comes back soon). Or use Again / Hard / Good / Easy. ${xc?`${xc} card${xc>1?'s':''} came from your own mistakes.`:'Mistakes in fill-in tables become cards here.'}</div></div>`;
}
function vStudy(){
 const st=STUDY;if(!st)return vCards();
 const c=st.queue.length?cardById(st.queue[0]):null;
 if(!c){return `<div class="view">${navbar(st.vocab?(st.back?'IELTS':'Writing'):'Cards','')}<div class="done-card"><div class="tick">${ic('check')}</div><h1 class="lt" style="margin:0;font-size:28px">Session done</h1><p class="mute">${st.done} answers · ${st.again} to see again soon</p></div><div style="margin-top:20px"><button class="btn" data-act="cexit">${st.vocab?(st.back?'Back to IELTS':'Back to Writing'):'Back to cards'}</button></div></div>`}
 const x=c.v?{short:'Vocabulary',color:'#b45309'}:C(c.c),nl=s=>md(s).replace(/\n/g,'<br>'),S0=cst(c.id)[c.id]||(c.v&&typeof vcSeed==='function'?vcSeed(c.id):undefined);
 const btn=(g,n,cl)=>`<button class="cg ${cl}" data-act="cgrade" data-g="${g}"><b>${n}</b><span>${CD.label(S0,g)}</span></button>`;
 return `<div class="view study">${navbar(st.vocab?(st.back?'IELTS':'Writing'):'Cards',`<span class="mute" style="font-size:14px">${st.queue.length} left</span>`)}
 <div class="fc ${st.flipped?'flip':''}" id="fc"><div class="fc-top"><i style="background:${x.color}"></i><span><b>${esc(x.short)}</b> · ${esc((c.lt||'').slice(0,60))}</span></div>
  <div class="fc-q">${nl(c.q)}</div>
  ${st.flipped?`<div class="fc-sep"></div><div class="fc-a">${nl(c.a)}</div>`:`<div class="fc-hint">Tap to show the answer</div>`}</div>
 ${st.flipped?`<div class="cgs">${btn(0,'Again','r')}${btn(1,'Hard','o')}${btn(2,'Good','g')}${btn(3,'Easy','b')}</div>`:''}
 <div class="fc-tip">${st.hist&&st.hist.length?'<button class="fc-rw" data-act="cprev">← Previous</button>':''}${c.v?'':'<button class="fc-rw" data-act="cflag">To rework</button>'}<button class="fc-rw" data-act="cedit">Edit</button><button class="fc-rw" data-act="cdel">Delete</button></div></div>`;
}
function startStudy(course){
 const q=cardQueue(course).all;if(!q.length)return;
 STUDY={course:course||null,queue:q.map(c=>c.id),flipped:false,done:0,again:0};
 hist.push([view,param]);view='study';param=null;render();window.scrollTo(0,0);
}
function sHist(id,kind){STUDY.hist=STUDY.hist||[];STUDY.hist.push({id,kind,card:cst(id)[id]?JSON.parse(JSON.stringify(cst(id)[id])):null,gone:S.gone&&S.gone[id]||null,flag:S.flags[id]?JSON.parse(JSON.stringify(S.flags[id])):null,done:STUDY.done,again:STUDY.again});if(STUDY.hist.length>60)STUDY.hist.shift()}
function cprev(){
 if(!STUDY||!STUDY.hist||!STUDY.hist.length)return;
 const h=STUDY.hist.pop(),i=STUDY.queue.indexOf(h.id);
 if(i>=0)STUDY.queue.splice(i,1);
 STUDY.queue.unshift(h.id);
 if(h.card)cst(h.id)[h.id]=h.card;else delete cst(h.id)[h.id];
 S.gone=S.gone||{};if(h.gone)S.gone[h.id]=h.gone;else delete S.gone[h.id];
 if(h.flag)S.flags[h.id]=h.flag;else delete S.flags[h.id];
 STUDY.done=h.done;STUDY.again=h.again;STUDY.flipped=true;save();render();window.scrollTo(0,0);
}
function cgrade(g){
 if(!STUDY||!STUDY.queue.length)return;
 const id=STUDY.queue.shift();sHist(id,'g');{const sto=cst(id);sto[id]=CD.grade(sto[id]||(STUDY.vocab&&typeof vcSeed==='function'?vcSeed(id):undefined),g)}
 if(STUDY.vocab){const nw=Date.now();effAdd('wri',Math.min(30,Math.max(0,(nw-(STUDY.t||nw))/1000)));STUDY.t=nw}
 STUDY.done++;if(g===0){STUDY.again++;STUDY.queue.splice(Math.min(3,STUDY.queue.length),0,id)}
 STUDY.flipped=false;save();render();window.scrollTo(0,0);
}
let drag=null;
document.addEventListener('pointerdown',e=>{const f=e.target.closest&&e.target.closest('#fc');if(!f||view!=='study'||e.target.closest('.fc-flag'))return;drag={x:e.clientX,dx:0,el:f};try{f.setPointerCapture(e.pointerId)}catch(_){}});
let dragRaf=0;
document.addEventListener('pointermove',e=>{if(!drag)return;drag.dx=e.clientX-drag.x;if(!STUDY||!STUDY.flipped)return;if(Math.abs(drag.dx)>8)noscr2(true);drag.el.classList.add('dr');if(dragRaf)return;dragRaf=requestAnimationFrame(()=>{dragRaf=0;if(!drag)return;const d=drag.dx;drag.el.style.transform=`translate3d(${d}px,0,0) rotate(${d/25}deg)`;drag.el.classList.toggle('sw-r',d>60);drag.el.classList.toggle('sw-l',d<-60)})});
function noscr2(on){try{document.documentElement.classList.toggle('noscroll',on)}catch(e){}}
const dragEnd=()=>{if(!drag)return;noscr2(false);const d=drag.dx,el=drag.el;drag=null;if(dragRaf){cancelAnimationFrame(dragRaf);dragRaf=0}
 if(Math.abs(d)<8){el.classList.remove('dr');noscr2(false);if(STUDY){STUDY.flipped=!STUDY.flipped;render()}return}
 const go=STUDY&&STUDY.flipped&&Math.abs(d)>100;
 if(go){const g=d>0?2:0;el.classList.remove('dr');el.style.transition='transform .16s ease-out,opacity .16s';el.style.transform=`translate3d(${d>0?'110vw':'-110vw'},0,0) rotate(${d>0?18:-18}deg)`;el.style.opacity='0';setTimeout(()=>cgrade(g),150)}
 else{el.classList.remove('dr','sw-r','sw-l');el.style.transform=''}};
document.addEventListener('pointerup',dragEnd);document.addEventListener('pointercancel',dragEnd);
document.addEventListener('keydown',e=>{if(view!=='study'||!STUDY||/INPUT|TEXTAREA/.test((e.target||{}).tagName||''))return;
 if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!STUDY.flipped){STUDY.flipped=true;render()}}
 else if(e.key==='ArrowLeft'||e.key==='Backspace'){e.preventDefault();cprev()}
 else if(STUDY.flipped&&'1234'.includes(e.key))cgrade(+e.key-1)});

/* ---------- fill-in tables ---------- */
const parseNum=s=>{let t=String(s).replace(/[\$€£\s,]/g,'').replace(/[−–]/g,'-');let neg=/^\(.*\)$/.test(t);t=t.replace(/[()%]/g,'');let v=parseFloat(t);if(isNaN(v))return NaN;return neg?-Math.abs(v):v};
function tPractical(rows){const t=CD.numTable(rows);return t.n>=4&&t.ratio>=.5}
function tMins(rows){return Math.max(3,Math.round(CD.numTable(rows).n*.6))}
let TP=null;
function tableOf(lid,k,i){const [cid,num]=String(lid).split(':'),d=courseDoc(cid),doc=d&&d.lessons&&d.lessons[num];if(!doc)return null;const tbs=(doc[k]||[]).filter(b=>b.t==='table');const lastH=(()=>{let h='',n=-1;for(const b of doc[k]||[]){if(b.t==='h')h=CD.strip(b.x);if(b.t==='table'){n++;if(n===i)return h}}return''})();return tbs[i]?{rows:tbs[i].rows,h:lastH,cid,num,lt:doc.title}:null}
function tpBody(done){
 const t=TP,R=t.rows;let ii=0,cap='';
 const trs=R.map((r,ri)=>{
  if(ri===0&&r.slice(1).every(c=>!String(c).trim())){cap=CD.strip(r[0]);return''}
  return `<tr>${r.map((c,ci)=>{
   if(ci>0&&CD.isNum(c)){const id=ii++,u=t.ans[id];
    if(!done)return `<td><input class="tin" id="ti${id}" inputmode="decimal" autocomplete="off" value="${esc(u==null?'':u)}"></td>`;
    const ok=t.res[id];return `<td class="${ok?'tok':'tbad'}">${ok?md(c):`<s>${esc(u||'—')}</s> <b>${md(c)}</b>`}</td>`}
   return `<td>${md(c)}</td>`}).join('')}</tr>`}).join('');
 t.cap=cap;
 const stem=t.stem&&t.stem.length?`<details class="tstem" ${done?'':'open'}><summary>Question</summary>${t.stem.map(s=>typeof s==='string'?`<p>${md(s)}</p>`:`<div class="tw xtw"><table>${s.rows.map(r=>`<tr>${r.map(c=>`<td>${md(c)}</td>`).join('')}</tr>`).join('')}</table></div>`).join('')}</details>`:'';
 return `${stem}${cap?`<p class="mute" style="margin:0 0 8px"><b>${esc(cap)}</b></p>`:''}${t.h?`<p class="mute" style="margin:0 0 8px;font-size:13px">${esc(t.h)}</p>`:''}<div class="tw"><table>${trs}</table></div>${done?`<p style="margin-top:12px"><b>${t.score}/${t.n} correct</b> · ${t.mins} min taken (planned ~${t.est})${t.wrong?` · ${t.wrong} mistake${t.wrong>1?'s':''}`:''}</p>`:'<p class="mute" style="font-size:13px;margin-top:10px">Type each amount from memory (no $ or commas needed). Brackets or minus signs count for negatives.</p>'}`;
}
Object.assign(A,{
 cstart(el){startStudy(el&&el.dataset&&el.dataset.course||null)},
 cprev(){cprev()},
 cflip(){if(STUDY){STUDY.flipped=true;render()}},
 cgrade(el){cgrade(+el.dataset.g)},
 addfc(el){const p=PENDFC[el.dataset.q];if(!p||p.done)return;missed(el.dataset.q,p.q,p.ctx,p.cards);p.done=true;save();el.textContent='Added to flashcards ✓';el.disabled=true},
 addtfc(el){const t=TP;if(!t||!t.pend)return;t.pend.forEach(c=>{if(!(S.xcards||[]).some(x=>x.id===c.id))S.xcards.push(c);delete S.cards[c.id]});const n=t.pend.length;t.pend=[];save();el.textContent=n+' added ✓';el.disabled=true},
 cdel(){if(!STUDY||!STUDY.queue.length)return;
  if(STUDY.vocab){if(!confirm('Delete this word for good?'))return;const id=STUDY.queue.shift(),T=wriT();tomb(id.slice(2));T.vocab=T.vocab.filter(v=>'v:'+v.id!==id);if(S.vc)delete S.vc[id];STUDY.flipped=false;save();render();return}
  const id=STUDY.queue.shift();sHist(id,'d');S.gone=S.gone||{};S.gone[id]=Date.now();delete S.cards[id];STUDY.flipped=false;save();render()},
 cflag(){if(!STUDY||!STUDY.queue.length)return;const id=STUDY.queue.shift();sHist(id,'f');S.flags[id]={on:true,ts:Date.now()};STUDY.flipped=false;save();render()},
 cunflag(el){S.flags[el.dataset.id]={on:false,ts:Date.now()};save();A.cflagged()},
 cflagged(){const l=allCards().filter(c=>flagged(c.id));openSheet('To rework',l.length?`<div class="grp">${l.map(c=>`<div class="cell"><span class="t"><b style="font-size:14px">${esc(c.q.slice(0,120))}</b><span>${esc(C(c.c).short)} · ${esc((c.sec||'').slice(0,50))}</span></span><button class="btn tint sm" data-act="cunflag" data-id="${c.id}">Restore</button></div>`).join('')}</div>`:'<p class="mute">Nothing flagged.</p>',l.length?'<button class="btn" data-act="ccopy2">Copy the list</button>':'')},
 ccopy2(){const t=allCards().filter(c=>flagged(c.id)).map(c=>`[${c.c} ${c.l}] ${c.q.replace(/\n/g,' / ')} => ${c.a.replace(/\n/g,' / ')}`).join('\n');try{navigator.clipboard.writeText(t)}catch(e){}const b=$('sf');if(b)b.innerHTML='<button class="btn" data-act="sclose">Copied. Close</button>'},
 cedit(){const id0=STUDY&&STUDY.queue.length&&STUDY.queue[0];if(id0&&String(id0).startsWith('v:')&&typeof vocEdit==='function')return vocEdit(String(id0).slice(2));const c=STUDY&&STUDY.queue.length&&cardById(STUDY.queue[0]);if(!c)return;openSheet('Edit card',`<div class="fgrp"><label class="sh" for="ed-q">Question</label><textarea id="ed-q" class="edta" rows="3">${esc(c.q)}</textarea><label class="sh" for="ed-a">Answer</label><textarea id="ed-a" class="edta" rows="6">${esc(c.a)}</textarea></div>`,`<button class="btn" data-act="csaveedit" data-id="${c.id}">Save</button>${c.ed?`<button class="btn gray" style="margin-top:8px" data-act="cresetedit" data-id="${c.id}">Back to original</button>`:''}`)},
 csaveedit(el){const q=($('ed-q')||{}).value||'',a=($('ed-a')||{}).value||'';if(!q.trim()||!a.trim())return;S.edits[el.dataset.id]={q:q.trim(),a:a.trim(),ts:Date.now()};save();closeSheet();render()},
 cresetedit(el){S.edits[el.dataset.id]={del:true,ts:Date.now()};save();closeSheet();render()},
 cexit(){const vc=STUDY&&STUDY.vocab,bk=STUDY&&STUDY.back;STUDY=null;const h=hist.pop();if(vc&&bk){view=bk}else if(vc){view='wri';WRITAB='vocab'}else view='cards';param=null;render();window.scrollTo(0,0)},
 tcheck(){
  const t=TP;if(!t)return;let id=0,ok=0,wrong=0;
  const cells=[];const R=t.rows;
  R.forEach((r,ri)=>{if(ri===0&&r.slice(1).every(c=>!String(c).trim()))return;r.forEach((c,ci)=>{if(ci>0&&CD.isNum(c)){cells.push({id:id++,v:c,lab:CD.strip(r[0]),col:CD.strip(R[ri>0&&R[0].slice(1).some(x=>String(x).trim())?0:0][ci]||'')})}})});
  t.pend=[];cells.forEach(c=>{const inp=$('ti'+c.id),u=inp?inp.value.trim():'';t.ans[c.id]=u;const a=parseNum(u),b=parseNum(c.v);const good=!isNaN(a)&&Math.abs(a-b)<=Math.max(.01,Math.abs(b)*.005);t.res[c.id]=good;if(good)ok++;else{wrong++;if(t.qid)return;
   const q=`${t.cap||t.h||t.lt} — ${c.lab}${c.col&&R[0].slice(1).some(x=>String(x).trim())&&R[0][1]!==''?` (${c.col})`:''}`,idc='x:'+CD.hash(t.cid+t.num+q);
   (t.pend=t.pend||[]).push({id:idc,c:t.cid,l:t.cid+':'+t.num,lt:t.lt,sec:t.h||t.cap||'',src:'e',q:q,a:CD.strip(c.v)})}});
  t.score=ok;t.wrong=wrong;if(t.qid){S.exr=S.exr||{};S.exr[t.qid]={ok:wrong?0:1,ts:Date.now()};if(wrong){const rt=C(t.cid).short+' · '+(t.cap||t.lt).slice(0,60);if(!S.redo.some(r=>r.title===rt)){const d=new Date();d.setDate(d.getDate()+1);S.redo.push({id:uid(),course:t.cid,title:rt,stage:0,due:dkey(d)})}}}t.mins=Math.max(1,Math.round((Date.now()-t.t0)/60000));
  save();setSheet(tpBody(true),`${t.pend.length?`<button class="btn tint" style="margin-bottom:8px" data-act="addtfc">Add ${t.pend.length} mistake${t.pend.length>1?'s':''} to flashcards</button>`:''}<button class="btn" data-act="sclose">Done</button>`);
 },
});

/* ---------- interactive exercises: answer first, then get corrected; mistakes become flashcards ---------- */
const EXS={},QREG={};
const exid=(q,ctx)=>CD.exId(ctx.course,ctx.num,CD.qFront(q));
const numOk=(u,n)=>{const a=parseNum(u);if(isNaN(a))return false;const t=Math.max(.01,Math.abs(n)*.005);return Math.abs(a-n)<=t||Math.abs(Math.abs(a)-Math.abs(n))<=t};
function shuf(n,seed){const a=[...Array(n).keys()];let s=0;for(const ch of String(seed))s=(s*31+ch.charCodeAt(0))>>>0;for(let i=n-1;i>0;i--){s=(s*1664525+1013904223)>>>0;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function ansHtml(ans){
 return ans.map(b=>{
  if(b.t==='table')return `<div class="tw"><table>${b.rows.map(r=>`<tr>${r.map(c=>`<td>${md(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
  return String(b.x).split('\n').filter(s=>s.trim()).map(s=>`<p>${md(s)}</p>`).join('');
 }).join('');
}
const PENDFC={};
function holdMissed(id,q,ctx,cards){PENDFC[id]={q,ctx,cards,done:false}}
function missed(id,q,ctx,cards){
 const now=Date.now();
 (cards||[{id,q:CD.qFront(q),a:CD.ansText(q)}]).forEach(c=>{
  if(!c.a)return;
  const ex=cardById(c.id);
  if(ex){const o=S.cards[c.id]||{};S.cards[c.id]=Object.assign(CD.fresh(),o,{n:0,i:0,due:now,ts:now,f:(o.f||0)+1})}
  else{
   if(!(S.xcards||[]).some(x=>x.id===c.id))S.xcards.push({id:c.id,c:ctx.course,l:ctx.course+':'+ctx.num,lt:ctx.lt,sec:ctx.sec||'',src:'e',q:c.q,a:c.a});
   delete S.cards[c.id];
  }
 });
}
function xstate(id){return EXS[id]||(EXS[id]={})}
function qCard(q,ctx){
 const id=exid(q,ctx);QREG[id]={q,ctx};
 const st=xstate(id),chk=!!st.chk,prev=(S.exr||{})[id];
 const stem=(q.stem&&q.stem.length?q.stem:[CD.qFront(q)]).map((s,i)=>typeof s!=='string'?`<div class="tw xtw"><table>${s.rows.map(r=>`<tr>${r.map((c,ci)=>`<td${ci%2&&!/^\$?[\d(]/.test(c)?'':''}>${md(c)}</td>`).join('')}</tr>`).join('')}</table></div>`:`<p class="xs">${i===0&&q.n?`<span class="n">${esc(q.n)}.</span>`:''}${md(s)}</p>`).join('');
 let body='',res='';
 const tabs=(q.ans||[]).filter(b=>b.t==='table').filter(b=>tPractical(b.rows));
 if(q.kind==='mcq'){
  body=q.opts.map(o=>`<button class="xo ${st.sel===o.k?'on':''} ${chk?(o.k===q.key?'ok':st.sel===o.k?'bad':''):''}" data-act="xsel" data-q="${id}" data-k="${o.k}" ${chk?'disabled':''}><b>${o.k}</b><span>${md(o.x)}</span></button>`).join('');
  if(!chk)body+=`<div class="xbar"><button class="btn tint sm" data-act="xcheck" data-q="${id}" ${st.sel?'':'disabled'}>Check</button></div>`;
  else res=`<div class="xr ${st.ok?'ok':'bad'}"><b>${st.ok?'Correct':'Not quite · answer '+q.key}</b>${q.expl?`<p>${md(q.expl)}</p>`:''}${st.ok?'':'<p class="xnote">Added to your flashcards.</p>'}</div>`;
 }else if(q.kind==='match'){
  const ord=shuf(q.rows.length,id),L=i=>String.fromCharCode(65+i);
  const pos={};ord.forEach((ri,k)=>pos[ri]=k);
  body=`<div class="xmt">${q.rows.map((r,i)=>{
   const u=(st.m||[])[i]||'',good=chk&&u===L(pos[i]);
   return `<div class="xmr ${chk?(good?'ok':'bad'):''}"><span class="mn">${i+1}</span><span class="mt">${md(r.t)}</span>${chk?`<span class="mv">${good?'✓ '+u:`<s>${esc(u||'—')}</s> <b>${L(pos[i])}</b>`}</span>`:`<select data-xm="${id}" data-i="${i}"><option value="">—</option>${ord.map((_,k)=>`<option value="${L(k)}" ${u===L(k)?'selected':''}>${L(k)}</option>`).join('')}</select>`}</div>`}).join('')}</div>
  <div class="xlist">${ord.map((ri,k)=>`<p><b>${L(k)}.</b> ${md(q.rows[ri].d)}</p>`).join('')}</div>`;
  if(!chk)body+=`<div class="xbar"><button class="btn tint sm" data-act="xcheck" data-q="${id}">Check</button></div>`;
  else res=`<div class="xr ${st.ok?'ok':'bad'}"><b>${st.score}/${q.rows.length} correct</b></div>`;
 }else if(q.parts&&q.parts.every(p=>p.n!=null)){
  body=q.parts.map((p,i)=>{
   const u=(st.v||[])[i]||'',good=chk&&(st.pr||[])[i];
   return `<div class="xpr ${chk?(good?'ok':'bad'):''}"><span class="pl">${p.l?'('+esc(p.l)+')':esc(p.lab||'Answer')}</span>${chk?`<span class="pv">${good?md(u):`<s>${esc(u||'—')}</s>`}</span>`:`<input class="tin xin" data-xq="${id}" data-i="${i}" inputmode="decimal" autocomplete="off" value="${esc(u)}" placeholder="0">`}${chk?`<p class="pw">${md(p.x)}</p>`:''}</div>`}).join('');
  if(!chk)body+=`<div class="xbar"><button class="btn tint sm" data-act="xcheck" data-q="${id}">Check</button></div>`;
  else res=`<div class="xr ${st.ok?'ok':'bad'}"><b>${st.score}/${q.parts.length} correct</b>${st.ok?'':'<p class="xnote">Added to your flashcards.</p>'}</div>`;
 }else{
  if(tabs.length&&!st.show)body+=tabs.map(t=>`<div class="xbar"><button class="btn tint sm tprac" data-act="xtable" data-q="${id}" data-j="${q.ans.filter(b=>b.t==='table').indexOf(t)}">${ic('clip')} Fill in the table · ~${tMins(t.rows)} min</button></div>`).join('');
  const sj=(q.stem||[]).join(' '),numq=!tabs.length&&!/^Essay\b/i.test((q.stem||[''])[0])&&/\d/.test(CD.ansText(q))&&/\d/.test(sj)&&/(calculat|comput|find|determin|how much|how many|what is|what are|what would|\bPED\b|elasticit|revenue|equilibri|\bcost|price|profit|income|quantity|%)/i.test(sj);
  if(numq)body+=`<div class="xpr"><span class="pl">Result</span><input class="tin xin" data-xq="${id}" data-k="num" inputmode="decimal" autocomplete="off" value="${esc(st.num||'')}" placeholder="your number" ${st.show?'disabled':''}></div>`;
  if(!tabs.length||st.show||st.txt)body+=`<textarea class="edta xta" rows="${numq?2:3}" data-xq="${id}" data-k="txt" placeholder="${numq?'Working or explanation (optional)':'Your answer…'}" ${st.show?'disabled':''}>${esc(st.txt||'')}</textarea>`;
  if(!st.show)body+=`<div class="xbar"><button class="btn tint sm" data-act="xshow" data-q="${id}">Show answer</button></div>`;
  else{
   body+=`<div class="xans">${ansHtml(q.ans||[])}</div>`;
   if(!chk&&st.num&&st.hit===false)body+=`<p class="xnote" style="margin:8px 0 0;color:var(--l2);font-size:13px">Your result ${esc(st.num)} is not in the solution. Compare your working.</p>`;
   if(!chk)body+=`<div class="xbar"><span class="mute" style="font-size:13px">Did you get it?</span><button class="btn sm xg" data-act="xgrade" data-q="${id}" data-ok="1">Got it</button><button class="btn sm xm" data-act="xgrade" data-q="${id}" data-ok="0">Missed</button></div>`;
   else res=`<div class="xr ${st.ok?'ok':'bad'}"><b>${st.ok?(st.hit?'Correct · your result is in the solution':'Marked as known'):'Marked as missed'}</b>${st.ok?'':'<p class="xnote">Added to your flashcards.</p>'}</div>`;
  }
 }
 const badge=!chk&&prev?`<span class="xprev ${prev.ok?'ok':'bad'}">${prev.ok?'✓ last time':'✗ last time'}</span>`:'';
 const cx=typeof CONTEXT!=='undefined'?CONTEXT.find(c=>new RegExp(c.match,'i').test((q.stem||[]).join(' '))):null;
 const ctxh=cx?`<details class="xctx" open><summary>${esc(cx.title)}</summary>${cx.lines.map(s=>`<p>${md(s)}</p>`).join('')}</details>`:'';
 return `<div class="xq ${chk?(st.ok?'ok':'bad'):''}" data-qid="${id}">${badge}${stem}${ctxh}${body}${res}${chk&&!st.ok&&typeof tutorHtml==='function'?tutorHtml(id):''}${chk?`<div class="xbar"><button class="link" data-act="xretry" data-q="${id}">Try again</button></div>`:''}</div>`;
}
function builderHtml(l,blocks){
 const B=typeof BUILD!=='undefined'&&typeof bCard==='function'&&BUILD[l.id];if(!B)return '';
 let out='',sec='';
 B.forEach(ex=>{if(ex.sec&&ex.sec!==sec){sec=ex.sec;out+=`<h5>${esc(sec)}</h5>`}out+=bCard(ex,{course:l.course,num:l.num,lt:l.title,sec:ex.title})});
 return out;
}
const BREPLACE=l=>l.course==='BUS1103'&&typeof BUILD!=='undefined'&&!!BUILD[l.id];
function exHtml(l,blocks){
 if(BREPLACE(l)){
  let mc='';CD.parseEx(blocks).forEach(it=>{if(it.k==='q'&&(it.q.kind==='mcq'||it.q.kind==='match'))mc+=qCard(it.q,{course:l.course,num:l.num,lt:l.title,sec:''})});
  return builderHtml(l)+(mc?`<h5>Quick checks</h5>${mc}`:'');
 }
 const items=CD.parseEx(blocks),SM=(typeof STATEMENTS!=='undefined'&&STATEMENTS[l.id])||{};
 let out='',buf=[],sec='';
 const flush=()=>{if(buf.length){out+=blocksHtml(buf);buf=[]}};
 for(let i=0;i<items.length;i++){
  const it=items[i];
  if(it.k==='b'){
   const key=it.b.t==='h'&&Object.keys(SM).find(k=>CD.strip(it.b.x).startsWith(k));
   if(key){
    flush();const def=SM[key],ans=[];let j=i+1;
    while(j<items.length&&items[j].k==='b'&&items[j].b.t!=='h'){ans.push(items[j].b);j++}
    const q={n:null,kind:'open',stem:def.stem,t:def.stem.map(s=>({t:'p',x:typeof s==='string'?s:s.rows.map(r=>r.join(' ')).join('; ')})),ans};
    out+=`<h5>${md(CD.strip(it.b.x).replace(/\s*\(reconstructed.*$/,''))}</h5>`+qCard(q,{course:l.course,num:l.num,lt:l.title,sec:key});
    i=j-1;continue;
   }
   if(it.b.t==='h')sec=CD.strip(it.b.x);buf.push(it.b);
  }else{flush();out+=qCard(it.q,{course:l.course,num:l.num,lt:l.title,sec})}
 }
 flush();return out;
}
function xrefresh(id){
 const r=QREG[id];if(!r)return;
 document.querySelectorAll('[data-qid="'+id+'"]').forEach(n=>{const t=document.createElement('div');t.innerHTML=r.b?bCard(r.ex,r.ctx):qCard(r.q,r.ctx);n.replaceWith(t.firstElementChild)});
}
function xrecord(id,ok,p){if(S.active){const a=S.active;a.xrm=a.xrm||{};a.xrm[id]=ok?1:0}S.exr=S.exr||{};S.exr[id]={ok:ok?1:0,ts:Date.now()};if(p!=null)S.exr[id].p=Math.round(p*100)/100;save()}
document.addEventListener('input',e=>{
 const el=e.target,id=el.dataset&&el.dataset.xq;if(!id)return;
 const st=xstate(id);
 if(el.dataset.k==='txt')st.txt=el.value;else if(el.dataset.k==='num')st.num=el.value;else{st.v=st.v||[];st.v[+el.dataset.i]=el.value}
});
document.addEventListener('change',e=>{
 const el=e.target,id=el.dataset&&el.dataset.xm;if(!id)return;
 const st=xstate(id);st.m=st.m||[];st.m[+el.dataset.i]=el.value;
});
Object.assign(A,{
 xsel(el){const st=xstate(el.dataset.q);st.sel=el.dataset.k;xrefresh(el.dataset.q)},
 xshow(el){
  const id=el.dataset.q,r=QREG[id],st=xstate(id);st.show=true;
  if(st.num&&st.num.trim()){
   const nums=[...CD.ansText(r.q).matchAll(/[\-−]?\$?\(?\d[\d,]*(?:\.\d+)?/g)].map(m=>parseNum(m[0])).filter(x=>!isNaN(x));
   st.hit=nums.some(n=>numOk(st.num,n)||numOk(st.num,n*100)||numOk(st.num,n/100));
   if(st.hit){st.chk=true;st.ok=true;xrecord(id,true)}
  }
  xrefresh(id);
 },
 xretry(el){delete EXS[el.dataset.q];xrefresh(el.dataset.q)},
 xgrade(el){
  const id=el.dataset.q,r=QREG[id],st=xstate(id),ok=el.dataset.ok==='1';
  st.chk=true;st.ok=ok;if(!ok)holdMissed(id,r.q,r.ctx);xrecord(id,ok);xrefresh(id);
 },
 xcheck(el){
  const id=el.dataset.q,r=QREG[id],q=r.q,st=xstate(id);
  if(q.kind==='mcq'){
   if(!st.sel)return;st.ok=st.sel===q.key;
   if(!st.ok)holdMissed(id,q,r.ctx,[{id,q:CD.qFront(q),a:q.key+'. '+((q.opts.find(o=>o.k===q.key)||{}).x||'')+(q.expl?'\n'+q.expl:'')}]);
  }else if(q.kind==='match'){
   const ord=shuf(q.rows.length,id),pos={};ord.forEach((ri,k)=>pos[ri]=k);
   let sc=0;const bad=[];
   q.rows.forEach((row,i)=>{if((st.m||[])[i]===String.fromCharCode(65+pos[i]))sc++;else bad.push({id:id+':m'+i,q:'What is '+CD.strip(row.t)+'?',a:row.d})});
   st.score=sc;st.ok=!bad.length;
   if(bad.length)holdMissed(id,q,r.ctx,bad);
  }else{
   let sc=0;st.pr=q.parts.map((p,i)=>{const g=numOk((st.v||[])[i]||'',p.n);if(g)sc++;return g});
   st.score=sc;st.ok=sc===q.parts.length;
   if(!st.ok)holdMissed(id,q,r.ctx);
  }
  st.chk=true;xrecord(id,st.ok);xrefresh(id);
 },
 xtable(el){
  const r=QREG[el.dataset.q],tb=r.q.ans.filter(b=>b.t==='table')[+el.dataset.j];if(!tb)return;
  TP={rows:tb.rows,h:'',cid:r.ctx.course,num:r.ctx.num,lt:r.ctx.lt,stem:r.q.stem||[],qid:el.dataset.q,ans:{},res:{},t0:Date.now(),est:tMins(tb.rows),n:CD.numTable(tb.rows).n};
  openSheet('Fill it in',tpBody(false),`<button class="btn" data-act="tcheck">Check my answers</button>`);
 },
});

{let et=0;const rs=()=>{const q=s=>{const e=document.querySelector(s);if(!e||!e.offsetHeight)return null;return e.getBoundingClientRect()};
const so=document.getElementById('sess').classList.contains('open');
const h=so?q('.sess-h'):null,f=so?q('.sess-f'):q('.tabbar');
const r=document.documentElement.style;r.setProperty('--ft',(h?h.bottom:0)+'px');r.setProperty('--fb',(f?innerHeight-f.top:0)+'px')};
document.addEventListener('scroll',()=>{rs();document.body.classList.add('scrl');clearTimeout(et);et=setTimeout(()=>document.body.classList.remove('scrl'),700)},{passive:true,capture:true})}

if(typeof document.createElement==='function'){const b=document.createElement('button');b.className='sbtog';b.setAttribute('aria-label','Hide or show the menu');b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="M9.5 4.5v15"/></svg>';
 const ap=v=>document.body.classList.toggle('nosb',v);try{ap(localStorage.getItem('lu-nosb')==='1')}catch(_){}
 b.onclick=()=>{const v=!document.body.classList.contains('nosb');ap(v);try{localStorage.setItem('lu-nosb',v?'1':'0')}catch(_){}};document.body.appendChild(b)}
/* ----- agenda: edit and add blocks ----- */
function planForm(p){
 return `<div class="grp fgrp"><div class="cell"><textarea id="pe-t" class="wtopic" rows="2" placeholder="Title">${esc(p.title||'')}</textarea></div>
 ${fld('Date',`<input id="pe-d" type="date" value="${p.date}">`)}${fld('Course',courseSel(p.course,'pe-c'))}
 ${fld('Type',`<select id="pe-k">${Object.keys(KINDS).map(k=>`<option value="${k}" ${k===p.kind?'selected':''}>${KINDS[k].n}</option>`).join('')}</select>`)}</div>`;
}
function planRead(){const t=(($('pe-t')||{}).value||'').trim(),d=($('pe-d')||{}).value||'',c=($('pe-c')||{}).value,k=($('pe-k')||{}).value;if(!t||!d){alert('Add a title and a date.');return null}return {title:t,date:d,course:c,kind:k}}
Object.assign(A,{
 pedit(el){const p=planAll().find(x=>x.id===el.dataset.id);if(!p)return;const orig=typeof PLAN!=='undefined'&&PLAN.some(x=>x.id===p.id),E=(S.pedit||{})[p.id];
  openSheet('Edit block',planForm(p),`<button class="btn" data-act="psave" data-id="${p.id}">Save</button><button class="btn red" style="margin-top:8px" data-act="pdel" data-id="${p.id}">Delete this block</button>${orig&&E?`<button class="btn gray" style="margin-top:8px" data-act="preset" data-id="${p.id}">Back to the original</button>`:''}`)},
 padd(el){const d=(el&&el.dataset&&el.dataset.d)||today();openSheet('New block',planForm({title:'',date:d,course:S.course||COURSES[0].id,kind:'L'}),`<button class="btn" data-act="pnew">Add</button>`)},
 psave(el){const id=el.dataset.id,f=planRead();if(!f)return;const p=planAll().find(x=>x.id===id);if(!p)return;
  if(f.course!==p.course){f.lid=null;f.ex=null;f.lids=null}
  S.pedit=S.pedit||{};S.pedit[id]={f:Object.assign({},(S.pedit[id]||{}).f,f),ts:Date.now()};save();closeSheet();render()},
 pdel(el){if(!confirm('Delete this block from the agenda?'))return;S.pedit=S.pedit||{};S.pedit[el.dataset.id]={del:true,ts:Date.now()};save();closeSheet();render()},
 preset(el){S.pedit=S.pedit||{};S.pedit[el.dataset.id]={f:{},ts:Date.now()};save();closeSheet();render()},
 pnew(){const f=planRead();if(!f)return;S.extraPlan=S.extraPlan||[];S.extraPlan.push(Object.assign({id:'ux'+uid()},f));
  const wd=weekStart(new Date(f.date+'T12:00')).getTime(),w0=weekStart().getTime();S.tw=Math.round((wd-w0)/(7*864e5));save();closeSheet();if(view!=='timetable')view='timetable';render()}
});
setTheme(S.settings.theme);
autoPlan();
syncUI();
cloudPull();
setInterval(()=>{if(!document.hidden&&!S.active)cloudPull()},120000);
setInterval(tick,1000);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
