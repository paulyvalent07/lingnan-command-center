/* ================= BUS2105 · Microeconomics · exam problems rebuilt from the 4 real past papers (24-25 T1, T2 and 25-26 T1, T2) =================
   Every problem keeps the numbers of the real question. Parts the paper asks you to draw or explain become a choice, so the whole question is graded.
   "Exam-style" problems use new numbers on a type that came back in the papers. Ids start with me-. */
{
 const K=(id,title,stem,parts,expl,min)=>({id,t:'calc',min:min||parts.length,sec:'Exam problems',title,stem:Array.isArray(stem)?stem:[stem],parts,expl});
 const C=(id,title,stem,cols,items,min)=>({id,t:'cls',min:min||4,sec:'Exam problems',title,stem:[].concat(stem),cols:cols.map(([h,opts])=>({h,opts})),items:items.map(([t,a,why])=>({t,a:Array.isArray(a)?a:[a],why}))});
 const T=rows=>({rows});
 const Q=(l,n,x,o)=>Object.assign({l,n,x},o||{});
 const O=(l,key,opts,x)=>({l,key,opts,x});
 BUILD['BUS2105:me']=[
 /* ---------- Perfect competition ---------- */
 K('me-pc1','24-25 T2 Q1 · Atlantic Pizza: shutdown point and profit (33 marks)',[
  'Atlantic Pizza is a price taker with a fixed cost of $16 per hour. Variable cost is in the table.',
  T([['Output (pizzas per hour)','0','1','2','3','4','5'],['Variable cost ($ per hour)','0','11','20','32','48','70']])],[
  Q('(a) Marginal cost of the 1st pizza ($)',11,'MC = change in total cost = change in variable cost: 11 − 0.',{pre:'$'}),
  Q('(a) Marginal cost of the 2nd pizza ($)',9,'20 − 11.',{pre:'$'}),
  Q('(a) Marginal cost of the 3rd pizza ($)',12,'32 − 20.',{pre:'$'}),
  Q('(a) Marginal cost of the 4th pizza ($)',16,'48 − 32.',{pre:'$'}),
  Q('(a) Marginal cost of the 5th pizza ($)',22,'70 − 48.',{pre:'$'}),
  Q('(a) Average variable cost at 1 pizza ($)',11,'AVC = VC ÷ Q = 11 ÷ 1.',{pre:'$'}),
  Q('(a) Average variable cost at 2 pizzas ($)',10,'20 ÷ 2.',{pre:'$'}),
  Q('(a) Average variable cost at 3 pizzas ($)',10.67,'32 ÷ 3 = 10.67.',{pre:'$'}),
  Q('(a) Average variable cost at 4 pizzas ($)',12,'48 ÷ 4.',{pre:'$'}),
  Q('(a) Average variable cost at 5 pizzas ($)',14,'70 ÷ 5.',{pre:'$'}),
  Q('(b) Shutdown price = minimum AVC ($)',10,'AVC is lowest at 2 pizzas ($10). MC crosses AVC at its minimum. Below $10 the firm cannot cover variable cost.',{pre:'$'}),
  Q('(b) Output at the shutdown point (pizzas)',2,'The minimum of AVC is at 2 pizzas.'),
  Q('(c) Profit-maximising output if the price is $9 (pizzas)',0,'P = 9 is below the minimum AVC of 10: every pizza loses money on variable cost, so the firm shuts down. (MR = MC would suggest 2 pizzas, but producing them costs more than staying closed.)'),
  O('(c) Why','Price is below minimum AVC, so it shuts down',['Price is below minimum AVC, so it shuts down','Price exceeds MC at 3 pizzas, so it produces 3','Price is above ATC, so it expands'],'Rule: produce where MR = MC only if P is at least minimum AVC. Otherwise shut down.'),
  Q('(d) Profit at $9 ($, enter the loss as a negative)',-16,'It produces nothing, so it loses its fixed cost: −16. Producing 2 pizzas would lose 18 (revenue 18, cost 16 + 20 = 36), which is worse.',{signed:true,pre:'$'}),
  Q('(e) Long-run economic profit ($)',0,'Free entry and exit push economic profit to zero.',{pre:'$'}),
  O('(e) Long-run price equals','Minimum ATC',['Minimum ATC','Minimum AVC','Marginal cost at 1 unit'],'Entry or exit continues until P = minimum ATC.')
 ],'Shutdown rule: P < minimum AVC → produce nothing and lose only fixed cost. Between minimum AVC and ATC: keep producing where MR = MC to limit the loss. Long run: zero profit, P = minimum ATC.',33),

 K('me-pc2','25-26 T1 Q2 · Table salt: MR = MC, shutdown price, long run (33 marks)',[
  'A firm sells table salt in a perfectly competitive market at $5 per kilogram. TC = 100 + 2Q + 0.1Q² and MC = 2 + 0.2Q (Q in kg).'],[
  Q('(a) Profit-maximising output (kg)',15,'P = MR = MC: 5 = 2 + 0.2Q → 0.2Q = 3 → Q = 15.'),
  Q('(b) Total revenue at that output ($)',75,'TR = 5 × 15.',{pre:'$'}),
  Q('(b) Total cost at that output ($)',152.5,'TC = 100 + 2(15) + 0.1(225) = 100 + 30 + 22.5.',{pre:'$'}),
  Q('(b) Economic profit ($, loss as a negative)',-77.5,'75 − 152.5 = −77.5, a loss.',{signed:true,pre:'$'}),
  Q('(c) Minimum of AVC = shutdown price ($)',2,'AVC = (2Q + 0.1Q²) ÷ Q = 2 + 0.1Q. It is lowest (2) as Q approaches 0, so the shutdown price is $2.',{pre:'$'}),
  Q('(c) AVC at the chosen output ($)',3.5,'AVC = 2 + 0.1 × 15 = 3.5.',{pre:'$'}),
  O('(c) Short-run decision','Keep producing: price covers AVC, the loss is smaller than fixed cost',['Keep producing: price covers AVC, the loss is smaller than fixed cost','Shut down: there is a loss','Expand: price exceeds MC'],'P = 5 > AVC = 3.5, so each unit contributes 1.5 to fixed cost. Loss 77.5 < fixed cost 100.'),
  Q('(e) ATC is lowest at Q = (kg, 1 decimal)',31.6,'ATC = 100/Q + 2 + 0.1Q. The minimum is where 100/Q = 0.1Q, so Q² = 1,000 and Q = 31.6.',{tol:0.1}),
  Q('(e) Long-run price = minimum ATC ($, 2 decimals)',8.32,'ATC = 3.16 + 2 + 3.16 = 8.32.',{pre:'$',tol:0.02}),
  O('(e) Process','Losses lead to exit, supply falls and price rises until profit is zero',['Losses lead to exit, supply falls and price rises until profit is zero','Losses lead to entry and price falls','Nothing changes in the long run'],'Exit shifts market supply left; price rises to minimum ATC; the remaining firms earn zero economic profit.')
 ],'Always in this order: MR = MC for output; TR − TC for profit; compare P with AVC for shutdown; long run P = minimum ATC.',33),

 K('me-pc3','24-25 T1 Q3 · LU Pins: profit and the long run (33 marks)',[
  'The hairpin industry is perfectly competitive. The price is $2.00 a packet. LU Pins produces 1,000 packets a day where MC = MR. Average cost at that output is $1.50 per packet.'],[
  Q('(a) Marginal cost of the 1,000th packet ($)',2,'MC = MR = P = 2 at the profit-maximising output.',{pre:'$'}),
  Q('(b) Profit per packet ($)',0.5,'P − ATC = 2.00 − 1.50.',{pre:'$'}),
  Q('(b) Economic profit per day ($)',500,'0.50 × 1,000.',{pre:'$'}),
  O('(c) Is the firm in long-run equilibrium?','No: economic profit attracts new firms',['No: economic profit attracts new firms','Yes: it maximises profit','Yes: price equals MC'],'In long-run equilibrium P = minimum ATC and profit is zero.'),
  O('(d) Demand rises from the long-run equilibrium: number of firms','Rises',['Rises','Falls','Unchanged'],'Price rises, profit appears, new firms enter.'),
  O('(d) Long-run price (constant-cost industry)','Returns to the original level',['Returns to the original level','Stays permanently higher','Falls below the original level'],'Entry shifts supply right until price is back at minimum ATC.'),
  O('(d) Long-run profit per firm','Zero',['Zero','Positive','Negative'],'Entry stops only when economic profit is back to zero.')
 ],'Demand increase in the long run: short run price and profit rise; entry follows; long run price back to minimum ATC, more firms, zero profit.',33),

 K('me-pc4','25-26 T2 Q1 · Profit, shutdown and the long run (33 marks)',[
  'Perfect competition, short run and long run.'],[
  O('(a) Economic profit is','Total revenue minus all costs, including the opportunity cost of the owner’s resources (normal profit)',['Total revenue minus all costs, including the opportunity cost of the owner’s resources (normal profit)','Total revenue minus explicit costs only','Total revenue minus fixed costs'],'Accounting profit counts only explicit costs. Economic profit also subtracts implicit costs.'),
  O('(b) Why a firm with a loss may keep operating in the short run','Revenue covers variable cost and part of fixed cost, so the loss is smaller than by closing',['Revenue covers variable cost and part of fixed cost, so the loss is smaller than by closing','Fixed costs are avoidable','It is always profitable to produce'],'Fixed costs are sunk. If P is at least average variable cost, producing loses less than shutting down.'),
  O('(b) The shutdown point is where','Price equals minimum AVC',['Price equals minimum AVC','Price equals minimum ATC','MC equals AFC'],'Below it the firm should stop.'),
  O('(c) Loss-minimising diagram: price is','Between minimum AVC and ATC at the MR = MC output; loss = (ATC − P) × Q',['Between minimum AVC and ATC at the MR = MC output; loss = (ATC − P) × Q','Above ATC; profit rectangle','Below minimum AVC; no production'],'Draw MC, ATC, AVC; the price line cuts MC above AVC but below ATC; the loss rectangle is between ATC and price.'),
  O('(d) Long run with economic profits','Entry, supply rises, price falls until profit is zero',['Entry, supply rises, price falls until profit is zero','Exit, supply falls, price rises','No change'],'Profit signals entry.'),
  O('(d) Final long-run price','Equals minimum ATC and equals MC',['Equals minimum ATC and equals MC','Exceeds minimum ATC','Is below minimum AVC'],'Zero profit and each firm at the lowest cost.'),
  O('(d) Efficiency in the long run','Productive and allocative efficiency (P = MC = minimum ATC)',['Productive and allocative efficiency (P = MC = minimum ATC)','Productive efficiency only','Neither'],'MSB = MSC and lowest average cost.')
 ],'Write the rule, then draw it: MC, ATC, AVC, price line, MR = MC quantity, the profit or loss rectangle.',33),

 /* ---------- Demand, supply, elasticity, taxes, subsidies, price controls ---------- */
 K('me-sd1','24-25 T1 Q1 · Can openers: elasticity, normal or inferior, equilibrium, subsidy (33 marks)',[
  'Newcastle Company: demand for can openers.',
  T([['Price ($)','10','12','14','16','18','20'],['Quantity demanded (per month)','600','550','500','450','400','350']]),
  'After incomes rise, demand becomes:',
  T([['Price ($)','10','12','14','16','18','20'],['Quantity demanded','500','450','400','350','300','250'],['Quantity supplied','300','350','400','450','500','550']])],[
  O('(a) Law of demand: as price rises','quantity demanded falls, other things equal',['quantity demanded falls, other things equal','quantity demanded rises','demand shifts left'],'A movement along the demand curve.'),
  Q('(b) Price rises from $10 to $12: % change in quantity (%)',-8.7,'Midpoint: (550 − 600) ÷ 575 = −8.7%.',{u:'%',signed:true,tol:0.1}),
  Q('(b) % change in price from $10 to $12 (%)',18.2,'2 ÷ 11 = 18.2%.',{u:'%',tol:0.1}),
  Q('(b) Elasticity at the average price of $11',0.48,'8.7 ÷ 18.2 = 0.48.',{tol:0.01}),
  Q('(b) Elasticity at the average price of $19 (price 18 to 20, quantity 400 to 350)',1.27,'%ΔQ = 50 ÷ 375 = 13.3%; %ΔP = 2 ÷ 19 = 10.5%; 13.3 ÷ 10.5 = 1.27.',{tol:0.02}),
  O('(b) Demand at $11 is','Inelastic: a price rise raises revenue',['Inelastic: a price rise raises revenue','Elastic: a price rise raises revenue','Unit elastic'],'Elasticity below 1: raising price increases total revenue.'),
  O('(b) Demand at $19 is','Elastic: a price rise cuts revenue',['Elastic: a price rise cuts revenue','Inelastic: a price rise cuts revenue','Unit elastic'],'Elasticity above 1: raising price reduces total revenue.'),
  O('(c) When income rises, demand falls, so the can opener is','An inferior good',['An inferior good','A normal good','A luxury good'],'Inferior goods: demand falls as income rises (income elasticity negative).'),
  Q('(d) Equilibrium price ($)',14,'Using the new demand, quantity demanded = quantity supplied = 400 at $14.',{pre:'$'}),
  Q('(d) Equilibrium quantity (units per month)',400,'At $14.'),
  O('(e) A subsidy to the industry','Shifts supply right: price falls, quantity rises, and without an external benefit it overproduces (deadweight loss)',['Shifts supply right: price falls, quantity rises, and without an external benefit it overproduces (deadweight loss)','Shifts demand right and is efficient','Shifts supply left and cuts output'],'Marginal social cost exceeds marginal social benefit on the extra units: inefficient unless there is a positive externality.')
 ],'Midpoint formula: change ÷ average, for price and quantity. Elasticity below 1 inelastic, above 1 elastic. Subsidy: supply shifts down/right.',33),

 K('me-sd2','24-25 T2 Q4 (d, e, f) · Airline tickets: elasticity by traveller type',[
  'Demand for tickets (per week).',
  T([['Price ($)','0','100','200','300','400','500'],['Business travellers','1,800','1,600','1,400','1,200','1,000','800'],['Leisure travellers','1,600','1,200','800','400','0','0']])],[
  Q('Business: % change in quantity, price $200 to $300 (%)',-15.4,'(1,200 − 1,400) ÷ 1,300 = −15.4%.',{u:'%',signed:true,tol:0.1}),
  Q('% change in price, $200 to $300 (%)',40,'100 ÷ 250 = 40%.',{u:'%'}),
  Q('Business travellers: elasticity',0.38,'15.4 ÷ 40 = 0.38: inelastic.',{tol:0.01}),
  Q('Leisure: % change in quantity, $200 to $300 (%)',-66.7,'(400 − 800) ÷ 600 = −66.7%.',{u:'%',signed:true,tol:0.1}),
  Q('Leisure travellers: elasticity',1.67,'66.7 ÷ 40 = 1.67: elastic.',{tol:0.02}),
  O('Why leisure demand is more elastic','Leisure travellers have more substitutes and can postpone or choose another destination',['Leisure travellers have more substitutes and can postpone or choose another destination','Leisure travellers have higher income','Business travellers have more time to plan'],'Business trips are urgent, fixed in time and often paid by the firm: fewer substitutes, less sensitive.'),
  Q('Business: price where elasticity = 1 ($)',450,'Demand is linear: Q = 1,800 − 2P. Elasticity is 1 at the midpoint of the demand curve: P = 900 ÷ 2 = 450 (Q = 900).',{pre:'$'}),
  Q('Leisure: price where elasticity = 1 ($)',200,'Q = 1,600 − 4P. Midpoint: P = 400 ÷ 2 = 200 (Q = 800).',{pre:'$'})
 ],'On a straight-line demand curve, elasticity falls from infinite at the top to 0 at the bottom, equal to 1 at the midpoint. Total revenue is maximum there.',20),

 K('me-sd3','24-25 T2 Q5 · Roses: shortage, surplus, equilibrium, shifts (33 marks)',[
  T([['Price ($ per rose)','6.00','7.00','8.00','9.00'],['Quantity demanded (per week)','150','100','70','50'],['Quantity supplied','60','100','130','150']])],[
  Q('(a) At $6: size of the shortage (roses)',90,'150 demanded − 60 supplied. Shortage → price rises.'),
  O('(a) Price will','Rise',['Rise','Fall','Stay'],'Unsatisfied buyers bid the price up.'),
  Q('(b) At $9: size of the surplus (roses)',100,'150 supplied − 50 demanded. Surplus → price falls.'),
  O('(b) Price will','Fall',['Rise','Fall','Stay'],'Unsold stock pushes the price down.'),
  Q('(c) Equilibrium price ($)',7,'Quantity demanded = quantity supplied = 100.',{pre:'$'}),
  Q('(c) Equilibrium quantity (roses)',100,'At $7.'),
  Q('(d) Sellers withhold 60 roses: price this weekend ($)',8,'Supply is 60 lower at each price: 0, 40, 70, 90. Demand = supply at $8 (70).',{pre:'$'}),
  Q('(e) Mother’s Day: price ($)',9,'Demand + 160: 310, 260, 230, 210. Supply = normal + 60 held back: 120, 160, 190, 210. They are equal at $9.',{pre:'$'})
 ],'Method: add or subtract the shift at every price, then find where the two quantities match.',33),

 K('me-sd4','25-26 T1 Q5 · Coca-Cola: surplus, elasticities, subsidy (33 marks)',[
  T([['Price ($ per bottle)','20','18','16','14','12','10','8'],['Demand (bottles per week)','6','8','10','12','14','16','18'],['Supply (bottles per week)','18','16','14','12','10','8','6']])],[
  Q('(a) Equilibrium price ($)',14,'Qd = Qs = 12.',{pre:'$'}),
  Q('(a) Equilibrium quantity (bottles)',12,'At $14.'),
  Q('(b) Consumer surplus ($)',72,'Demand: Q = 26 − P, so the choke price is 26. CS = ½ × (26 − 14) × 12 = 72.',{pre:'$'}),
  Q('(b) Producer surplus ($)',72,'Supply: Q = P − 2, so the lowest supply price is 2. PS = ½ × (14 − 2) × 12 = 72.',{pre:'$'}),
  Q('(c) Elasticity at the average price of $9 (price 8 to 10)',0.53,'%ΔQ = 2 ÷ 17 = 11.8%; %ΔP = 2 ÷ 9 = 22.2%; 0.53: inelastic.',{tol:0.02}),
  Q('(c) Elasticity at the average price of $19 (price 18 to 20)',2.71,'%ΔQ = 2 ÷ 7 = 28.6%; %ΔP = 2 ÷ 19 = 10.5%; 2.71: elastic.',{tol:0.03}),
  O('(d) A subsidy to producers shifts','Supply right (down): lower price, higher quantity, demand unchanged',['Supply right (down): lower price, higher quantity, demand unchanged','Demand right','Supply left'],'The subsidy lowers producers’ cost; the supply curve shifts down by the subsidy.'),
  Q('(d) With a $4 subsidy: new equilibrium price paid by buyers ($, exam-style extension)',12,'Supply becomes Q = P + 2; demand Q = 26 − P → P = 12, Q = 14. Sellers receive 16.',{pre:'$'}),
  O('(e) Income elasticity 0.67 means','A normal good and a necessity (demand rises less than income)',['A normal good and a necessity (demand rises less than income)','An inferior good','A luxury good'],'Between 0 and 1: normal necessity. Above 1: luxury. Below 0: inferior.'),
  O('(f) Cross elasticity +1.23 means','Substitutes: Coca-Cola demand rises strongly when 7-UP’s price rises',['Substitutes: Coca-Cola demand rises strongly when 7-UP’s price rises','Complements','Unrelated goods'],'Positive cross elasticity: substitutes. Negative: complements.')
 ],'CS = ½ × (choke price − P) × Q. PS = ½ × (P − lowest supply price) × Q. Subsidy: supply curve shifts down by the subsidy.',33),

 K('me-sd5','25-26 T2 Q5 · Imported cotton: tax, incidence, subsidy, efficiency (33 marks)',[
  T([['Price ($ per kg)','1','2','3','4','5'],['Quantity demanded (kg per day)','480','360','240','120','0'],['Quantity supplied (kg per day)','0','0','240','480','720']]),
  'Demand: Q = 600 − 120P. Supply: Q = 240P − 480 (zero below $2).'],[
  Q('(a-i) No tax: price ($)',3,'Qd = Qs = 240.',{pre:'$'}),
  Q('(a-i) No tax: quantity (kg)',240,'At $3.'),
  Q('(a-ii) With a 75-cent tax: price paid by consumers ($)',3.5,'Supply shifts up by 0.75: Q = 240(P − 2.75). 600 − 120P = 240P − 660 → P = 3.50.',{pre:'$'}),
  Q('(a-ii) Price received by sellers ($)',2.75,'3.50 − 0.75.',{pre:'$'}),
  Q('(a-ii) Quantity sold (kg)',180,'600 − 120 × 3.5 = 180.'),
  Q('(a-iii) Tax revenue ($)',135,'0.75 × 180.',{pre:'$'}),
  Q('(a-iii) Paid by buyers per kg ($)',0.5,'3.50 − 3.00.',{pre:'$'}),
  Q('(a-iii) Paid by sellers per kg ($)',0.25,'3.00 − 2.75.',{pre:'$'}),
  Q('(a-iv) Efficient quantity (kg)',240,'With no external cost or benefit, the market equilibrium is efficient.'),
  Q('(a-v) Deadweight loss with the tax ($)',22.5,'½ × 0.75 × (240 − 180) = 22.5. The tax makes output inefficiently low (MSB > MSC).',{pre:'$'}),
  Q('(b-i) With a $1 subsidy: price paid by consumers ($, 2 decimals)',2.33,'Supply: Q = 240(P + 1 − 2). 600 − 120P = 240P − 240 → P = 2.33.',{pre:'$',tol:0.01}),
  Q('(b-i) Price received by sellers ($, 2 decimals)',3.33,'2.33 + 1.',{pre:'$',tol:0.01}),
  Q('(b-i) Quantity sold (kg)',320,'600 − 120 × 2.33 = 320.'),
  Q('(b-ii) Marginal social benefit at that quantity ($, 2 decimals)',2.33,'Buyers’ marginal benefit = the price they pay.',{pre:'$',tol:0.01}),
  Q('(b-ii) Marginal social cost ($, 2 decimals)',3.33,'Marginal cost = the price sellers receive (subsidy included).',{pre:'$',tol:0.01}),
  O('(b-ii) Is the subsidised level efficient?','No: MSC exceeds MSB, so there is overproduction',['No: MSC exceeds MSB, so there is overproduction','Yes','No: underproduction'],'Deadweight loss = ½ × 1 × (320 − 240) = 40.')
 ],'Tax: shift supply up by the tax; buyers pay more, sellers receive less; DWL = ½ × tax × lost quantity. Subsidy: shift supply down; overproduction.',33),

 K('me-sd6','25-26 T2 Q4 · Minimum wage: a price floor in the labour market (33 marks)',[
  'Market for teenage labour.',
  T([['Wage ($ per hour)','4','5','6','7','8'],['Hours demanded (per month)','2,000','1,500','1,000','500','0'],['Hours supplied (per month)','1,000','1,500','2,000','2,500','3,000']])],[
  O('(a) Supply of labour is inelastic and demand is elastic: a tax on salary is paid mostly by','Workers (the inelastic side)',['Workers (the inelastic side)','Employers','Equally'],'The less elastic side bears more of the burden.'),
  O('(b) An effective minimum wage','Raises the surplus of workers who keep jobs, lowers firms’ surplus, and creates a deadweight loss',['Raises the surplus of workers who keep jobs, lowers firms’ surplus, and creates a deadweight loss','Raises both surpluses','Lowers workers’ surplus'],'Transfer from firms to employed workers, minus a loss from the jobs that disappear.'),
  Q('(c) Hours worked at a $6 minimum wage',1000,'Employment is the lower of demand and supply: 1,000.'),
  Q('(c) Hours of unemployed teenage labour',1000,'Supply 2,000 − demand 1,000.'),
  Q('Free-market wage ($)',5,'Demand = supply = 1,500 hours.',{pre:'$'}),
  O('(d) A minimum wage is a','Price floor: wages below it are illegal',['Price floor: wages below it are illegal','Price ceiling: wages above it are illegal','Quota'],'Illegal region: wages below the minimum.'),
  O('(e) How it creates unemployment','Above-equilibrium wage: firms cut hours demanded while more workers supply hours',['Above-equilibrium wage: firms cut hours demanded while more workers supply hours','Demand for labour rises','Supply of labour falls'],'Quantity supplied exceeds quantity demanded: unemployment.'),
  Q('Deadweight loss ($ per month)',500,'½ × (1,500 − 1,000) × (6 − 4): demand price at 1,000 hours is $6, supply price is $4.',{pre:'$'})
 ],'Price floor above equilibrium: surplus = unemployment; employed workers gain, firms and the unemployed lose; deadweight loss.',30),

 /* ---------- Oligopoly and game theory ---------- */
 K('me-gt1','24-25 T2 Q2 · Trick and Treat: dominant strategy, one-shot and repeated game (33 marks)',[
  'Two mobile operators. Without any agreement each makes zero profit. If they secretly share the market and both comply, each makes HK$10 million. A cheater makes HK$15 million while the complier loses HK$5 million. If both cheat, profit returns to zero. They cannot police each other.'],[
  Q('(a) Payoff to each if both comply (HK$ million)',10,'Cooperate/cooperate.'),
  Q('(a) Payoff to the cheater if the other complies (HK$ million)',15,'Temptation payoff.'),
  Q('(a) Payoff to the complier if the other cheats (HK$ million, loss as a negative)',-5,'The sucker’s payoff.',{signed:true}),
  O('(b) If Treat complies, Trick’s best reply is','Cheat (15 > 10)',['Cheat (15 > 10)','Comply (10 > 0)','Either'],'15 beats 10.'),
  O('(b) If Treat cheats, Trick’s best reply is','Cheat (0 > −5)',['Cheat (0 > −5)','Comply','Either'],'0 beats −5.'),
  O('(b) Dominant strategy for each firm','Cheat',['Cheat','Comply','None'],'Cheat is the best reply whatever the other does.'),
  Q('(c) Outcome if played once: profit of each (HK$ million)',0,'Both cheat: the Nash equilibrium, although both would earn 10 by complying: a prisoners’ dilemma.'),
  O('(d) If the game is repeated','Cooperation can be sustained, e.g. by tit-for-tat or a trigger strategy punishing cheating',['Cooperation can be sustained, e.g. by tit-for-tat or a trigger strategy punishing cheating','Cheating is even more attractive','Nothing changes'],'The threat of future punishment outweighs the one-time gain from cheating (more so with many repetitions and low discounting).')
 ],'Payoff matrix: lay out the 4 cells, find each best reply, circle them. Both circled = Nash equilibrium.',33),

 K('me-gt2','25-26 T1 Q3 · GPTChat and SeekDeep: high or low investment (33 marks)',[
  'Annual profit in $ billion (GPTChat, SeekDeep). High/High = (40, 40). GPTChat High / SeekDeep Low = (60, 20). GPTChat Low / SeekDeep High = (20, 60). Low/Low = (45, 45).',
  T([['','SeekDeep: High','SeekDeep: Low'],['GPTChat: High','40 , 40','60 , 20'],['GPTChat: Low','20 , 60','45 , 45']])],[
  O('(a) If SeekDeep chooses High, GPTChat’s best reply is','High (40 > 20)',['High (40 > 20)','Low (20 > 40)','Either'],'Compare the GPTChat payoffs in the High column.'),
  O('(a) If SeekDeep chooses Low, GPTChat’s best reply is','High (60 > 45)',['High (60 > 45)','Low (45 > 60)','Either'],'Compare the GPTChat payoffs in the Low column.'),
  O('(a) Dominant strategy for each firm','High',['High','Low','None'],'High is the best reply to both choices for both firms.'),
  O('(b) Nash equilibrium','Both High',['Both High','Both Low','High/Low'],'Each firm’s best reply to the other: neither wants to switch.'),
  Q('(b) Payoff to each in the Nash equilibrium ($ billion)',40,'(40, 40).'),
  O('(c) A binding cartel would choose','Both Low',['Both Low','Both High','High/Low'],'It maximises the joint profit (90 vs 80).'),
  Q('(c) Payoff to each under the cartel ($ billion)',45,'(45, 45): better than 40, but each is tempted to cheat if the cartel is not enforceable.'),
  O('(d) A grant makes High/High (50, 50): Nash equilibrium','Still both High, now also the best joint outcome',['Still both High, now also the best joint outcome','Both Low','No equilibrium'],'High stays dominant (50 > 20 and 60 > 45) and 50 > 45, so the dilemma disappears.'),
  O('(e) If the game is repeated indefinitely','Collusion can be sustained by a trigger strategy: cooperate until a rival cheats, then punish for ever',['Collusion can be sustained by a trigger strategy: cooperate until a rival cheats, then punish for ever','Both always choose High','The game ends after one period'],'The gain from cheating once (60 vs 45) is smaller than the value of cooperation lost afterwards.')
 ],'Read each cell as (row player, column player). Best replies first; dominant strategy if the same reply works for both choices.',33),

 C('me-gt3','24-25 T1 Q5 · Oligopoly: name the concept',[
  'Match each statement to the concept.'],
  [['Concept',['Oligopoly characteristic','Cartel','Natural oligopoly','Interdependence','Collusion is hard to sustain','Kinked pricing']]],[
  ['A few firms, barriers to entry, products identical or differentiated.','Oligopoly characteristic','Few sellers, entry barriers, interdependence.'],
  ['A group of firms agreeing to restrict output and raise price like a monopoly.','Cartel','Illegal in most countries and unstable: each member is tempted to cheat.'],
  ['Economies of scale mean only a few firms can be efficient (e.g. airlines, mobile networks).','Natural oligopoly','Barriers arise from scale economies, with two or a few firms the lowest-cost structure.'],
  ['Each firm’s best choice depends on what rivals do, so firms cannot ignore each other.','Interdependence','The answer to: “firms are so large they do not need to consider each other’s actions”: false.'],
  ['Cheating is profitable, rivals cannot be policed and the law forbids enforcing the deal.','Collusion is hard to sustain','Also: many firms, falling demand, differences in costs.'],
  ['Firms match a price cut but not a price rise.','Kinked pricing','Rivals follow price cuts and ignore rises, so each firm’s demand curve has a kink.']],6),

 /* ---------- Monopoly ---------- */
 K('me-mo1','24-25 T1 Q4 · South Africa Gold Mines: single-price monopoly (33 marks)',[
  'Demand schedule and total cost (per day).',
  T([['Price ($ per ounce)','100','200','300','400','500','600'],['Quantity demanded (ounces)','100','80','60','40','20','0'],['Total cost ($)','16,000','13,200','10,800','8,800','7,200','6,000']]),
  'Total cost is for the output shown in the same column (6,000 at zero ounces). Work with output rising in steps of 20 ounces.'],[
  Q('(a) Marginal revenue, output 0 → 20 ounces ($ per ounce)',500,'TR rises from 0 to 10,000: 10,000 ÷ 20.',{pre:'$'}),
  Q('(a) Marginal revenue, 20 → 40 ($)',300,'TR 10,000 → 16,000: 6,000 ÷ 20.',{pre:'$'}),
  Q('(a) Marginal revenue, 40 → 60 ($)',100,'TR 16,000 → 18,000: 2,000 ÷ 20.',{pre:'$'}),
  Q('(a) Marginal revenue, 60 → 80 ($)',-100,'TR 18,000 → 16,000.',{pre:'$',signed:true}),
  Q('(c) Marginal cost, 0 → 20 ($)',60,'(7,200 − 6,000) ÷ 20.',{pre:'$'}),
  Q('(c) Marginal cost, 20 → 40 ($)',80,'(8,800 − 7,200) ÷ 20.',{pre:'$'}),
  Q('(c) Marginal cost, 40 → 60 ($)',100,'(10,800 − 8,800) ÷ 20.',{pre:'$'}),
  Q('(c) Average total cost at 40 ounces ($)',220,'8,800 ÷ 40.',{pre:'$'}),
  Q('(c) Average total cost at 60 ounces ($)',180,'10,800 ÷ 60.',{pre:'$'}),
  Q('(e) Profit-maximising output (ounces)',60,'MR = MC at 60 (both 100 between 40 and 60).'),
  Q('(e) Price ($)',300,'Read the price on the demand curve at 60 ounces.',{pre:'$'}),
  Q('(e) Economic profit ($ per day)',7200,'TR 18,000 − TC 10,800.',{pre:'$'}),
  O('(f) Efficient?','No: price exceeds marginal cost, output is below the competitive level, deadweight loss',['No: price exceeds marginal cost, output is below the competitive level, deadweight loss','Yes: it earns a profit','Yes: MR = MC'],'At 60 ounces P = 300 > MC = 100. Resources are underused: MSB > MSC.')
 ],'MR between two points = change in TR ÷ change in Q. Monopolist: MR = MC for output; price from demand; profit = (P − ATC) × Q.',33),

 K('me-mo2','Exam-style · Monopoly with a straight-line demand curve and price discrimination',[
  'Demand: P = 60 − Q. Marginal cost is constant at $10. No fixed cost.'],[
  Q('Marginal revenue at Q = 20 ($): MR = 60 − 2Q',20,'The MR curve has twice the slope of demand.',{pre:'$'}),
  Q('Monopoly output (single price)',25,'MR = MC: 60 − 2Q = 10 → Q = 25.'),
  Q('Monopoly price ($)',35,'P = 60 − 25.',{pre:'$'}),
  Q('Monopoly profit ($)',625,'(35 − 10) × 25.',{pre:'$'}),
  Q('Competitive output (P = MC)',50,'60 − Q = 10.'),
  Q('Deadweight loss ($)',312.5,'½ × (35 − 10) × (50 − 25).',{pre:'$'}),
  Q('Output where MR = 0 (unit elasticity)',30,'60 − 2Q = 0. Beyond 30 demand is inelastic and MR is negative: a monopolist never operates there.'),
  O('A perfectly discriminating monopolist would','Produce 50 (where P = MC), capture all consumer surplus and create no deadweight loss',['Produce 50 (where P = MC), capture all consumer surplus and create no deadweight loss','Produce 25 and charge 35','Produce 30'],'Each unit is sold at the buyer’s maximum price.'),
  O('Three conditions for price discrimination','Market power, ability to separate buyers by willingness to pay, and no resale',['Market power, ability to separate buyers by willingness to pay, and no resale','Perfect competition and identical buyers','A price ceiling'],'Without a way to stop resale the low-price buyers would resell.')
 ],'The same steps every time: MR line, MR = MC, price from demand, profit, DWL triangle.',20),

 /* ---------- Costs ---------- */
 K('me-co1','25-26 T1 Q1 · Bakery: AFC, AVC, ATC and MC (33 marks)',[
  'Total cost of whole wheat bread.',
  T([['Loaves (Q)','0','1','2','3','4','5','6','7','8'],['Total cost ($)','30','50','65','75','80','90','105','125','150']])],[
  Q('(a) AFC at Q = 4 ($)',7.5,'TFC = 30 (cost at zero output). 30 ÷ 4.',{pre:'$'}),
  Q('(a) AFC at Q = 8 ($, 2 decimals)',3.75,'30 ÷ 8.',{pre:'$'}),
  Q('(b) AVC at Q = 4 ($)',12.5,'(80 − 30) ÷ 4.',{pre:'$'}),
  Q('(b) AVC at Q = 8 ($)',15,'(150 − 30) ÷ 8.',{pre:'$'}),
  Q('(c) ATC at Q = 5 ($)',18,'90 ÷ 5.',{pre:'$'}),
  Q('(c) ATC at Q = 6 ($, 2 decimals)',17.5,'105 ÷ 6.',{pre:'$'}),
  Q('(c) ATC at Q = 7 ($, 2 decimals)',17.86,'125 ÷ 7.',{pre:'$',tol:0.02}),
  Q('(c) ATC at Q = 8 ($, 2 decimals)',18.75,'150 ÷ 8.',{pre:'$'}),
  Q('(d) MC of the 6th loaf ($)',15,'105 − 90.',{pre:'$'}),
  Q('(d) MC of the 7th loaf ($)',20,'125 − 105.',{pre:'$'}),
  Q('(d) MC of the 8th loaf ($)',25,'150 − 125.',{pre:'$'}),
  Q('(d) Output where ATC is lowest (loaves)',6,'ATC falls to 17.5 at 6, then rises.'),
  O('(d) Relationship from 5 to 8 loaves','MC below ATC pulls it down to the minimum at 6; above ATC pulls it up; MC cuts ATC at its minimum',['MC below ATC pulls it down to the minimum at 6; above ATC pulls it up; MC cuts ATC at its minimum','MC and ATC are unrelated','ATC always falls'],'Marginal pulls the average.'),
  O('(e) Between Q = 6 and 8, ATC rises from 17.5 to 18.75','Diseconomies of scale (shown by rising average cost)',['Diseconomies of scale (shown by rising average cost)','Economies of scale','Constant returns'],'Economies of scale: the long-run average cost falls as output rises. Here the average cost rises (in the short run with a fixed plant this is also diminishing returns).')
 ],'Always compute TFC first (cost at Q = 0). AVC = (TC − TFC) ÷ Q. MC = change in TC. MC crosses ATC at its minimum.',33),

 /* ---------- Do you agree? ---------- */
 C('me-ag1','24-25 T1 Q2 · Do you agree? Four statements (33 marks)',[
  'Marks are given only with the rationale. Pick the verdict and the reason.'],
  [['Verdict',['Agree','Disagree']],['Reason',['Deadweight loss is smallest when demand (and supply) is inelastic: tax inelastic goods','Revenue is maximised at unit elasticity (1), not zero','Equal marginal utility per dollar across goods, with the whole budget spent','Income elasticity between 0 and 1 means a normal good (a necessity)','Output falls less when buyers cannot switch away']]],[
  ['“Tax must be imposed on products with elastic demand to minimise the deadweight loss.”',['Disagree','Deadweight loss is smallest when demand (and supply) is inelastic: tax inelastic goods'],'Elastic demand: quantity falls a lot, so a big deadweight loss. A tax on inelastic goods changes behaviour least.'],
  ['“Total revenue is maximised when the price elasticity of demand is zero.”',['Disagree','Revenue is maximised at unit elasticity (1), not zero'],'Above 1: lower the price to raise revenue. Below 1: raise it. Maximum at 1.'],
  ['“Consumer equilibrium is when marginal utility per dollar is equal for all goods.”',['Agree','Equal marginal utility per dollar across goods, with the whole budget spent'],'MU₁/P₁ = MU₂/P₂ and the budget is exhausted.'],
  ['“When income elasticity is between 0 and 1, the product is an inferior good.”',['Disagree','Income elasticity between 0 and 1 means a normal good (a necessity)'],'Inferior goods have negative income elasticity.']],6),

 C('me-ag2','25-26 T1 Q4 · Do you agree? Welfare, MRS, utility, externalities (33 marks)',[
  'Marks are given only with the rationale. Pick the verdict and the reason.'],
  [['Verdict',['Agree','Disagree']],['Reason',['Intervention can correct a market failure or improve equity, but may create a deadweight loss elsewhere','MRS is the amount of one good the consumer gives up for one more unit of another, keeping utility constant','Marginal utility per dollar is equal, not total utility','A subsidy encourages the activity with a positive externality to reach the efficient quantity']]],[
  ['“Government intervention in Hong Kong’s housing market can increase the welfare of society.”',['Agree','Intervention can correct a market failure or improve equity, but may create a deadweight loss elsewhere'],'It can: for example subsidised housing for equity or a vacancy tax for efficiency, though rent control causes shortages. Give both sides.'],
  ['“The MRS at a point on an indifference curve is the exact amount of utility the consumer will trade for one more unit of a good.”',['Disagree','MRS is the amount of one good the consumer gives up for one more unit of another, keeping utility constant'],'MRS is a rate of substitution between goods along the same indifference curve: utility stays constant.'],
  ['“At consumer equilibrium the consumer gets the same total utility from the last dollar spent on each good.”',['Disagree','Marginal utility per dollar is equal, not total utility'],'The equality is of marginal utility per dollar.'],
  ['“Subsidising public transport is essential to rescind positive externalities and improve social welfare.”',['Disagree','A subsidy encourages the activity with a positive externality to reach the efficient quantity'],'The subsidy does not rescind the externality: it internalises it by raising quantity to where MSB = MSC. “Essential” is also too strong.']],6),

 /* ---------- Monopolistic competition ---------- */
 C('me-mcp1','25-26 T2 Q2 · Perfect or monopolistic competition?',[
  'Match each feature.'],
  [['Structure',['Perfect competition','Monopolistic competition','Both']]],[
  ['Many firms.','Both','Free entry, many sellers.'],
  ['Products are identical.','Perfect competition','Product differentiation (quality, brand, location, packaging, service) is the mark of monopolistic competition.'],
  ['The firm faces a downward-sloping demand curve.','Monopolistic competition','Differentiation gives some market power.'],
  ['Long-run economic profit is zero.','Both','Entry removes profit in both.'],
  ['The firm produces at the minimum of ATC in the long run.','Perfect competition','In monopolistic competition ATC is above the minimum: excess capacity.'],
  ['Price exceeds marginal cost in the long run.','Monopolistic competition','P = ATC > MC.'],
  ['Spends heavily on advertising and branding.','Monopolistic competition','Non-price competition.'],
  ['Consumers get more variety.','Monopolistic competition','Why consumers may still prefer it despite the inefficiency.']],6)
 ];
}
