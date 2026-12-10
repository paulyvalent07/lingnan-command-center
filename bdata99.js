/* ================= BUS1103 · Last resort exam problems =================
   Real past-paper problems (2025-26 T1 Q2 bank reconciliation, T2 Q6 cash flow statement)
   plus exam-style problems written in the same shape. Used by the Last resort "Exam problems" queue (lm.js).
   Key = BUILD['BUS1103:lr']. Checked with: node validate_b.js */
{
 const Cr=(a,n)=>({a,n,s:'C'});
 const JE=(id,title,stem,txs,min)=>({id,t:'je',min:min||txs.length*2,sec:'Exam problems',title,stem:Array.isArray(stem)?stem:[stem],txs});
 const K=(id,title,stem,parts,expl,min)=>({id,t:'calc',min:min||parts.length,sec:'Exam problems',title,stem:Array.isArray(stem)?stem:[stem],parts,expl});
 const addA=(name,names)=>{const g=COA.find(x=>x[0]===name);if(g)names.forEach(n=>{if(!g[1].includes(n))g[1].push(n)})};
 addA('Expenses',['Bank service charges expense']);
 addA('Stockholders’ equity',['Treasury stock','Additional paid-in capital, treasury stock']);
 addA('Assets',['Machine']);
 addA('Revenues',['Gain on disposal of long-lived assets']);
 addA('Expenses',['Loss on disposal of long-lived assets']);
 const num=n=>n.toLocaleString('en-US');

 BUILD['BUS1103:lr']=[
 /* ---------- REAL PAST PAPER · 2025-26 T1 Q2 (17 marks) ---------- */
 {id:'lr-bank',t:'fs',min:10,sec:'Exam problems',title:'PAST PAPER T1 Q2 (a) · Chicago Company — bank reconciliation (9 marks)',cap:'Bank reconciliation',head:['Chicago Company · Bank reconciliation','At the reconciliation date'],
  labels:['Balance per bank statement','Add: Deposit in transit','Less: Outstanding checks','Adjusted bank balance','Balance per books','Add: Interest earned','Less: Bank service charge','Less: NSF check','Add: Error in recording a check','Adjusted book balance','Add: Outstanding checks','Less: Deposit in transit','Less: Interest earned','Add: Bank service charge','Add: NSF check'],
  stem:['Chicago Company: the bank statement shows a balance of $9,750. The Cash account in the books shows $14,900.',
   '• Deposit in transit: $8,600. • Outstanding checks: $3,600.',
   '• The bank credited $140 of interest earned. • The bank charged a $120 service charge.',
   '• A customer’s check for $220 (Brad Jolie) was returned NSF.',
   '• A check to a supplier was written for $600 but recorded in the books as $650 (credited to Cash).',
   'Required (a): prepare the bank reconciliation: bank side, then books side, both ending on the same adjusted balance.'],
  rows:[FR('Balance per bank statement',9750),FR('Add: Deposit in transit',8600),FR('Less: Outstanding checks',-3600),FR('Adjusted bank balance',14750,{tot:1}),FR('Balance per books',14900),FR('Add: Interest earned',140),FR('Less: Bank service charge',-120),FR('Less: NSF check',-220),FR('Add: Error in recording a check',50),FR('Adjusted book balance',14750,{tot:1})],
  note:'Bank side: 9,750 + 8,600 − 3,600 = 14,750. Books side: 14,900 + 140 − 120 − 220 + 50 = 14,750. Rule: deposits in transit are ADDED and outstanding checks are DEDUCTED on the bank side; the books side is corrected for what the bank did that you have not recorded yet. The error: the check was really 600 but you deducted 650, so Cash is understated by 50: add it back.'},
 JE('lr-bankje','PAST PAPER T1 Q2 (b) · Chicago Company — journal entries (8 marks)','Using the Chicago Company reconciliation, record every adjusting entry the company must make in its books. Only items on the BOOKS side of the reconciliation need an entry. Explanations are not required.',[
  {k:'(1)',text:'Interest earned: the bank credited $140 to the account.',lines:[{a:'Cash',n:140,s:'D'},Cr('Interest revenue',140)],note:'The bank collected or earned something you had not recorded: Cash goes up.'},
  {k:'(2)',text:'Bank service charge: $120.',lines:[{a:['Bank service charges expense','Miscellaneous expenses'],n:120,s:'D'},Cr('Cash',120)],note:'An expense you had not recorded yet. Cash goes down.'},
  {k:'(3)',text:'NSF check from customer Brad Jolie: $220 returned unpaid.',lines:[{a:'Accounts receivable',n:220,s:'D'},Cr('Cash',220)],note:'The customer still owes you: the receivable is reinstated and Cash is reduced.'},
  {k:'(4)',text:'Error: a $600 check to a supplier was recorded as $650.',lines:[{a:'Cash',n:50,s:'D'},Cr('Accounts payable',50)],note:'You deducted 50 too much from Cash and reduced Accounts payable by 50 too much: reverse the difference.'}],8),
 /* ---------- REAL PAST PAPER · 2025-26 T2 Q6 (21 marks) ---------- */
 {id:'lr-cf',t:'fs',min:25,sec:'Exam problems',title:'PAST PAPER T2 Q6 · Wellington Corporation — statement of cash flows, indirect method (21 marks)',cap:'Statement of cash flows',head:['Wellington Corporation · Statement of cash flows','For the year ended December 31, 2025'],
  labels:['Net income','Depreciation expense','Decrease in accounts receivable','Increase in accounts receivable','Decrease in inventory','Increase in inventory','Increase in prepaid expenses','Decrease in prepaid expenses','Decrease in accounts payable','Increase in accounts payable','Increase in accrued liabilities','Decrease in accrued liabilities','Decrease in income taxes payable','Increase in income taxes payable','Net cash provided by operating activities','Purchase of computer equipment','Purchase of land','Net cash used in investing activities','Repayment of bonds payable at par','Cash dividends paid','Proceeds from issuing common stock','Net cash used in financing activities','Net decrease in cash','Noncash investing and financing: note payable issued for equipment'],
  stem:['Wellington Corporation, balance sheet items at Dec 31, 2025 and 2024 ($):',
   {rows:[['Item','2025','2024'],['Common stock ($10 par)','500,000','400,000'],['Paid-in capital in excess of par','86,000','76,000'],['Bonds payable','204,000','349,000'],['Notes payable (long-term)','65,000','0'],['Income taxes payable','12,000','18,000'],['Accounts payable','134,000','137,500'],['Accrued liabilities','85,500','85,000'],['Land','245,000','220,000'],['Building (net)','340,000','350,000'],['Equipment (net)','260,000','170,000'],['Merchandise inventory','170,000','185,000'],['Accounts receivable (net)','180,500','210,000'],['Prepaid expenses','9,500','8,500'],['Cash','20,500','27,000']]},
   'Additional information: (1) Net income $75,500; depreciation: building $10,000, equipment $20,000. (2) A long-term note payable of $65,000 was issued in exchange for computer equipment. (3) Computer equipment of $55,000 was bought for cash. (4) Bonds payable were reacquired at par for $145,000 cash. (5) $37,500 dividends were declared and paid in cash. (6) 10,000 shares of common stock were issued at $11 per share for cash. (7) Land was bought for $25,000 cash.',
   'Required: prepare the statement of cash flows (indirect method) with a supplementary disclosure for the noncash item. Enter outflows as negative numbers. Note: the paper’s own balance sheet does not fully reconcile (cash fell by 6,500 on the balance sheet, but the cash-flow items total −12,500). The exam asks for the statement from the items given, so build it from the items.'],
  rows:[FR('Net income',75500),FR('Depreciation expense',30000),FR('Decrease in accounts receivable',29500),FR('Decrease in inventory',15000),FR('Increase in prepaid expenses',-1000),FR('Decrease in accounts payable',-3500),FR('Increase in accrued liabilities',500),FR('Decrease in income taxes payable',-6000),FR('Net cash provided by operating activities',140000,{tot:1}),FR('Purchase of computer equipment',-55000),FR('Purchase of land',-25000),FR('Net cash used in investing activities',-80000,{tot:1}),FR('Repayment of bonds payable at par',-145000),FR('Cash dividends paid',-37500),FR('Proceeds from issuing common stock',110000),FR('Net cash used in financing activities',-72500,{tot:1}),FR('Net decrease in cash',-12500,{tot:1}),FR('Noncash investing and financing: note payable issued for equipment',65000)],
  note:'Operating: 75,500 + 30,000 (depreciation) + 29,500 (AR fell) + 15,000 (inventory fell) − 1,000 (prepaid rose) − 3,500 (AP fell) + 500 (accrued liabilities rose) − 6,000 (taxes payable fell) = 140,000. Investing: −55,000 −25,000 = −80,000 (the 65,000 equipment bought with a note is NOT cash: it goes in the supplementary noncash disclosure). Financing: −145,000 (bonds) −37,500 (dividends) + 110,000 (10,000 shares × $11) = −72,500. Net change = 140,000 − 80,000 − 72,500 = −12,500. Depreciation and amortization are noncash: always added back. Assets that rise are subtracted, liabilities that rise are added.'},
 /* ---------- EXAM-STYLE · receivables ---------- */
 K('lr-ar','Exam style · Allowance method: bad debt expense','Harbour Trading uses the allowance method. During the year: credit sales $600,000; the allowance account started at $2,000 (credit). A $1,500 account was written off as uncollectible (before year-end). At December 31, accounts receivable total $120,000.',[
  {l:'Bad debt expense using 1.5% of credit sales ($)',n:9000,pre:'$',x:'Percentage of credit sales: 600,000 × 1.5% = 9,000. The existing balance is ignored with this method.'},
  {l:'Allowance balance just before adjustment ($, credit)',n:500,pre:'$',x:'2,000 credit − 1,500 write-off = 500 credit.'},
  {l:'Bad debt expense if aging says the allowance must equal $6,300 ($)',n:5800,pre:'$',x:'Aging method: expense = required ending balance − existing balance = 6,300 − 500 = 5,800.'},
  {l:'Net accounts receivable shown on the balance sheet under the aging method ($)',n:113700,pre:'$',x:'120,000 − 6,300 = 113,700.'},
  {l:'Effect of the write-off itself on net income ($)',n:0,pre:'$',x:'Zero: Dr Allowance / Cr Accounts receivable. The expense was recognised when the allowance was set up.'}],'',6),
 /* ---------- EXAM-STYLE · inventory ---------- */
 K('lr-inv','Exam style · Perpetual FIFO vs weighted average, then LCNRV','Perpetual system. Beginning inventory 20 units @ $10. Mar 5: buy 30 @ $12. Mar 10: sell 35 units. Mar 20: buy 25 @ $14. Mar 28: sell 30 units. Selling price $25 per unit.',[
  {l:'FIFO cost of goods sold, total ($)',n:770,pre:'$',x:'Mar 10: 20×10 + 15×12 = 380. Mar 28: 15×12 + 15×14 = 390. Total 770.'},
  {l:'FIFO ending inventory ($)',n:140,pre:'$',x:'10 units @ 14 = 140. Check: goods available 910 − 770 = 140.'},
  {l:'Weighted average cost of goods sold, total ($)',n:780.5,pre:'$',x:'After Mar 5: (200+360)/50 = 11.20; Mar 10 COGS = 35×11.20 = 392. Left 15 units = 168. After Mar 20: (168+350)/40 = 12.95; Mar 28 COGS = 30×12.95 = 388.50. Total 780.50.'},
  {l:'Weighted average ending inventory ($)',n:129.5,pre:'$',x:'10 units × 12.95 = 129.50.'},
  {l:'FIFO gross profit ($)',n:855,pre:'$',x:'Sales 65 × 25 = 1,625; 1,625 − 770 = 855.'},
  {l:'LCNRV write-down on the FIFO ending inventory if NRV is $11.50 per unit ($)',n:25,pre:'$',x:'Cost 14 > NRV 11.50: write down 10 × 2.50 = 25. Dr Cost of goods sold 25 / Cr Inventory 25.'}],'',8),
 /* ---------- EXAM-STYLE · PPE ---------- */
 JE('lr-ppe','Exam style · Machine: acquisition, depreciation, disposal','On January 1, Year 1, Delta Co. buys a machine: price $90,000, freight $4,000, installation $6,000, plus $1,000 of interest on the financing. Residual value $10,000, useful life 5 years, straight-line, year-end December 31. On October 1, Year 3 the machine is sold for $52,000 cash. Record the entries.',[
  {k:'(a)',text:'Jan 1, Year 1: buy the machine for cash (include only what is capitalized; the $1,000 interest is paid in cash and expensed).',lines:[{a:'Machine',n:100000,s:'D'},{a:'Interest expense',n:1000,s:'D'},Cr('Cash',101000)],note:'Capitalize price + freight + installation = 100,000. Interest on the purchase is expensed.'},
  {k:'(b)',text:'Dec 31, Year 1: annual depreciation (100,000 − 10,000) ÷ 5 = 18,000.',lines:[{a:'Depreciation expense',n:18000,s:'D'},Cr('Accumulated depreciation',18000)]},
  {k:'(c)',text:'Oct 1, Year 3: update depreciation to the sale date (9 months).',lines:[{a:'Depreciation expense',n:13500,s:'D'},Cr('Accumulated depreciation',13500)],note:'18,000 × 9/12 = 13,500.'},
  {k:'(d)',text:'Oct 1, Year 3: sell the machine for $52,000 cash. Accumulated depreciation = 18,000×2 + 13,500 = 49,500; book value 50,500.',lines:[{a:'Cash',n:52000,s:'D'},{a:'Accumulated depreciation',n:49500,s:'D'},Cr('Machine',100000),Cr('Gain on disposal of long-lived assets',1500)],note:'52,000 − 50,500 = 1,500 gain.'}],8),
 K('lr-ppe2','Exam style · Same machine under double-declining-balance','Cost $100,000, residual value $10,000, 5-year life, double-declining-balance, bought January 1, Year 1.',[
  {l:'Year 1 depreciation ($)',n:40000,pre:'$',x:'Rate 2/5 = 40% × 100,000 (residual ignored).'},
  {l:'Year 2 depreciation ($)',n:24000,pre:'$',x:'40% × (100,000 − 40,000) = 24,000.'},
  {l:'Book value at the end of Year 3 ($)',n:21600,pre:'$',x:'Year 3: 40% × 36,000 = 14,400; book value 36,000 − 14,400 = 21,600.'},
  {l:'Year 5 depreciation, the final-year floor ($)',n:2960,pre:'$',x:'Year 4: 40% × 21,600 = 8,640 → 12,960. Year 5 is limited so book value ends at residual 10,000: 12,960 − 10,000 = 2,960.'}],'',5),
 /* ---------- EXAM-STYLE · stockholders' equity ---------- */
 JE('lr-se','Exam style · Treasury stock and dividends','Orion Inc. has 100,000 shares of $5 par common stock issued and outstanding. Record the entries.',[
  {k:'(a)',text:'Repurchases 5,000 of its own shares at $20 each.',lines:[{a:'Treasury stock',n:100000,s:'D'},Cr('Cash',100000)]},
  {k:'(b)',text:'Reissues 2,000 treasury shares at $24 each.',lines:[{a:'Cash',n:48000,s:'D'},Cr('Treasury stock',40000),Cr('Additional paid-in capital, treasury stock',8000)],note:'Above cost: the excess 4 × 2,000 = 8,000 goes to APIC, treasury stock.'},
  {k:'(c)',text:'Reissues 1,000 treasury shares at $17 each (APIC, treasury stock has an $8,000 balance).',lines:[{a:'Cash',n:17000,s:'D'},{a:'Additional paid-in capital, treasury stock',n:3000,s:'D'},Cr('Treasury stock',20000)],note:'Below cost by 3 per share = 3,000: absorbed by APIC, treasury stock first (retained earnings only if APIC runs out).'},
  {k:'(d)',text:'Declares a $0.50 cash dividend per share (98,000 shares outstanding).',lines:[{a:'Retained earnings',n:49000,s:'D'},Cr('Dividends payable',49000)],note:'98,000 outstanding = 100,000 − 5,000 + 2,000 + 1,000. Treasury shares get no dividend.'},
  {k:'(e)',text:'Pays the dividend.',lines:[{a:'Dividends payable',n:49000,s:'D'},Cr('Cash',49000)]},
  {k:'(f)',text:'Issues a 10% stock dividend (9,800 shares) when the market price is $22: a small stock dividend.',lines:[{a:'Retained earnings',n:215600,s:'D'},Cr('Common stock',49000),Cr('Additional paid-in capital',166600)],note:'Small (<20–25%): recorded at market value 9,800 × 22 = 215,600; par 9,800 × 5 = 49,000; the rest 166,600 is APIC. Total equity does not change.'}],12),
 K('lr-pref','Exam style · Preferred and common dividends','Preferred stock: 5%, $50 par, 4,000 shares outstanding, cumulative, with two years of dividends in arrears. Common stock: 20,000 shares. The company declares a total dividend of $60,000.',[
  {l:'Annual preferred dividend entitlement ($)',n:10000,pre:'$',x:'50 × 5% × 4,000 = 10,000.'},
  {l:'Total paid to preferred ($)',n:30000,pre:'$',x:'Current 10,000 + arrears 2 × 10,000 = 30,000.'},
  {l:'Total paid to common ($)',n:30000,pre:'$',x:'60,000 − 30,000 = 30,000.'},
  {l:'Total paid to preferred if the stock were noncumulative ($)',n:10000,pre:'$',x:'Missed dividends are lost: only the current 10,000.'}],'',4),
 /* ---------- EXAM-STYLE · liabilities and bonds ---------- */
 JE('lr-bond','Exam style · Bonds issued at par and a note payable','On January 1, Year 1, Kestrel Corp. issues $200,000 of 8% bonds at par, interest paid each June 30 and December 31. On November 1 Kestrel also borrows $60,000 on a one-year, 9% note (interest due at maturity). Year-end is December 31.',[
  {k:'(a)',text:'Jan 1: issue the bonds at par for cash.',lines:[{a:'Cash',n:200000,s:'D'},Cr('Bonds payable',200000)]},
  {k:'(b)',text:'June 30: pay the semiannual interest.',lines:[{a:'Interest expense',n:8000,s:'D'},Cr('Cash',8000)],note:'200,000 × 8% × 6/12 = 8,000.'},
  {k:'(c)',text:'Nov 1: borrow $60,000 on the note.',lines:[{a:'Cash',n:60000,s:'D'},{a:['Short-term notes payable','Notes payable'],n:60000,s:'C'}]},
  {k:'(d)',text:'Dec 31: accrue interest on the note.',lines:[{a:'Interest expense',n:900,s:'D'},Cr('Interest payable',900)],note:'60,000 × 9% × 2/12 = 900.'}],8)
 ];
}
