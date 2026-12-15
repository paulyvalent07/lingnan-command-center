/* BUS1103 Financial Accounting · exam drills (replaces the rush, blank pages and Franglais for this course).
   Built from the real papers: 2023-24 Summer (all 6 problems visible) and 2025-26 T1 and T2 (only Q2 bank reconciliation and Q6 cash flow visible, the rest hidden by the library).
   Every visible paper follows the same shape: Q1 inventory, Q2 bank reconciliation, Q3 receivables, Q4 long-term assets, Q5 equity, Q6 cash flow, plus 10 MCQs in Section I (25-26).
   Types are ranked by marks x likelihood. Bonds, notes and contingencies appeared in no visible paper: last. Ch1-4 (midterm only): removed. */
window.LMT=Object.assign(window.LMT||{},{BUS1103:{
 src:'Built from 3 real papers: 2023-24 Summer (all 6 problems) and 2025-26 T1 and T2 (only the bank reconciliation and the cash flow statement are visible). Same shape every time: inventory, bank reconciliation, receivables, long-term assets, equity, cash flow. Target speed: 1.8 minutes per mark.',
 mcq:{h:'Section I · 10 multiple-choice (10 marks)',t:'Quick MCQs · cash flow, inventory, assets, bonds',s:'1 mark each, about 15 minutes in the exam'},
 foot:'Removed on purpose: Chapters 1-4 (midterm only) and every drill type that is not in a visible paper. Journal entries need no explanation in the exam, so none is asked here.',
 types:[
 {id:'cf',t:'Statement of cash flows',q:'Q6',marks:'20-21',like:'Every paper',why:'Biggest problem, certain to appear. Indirect method, gains and losses, T-account derivations, noncash disclosure.',ids:['lr-cf','p23-q6','lr-cf2','b12-d','b12-e','b12-c','b12-f']},
 {id:'inv',t:'Inventory and cost of goods sold',q:'Q1',marks:'17.5',like:'Very likely',why:'Perpetual FIFO and weighted average, merchandise entries with discounts and returns, lower of cost or NRV.',ids:['p23-q1a','p23-q1b','lr-inv','b7-fifo','b7-wac','b7-c','b7-lcnrv2','b7-e713','b7-e722']},
 {id:'ppe',t:'Long-term assets',q:'Q4',marks:'17',like:'Very likely',why:'Cost of an asset, depreciation methods with partial years, disposal, repairs against improvements, copyright amortization.',ids:['p23-q4a','p23-q4b','p23-q4c','lr-ppe','lr-ppe2','b8-q','b8-s','b8-t','b8-j','b8-m']},
 {id:'bank',t:'Bank reconciliation and entries',q:'Q2',marks:'14.5-17',like:'Every paper seen',why:'Two-sided reconciliation, then the journal entries for the books-side items only.',ids:['lr-bank','lr-bankje','p23-q2','p23-q2je','lr-bank2','lr-bank2je','b6-bank1','b6-bank2']},
 {id:'rec',t:'Receivables and bad debts',q:'Q3',marks:'16',like:'Very likely',why:'Percentage of credit sales, aging method, write-off and recovery.',ids:['p23-q3a','p23-q3b','p23-q3bje','lr-ar','b6-p67','b6-e63']},
 {id:'eq',t:'Stockholders’ equity',q:'Q5',marks:'15',like:'Very likely',why:'Stock dividends (small and large), splits, preferred dividends in arrears, treasury stock.',ids:['p23-q5a','p23-q5aje','p23-q5b','p23-q5c','lr-se','lr-pref','b11-d','b11-j','b11-n']},
 {id:'low',t:'Rarely asked: bonds and notes',q:'?',marks:'0-5',like:'Not in any visible paper',why:'Probably only an MCQ. Do these last, if there is time.',ids:['lr-bond','b10-d','b9-c']}
]}});

/* BUS2105 Microeconomics · exam drills: 19 problems from the 4 real finals plus the chapter exercises.
   Types ranked by marks x likelihood over 20 questions (666 marks). Format: 2 h, any 3 of 5 equal questions, calculator allowed. */
window.LMT=Object.assign(window.LMT||{},{BUS2105:{
 src:'Built from your 4 real finals (24-25 T1 and T2, 25-26 T1 and T2): 20 questions, 666 marks. You answer any 3 of 5 questions of about 33 marks, so about 36 minutes each. The longer problems are the real questions (or exam-style versions of them); the shorter ones are chapter exercises.',
 foot:'Tier 1 = the three types that came back in every paper: any 3 of 5 questions, so these give you three safe questions. The next-problem button stays on tier 1 until each type has its goal of solved problems, then moves to tier 2, then tier 3. Inside a tier: one problem per type, then another round. A problem counts as done at half the marks or more. Utility, externalities and welfare appear mostly inside the "do you agree" statements; the theory pages cover them.',
 types:[
 {id:'sd',tier:1,need:4,t:'Supply, demand, elasticity, tax, subsidy, price controls',q:'Q1-5',marks:'~198',like:'Every paper (4 of 4)',why:'The largest block: equilibrium, shortage and surplus, elasticity, consumer and producer surplus, tax and subsidy incidence with deadweight loss, minimum wage.',ids:['me-sd5','me-sd4','me-sd1','me-sd3','me-sd6','me-sd2','mi4-a','mi3-c','mi6-a','mi6-b','mi5-a']},
 {id:'pc',tier:1,need:3,t:'Perfect competition and shutdown',q:'Q1-3',marks:'~132',like:'Every paper (4 of 4)',why:'MC and price, profit, shutdown price, long-run equilibrium, demand shift in the long run.',ids:['me-pc1','me-pc2','me-pc3','me-pc4','mi12-a','mi12-b','mi12-c','mi12-d','mi12-e','mi12-f']},
 {id:'gt',tier:1,need:3,t:'Oligopoly and game theory',q:'Q2-5',marks:'~113',like:'Every paper (4 of 4)',why:'Payoff matrix, dominant strategy, Nash equilibrium, cartel, repeated game, concepts.',ids:['me-gt2','me-gt1','me-gt3','mi15-b','mi15-c','mi15-d','mi15-e','mi15-f','mi15-g']},
 {id:'mo',tier:2,need:3,t:'Monopoly',q:'Q3-4',marks:'~70',like:'3 of 4 papers',why:'MR, MC and price, profit, deadweight loss, comparison with competition.',ids:['me-mo1','me-mo2','mi13-b','mi13-c','mi13-e','mi13-g']},
 {id:'ag',tier:2,need:2,t:'"Do you agree?" statements',q:'Q2 and Q4',marks:'~66',like:'2 of 4 papers',why:'Short true-or-false style arguments on utility, MU per dollar, externalities and welfare. Take a side, justify, show the other side.',ids:['me-ag1','me-ag2']},
 {id:'mc',tier:3,need:1,t:'Monopolistic competition',q:'Q',marks:'~48',like:'2 of 4 papers',why:'Differentiated product, zero profit in the long run, excess capacity, comparison with the other structures.',ids:['me-mcp1','mi14-c','mi14-d','mi14-f']},
 {id:'co',tier:3,need:2,t:'Cost tables',q:'Q1',marks:'~39',like:'2 of 4 papers',why:'AFC, AVC, ATC, MC, where ATC is at its minimum, the link with MC.',ids:['me-co1','mi11-b']}
]}});
/* v198: weave the generated practice problems (bdata97.js, new numbers) between the real ones: real, practice, real, practice... */
if(typeof MGIDS!=='undefined'&&LMT.BUS2105)Object.keys(MGIDS).forEach(k=>{const ty=LMT.BUS2105.types.find(t=>t.id===k);if(!ty)return;const re=ty.ids.slice(),va=MGIDS[k],out=[];for(let i=0;i<Math.max(re.length,va.length);i++){if(i<re.length)out.push(re[i]);if(i<va.length)out.push(va[i])}ty.ids=out});
/* Day-by-day programmes. go: topic = one Last-resort topic, tier = a run on that tier, drill = next exam problem, type = list of one drill type, text = no button. */
window.LMPROG=Object.assign(window.LMPROG||{},{
 BUS2108:{note:'Exam Mon 14 Dec, 14:00-16:00. Built on your own notes of the professor\'s briefing, in exam order: Q1 compulsory (a, b, c), then Q2 or Q3, then Q4 or Q5. You revise every question in order and choose the strongest on the day. 50 minutes of work, 10 off. Suggestion only.',days:[
  {date:'2026-12-12',d:'Sat 12 Dec',note:'+ about 1 h Micro',b:[
   {t:'Method and exam structure',s:'time per mark, structure, command words, which questions to choose',min:15,go:'topic',k:'mth'},
   {t:'Q1a · the newspaper article: new trade theory, government intervention',s:'economies of scale, competitive advantage, first mover, natural factor endowment',min:45,go:'topic',k:'q1a'},
   {t:'Q1b · the VER (Japan example), impact on manufacturers, balance of payments',s:'tariffs, dumping, local content',min:45,go:'topic',k:'q1b'},
   {t:'Q1c · 4 to 5 solutions',s:'greenfield FDI, move from country A to B, suppliers, other entry modes',min:45,go:'topic',k:'q1c'},
   {t:'Q2a · FDI in a command economy',s:'political system, supply chain, currency',min:35,go:'topic',k:'q2a'},
   {t:'Q2b · trends and advantages of globalisation',s:'examples, GDP, purchasing power, protectionism',min:35,go:'topic',k:'q2b'}]},
  {date:'2026-12-13',d:'Sun 13 Dec',note:'+ about 1.5 h Micro',b:[
   {t:'Q3a · Porter\'s diamond with your own example',s:'six elements, South Korean plastic surgery tourism',min:40,go:'topic',k:'q3a'},
   {t:'Q3b · comparative advantage calculation',s:'redo the Ireland and Italy table by hand',min:35,go:'topic',k:'q3b'},
   {t:'Q4a · one Hofstede dimension in your company',s:'she called it the easier question',min:40,go:'topic',k:'q4a'},
   {t:'Q4b · universalism and relativism, ethical duties, CSR',s:'',min:40,go:'topic',k:'q4b'},
   {t:'Q5a · corruption: three areas of harm',s:'economic system, legal system, multinationals',min:30,go:'topic',k:'q5a'},
   {t:'Q5b · law of one price, exchange rate',s:'how it is feasible, PPP calculation',min:35,go:'topic',k:'q5b'},
   {t:'Priority tier, second pass',s:'Q1, Q3 and Q4: weakest pages first',min:40,go:'tier',k:'1'},
   {t:'Q1 under exam conditions',s:'One 40-mark answer in 48 minutes on paper (an article on a developed country, your own example), then check it against the Q1a, Q1b and Q1c pages',min:50}]},
  {date:'2026-12-14',d:'Mon 14 Dec · exam 14:00',note:'morning only',b:[
   {t:'Priority tier, final sweep',s:'Q1, Q3 and Q4 blank pages, weakest first, no new material',min:40,go:'tier',k:'1'},
   {t:'Tier 2 sweep',s:'Q2 and Q5, only once tier 1 is solid',min:20,go:'tier',k:'2'},
   {t:'Extras from the past papers',s:'only if you have time: FDI details, integration',min:30,go:'topic',k:'x'},
   {t:'Stop at 12:30',s:'Eat, walk, leave early. In the room: read every line of the questions, choose Q2 or Q3 and Q4 or Q5, 3 minutes of planning per question, answer every part (a and b), label (a), (b), (c)'}]}
 ]},
 BUS2105:{note:'Exam Wed 16 Dec, 09:30-11:30: any 3 of 5 questions. Supply and demand with government, perfect competition and game theory came back in all 4 past papers: they are your three safe questions, and the only topics to work until they reach 85 %. Everything else is skipped unless there is time left. Each session is a run of quick exercises, topic by topic: you do the calculation, if it is right it is validated and you move on; a score comes at the end. 50 minutes of work, 10 off. Suggestion only.',days:[
  {date:'2026-12-14',d:'Mon 14 Dec',note:'after the GBE exam, about 4 h',b:[
   {t:'Recipes, first pass',s:'12 pages: game plan, equilibrium, elasticity, tax, subsidy, price controls, surplus, cost table, payoff matrix, monopoly, statements',min:45,go:'topic',k:'rec'},
   {t:'Tier 1 problems, round 1',s:'one real problem per type: supply and demand, perfect competition, game theory. Statement only, then compare with the model',min:110,go:'drill'},
   {t:'Tier 1 theory pages',s:'blank pages on the weakest topics, 30 minutes',min:30,go:'tier',k:'1'},
   {t:'Stop at 22:30',s:'Sleep is part of the revision: what you learn tonight is fixed at night'}]},
  {date:'2026-12-15',d:'Tue 15 Dec',note:'evening, stop at 22:30',b:[
   {t:'Session 1 · short problems',s:'9 quick exercises, 3 per topic: do the calculation, validated, next. Score at the end',min:45,go:'session',k:'short'},
   {t:'Session 2 · short problems',s:'starts with the weakest topic of session 1',min:45,go:'session',k:'short'},
   {t:'Session 3 · exam-type problems',s:'real exam problems, about 30 minutes each, draw on paper',min:90,go:'session',k:'real'},
   {t:'Session 4, only if the safe three are under 85 %',s:'short problems again on what is still weak',min:45,go:'session',k:'short'},
   {t:'Stop at 22:30',s:'Sleep is part of the revision: what you learn tonight is fixed at night'}]},
  {date:'2026-12-16',d:'Wed 16 Dec · exam 09:30',note:'early morning, stop at 08:45',b:[
   {t:'Session 5 · short problems',s:'weakest topics first, then the score',min:45,go:'session',k:'short'},
   {t:'Recipes sweep',s:'blank pages, no new problems',min:25,go:'topic',k:'rec'},
   {t:'Formulas to re-read',s:'P = MC and shutdown at P below minimum AVC · MR = a − 2bQ · E by the midpoint · tax: DWL = ½ × tax × lost quantity · buyers and sellers share the wedge · CS = ½ × (choke price − P) × Q'},
   {t:'In the exam',s:'Read all 5, choose the 3 you can start at once, draw every diagram, about 36 minutes each, leave 5 minutes at the end'}]}
 ]}
});

