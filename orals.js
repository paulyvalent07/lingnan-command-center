/* ---------- Orals: texts to learn for each oral presentation / debate ----------
   One entry per oral. Each entry has sections (usually one per slide): text = what Mayeul says, img = screenshot of the slide.
   Slide screenshots go in the orals/ folder (png). A section without a text is shown as "missing" until the text is added.
   Add or edit entries in ORALS. Progress (learned sections, reading mode) is stored on this device only. */
const ORALS=[
 {id:'bus2205',course:'BUS2205',title:'Pop Bakery Paris launch plan',kind:'Group oral',when:'2026-11-24T09:00',
  deposit:'PPT deposit: Sun 15 Nov, 23:59',
  part:'Slides 7 to 9',mine:'Person 3 of 7 · slides 7 to 9 (printed numbers 07 to 09 on the Canva deck: differentiation table, competitive landscape, SWOT) · about 415 words, around 3 min at a calm pace (spoken style: no slide titles, no dollar conversion)',
  note:'Figures come from the live Canva deck (Nov 2026): Hermé Chou Mogador 10 euros, Grolet Fleur Vanille 18 euros, Kitsuné cappuccino 6.50 euros (Uber Eats), Pop Bakery proposed 8 to 12 euros. In the deck the Different table (printed 07) comes before the Competitive Landscape slide (08): ask your group if that order is final. Oral on Tue 24 Nov.',
  sections:[
   {id:"s7",label:"Slide 7",head:"What Makes Pop Bakery Different?",img:"orals/bus2205-s7.png",
    text:"Alright, so now let us look at what makes Pop Bakery different from the brands already established in Paris. Let us take three of them, each one built around a single idea. First, Pierre Hermé: its appeal is craft, a boutique known for technical excellence. Then we have Cédric Grolet: here people come for the chef himself and his showpiece pastries. Moving to Café Kitsuné: this one is about lifestyle, a place where the atmosphere matters as much as the product. And last but not least, us, Pop Bakery: our appeal is the characters. Therefore, in terms of price we sit in the middle, not the cheapest, not the most expensive. But, most importantly, we are the only brand built around characters, and that is our difference."},
   {id:"s8",label:"Slide 8",head:"Competitive Landscape",img:"orals/bus2205-s8.png",
    text:"So, now that we know how we are different, let us move to who we actually fight against. And here we have two kinds of competitors. First, the direct ones, Hermé and Grolet: they sell pastries to the same customers as us, so we are on the same shortlist. Then we have the indirect one, Café Kitsuné, and this one is more subtle. It does not sell our product, but it sells the same moment: a sweet break, a nice place, a good photo. So, imagine a Saturday afternoon in Paris: one hour, one budget. A famous pastry, a stylish coffee, or us? That is the real competition: not only who sells pastries, but who wins that hour. Therefore, our rivals are strong on craft, so quality is what we must match."},
   {id:"s9",label:"Slide 9",head:"SWOT and Strategic Implications",img:"orals/bus2205-s9.png",
    text:"Now, to sum up our position, let us run a SWOT analysis, so strengths, weaknesses, opportunities and threats. First, our main strength: the characters. They are recognisable, and they give us a distinctive visual identity. Then we have the weaknesses: we have limited credibility in Paris food, and our pastry designs are complex to make. Moving on, the opportunities: gifts, since a character pastry is an easy present idea, and the pop-culture communities who already love these characters. And last but not least, the threats: a dependence on a trend, which can fade quickly, and the risk that our taste disappoints compared with established rivals. Therefore, what is the implication? Well, the characters bring people in, but taste and credibility make them come back. So we must prove the quality, and keep the designs simple enough to make well. Now, to finish this part, we move to the market segmentation, to choose who we aim at."}
  ]},
 {id:'bus2202',course:'BUS2202',title:"Back to the Office, Back to Motivation? Amazon's 5-Day Return-to-Office Policy",kind:'Group presentation',when:'2026-11-23T09:00',tentative:true,
  deposit:'PPT deposit: Tue 17 Nov, 23:59 · printed notes-format PPT with AI-use declaration at class 12',
  part:'Slides 11 to 15 (guide slides 7 and 8)',mine:'Equity and organisational justice, then EVLN, commitment and stress. Five slides built by Claude in the group deck on 17 Nov, after the last theory slide (your teammates\' slides are untouched): tell your group so they can move or edit them. 15 min + 5 min Q&A, in English.',
  note:'The other analysis slides (2 to 10, written from the real deck) are in the overview at the bottom, for context. Slides 16 onward are leftover template pages. The date is not settled (18 or 23 Nov): confirm with the lecturer. Turnitin limits: 20% AI, 10% similarity. Marking: the analysis is 70% of the grade, and judging whether Amazon\'s actions worked is one of 8 criteria. Do not just tell the story.',
  sections:[
   {id:'s11',label:"Slide 11 \u00b7 guide slide 7",head:"Equity theory",img:'orals/bus2202-s11.png',
    text:"Let me now turn to fairness, and my first theory: equity theory. Employees compare what they put in with what they get out. That is their ratio. Then they compare it with others: their colleagues, other companies, or their own past. When the ratio looks worse, they feel inequity, and they react by doing less, or by leaving. With the return-to-office rule, inputs go up: five days in the office, the commute, the extra costs. But outcomes stay the same, and the flexibility people valued is gone."},
   {id:'s12',label:"Slide 12 \u00b7 guide slide 7",head:"Equity at Amazon: theory vs what Amazon did",img:'orals/bus2202-s12.png',
    text:"Here is what equity theory recommends, and what Amazon did. Inputs go up. People are back five days a week, with full car parks, no desks for some, and extra commute time and costs. Outcomes stay flat: there is no extra reward for those days, flexibility is removed, and families face new costs. And the rules feel unfair: exceptions only with an executive's approval, staff doubt the reasons in the memo, and the AWS CEO, Matt Garman, said that people who dislike it can work elsewhere. So Amazon raised inputs, not outcomes, and employees restore equity by doing less, or by leaving."},
   {id:'s13',label:"Slide 13 \u00b7 guide slide 7",head:"Organisational justice",img:'orals/bus2202-s13.png',
    text:"Equity is about what people receive. Organisational justice asks a wider question: was the process fair, and were people treated well? There are three levels. Distributive justice: are the outcomes fair? Here the rewards stay the same while the input is higher. Procedural justice: was the process fair? There was no real appeal, and exceptions needed an executive's approval. And interactional justice: were people treated with respect? The message was that unhappy staff can leave."},
   {id:'s14',label:"Slide 14 \u00b7 guide slide 7",head:"Justice at Amazon: theory vs what Amazon did",img:'orals/bus2202-s14.png',
    text:"Let us compare the theory with Amazon's actions. Procedural justice recommends a voice, consistent rules and an appeal. Amazon set the rule top-down by memo, with exceptions only through executives, and no real appeal. Interactional justice recommends respect. Garman said that those who dislike it can go to other companies, and there was little room to discuss concerns. Informational justice recommends honest explanations. The Jassy memo of 16 September 2024 asked for five days in the office, but staff doubted its reasons, and the message was that the rule is final. So the rule may be allowed, but the process and the tone make it feel unfair, and trust falls."},
   {id:'s15',label:"Slide 15 \u00b7 guide slide 8",head:"Reactions: EVLN, commitment and stress",img:'orals/bus2202-s15.png',
    text:"How do employees react to this unfairness? The EVLN model gives four responses: exit, voice, loyalty and neglect. Exit: in a Blind survey of 2,585 employees, 73% were considering leaving, and 32% knew someone who had already quit. Voice is weak, because there is no real appeal. Loyalty: some stay and wait, often because of the job market, so their commitment is about need, not attachment. That lowers affective commitment, and the stress of low control and work-life conflict adds to it. And neglect: one employee wrote that they would check out until a performance improvement plan. So the rule did not only hurt motivation. It pushed people to leave, to stay silent, or to disengage."},
   {id:"s2",rest:true,label:"Slide 2",head:"Expectancy Theory",img:"orals/bus2202-s2.png",
    text:"Our first theory is expectancy theory. It says people are motivated when three links hold. First, effort leads to performance: I believe that trying hard makes me perform well. Second, performance leads to outcomes: I believe good performance is rewarded. Third, valence: I value the reward. If one link is weak, motivation drops."},
   {id:"s3",rest:true,label:"Slide 3",head:"What the theory recommends vs what Amazon did",img:"orals/bus2202-s3.png",
    text:"Here is what the theory recommends, and what Amazon did. Effort to performance is weaker: long commutes, no desks, and people still on video calls. Performance to outcome is unclear: Amazon measures presence, and the top remote performers say they had to break the rules. On valence, Amazon removed flexibility, applied the same rule to everyone, and created new costs. In a Blind survey in 2024, 91% were dissatisfied. So Amazon did the opposite of what expectancy theory recommends, and motivation drops."},
   {id:"s4",rest:true,label:"Slide 4",head:"MARS Model",img:"orals/bus2202-s4.png",
    text:"The second framework is the MARS model, which explains individual performance. Motivation is the energy and persistence to act. Ability is the skills and fit with the job. Role perceptions are how clearly you understand what is expected of you. Situational factors are the resources and conditions around you. Performance depends on all four together."},
   {id:"s5",rest:true,label:"Slide 5",head:"MARS at Amazon",img:"orals/bus2202-s5.png",
    text:"Now MARS at Amazon. Motivation: 73% are job searching and morale is gone, because 91% are unhappy about lost flexibility and autonomy. Ability: the skills are the same, but the person-job fit is weaker. Role perceptions: is Amazon asking for presence or for results? Employees wonder if they should perform or just show up. Situational factors: no desks, no parking, and still Zoom calls. So motivation, role perceptions and the situation are all weakened, which means lower performance and more people leaving."},
   {id:"s6",rest:true,label:"Slide 6",head:"Four-drive theory",img:"orals/bus2202-s6.png",
    text:"Third, four-drive theory, from McShane and Von Glinow, chapter 5. We have four innate drives: to acquire, to bond, to comprehend and to defend. The drives create emotions, emotions trigger our mental skill set, and this leads to choice and effort. It explains why employees react with strong feelings, not only with logic."},
   {id:"s7",label:"Slide 7",head:"RTO triggers the drive to defend",img:"orals/bus2202-s7.png",
    text:"Return to office triggers the drive to defend, while the other drives are only partly satisfied. Defend: many feel it is a hidden or silent layoff, so the reaction is fight or flight. Bond: it conflicts with family life, and teams in other cities are still online. Acquire: employees lose time, money and control; an engineer might even have to buy a car. Comprehend: Jassy says the office helps learning, but the meetings are on video."},
   {id:"s8",label:"Slide 8",head:"From drives to emotions to behaviour",img:"orals/bus2202-s8.png",
    text:"Same slide title, and here is the flow. The threatened drive creates anger, fear and frustration. These emotions then meet people's values, which here is autonomy, and their past experience: remote work worked for them. The result is a choice and an effort. And 73% may leave. So the feelings are not irrational; they come from threatened drives and from a past that worked."},
   {id:"s9",label:"Slide 9",head:"Intrinsic motivation",img:"orals/bus2202-s9.png",
    text:"Fourth, intrinsic motivation. It comes from the work itself, mainly from competence and autonomy. Extrinsic motivation comes from outside, such as pay, rules and control. People who feel competent and free to choose work with real interest. When control replaces choice, motivation changes in nature."},
   {id:"s10",rest:true,label:"Slide 10",head:"What changed at Amazon",img:"orals/bus2202-s10.png",
    text:"So what changed at Amazon? Five days a week, pre-assigned desks, and badge swipes. Autonomy goes down, and competence goes down too. One employee wrote on Blind that morale for this job is gone and they will check out until a performance improvement plan. Before, motivation was intrinsic. Now it is extrinsic. Less autonomy and less competence means employees stop caring and do the minimum."},
   {id:'g0',label:'Guide',head:'Main question and 5 key dates',text:'',outline:["Main question: did the 5-day rule really improve culture and collaboration, or did it mainly damage motivation, trust and commitment?","Feb/May 2023: Amazon asks office staff to come in 3 days a week; a few protests and a walkout.","16 Sept 2024: CEO Andy Jassy memo: 5 days a week from 2 Jan 2025, to strengthen culture and run like the world's biggest start-up. Exceptions only with an executive's approval.","17-19 Sept 2024: Blind survey of 2,585 employees: 91% dissatisfied, 73% considering leaving, 32% know someone who already quit. AWS CEO Matt Garman: those who don't like it can go to other companies.","Jan-May 2025: the rule starts but offices are short of space: return delayed in New York, Atlanta, Houston, Nashville and elsewhere; complaints about parking, meeting rooms, people still on video calls at the office.","Oct 2025: Amazon cuts 14,000 office jobs. Per Reuters sources, RTO did not make enough people leave; some employees who didn't badge in were treated as resignations, without severance."]},
   {id:'g1',label:'Guide · slide 1',head:'Cover',text:'',outline:["Module code and title: BUS2202 Organisational Behaviour","Title: Back to the Office, Back to Motivation? Amazon's 5-Day Return-to-Office Policy","FULL names and student numbers of ALL members"]},
   {id:'g2',label:'Slides 2-3 (guide)',head:'Introduction and context',text:'',outline:["On the slides: Amazon in numbers (about 350,000 office employees); timeline 2023 (3 days) → Sept 2024 memo → Jan 2025 start → delays for lack of desks → Oct 2025 layoffs; Amazon's official reasons: culture, collaboration, learning, speed.","To say: open with a strong number (91% dissatisfied) or a question to the class (“Would you accept going to the office 5 days out of 5?”).","Explain what RTO (return to office) is, and that hybrid work had become normal since Covid.","Present Amazon's view fairly first: Jassy thinks being together is better for culture and innovation.","Course link: remote and hybrid work trend (Ch.1)."]},
   {id:'g3',label:'Guide · slide 4',head:'The OB problem',text:'',outline:["On the slide: Amazon's goals; employee reaction (91% dissatisfied, 73% considering leaving); one sentence: a decision imposed from the top that risks lowering motivation, engagement and retention.","To say: announce that we use course theories to explain WHY employees reacted so strongly.","Course link: definitions of motivation and commitment (Ch.5)."]},
   {id:'tips',label:'Tips',head:'How to deliver your analysis',text:'',mine:true,outline:["For each theory: 1) explain it in one sentence, 2) link it to a fact about Amazon, 3) say the “so what” for Amazon.","Do not just tell the story: the marking also asks whether Amazon's actions worked.","Course links: Ch.5 (expectancy, intrinsic/extrinsic, four drives), Ch.1 (MARS).","Herzberg and Self-Determination Theory are not in the course slides: mention them only briefly as “beyond the course”."]},
   {id:'g8',label:'Guide · slide 9',head:'Critical evaluation',text:'',outline:["Did it reach its goals? Culture and collaboration vs lack of desks and people still on video calls.","Hidden goal? Reuters: RTO did not create enough voluntary exits, then 14,000 layoffs.","Research: S&P 500 firms that imposed RTO had 14% more departures, especially among women, managers and skilled staff (Pittsburgh study).","In Amazon's favour: Ch.1 says remote work can bring isolation, less informal communication and a weaker culture.","Give a clear opinion: the goal (culture) is legitimate, but the method (one 5-day rule, no consultation) damaged motivation and trust.","Course links: benefits and risks of remote work (Ch.1); building affective commitment through justice and trust (Ch.4)."]},
   {id:'g9',label:'Guide · slides 10-11',head:'Recommendations',text:'',outline:["1. Team-level hybrid: each team picks 3 shared “anchor days” to collaborate (gives back autonomy, keeps culture; team cohesion and norms, Ch.8).","2. Judge results, not badges: SMART goals and regular, specific feedback (fixes the performance → reward link; Ch.5).","3. Restore fairness: surveys and consultation before decisions, a real exceptions and appeals system run locally, honest communication (procedural and interactional justice; Ch.5).","4. Transformational leadership: leaders explain the vision, lead by example and build buy-in instead of threatening (Ch.12).","For each: what to do, which problem it fixes, why it is feasible for Amazon. Mention that other companies use organised hybrid successfully."]},
   {id:'g10',label:'Slides 12-14',head:'Conclusion, references, AI declaration',text:'',outline:["3 key messages + the answer to our main question.","References in APA format.","AI declaration: which tools, for what, and how we changed the output."]}
  ]},
 {id:'bus2108',course:'BUS2108',title:'GP Batteries: where to build the new factory (Germany or Vietnam)',kind:'Group presentation',when:'2026-11-18T08:00',
  deposit:'PPT on Turnitin before 11:00 on the day · written report due Sun 22 Nov, 17:00',
  part:'Slides 13 to 15',mine:'Person 5 of 6 · slides 13 to 15 (culture, management, ethics) · about 303 words, around 2 min at a calm pace, 2 min 30 at your own pace (cut from 554 on 18 Nov). Rewritten 18 Nov in a spoken style: the slides are the support and are not read aloud, few figures and each with its meaning, creative transitions. Person 6 (slides 16 to 18) gives the final recommendation.',
  note:'Slide numbers checked against the live deck: Hofstede values on slide 13 are HK 68/25/29/61, Germany 35/67/65/83, Vietnam 70/20/30/57. English scores: EF English Proficiency Index 2025, Germany 615 (4th), Vietnam 500 (64th of 123).',
  sections:[
   {id:'s13',label:'Slide 13',head:'Cultural Distance from Hong Kong',img:'orals/bus2108-s13.png',
    text:"Costs and regulations tell us where a factory can run, but people are the ones who run it. So how close are Vietnam and Germany to our Hong Kong headquarters? Hofstede gives us four dimensions: power distance, individualism, uncertainty avoidance and long-term orientation. And the gap is striking. On power distance, Hong Kong and Vietnam both sit around 70. Germany? Half of that. On individualism, Germany scores 67, while Hong Kong and Vietnam stay around 20 to 25. The same pattern repeats on all four. So Vietnam is the culturally closest option, and Germany is the one that will ask us to adapt."},
   {id:'s14',label:'Slide 14',head:'Managing Local Teams',img:'orals/bus2108-s14.png',
    text:"But a score only matters if it changes how we manage. And since everything starts with communication, let us begin with language. Germany ranks fourth in the world on the EF English index, and with a low power distance, employees expect to be consulted, through works councils. So our Hong Kong managers would have to share decisions. Vietnam flips the picture: English ranks 64th out of 123, so we would invest in training and in visual safety instructions. But hierarchy feels familiar there. In short, Germany asks for a change of management style, Vietnam for a change of communication method."},
   {id:'s15',label:'Slide 15',head:'Ethics and CSR in the Supply Chain',img:'orals/bus2108-s15.png',
    text:"Managing people well also means treating them fairly, and not only our own staff. In a battery factory, ethics is not a bonus, it is a risk. Three places: working conditions at our suppliers, pollution, and responsible sourcing of nickel, now regulated by the EU Batteries Regulation. So we recommend one global standard, never the weakest local one. Why? Because 30% of GP's sales are in Europe, and one scandal would hit a brand built on trust. We now have the costs, the rules, the people and the ethics. Turning them into one decision is the job of my colleague."}
  ]},
 {id:'bus2105',course:'BUS2105',title:'Group debate: vacancy tax',kind:'Debate (15%)',when:'2026-11-30T09:30',
  deposit:'No slides: text only',
  part:'Against, speaker 3',mine:'Tax incidence argument (Chapter 6): the tax is passed on to tenants and buyers because housing demand is inelastic. Text only, plus the answer to the opponent\'s question.',
  note:'Figures: private vacancy rate 4.5% (end 2024), Kowloon City 10.5%, almost 5000 new flats completed there in 2025, Vancouver example.',
  sections:[
   {id:"s1",label:"Opening",head:"My argument",
    text:"Alright, so my argument is simple: a vacancy tax would not hit the owners it targets. It would hit tenants and buyers. Why? Because housing demand is highly inelastic, so the tax gets passed on, and the housing problem gets worse, not better."},
   {id:"s2",label:"Point 1",head:"Who would actually be taxed",
    text:"First of all, let us look at who would actually be taxed. Every landlord has an empty flat between two tenants. Every developer has empty flats between completion and sale. At the end of 2024, the private vacancy rate was 4.5%. In Kowloon City, it was 10.5%, because almost 5000 new flats were completed there in 2025. So, this is not hoarding. This is a market absorbing new supply. And yet the tax would hit all of it. Therefore, it raises the cost for the ordinary owner, not only for the hoarder."},
   {id:"s3",label:"Point 2",head:"Who pays that cost: tax incidence",
    text:"Now, who pays that cost? This is tax incidence, from Chapter 6. The more inelastic the demand, the larger the share of the tax paid by buyers. Housing is a necessity, with no real substitute. So, owners pass the cost on, through higher rents and higher prices."},
   {id:"s4",label:"Point 3",head:"Efficiency and equity, conclusion",
    text:"Last, efficiency and equity. The tax creates a wedge between what buyers pay and what sellers receive. So, fewer transactions take place, and surplus is lost. And the burden falls on tenants and buyers, not on wealthy owners. Therefore a tax meant to punish owners would end up taxing the people who need a home."},
   {id:"qa",label:"Q and A",head:"Answer to the opponent's question",
    text:"Thank you for the question. You are right: one empty flat cannot suddenly charge more. But the tax does not only hit empty flats. It raises the cost of owning for every landlord, through months without a tenant, paperwork and the risk of a penalty. So, owners build that cost into their prices. And since people must live somewhere, demand barely falls. Therefore, tenants and buyers end up paying. Vancouver shows it: vacancies fell, but average rent was not affected."}
  ]}
];

/* ---- state (this device only) ---- */
const orLS=()=>{try{return JSON.parse(localStorage.getItem('lu-orals')||'null')||{mode:'read',done:{}}}catch(e){return {mode:'read',done:{}}}};
const orSet=o=>{try{localStorage.setItem('lu-orals',JSON.stringify(o))}catch(e){}};
let ORREV={};
const orWords=t=>(String(t).trim().match(/\S+/g)||[]).length;
const orHas=s=>!!(s.text&&s.text.trim());
const orOf=id=>ORALS.find(o=>o.id===id);
const orCol=c=>(typeof C==='function'?C(c).color:'var(--accent)');
function orStats(o){const st=orLS(),t=o.sections.filter(x=>orHas(x)&&!x.rest);return {total:t.length,done:t.filter(s=>st.done[o.id+':'+s.id]).length,words:t.reduce((a,s)=>a+orWords(s.text),0)}}
function orCue(text){return text.split(/(?<=[.!?])\s+/).map(s=>{const w=s.split(/\s+/);return w.length<=3?s:w.slice(0,3).join(' ')+' …'}).join(' ')}
function orTileSub(){const all=ORALS.map(orStats);const t=all.reduce((a,x)=>a+x.total,0),d=all.reduce((a,x)=>a+x.done,0);return t?d+' of '+t+' texts learned':'Texts to learn'}

function vOrals(){
 const rows=ORALS.map(o=>{const s=orStats(o),col=orCol(o.course),ready=s.total>0;
  const sub=ready?`${s.done}/${s.total} learned · ${s.words} words · about ${Math.max(1,Math.round(s.words/130))} min`:(o.sections.some(x=>x.outline)?'Outline only, no spoken text yet':'Text missing');
  return `<button class="cell has-ico" data-act="open" data-v="oral" data-p="${o.id}"><span class="sq" style="--c:${col}">${ic('people')}</span><span class="t"><b>${esc(o.course)} · ${esc(o.kind)}</b><span style="white-space:normal">${esc(o.title)}</span><span style="color:${col};font-weight:600">Your part: ${esc(o.part||'')}</span><span>${esc(sub)}</span></span>${ready?'':'<span class="badge red">to add</span>'}${typeof countdown==='function'?`<span class="badge ${typeof urgent==='function'&&urgent(o.when)?'red':''}">${countdown(o.when)}</span>`:''}${ic('chev','chev')}</button>`}).join('');
 return `<div class="view">${navbar('Hub')}${title('Orals','Texts to learn')}<div class="grp" style="margin-top:12px">${rows}</div>
 <div class="sf">Open an oral to learn your part (not the whole oral). Slide screenshots appear above each part once the images are added to the orals folder.</div></div>`;
}

function vOral(){
 const o=orOf(param);if(!o)return vOrals();
 const st=orLS(),mode=st.mode||'read',s=orStats(o),col=orCol(o.course);
 const modes=`<div class="segc" style="margin:14px 0">${[['read','Read'],['cue','Cue words'],['hide','Recite']].map(([k,l])=>`<button class="${mode===k?'on':''}" data-act="ormode" data-k="${k}">${l}</button>`).join('')}</div>`;
 const isMine=x=>!x.rest&&(!x.outline||x.mine);
 const card=(x,rest)=>{
  const key=o.id+':'+x.id,done=!!st.done[key];
  const img=x.img?`<img class="orimg" src="${x.img}" alt="${esc(x.label+' '+x.head)}" loading="lazy" onerror="this.outerHTML='<div class=&quot;orph&quot;>Slide screenshot not added yet</div>'">`:'';
  if(x.outline)return `<div class="card ${rest?'':'ormine'}" style="margin-top:14px;${rest?'':'--mc:'+col}"><div class="card-h"><h3>${esc(x.label)} · ${esc(x.head)}</h3></div><ul class="orol">${x.outline.map(l=>`<li>${esc(l)}</li>`).join('')}</ul></div>`;
  if(!orHas(x))return `<div class="card" style="margin-top:14px"><div class="card-h"><h3>${esc(x.head)}</h3><span class="badge red">to add</span></div><p class="mute small">The spoken text is not here yet. Send it to Claude to add it.</p></div>`;
  const shown=mode==='read'?x.text:mode==='cue'?orCue(x.text):x.text;
  const hidden=mode==='hide'&&!ORREV[key];
  return `<div class="card ${rest?'':'ormine'}" style="margin-top:14px;--mc:${col}"><div class="card-h"><h3>${esc(x.label)} · ${esc(x.head)}</h3><span class="badge">${orWords(x.text)} words</span></div>${img}
  <p class="ortx ${hidden?'blur':''}" ${mode==='hide'?`data-act="orreveal" data-k="${key}"`:''}>${esc(shown)}</p>
  ${mode==='hide'?`<div class="sf" style="margin:4px 0 8px">${hidden?'Say it out loud, then tap the text to check.':'Tap the text to hide it again.'}</div>`:''}
  ${rest?'':`<button class="btn ${done?'gray':'tint'}" data-act="ordone" data-k="${key}">${ic('check')} ${done?'Learned (tap to undo)':'Mark as learned'}</button>`}</div>`};
 const mineSecs=o.sections.filter(isMine).map(x=>card(x,false)).join('');
 const restList=o.sections.filter(x=>!isMine(x));
 const restSecs=restList.length?`<details class="orrest"><summary>Rest of the oral · for context, not your part</summary>${restList.map(x=>card(x,true)).join('')}</details>`:'';
 const secs=mineSecs+restSecs;
 return `<div class="view">${navbar('Orals')}${title(esc(o.title),esc(o.course)+' · '+esc(o.kind))}
 <div class="grp" style="margin-top:12px"><div class="cell"><span class="t"><b>${typeof fmtD==='function'?fmtD({when:o.when}):esc(o.when)}${o.tentative?' (tentative)':''}</b><span style="white-space:normal">${esc(o.deposit)}</span></span>${typeof countdown==='function'?`<span class="badge ${typeof urgent==='function'&&urgent(o.when)?'red':''}">${countdown(o.when)}</span>`:''}</div>
 </div>
 <div class="card ormine" style="margin-top:12px;--mc:${col}"><div class="card-h"><h3>YOUR PART · ${esc(o.part||'')}</h3>${s.total?`<span class="badge">${s.done}/${s.total} learned</span>`:''}</div><p class="small" style="margin:4px 0 2px;white-space:normal">${esc(o.mine)}</p></div>
 ${o.note?`<div class="sf" style="white-space:normal">${esc(o.note)}</div>`:''}
 ${s.total?modes:''}${secs}</div>`;
}

Object.assign(A,{
 ormode(el){const st=orLS();st.mode=el.dataset.k;orSet(st);ORREV={};render()},
 orreveal(el){ORREV[el.dataset.k]=!ORREV[el.dataset.k];render()},
 ordone(el){const st=orLS();st.done[el.dataset.k]=!st.done[el.dataset.k];if(!st.done[el.dataset.k])delete st.done[el.dataset.k];orSet(st);render()}
});
VMAP.orals=vOrals;VMAP.oral=vOral;

(function(){const css=document.createElement('style');css.textContent=`
.orimg{display:block;width:100%;height:auto;border-radius:12px;margin:10px 0;border:1px solid var(--sep);background:var(--fill)}
.orph{display:grid;place-items:center;aspect-ratio:16/9;margin:10px 0;border-radius:12px;background:var(--fill);color:var(--l2);font-size:13px}
.ortx{font-size:17px;line-height:1.6;margin:8px 0 12px;white-space:pre-line}
.ormine{border-left:4px solid var(--mc,#c2410c)}
.orrest{margin-top:22px}.orrest>summary{cursor:pointer;font-size:14px;color:var(--l2);padding:10px 4px}
.ortx.blur{filter:blur(7px);user-select:none}
.orol{margin:8px 0 4px;padding-left:20px;font-size:15px;line-height:1.5}.orol li{margin:4px 0}`;document.head.appendChild(css)})();
