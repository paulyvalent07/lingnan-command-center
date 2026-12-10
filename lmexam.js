/* BUS1103 Financial Accounting · exam drills (replaces the rush, blank pages and Franglais for this course).
   Built from the real papers: 2023-24 Summer (all 6 problems visible) and 2025-26 T1 and T2 (only Q2 bank reconciliation and Q6 cash flow visible, the rest hidden by the library).
   Every visible paper follows the same shape: Q1 inventory, Q2 bank reconciliation, Q3 receivables, Q4 long-term assets, Q5 equity, Q6 cash flow, plus 10 MCQs in Section I (25-26).
   Types are ranked by marks x likelihood. Bonds, notes and contingencies appeared in no visible paper: last. Ch1-4 (midterm only): removed. */
window.LMT=Object.assign(window.LMT||{},{BUS1103:{
 src:'Built from 3 real papers: 2023-24 Summer (all 6 problems) and 2025-26 T1 and T2 (only the bank reconciliation and the cash flow statement are visible). Same shape every time: inventory, bank reconciliation, receivables, long-term assets, equity, cash flow. Target speed: 1.8 minutes per mark.',
 types:[
 {id:'cf',t:'Statement of cash flows',q:'Q6',marks:'20-21',like:'Every paper',why:'Biggest problem, certain to appear. Indirect method, gains and losses, T-account derivations, noncash disclosure.',ids:['lr-cf','p23-q6','lr-cf2','b12-d','b12-e','b12-c','b12-f']},
 {id:'inv',t:'Inventory and cost of goods sold',q:'Q1',marks:'17.5',like:'Very likely',why:'Perpetual FIFO and weighted average, merchandise entries with discounts and returns, lower of cost or NRV.',ids:['p23-q1a','p23-q1b','lr-inv','b7-fifo','b7-wac','b7-c','b7-lcnrv2','b7-e713','b7-e722']},
 {id:'ppe',t:'Long-term assets',q:'Q4',marks:'17',like:'Very likely',why:'Cost of an asset, depreciation methods with partial years, disposal, repairs against improvements, copyright amortization.',ids:['p23-q4a','p23-q4b','p23-q4c','lr-ppe','lr-ppe2','b8-q','b8-s','b8-t','b8-j','b8-m']},
 {id:'bank',t:'Bank reconciliation and entries',q:'Q2',marks:'14.5-17',like:'Every paper seen',why:'Two-sided reconciliation, then the journal entries for the books-side items only.',ids:['lr-bank','lr-bankje','p23-q2','p23-q2je','lr-bank2','lr-bank2je','b6-bank1','b6-bank2']},
 {id:'rec',t:'Receivables and bad debts',q:'Q3',marks:'16',like:'Very likely',why:'Percentage of credit sales, aging method, write-off and recovery.',ids:['p23-q3a','p23-q3b','p23-q3bje','lr-ar','b6-p67','b6-e63']},
 {id:'eq',t:'Stockholders’ equity',q:'Q5',marks:'15',like:'Very likely',why:'Stock dividends (small and large), splits, preferred dividends in arrears, treasury stock.',ids:['p23-q5a','p23-q5aje','p23-q5b','p23-q5c','lr-se','lr-pref','b11-d','b11-j','b11-n']},
 {id:'low',t:'Rarely asked: bonds and notes',q:'?',marks:'0-5',like:'Not in any visible paper',why:'Probably only an MCQ. Do these last, if there is time.',ids:['lr-bond','b10-d','b9-c']}
]}});
