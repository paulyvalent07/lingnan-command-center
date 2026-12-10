/* Last resort · BUS1103 Financial Accounting (final: Fri 11 Dec 2026, 09:30).
   Same format as lmlast.js. Past papers are mostly redacted in the files, so the tiers rank topics by exam structure
   (Section I 10 MCQ, Section II 6 problems) and the two visible problems of 2025-26 (bank reconciliation 17 marks, cash flow statement 21 marks).
   mk = estimated weight in points (they add up to 100). tier 1 = most likely ... 4 = least likely, b:1 = bonus. */
LMLAST.BUS1103=[
{id:'cf',t:'Statement of cash flows (Ch12)',n:12,tier:1,mk:18,why:'21 marks in the 2025-26 T2 paper · a whole problem',q:[
 {w:"The three sections and what each contains",ctx:'Core',pts:[
  "Operating activities: cash from running the business: sales, purchases, expenses, interest, taxes",
  "Investing activities: buying and selling long-term assets (PP&E, investments), lending and collecting loans",
  "Financing activities: cash from owners and lenders: issuing stock, borrowing, repaying debt, paying dividends, buying treasury stock",
  "Net change in cash = operating + investing + financing; add beginning cash to get ending cash",
  "Ending cash on the statement must equal cash on the balance sheet",
  "Cash equivalents (very short-term, liquid investments) count as cash"]},
 {w:"Direct versus indirect method",ctx:'Core',pts:[
  "Both methods give the SAME net cash from operating activities",
  "Direct: lists cash receipts and cash payments (from customers, to suppliers, employees)",
  "Indirect: starts from net income and adjusts it to cash",
  "Investing and financing sections are identical under both methods",
  "The course (and the exam) uses the indirect method"]},
 {w:"The three adjustments from net income (indirect method)",ctx:'Core',pts:[
  "1 Add back noncash expenses (depreciation, amortization) and losses; subtract gains",
  "2 Gains and losses on sales of assets: remove them from operating and show the whole proceeds in investing",
  "3 Changes in operating current assets and current liabilities",
  "Current asset (AR, inventory, prepaid) INCREASES: subtract. DECREASES: add",
  "Current liability (AP, accrued liabilities, taxes payable) INCREASES: add. DECREASES: subtract",
  "Why: more receivables means sales not yet collected in cash; more payables means expenses not yet paid in cash"]},
 {w:"Gains and losses on the sale of equipment",ctx:'Core',pts:[
  "Cash received on the sale = investing INFLOW (the full proceeds, not the gain)",
  "Gain on sale: SUBTRACT it in operating (it is already inside net income, the cash is in investing)",
  "Loss on sale: ADD it back in operating",
  "Gain or loss = proceeds − book value (cost − accumulated depreciation)",
  "Rebuild the proceeds: book value + gain, or book value − loss",
  "Use a T-account of the asset and of accumulated depreciation to find purchases and disposals"]},
 {w:"Investing and financing items and the noncash disclosure",ctx:'Core',pts:[
  "Investing outflows: purchase of PP&E, land, investments, loans made; inflows: sale of those assets",
  "Financing inflows: issuing stock, issuing bonds or notes for cash; outflows: repaying bonds or notes, dividends paid, treasury stock bought",
  "Cash paid for dividends is the amount PAID, not declared (watch dividends payable)",
  "Noncash investing and financing (for example a note issued to buy equipment, stock issued for land) is NOT in the three sections",
  "It is shown in a supplementary disclosure (a note below the statement)",
  "Bonds repaid at par = financing outflow of the cash paid; interest paid is operating (US GAAP)"]},
 {w:"US GAAP versus IFRS on interest and dividends, and cash paid for taxes and dividends",ctx:'Often asked as MCQ',pts:[
  "US GAAP: interest paid, interest received, dividends received and taxes are operating; dividends paid are financing",
  "IFRS: interest and dividends paid may be operating or financing; interest and dividends received may be operating or investing",
  "Cash paid for income taxes = income tax expense − increase in taxes payable (or + decrease)",
  "Dividends paid = dividends declared − increase in dividends payable; also check the retained earnings T-account",
  "Retained earnings: ending = beginning + net income − dividends declared"]}
]},
{id:'bank',t:'Bank reconciliation and cash controls (Ch6)',n:6,tier:1,mk:12,why:'17 marks in the 2025-26 T1 paper · a whole problem',q:[
 {w:"Bank reconciliation: the format and the items",ctx:'Core',pts:[
  "Two sides: balance per bank and balance per books, both adjusted to the same true cash balance",
  "Bank side: ADD deposits in transit; DEDUCT outstanding checks; correct any bank error",
  "Books side: ADD interest earned and notes collected by the bank; DEDUCT service charges and NSF checks; correct book errors",
  "Adjusted bank balance must equal adjusted book balance",
  "Deposit in transit: recorded by you, not yet by the bank. Outstanding check: recorded by you, not yet cleared"]},
 {w:"Which items need a journal entry",ctx:'Core',pts:[
  "Only the BOOKS-side items need entries: the bank-side items fix themselves when the bank processes them",
  "Interest earned: Dr Cash / Cr Interest revenue",
  "Service charge: Dr Bank service charges expense / Cr Cash",
  "NSF check: Dr Accounts receivable / Cr Cash (the customer still owes)",
  "Note collected by the bank: Dr Cash / Cr Notes receivable and Interest revenue (less any fee as an expense)",
  "Book error: a check recorded for too much or too little: adjust Cash and the other account by the difference"]},
 {w:"Internal control over cash and the control principles",ctx:'MCQ',pts:[
  "Separation of duties: the person who handles cash does not record it",
  "Documentation: prenumbered documents, receipts and checks",
  "Authorization: approvals for large payments",
  "Independent verification: bank reconciliation by someone who does not handle cash",
  "Physical controls: deposit cash daily, safe, restricted access",
  "Limits of controls: collusion and management override"]}
]},
{id:'inv',t:'Inventory and cost of goods sold (Ch7)',n:7,tier:1,mk:16,why:'One of the four core rush chapters · computation problem likely',q:[
 {w:"What is included in the cost of inventory",ctx:'Core',pts:[
  "Cost principle: all costs to bring the item to a usable, salable condition and location",
  "Add: invoice price, freight-in, inspection and preparation costs",
  "Deduct: purchase returns and allowances, purchase discounts",
  "Selling costs (freight-out, advertising, store costs) are SG&A expenses, not inventory",
  "Stop accumulating costs when the goods are ready for sale"]},
 {w:"Perpetual system entries",ctx:'Core',pts:[
  "Perpetual: records updated with every purchase and sale (the system of this course); periodic is not covered",
  "Purchase: Dr Inventory / Cr Cash or Accounts payable",
  "Every sale = TWO entries: (1) Dr Cash or AR / Cr Sales revenue; (2) Dr Cost of goods sold / Cr Inventory",
  "Purchase discount taken: Dr Accounts payable; Cr Cash and Cr Inventory (reduces the cost)",
  "Purchase return or allowance: Dr Accounts payable / Cr Inventory",
  "Terms 2/10 n/30: 2% discount if paid within 10 days, otherwise full amount in 30 days"]},
 {w:"FOB terms and freight",ctx:'Core',pts:[
  "FOB shipping point: title passes when goods ship; the BUYER pays freight and owns goods in transit",
  "FOB destination: title passes on arrival; the SELLER pays the freight and owns goods in transit",
  "Freight-in (buyer): Dr Inventory. Freight-out (seller): Dr Delivery or SG&A expense",
  "Goods in transit are counted in the inventory of whoever owns them"]},
 {w:"The cost of goods sold equation",ctx:'Core',pts:[
  "Beginning inventory + purchases = goods available for sale",
  "Goods available for sale − ending inventory = cost of goods sold",
  "Purchases = net purchases: invoice price + freight-in − returns − discounts",
  "Gross profit = net sales − cost of goods sold"]},
 {w:"The cost flow methods: FIFO, weighted average, specific identification, LIFO",ctx:'Core',pts:[
  "Cost flow assumption: how goods available for sale are split between COGS and ending inventory",
  "FIFO: oldest costs go to COGS, newest costs stay in ending inventory",
  "LIFO: newest costs go to COGS, oldest stay in inventory. Not allowed under IFRS, not covered in depth",
  "Weighted average (perpetual): recalculate the average cost after EACH purchase; COGS at that average",
  "Specific identification: the actual cost of each item sold; for unique, expensive items",
  "The choice is an accounting assumption, not necessarily the physical flow"]},
 {w:"Effects of the methods and consistency",ctx:'Often asked as MCQ',pts:[
  "Rising costs: FIFO gives the lowest COGS, highest net income and highest inventory",
  "Rising costs: LIFO gives the highest COGS, lowest net income, lowest inventory (and lower tax)",
  "Falling costs: the reverse",
  "Weighted average smooths price changes, between FIFO and LIFO",
  "FIFO ending inventory is close to current replacement cost",
  "Consistency: same method period to period (comparability); a change needs disclosure of the type, justification and effect on profit"]},
 {w:"Lower of cost or net realizable value",ctx:'Core',pts:[
  "NRV = selling price − costs to complete and sell",
  "If NRV < cost, write inventory down to NRV; if NRV > cost, do nothing (no gain)",
  "Reason: conservatism, avoid overstating assets and income",
  "Entry: Dr Cost of goods sold / Cr Inventory, units × (cost − NRV)",
  "Recognised in the period the NRV falls, not when sold",
  "Item by item: example 1,000 notebooks cost 250, NRV 200 → loss 50,000"]}
]},
{id:'ppe',t:'Long-lived assets: PP&E, intangibles, natural resources (Ch8)',n:8,tier:1,mk:16,why:'One of the four core rush chapters · computation and journal entries',q:[
 {w:"Acquisition cost and the capitalize-or-expense decision",ctx:'Core',pts:[
  "Cost principle: capitalize all reasonable and necessary costs to acquire the asset and prepare it for use",
  "Includes: price, sales taxes, legal fees, transportation, installation, testing",
  "Interest on the purchase is expensed; the exception is interest during CONSTRUCTION, which is capitalized",
  "If paid with stock or debt, record at the cash-equivalent (fair value) price",
  "Ordinary repairs and maintenance: expense. Improvements that raise life, efficiency or capacity: capitalize",
  "Capitalizing raises current net income and lowers future income (more depreciation)"]},
 {w:"Depreciation concept and the three methods",ctx:'Core',pts:[
  "Depreciation allocates COST over the useful life (matching); it is NOT a market value measure; land is not depreciated",
  "Four inputs: cost, useful life, residual value, method",
  "Straight-line: (cost − residual) ÷ life; equal each year",
  "Units-of-production: (cost − residual) ÷ total units × units this year",
  "Double-declining-balance: 2 ÷ life × book value at start of year (ignore residual); last year stops at residual value",
  "Entry: Dr Depreciation expense / Cr Accumulated depreciation (contra-asset)",
  "Book value = cost − accumulated depreciation; accelerated methods give higher early expense, lower early income"]},
 {w:"Partial-year depreciation and change in estimate",ctx:'Core',pts:[
  "Partial year: annual depreciation × months owned ÷ 12",
  "Change in estimate (life or residual): prospective; never restate prior years",
  "Remaining depreciable amount = book value − NEW residual value",
  "Divide by REMAINING life (new total life − years already used)",
  "An improvement that extends life is handled the same way"]},
 {w:"Disposal of equipment: the steps and the entry",ctx:'Core',pts:[
  "Step 1: record depreciation up to the disposal date (partial year)",
  "Step 2: Dr Cash (proceeds); Dr Accumulated depreciation; Cr the asset at COST; Cr Gain or Dr Loss",
  "Gain or loss = proceeds − book value (at disposal date)",
  "Proceeds above book value: gain (credit). Below: loss (debit). Equal: nothing",
  "Example: cost 16,000, acc. depr. 12,000, sold at 31 March for 2,500, depreciation 4,000 a year → depreciation 1,000, book 3,000, loss 500"]},
 {w:"Intangible assets and amortization",ctx:'Core',pts:[
  "Intangibles: no physical substance, valuable because of legal rights: patents, copyrights, trademarks, franchises, licences, goodwill",
  "Recorded at cost only if PURCHASED; internally developed ones are expensed (R&D is expensed)",
  "Definite life: amortize straight-line over the shorter of economic or legal life",
  "Indefinite life (and goodwill): no amortization, test for impairment at least yearly",
  "Goodwill = purchase price − fair value of net assets acquired; only recorded when buying a business",
  "Patent: 20 years; copyright: life of creator + 70 years"]},
 {w:"Natural resources and depletion",ctx:'Core',pts:[
  "Natural resources (mines, oil, timber): wasting assets, recorded at cost",
  "Depletion: units-of-production, (cost − residual) ÷ estimated total units × units extracted",
  "Depletion is capitalized into INVENTORY: Dr Inventory / Cr Natural resource",
  "Expense (cost of goods sold) arises only when the extracted resource is sold"]}
]},
{id:'eq',t:"Stockholders' equity (Ch11)",n:11,tier:2,mk:12,why:'Covers issuing stock, treasury stock, dividends and splits',q:[
 {w:"Share terminology: authorized, issued, outstanding, treasury",ctx:'Core',pts:[
  "Authorized: maximum shares the charter allows",
  "Issued: shares sold to the public",
  "Outstanding: issued shares currently held by stockholders",
  "Treasury: issued shares reacquired; issued but NOT outstanding",
  "Treasury shares have no vote and no dividend",
  "Outstanding = issued − treasury",
  "Common stockholders: vote, dividends, residual claim; limited liability"]},
 {w:"Issuing stock: par value and APIC",ctx:'Core',pts:[
  "Par value is a nominal legal amount, unrelated to market value (abolished in Hong Kong)",
  "Entry: Dr Cash (shares × price); Cr Common stock (shares × par); Cr Additional paid-in capital (excess over par)",
  "IPO: first sale to the public; later sales: seasoned offerings",
  "Issuing stock is a financing inflow"]},
 {w:"Treasury stock: repurchase and reissuance",ctx:'Core',pts:[
  "Treasury stock is a CONTRA-EQUITY account, not an asset; recorded at cost",
  "Repurchase: Dr Treasury stock / Cr Cash",
  "Reissue ABOVE cost: Cr Treasury stock at cost; Cr APIC, treasury stock for the excess",
  "Reissue BELOW cost: Dr APIC, treasury stock first; if it runs out, Dr Retained earnings",
  "No gain or loss is ever recorded on treasury stock",
  "Reasons: employee plans without dilution, support the share price"]},
 {w:"Cash dividends: the three dates",ctx:'Core',pts:[
  "Declaration date: Dr Retained earnings / Cr Dividends payable (a liability is created)",
  "Date of record: who gets paid; NO entry",
  "Payment date: Dr Dividends payable / Cr Cash",
  "Dividends reduce retained earnings, not expenses (not on the income statement)",
  "Dividends are paid only on outstanding shares, not treasury shares"]},
 {w:"Stock dividends and stock splits",ctx:'Core · often a MCQ',pts:[
  "Stock dividend: extra shares pro rata; total equity does not change; moves amounts out of retained earnings",
  "Small (under about 20–25%): record at MARKET value: Dr Retained earnings; Cr Common stock (par); Cr APIC (excess)",
  "Large (over about 20–25%): record at PAR value: Dr Retained earnings / Cr Common stock",
  "Stock split: NO journal entry; more shares, lower par value per share, total par value unchanged",
  "Neither a stock dividend nor a split changes total stockholders' equity or the owners' percentage"]},
 {w:"Preferred stock and dividends in arrears",ctx:'Core',pts:[
  "Preferred: priority over common in dividends and liquidation; fixed dividend; usually no vote",
  "Annual entitlement = par × rate × shares",
  "Cumulative: unpaid dividends become dividends in ARREARS and are paid before common gets anything",
  "Noncumulative: dividends not declared are lost",
  "Arrears are disclosed in the notes, NOT a liability until declared",
  "Allocation: preferred gets current + arrears first, common gets the rest"]}
]},
{id:'bonds',t:'Long-term liabilities and bonds (Ch10)',n:10,tier:2,mk:6,why:'Small chapter, quick marks',q:[
 {w:"Why companies issue bonds, and the trade-offs",ctx:'Core',pts:[
  "Advantage: stockholders keep control (bondholders do not vote)",
  "Advantage: interest is tax-deductible",
  "Advantage: leverage: borrow cheap, invest at a higher return",
  "Disadvantage: interest must be paid whether or not there is a profit: bankruptcy risk",
  "Disadvantage: principal due on a fixed date, a future cash drain",
  "Secured debt: assets pledged as collateral; unsecured: no collateral"]},
 {w:"Bond characteristics and issue price",ctx:'Core',pts:[
  "Face (par, maturity) value is repaid at maturity and is the base for interest",
  "Cash interest = face value × coupon rate × time",
  "Issue price = present value of the principal plus the interest payments at the market rate",
  "Market rate = coupon rate: sold at par (price = face value)",
  "Market rate > coupon rate: discount; market rate < coupon rate: premium"]},
 {w:"Bonds issued at par: entries",ctx:'Core',pts:[
  "Issue: Dr Cash / Cr Bonds payable",
  "Each interest date: Dr Interest expense / Cr Cash (face × rate × 1/2 if semiannual)",
  "Maturity: Dr Bonds payable / Cr Cash",
  "Interest expense is shown below operating income (financing, not operations)",
  "Repaying bonds is a financing outflow; interest paid is operating (US GAAP)"]}
]},
{id:'liab',t:'Current liabilities and contingencies (Ch9)',n:9,tier:2,mk:6,why:'Interest on notes and contingent liabilities',q:[
 {w:"Current versus long-term; current portion of debt; deferred revenue",ctx:'Core',pts:[
  "Current liability: due within one year, paid with current assets",
  "Long-term: due after one year",
  "Current portion of long-term debt: the part due within a year is reclassified as current",
  "Operating current liabilities: accounts payable, accrued wages, accrued rent, taxes payable, deferred (unearned) revenue",
  "Deferred revenue: cash received before the revenue is earned, so it is a liability"]},
 {w:"Notes payable and interest accrual",ctx:'Core',pts:[
  "Note payable: written promise with amount, date and annual rate",
  "Interest = principal × annual rate × months ÷ 12",
  "Borrow: Dr Cash / Cr Notes payable",
  "Year-end accrual: Dr Interest expense / Cr Interest payable (even if not yet paid)",
  "Payment: Dr Interest payable (accrued part); Dr Interest expense (new part); Cr Cash",
  "Example: 100,000 at 12% from 1 Nov: 2 months = 2,000 accrued at 31 Dec"]},
 {w:"Contingent liabilities: record, disclose or ignore",ctx:'Often asked as MCQ',pts:[
  "Probable AND estimable: record the liability (and expense)",
  "Probable but not estimable, or reasonably possible: disclose in the notes",
  "Remote: no disclosure",
  "US GAAP: probable means about more than 70% likely; IFRS: more likely than not (over 50%)",
  "So a 60% chance is recorded under IFRS but only disclosed under US GAAP"]}
]},
{id:'ar',t:'Sales revenue and receivables (Ch6)',n:6,tier:3,mk:8,why:'Part of the midterm scope, may return in the cumulative final',q:[
 {w:"Sales revenue, discounts, returns and net sales",ctx:'Core',pts:[
  "Revenue is recognised when the performance obligation is met (goods transferred)",
  "Sales discounts and sales returns and allowances are CONTRA-revenue accounts",
  "Net sales = sales revenue − sales discounts − sales returns and allowances",
  "Credit card discount (fee) is a SELLING expense (SG&A), NOT deducted from net sales",
  "2/10, n/30 from the seller's side: sales discount of 2% if the customer pays within 10 days",
  "Gross profit = net sales − cost of goods sold"]},
 {w:"Allowance method for bad debts",ctx:'Core',pts:[
  "Matching: bad debt expense in the same period as the sales",
  "Adjusting entry: Dr Bad debt expense / Cr Allowance for doubtful accounts",
  "Write-off of a specific account: Dr Allowance / Cr Accounts receivable (no effect on expense or net income)",
  "Recovery: reinstate (Dr AR / Cr Allowance), then record collection (Dr Cash / Cr AR)",
  "Percentage of credit sales: expense = credit sales × % (ignore the allowance balance)",
  "Aging method: allowance must equal the estimate; expense = required balance − existing balance (credit balance reduces it, debit balance adds)",
  "Net receivables = accounts receivable − allowance"]}
]},
{id:'core',t:'Foundations: statements, adjusting entries and closing (Ch1-4)',n:4,tier:4,mk:6,why:'Midterm material, may appear in MCQs',q:[
 {w:"The four financial statements and the accounting equation",ctx:'Core',pts:[
  "Assets = liabilities + stockholders' equity",
  "Income statement: revenues − expenses = net income, for a period",
  "Statement of stockholders' equity: beginning equity + stock issued + net income − dividends",
  "Balance sheet: assets, liabilities and equity at a point in time",
  "Cash flow statement: operating, investing, financing, for a period",
  "Retained earnings: beginning + net income − dividends"]},
 {w:"Adjusting entries: deferrals and accruals",ctx:'Core',pts:[
  "Accrual accounting: revenue when earned, expenses when incurred (matching), not when cash moves",
  "Prepaid expense used up: Dr Expense / Cr Asset",
  "Unearned revenue earned: Dr Unearned revenue / Cr Revenue",
  "Accrued expense: Dr Expense / Cr Liability",
  "Accrued revenue: Dr Receivable / Cr Revenue",
  "Depreciation: Dr Depreciation expense / Cr Accumulated depreciation (contra-asset)"]},
 {w:"Closing entries and the accounting cycle",ctx:'Core',pts:[
  "Closing: revenues, expenses and dividends (temporary accounts) go to retained earnings and start the next year at zero",
  "Close revenues: Dr Revenues / Cr Income summary",
  "Close expenses: Dr Income summary / Cr Expenses",
  "Close income summary: Dr Income summary / Cr Retained earnings (net income)",
  "Close dividends: Dr Retained earnings / Cr Dividends",
  "Permanent accounts (assets, liabilities, equity) are not closed"]},
 {w:"Classified balance sheet and income statement layout",ctx:'Core',pts:[
  "Current assets: cash, receivables, inventory, prepaids, in order of liquidity",
  "Noncurrent: PP&E at cost less accumulated depreciation, intangibles",
  "Net sales − COGS = gross profit; − operating expenses = operating income",
  "Interest is below operating income; income tax expense gives net income",
  "Current ratio = current assets ÷ current liabilities"]}
,

 {w:"Conceptual framework and ethics vocabulary",ctx:'Bonus',b:1,pts:[
  "Relevance and faithful representation are the fundamental qualitative characteristics",
  "Comparability and consistency enhance usefulness",
  "Conservatism: avoid overstating assets and income",
  "Cost principle, going concern, matching principle",
  "Fraud triangle: opportunity, pressure, rationalization"]},
 {w:"GAAP versus IFRS: the course comparisons",ctx:'Bonus',b:1,pts:[
  "LIFO: allowed under US GAAP, not under IFRS",
  "Probable: over 70% (GAAP) versus over 50% (IFRS)",
  "Interest and dividends in the cash flow statement: fixed under US GAAP, a choice under IFRS",
  "Lower of cost or NRV applies to both"]}
]}
];
window.LMLASTM=Object.assign(window.LMLASTM||{},{BUS1103:{unit:'of the estimated exam weight',tiers:{1:'Most likely: a whole problem each',2:'Likely: stockholders’ equity, bonds, liabilities',3:'Possible: receivables and sales',4:'Least likely: Ch1-4 and rare points',5:'Bonus · rare pages, last'},note:'The 2025-26 papers are mostly hidden in the files, so these tiers come from the exam structure (10 MCQ and 6 problems) and the two visible problems: the bank reconciliation (17 marks) and the cash flow statement (21 marks). Weights are my estimate.',gate:'exam problems'}});

window.LMX=Object.assign(window.LMX||{},{BUS1103:[
 {tier:1,ids:['lr-cf','b12-d','b12-e','b12-c','lr-bank','lr-bankje','b6-bank1','b6-bank2','lr-inv','b7-fifo','b7-wac','b7-lcnrv2','b7-e713','lr-ppe','lr-ppe2','b8-q','b8-s','b8-t','b8-j']},
 {tier:2,ids:['lr-se','lr-pref','b11-d','b11-e','b11-f','b11-h','b11-j','b11-n','lr-bond','b10-d','b10-g','b10-h','b9-c','b9-e','b9-d']},
 {tier:3,ids:['lr-ar','b6-e63','b6-p67','b6-c63','b6-c64','b6-terms']},
 {tier:4,ids:['mk1-p2','mk1-p3a','mk1-p3c','mk1-p4a']}
]});
