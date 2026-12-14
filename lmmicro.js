/* BUS2105 Microeconomics · Last resort: theory blank pages for the exam (answer 3 of 5 questions, ~33 marks each).
   Weights come from the 4 past finals (20 questions, 666 marks): supply and demand, elasticity, taxes, subsidies, price controls 198;
   perfect competition 132; oligopoly and game theory 113; monopoly 70; "do you agree" statements 66 (utility, externalities, welfare); monopolistic competition 48; cost tables 39.
   Tier 1 = the three types in every paper (supply, demand and government; perfect competition; game theory) + the recipe pages, 2 = monopoly and statements, 3 = costs and monopolistic competition (v197). The numerical side lives in the Exam drills (19 problems from the real papers). */
window.LMLASTM=window.LMLASTM||{};
LMLASTM.BUS2105={tiers:{1:"Lock three questions: supply and demand with government, perfect competition, game theory",2:"Monopoly, then the 'do you agree?' statements (utility, externalities)",3:"Costs and monopolistic competition"},unit:"of the marks on offer",model:1,
 note:"Start with the recipe pages: they are the steps, formulas and sentences to recite for each type. The other pages are the explain and draw parts that sit next to the calculations. Do a drill right after a recipe, so the method and the numbers come together. Tier 1 = the three types that came back in every paper, so you can always answer three questions. At 85 % on tier 1, tier 2 opens, then tier 3."};
LMLAST.BUS2105=[
{id:"rec",t:"Recipes: how I solve each type, step by step",n:0,tier:1,mk:0,why:"The steps, formulas, diagram and sentence that earn the marks, for the types that come back every year",q:[
 {id:"LR:rec:0",w:"Recite: my game plan for the exam (choice, time, layout)",ctx:"Exam · Wed 16 Dec, 09:30-11:30",pts:[
  "The exam lasts 2 hours and has 5 questions of about 33 marks each. I answer any 3. A calculator is allowed. I check on the paper whether it is closed book.",
  "In the 4 past papers three themes came back every time: supply, demand, elasticity and government (tax, subsidy, price control); perfect competition; oligopoly and game theory. If I master these three, I can always answer three full questions.",
  "Next come monopoly (3 of 4 papers) and the 'do you agree?' statements on utility, externalities and welfare (2 of 4). Cost tables and monopolistic competition came in 2 of 4.",
  "I spend about 36 minutes per question, which is about 1 minute per mark. I read all 5 questions first and choose the 3 where I can start at once.",
  "I draw every diagram, label both axes and every curve, and mark the equilibrium. I write the formula first, then the numbers, then the unit ($, units, %).",
  "I show every step. A wrong number with the right method still earns marks.",
  "For 'explain' and 'do you agree?' parts: verdict first, then the reason, then one sentence on the other side.",
  "I keep 5 minutes at the end to check that every part (a), (b), (c) has an answer."]},
 {id:"LR:rec:1",w:"Recite: how I find equilibrium, shortage and surplus (table or equations)",ctx:"Supply and demand · every paper",pts:[
  "From a table: I look for the price where quantity demanded equals quantity supplied. That row gives the equilibrium price and quantity.",
  "From equations: I set Qd = Qs, collect the P terms on one side, solve for P, then put P back in one equation to get Q. I check with the other equation.",
  "From inverse equations (P = a − bQ and P = c + dQ): I set the two prices equal to find Q, then find P.",
  "At a price above equilibrium there is a surplus: surplus = Qs − Qd, both read at that price. The price falls.",
  "At a price below equilibrium there is a shortage: shortage = Qd − Qs. The price rises.",
  "For an event (Mother's Day for roses, a cost rise), I say which curve shifts, in which direction, and what happens to the new price and quantity.",
  "Diagram: demand down, supply up, equilibrium point E with P* and Q* on the axes. For a shift I draw the new curve and the new point."]},
 {id:"LR:rec:2",w:"Recite: how I calculate and read elasticity",ctx:"Elasticity · every paper",pts:[
  "Midpoint method: %ΔQ = (Q2 − Q1) ÷ average of Q1 and Q2. %ΔP = (P2 − P1) ÷ average of P1 and P2. E = |%ΔQ ÷ %ΔP|.",
  "Example (Coca-Cola question): price from 8 to 10, quantity from 18 to 16. %ΔQ = 2 ÷ 17 = 11.8%. %ΔP = 2 ÷ 9 = 22.2%. E = 0.53, so demand is inelastic.",
  "E above 1 is elastic. E below 1 is inelastic. E = 1 is unit elastic.",
  "Total revenue test: TR = P × Q. If demand is elastic, a price rise lowers TR. If it is inelastic, a price rise raises TR. TR is highest at unit elasticity.",
  "Income elasticity: above 1 is a luxury, between 0 and 1 is a normal good (a necessity), below 0 is an inferior good.",
  "Cross-price elasticity: positive means substitutes, negative means complements.",
  "Along a straight demand line, demand is elastic at the top and inelastic at the bottom.",
  "I always end with a sentence: 'E = 0.53 is below 1, so demand is inelastic: a price rise increases total revenue.'"]},
 {id:"LR:rec:3",w:"Recite: how I solve a tax question (price, quantity, incidence, revenue, deadweight loss)",ctx:"Government · 24-25 T2, 25-26 T2",pts:[
  "Step 1: find the equilibrium without the tax: Qd = Qs gives P0 and Q0.",
  "Step 2: a tax on sellers shifts supply up by the tax t. Sellers keep P − t, so I write Qs = c(P − t) − d.",
  "Step 3: set Qd = new Qs. The solution is the price buyers pay, Pb, and the new quantity Q1.",
  "Step 4: the price sellers receive is Ps = Pb − t.",
  "Step 5: tax revenue = t × Q1.",
  "Step 6: buyers pay Pb − P0 of the tax and sellers pay P0 − Ps. The two shares add up to t. The less elastic side pays more.",
  "Step 7: deadweight loss = ½ × t × (Q0 − Q1). It is the trades that no longer happen although buyers value them above their cost.",
  "Example, imported cotton: Qd = 600 − 120P, Qs = 240P − 480, tax 0.75. No tax: P = 3, Q = 240. With tax: buyers pay 3.50, sellers get 2.75, Q = 180. Revenue = 135. Buyers pay 0.50, sellers 0.25. DWL = ½ × 0.75 × 60 = 22.5.",
  "Diagram: D and S, the shifted S, the wedge t between Pb and Ps at Q1, and the small triangle for the deadweight loss between Q1 and Q0."]},
 {id:"LR:rec:4",w:"Recite: how I solve a subsidy question",ctx:"Government · 25-26 T2, T1",pts:[
  "Step 1: find the equilibrium without the subsidy, P0 and Q0.",
  "Step 2: a subsidy s shifts supply down by s. Sellers receive P + s, so I write Qs = c(P + s) − d.",
  "Step 3: set Qd = new Qs. The solution is the price buyers pay and the new quantity Q1. Buyers pay less than before.",
  "Step 4: the price sellers receive = price paid + s.",
  "Step 5: cost to the government = s × Q1.",
  "Step 6: deadweight loss = ½ × s × (Q1 − Q0). With no externality the market was already efficient, so the subsidy causes overproduction: marginal social cost (price sellers receive) is above marginal social benefit (price buyers pay).",
  "Example, imported cotton with a $1 subsidy: buyers pay 2.33, sellers receive 3.33, Q = 320. MSB = 2.33 and MSC = 3.33. DWL = ½ × 1 × (320 − 240) = 40.",
  "A subsidy is justified only if there is a positive externality: then it moves output to where MSB = MSC."]},
 {id:"LR:rec:5",w:"Recite: how I solve a price ceiling, price floor or minimum wage question",ctx:"Government · 24-25 T2, 25-26 T2",pts:[
  "Step 1: find the free-market price and quantity. Then compare the control with it.",
  "Step 2: a ceiling only matters if it is below equilibrium. A floor only matters if it is above equilibrium. Otherwise it has no effect.",
  "Step 3: with a binding ceiling, quantity traded = quantity supplied at the ceiling (the short side). Shortage = Qd − Qs at the ceiling.",
  "Step 4: with a binding floor, quantity traded = quantity demanded at the floor. Surplus = Qs − Qd. For the labour market the surplus is unemployment.",
  "Step 5: deadweight loss = ½ × (Q0 − Q traded) × the gap between the demand price and the supply price at Q traded.",
  "Example, minimum wage $6, hours demanded 1,000, supplied 2,000, free wage $5 at 1,500 hours: employment = 1,000 hours, unemployment = 1,000 hours. At 1,000 hours demand price = 6 and supply price = 4. DWL = ½ × (1,500 − 1,000) × (6 − 4) = 500.",
  "Who gains and loses: employed workers gain (higher wage). Firms and the unemployed lose. Total surplus falls.",
  "A ceiling causes shortages, queues, black markets and lower quality."]},
 {id:"LR:rec:6",w:"Recite: how I calculate consumer, producer and total surplus",ctx:"Government · 25-26 T1, T2",pts:[
  "Consumer surplus (CS) = what buyers are willing to pay minus what they pay. It is the area below demand and above the price.",
  "Producer surplus (PS) = the price sellers get minus their cost. It is the area above supply and below the price.",
  "With straight lines each surplus is a triangle: ½ × base × height.",
  "CS = ½ × (choke price − P) × Q. The choke price is the price where quantity demanded is zero.",
  "PS = ½ × (P − the lowest price on the supply curve) × Q.",
  "Total surplus = CS + PS. It is highest at the competitive equilibrium.",
  "After a tax, a floor, a ceiling or a quota, I recompute each triangle at the new price and quantity. The fall in total surplus is the deadweight loss.",
  "Example, Coca-Cola: demand Q = 26 − P, supply Q = P − 2, equilibrium P = 14, Q = 12. CS = ½ × (26 − 14) × 12 = 72. PS = ½ × (14 − 2) × 12 = 72.",
  "A transfer between buyers, sellers or the government is not a loss. Only the trades that disappear are lost."]},
 {id:"LR:rec:7",w:"Recite: how I solve a perfect competition cost table (MC, AVC, shutdown, profit)",ctx:"Perfect competition · 24-25 T2, 25-26 T1, T2",pts:[
  "Step 1: marginal cost of each unit = the change in total cost = the change in variable cost. Example: VC 0, 11, 20, 32, 48, 70 gives MC 11, 9, 12, 16, 22.",
  "Step 2: AVC = VC ÷ Q. ATC = (FC + VC) ÷ Q. Example, fixed cost 16: AVC at 1 to 5 pizzas = 11, 10, 10.67, 12, 14.",
  "Step 3: the shutdown price = the minimum of AVC (MC cuts AVC at its minimum). Example: $10, at 2 pizzas.",
  "Step 4: at the market price P, the firm produces the quantity where P = MC (in a table, the last unit with MC at or below P). It is a price taker, so MR = P.",
  "Step 5: if P is below minimum AVC, it shuts down: output 0 and profit = −fixed cost. Example: at $9 the loss is 16.",
  "Step 6: profit = P × Q − (FC + VC). If P is above AVC but below ATC, it keeps producing in the short run because the loss is smaller than the fixed cost.",
  "Step 7: in the long run, firms leave if P is below minimum ATC and enter if P is above it. Long-run economic profit is zero and P = minimum ATC.",
  "Diagram: horizontal price line, MC rising and cutting AVC and ATC at their minimums, a rectangle for profit or loss."]},
 {id:"LR:rec:8",w:"Recite: how I solve a payoff matrix (dominant strategy, Nash equilibrium)",ctx:"Game theory · every paper",pts:[
  "First I read the matrix: in each cell the first number is the payoff of the row player and the second is the payoff of the column player. I check the note under the matrix.",
  "Step 1: for each choice of the column player, I underline the best payoff of the row player.",
  "Step 2: for each choice of the row player, I underline the best payoff of the column player.",
  "Step 3: a cell with both numbers underlined is a Nash equilibrium: neither player gains by changing alone.",
  "Step 4: a dominant strategy is the best choice whatever the rival does. A player has one if the same row (or column) is underlined against every rival choice.",
  "Step 5: I compare the Nash cell with the cooperative cell. If both players are better off in another cell that is not stable, it is a prisoners' dilemma.",
  "Example, Trick and Treat: comply 10 each, cheater 15 and complier −5, both cheat 0. Cheat is dominant for both, so the Nash outcome is 0 each, although both would earn 10 by complying.",
  "If the question changes a payoff (a fine, a grant), I redo every best response before answering.",
  "Repeated game: cooperation can hold if cheating is punished later (tit-for-tat or a trigger strategy), the game has no known last round and the future matters."]},
 {id:"LR:rec:9",w:"Recite: how I solve a monopoly question (table or straight-line demand)",ctx:"Monopoly · 3 of 4 papers",pts:[
  "From a table: TR = P × Q for each row. MR between two rows = change in TR ÷ change in Q. MC = change in TC ÷ change in Q.",
  "From a straight line P = a − bQ: MR = a − 2bQ. Same intercept, twice the slope.",
  "Step 1: the monopolist chooses the output where MR = MC.",
  "Step 2: the price comes from the demand curve at that output, not from MR.",
  "Step 3: profit = (P − ATC) × Q, or TR − TC.",
  "Step 4: the competitive benchmark is P = MC. Competitive output Qc is found by setting the demand price equal to MC.",
  "Step 5: deadweight loss = ½ × (P − MC) × (Qc − Qm). At the monopoly output P is above MC, so some trades that are worth more than their cost do not happen.",
  "Example: P = 60 − Q, MC = 10. MR = 60 − 2Q = 10 gives Q = 25, price 35, profit 625. Competition: Q = 50. DWL = ½ × 25 × 25 = 312.5.",
  "Price discrimination needs market power, buyers that can be separated, and no resale. A perfect discriminator produces where P = MC and there is no deadweight loss."]},
 {id:"LR:rec:10",w:"Recite: how I solve a cost table (AFC, AVC, ATC, MC)",ctx:"Costs · 25-26 T1, 2 of 4 papers",pts:[
  "TC = TFC + TVC. TFC does not change with output.",
  "AFC = TFC ÷ Q. AVC = TVC ÷ Q. ATC = TC ÷ Q = AFC + AVC. MC = change in TC ÷ change in Q.",
  "MC cuts AVC and ATC at their minimum points. When MC is below an average, the average falls. When MC is above, it rises.",
  "AFC always falls as Q rises. AVC and ATC are U-shaped.",
  "I fill the table column by column, and check that MC is above AVC to the right of the minimum.",
  "Sunk costs are ignored in decisions. Economic profit counts implicit costs too, accounting profit does not."]},
 {id:"LR:rec:11",w:"Recite: how I answer a 'Do you agree?' statement",ctx:"Statements · 24-25 T1, 25-26 T1",pts:[
  "Marks are given only with the reason, so the verdict alone earns nothing.",
  "Line 1: verdict. 'I agree', 'I disagree' or 'I partly agree'. Never leave it open.",
  "Line 2: the definition or rule I use. Examples: MU per dollar must be equal across goods; revenue is highest at unit elasticity; MRS is a rate of substitution along one indifference curve.",
  "Line 3: the reason, with a number or a short diagram if it helps.",
  "Line 4: the other side or the exception. Example: intervention can correct a market failure but may create a deadweight loss elsewhere.",
  "I watch for extreme words in the statement ('must', 'essential', 'exact', 'zero'). They are often the reason to disagree.",
  "Examples I know: a tax on elastic goods gives a big deadweight loss, so tax inelastic goods. Income elasticity between 0 and 1 is a normal good, not an inferior one. A subsidy does not remove a positive externality, it moves output to where MSB = MSC."]}]},
{id:"pc",t:"Perfect competition: profit, shutdown, long run",n:12,tier:1,mk:132,why:"4 of 4 papers · profit-maximising output, shutdown rule, long-run equilibrium",q:[
 {w:"The four conditions and why the firm is a price taker",ctx:"Core",pts:[
  "Many buyers and sellers, each too small to move the price",
  "Identical (homogeneous) product",
  "Free entry and exit",
  "Perfect information",
  "So the firm faces a horizontal demand curve: P = MR = AR",
  "It can sell any quantity at the market price, and nothing above it"]},
 {w:"Profit maximisation, profit and loss in the short run",ctx:"Asked every paper",pts:[
  "Produce the quantity where MR = MC (and MC is rising)",
  "For a price taker MR = P, so P = MC",
  "Profit = (P − ATC) × Q. P above ATC: profit. P below ATC: loss",
  "TR = P × Q and TC = ATC × Q, so profit = TR − TC",
  "Diagram: horizontal price line, MC cutting ATC at its minimum, rectangle for profit or loss",
  "A loss does not mean shut down: look at AVC"]},
 {w:"The shutdown rule and the firm's supply curve",ctx:"Asked every paper",pts:[
  "Shut down in the short run if P is below the minimum of AVC (TR below TVC)",
  "Fixed costs are sunk: they are paid whether it produces or not, so ignore them",
  "If P is above AVC but below ATC: keep producing, the loss is smaller than the fixed cost",
  "The short-run supply curve is the MC curve above minimum AVC",
  "Market supply is the horizontal sum of the firms' supply curves",
  "Exit in the long run if P is below ATC"]},
 {w:"Long-run equilibrium and what moves it",ctx:"Asked every paper",pts:[
  "Profit attracts entry: market supply shifts right, the price falls until profit is zero",
  "Loss causes exit: supply shifts left, the price rises until profit is zero",
  "Long-run equilibrium: P = MC = minimum ATC, zero economic profit",
  "Zero economic profit still covers all opportunity costs, including the owner's",
  "A rise in demand: price and profit rise first, then entry brings the price back to minimum ATC at a larger quantity",
  "Efficiency: produces at minimum cost (productive efficiency) and P = MC (allocative efficiency)"]},
 {w:"Compare the short run and the long run, and a constant-cost industry",ctx:"Core",pts:[
  "Short run: number of firms fixed, profit or loss possible",
  "Long run: free entry and exit, zero profit",
  "Constant-cost industry: long-run supply is horizontal at minimum ATC",
  "Demand rise: first the price jumps, then returns to the old price with more firms",
  "Demand fall: the reverse, with exit"]}]},

{id:"sd",t:"Supply and demand, market equilibrium and surplus",n:3,tier:1,mk:80,why:"4 of 4 papers · equilibrium, shifts, shortage and surplus, consumer and producer surplus",q:[
 {w:"Demand and supply: what shifts the curve and what moves along it",ctx:"Core",pts:[
  "A change in the good's own price moves along the curve",
  "Demand shifters: income (normal and inferior goods), prices of substitutes and complements, tastes, expectations, number of buyers",
  "Supply shifters: input prices, technology, number of sellers, expectations, taxes and subsidies",
  "Substitutes: a price rise of one raises demand for the other. Complements: the opposite",
  "Inferior good: demand falls when income rises",
  "Always say which curve shifts, in which direction, and the new price and quantity"]},
 {w:"Equilibrium, shortage and surplus",ctx:"Asked every paper",pts:[
  "Equilibrium: quantity demanded = quantity supplied, there is no pressure on the price",
  "Price above equilibrium: surplus (supply exceeds demand), the price falls",
  "Price below equilibrium: shortage (demand exceeds supply), the price rises",
  "Size of a shortage or surplus = QS − QD at the given price (read from the table or equations)",
  "If sellers withhold output, supply shifts left and the price rises",
  "An event that raises demand (Mother's Day for roses) shifts demand right: price and quantity both rise"]},
 {w:"Consumer surplus, producer surplus and total surplus",ctx:"Asked 25-26 T1, T2",pts:[
  "Consumer surplus: willingness to pay minus the price paid, the area under demand above the price",
  "Producer surplus: price minus cost, the area above supply below the price",
  "Total surplus = CS + PS, and it is maximised at the competitive equilibrium",
  "With linear curves each surplus is a triangle: ½ × base × height",
  "A price above or below equilibrium, a tax, or a quota reduces total surplus: deadweight loss",
  "Deadweight loss triangle = ½ × change in quantity × size of the wedge"]},
 {w:"Reading a table or equations to find equilibrium",ctx:"Method",pts:[
  "Table: find the row where QD = QS",
  "Equations: set QD = QS and solve for P, then substitute to get Q",
  "Inverse form (P = a − bQ): set the two prices equal to find Q",
  "With a tax or subsidy: shift the right curve by the amount, or use buyer price = seller price + tax",
  "Always check by substituting back into both equations"]}]},

{id:"el",t:"Elasticity",n:4,tier:1,mk:50,why:"4 of 4 papers · price, income and cross elasticity, total revenue",q:[
 {w:"Price elasticity of demand: formula and reading",ctx:"Asked every paper",pts:[
  "E = % change in quantity ÷ % change in price (use absolute value)",
  "Midpoint method: change ÷ average of the two values, for both quantity and price",
  "E above 1: elastic. E below 1: inelastic. E = 1: unit elastic",
  "Perfectly inelastic: vertical demand. Perfectly elastic: horizontal demand",
  "Determinants: close substitutes, necessity or luxury, share of budget, time horizon, how narrowly the market is defined",
  "Along a straight-line demand curve elasticity falls as you move down it"]},
 {w:"Elasticity and total revenue",ctx:"Asked every paper",pts:[
  "TR = P × Q",
  "Elastic demand: a price rise lowers total revenue (quantity falls by a larger percentage)",
  "Inelastic demand: a price rise raises total revenue",
  "Unit elastic: total revenue is at its maximum, revenue does not change",
  "A seller facing elastic demand should cut the price, one facing inelastic demand should raise it",
  "MR = 0 at unit elasticity: where a monopolist stops raising output"]},
 {w:"Income and cross-price elasticity",ctx:"Asked 25-26 T1",pts:[
  "Income elasticity = % change in quantity ÷ % change in income",
  "Above 1: normal luxury. Between 0 and 1: normal necessity. Below 0: inferior good",
  "Cross-price elasticity = % change in quantity of A ÷ % change in price of B",
  "Positive: substitutes. Negative: complements",
  "Elasticity of supply: same formula with quantity supplied, larger with more time and spare capacity"]}]},

{id:"gov",t:"Government: taxes, subsidies, price controls",n:6,tier:1,mk:68,why:"4 of 4 papers · tax incidence and deadweight loss, subsidies, minimum wage and price ceilings",q:[
 {w:"The effect of a tax: who pays and what is lost",ctx:"Asked 24-25 T2, 25-26 T2",pts:[
  "A tax on sellers shifts supply up (left) by the tax; a tax on buyers shifts demand down. The result is the same",
  "Quantity falls, the buyers' price rises, the sellers' net price falls: the burden is shared",
  "Buyers pay price paid − old equilibrium price. Sellers bear old price − price received",
  "The more inelastic side bears more of the tax",
  "Tax revenue = tax per unit × new quantity",
  "Deadweight loss = ½ × tax × fall in quantity: trades that no longer happen",
  "Whoever is legally charged does not change the split"]},
 {w:"The effect of a subsidy",ctx:"Asked 25-26 T2, T1",pts:[
  "A subsidy shifts supply right (or demand up) by the subsidy per unit",
  "Quantity rises, buyers pay less, sellers receive more than before",
  "Buyers pay price paid; sellers receive price paid + subsidy",
  "Cost to the government = subsidy per unit × new quantity",
  "Deadweight loss: units where the cost exceeds the value to buyers; ½ × subsidy × extra quantity",
  "Justified only when there is a positive externality"]},
 {w:"Price ceilings and price floors",ctx:"Asked 24-25 T2, 25-26 T2",pts:[
  "Price ceiling below equilibrium binds: shortage, queues, black markets, lower quality",
  "Price floor above equilibrium binds: surplus (unsold output or unemployment)",
  "Minimum wage above the equilibrium wage: hours supplied exceed hours demanded, so unemployment",
  "Employed workers gain (higher wage), the unemployed and firms lose",
  "Quantity traded is the smaller side: the short side of the market (employment = quantity demanded)",
  "Deadweight loss: lost trades between the new quantity and the old equilibrium",
  "A control set at or beyond the equilibrium in the right direction has no effect"]},
 {w:"Free trade, tariffs and quotas in a simple market",ctx:"Core",pts:[
  "World price below the domestic price: the country imports, consumers gain more than producers lose",
  "A tariff raises the domestic price: producers gain, consumers lose, the government gets revenue",
  "Deadweight loss of a tariff: two triangles (over-production and under-consumption)",
  "A quota has the same price effect but the licence holders, not the government, get the revenue"]}]},

{id:"gt",t:"Oligopoly and game theory",n:15,tier:1,mk:113,why:"4 of 4 papers · payoff matrix, dominant strategy, Nash equilibrium, cartel, repeated games",q:[
 {w:"Oligopoly: characteristics and why it is different",ctx:"Asked every paper",pts:[
  "Few firms, each large enough to affect the price",
  "Interdependence: each firm's best choice depends on its rivals' choices, so strategy matters",
  "Barriers to entry: scale economies, control of a key resource, legal protection, brand",
  "Products can be identical or differentiated",
  "Outcome lies between competition and monopoly: higher price and lower quantity than competition",
  "Firms gain from cooperating (acting as a monopoly) but each is tempted to cheat"]},
 {w:"Reading a payoff matrix: dominant strategy and Nash equilibrium",ctx:"Asked every paper · method",pts:[
  "Dominant strategy: the best choice whatever the rival does. Check by comparing payoffs row by row, then column by column",
  "Nash equilibrium: no player can gain by changing alone, each is playing a best response",
  "Method: underline each player's best payoff for every choice of the rival; the cell with both underlined is the Nash equilibrium",
  "A game can have no dominant strategy and still have a Nash equilibrium",
  "Compare with the cooperative outcome: both firms are better off, yet it is not stable",
  "If a grant or a fine changes a payoff, redo each best response before concluding"]},
 {w:"The prisoners' dilemma, cartels and why they collapse",ctx:"Asked every paper",pts:[
  "Both firms would earn more by colluding (cartel: act like one monopolist, restrict output)",
  "But each gains by cheating: producing more while the rival keeps the agreement",
  "Cheating is the dominant strategy, so the Nash outcome is worse for both",
  "Cartels are illegal in most countries (competition law) and agreements cannot be enforced in court",
  "More firms, differentiated products and fluctuating demand make a cartel harder to hold",
  "Examples: OPEC, price-fixing, airline fares"]},
 {w:"Repeated games, credible threats and cooperation",ctx:"Asked 24-25 T2, 25-26 T1",pts:[
  "In a repeated game firms can punish cheating in later rounds",
  "Tit-for-tat: cooperate first, then copy the rival's last move",
  "Trigger strategy: cooperate until the rival cheats, then never cooperate again",
  "Cooperation holds when the future matters (a low discount rate) and cheating is detected quickly",
  "A known last round makes cooperation unravel by backward induction",
  "Strategic moves: commitment, first-mover advantage, entry deterrence (limit pricing)"]},
 {w:"Cournot, Bertrand and measures of competition (if asked)",ctx:"Bonus",b:1,pts:[
  "Cournot: firms choose quantities; the result lies between monopoly and perfect competition",
  "Bertrand with identical products and equal costs: price falls to marginal cost",
  "Concentration measures: the four-firm ratio and the Herfindahl index (sum of squared market shares)",
  "Kinked demand curve: rivals match price cuts but not rises, so prices are sticky"]}]},

{id:"mo",t:"Monopoly: MR, deadweight loss, price discrimination",n:13,tier:2,mk:70,why:"3 of 4 papers · profit-maximising price, deadweight loss, regulation",q:[
 {w:"Monopoly: sources, MR and the profit-maximising rule",ctx:"Asked 3 of 4",pts:[
  "Sources: control of a key resource, government licence or patent, natural monopoly, network effects",
  "The monopolist faces the downward-sloping market demand",
  "MR is below price: to sell more, it must cut the price on all units",
  "With linear demand P = a − bQ, MR = a − 2bQ: same intercept, twice the slope",
  "Produce where MR = MC; then read the price off the demand curve at that quantity",
  "Profit = (P − ATC) × Q. No supply curve exists for a monopolist"]},
 {w:"Monopoly against competition: deadweight loss",ctx:"Asked 3 of 4",pts:[
  "Monopoly output is lower and the price is higher than under competition",
  "At the monopoly output P > MC: some units that buyers value above cost are not produced",
  "The deadweight loss is the triangle between demand and MC, from the monopoly Q to the competitive Q",
  "Part of the consumer surplus becomes monopoly profit (a transfer, not a loss)",
  "Competitive benchmark: P = MC",
  "Not productively efficient either if it does not produce at minimum ATC"]},
 {w:"Price discrimination and government responses",ctx:"Core",pts:[
  "Price discrimination: charging different buyers different prices for the same good",
  "Needs market power, separable groups with different elasticities, and no resale",
  "Perfect price discrimination: each buyer pays their willingness to pay, no deadweight loss, all surplus goes to the seller",
  "Examples: student discounts, airline fares, coupons",
  "Regulation: marginal cost pricing (needs a subsidy for a natural monopoly), average cost pricing (zero profit)",
  "Other policies: competition law and breaking up firms, public ownership, or doing nothing"]}]},

{id:"co",t:"Costs of production",n:11,tier:3,mk:39,why:"2 of 4 papers · cost tables and curves",q:[
 {w:"Cost definitions and formulas",ctx:"Asked 2 of 4",pts:[
  "TC = TFC + TVC",
  "AFC = TFC ÷ Q, AVC = TVC ÷ Q, ATC = TC ÷ Q = AFC + AVC",
  "MC = change in TC ÷ change in Q",
  "Explicit costs are payments; implicit costs are the opportunity cost of owned resources",
  "Economic profit = revenue − explicit − implicit costs; accounting profit ignores implicit costs",
  "Sunk costs are ignored in decisions"]},
 {w:"How MC, AVC and ATC relate",ctx:"Asked 2 of 4",pts:[
  "MC cuts AVC and ATC at their minimum points",
  "MC below the average: the average falls. MC above: the average rises",
  "AFC always falls as output rises",
  "AVC and ATC are U-shaped because of diminishing marginal product",
  "Long run: economies of scale (LRAC falling), constant returns, diseconomies of scale"]}]},

{id:"mc",t:"Monopolistic competition",n:14,tier:3,mk:48,why:"2 of 4 papers · many sellers, differentiated product, zero profit in the long run",q:[
 {w:"Features and equilibrium",ctx:"Asked 2 of 4",pts:[
  "Many sellers, differentiated products, free entry and exit",
  "Each firm has some market power: a downward-sloping demand curve",
  "Short run: like a monopoly, produce where MR = MC, profit or loss possible",
  "Long run: entry shifts each firm's demand left until P = ATC and profit is zero",
  "The tangency of demand and ATC is left of minimum ATC: excess capacity",
  "P is above MC: a small deadweight loss, offset by variety",
  "Advertising and branding: the effect on competition is debated"]},
 {w:"Comparison: perfect competition, monopoly, monopolistic competition",ctx:"Core",pts:[
  "Perfect competition: P = MC = minimum ATC, zero profit, no market power",
  "Monopolistic competition: P > MC, P = ATC, zero profit long run, excess capacity, variety",
  "Monopoly: P > MC, profit can last, barriers to entry",
  "The more differentiated the product, the steeper the firm's demand curve"]}]},

{id:"ut",t:"Consumer choice and utility",n:6,tier:2,mk:33,why:"2 of 4 papers · inside 'do you agree' statements: marginal utility, MU per dollar, budget",q:[
 {w:"Marginal utility and the consumer's optimum",ctx:"Asked in statements",pts:[
  "Total utility rises with consumption, marginal utility falls (diminishing marginal utility)",
  "The consumer maximises utility when MU per dollar is equal across goods: MUx/Px = MUy/Py",
  "If MUx/Px is greater than MUy/Py, buy more x and less y",
  "Budget constraint: spending on x and y equals income",
  "A price fall increases the quantity demanded: substitution effect and income effect",
  "Indifference curves: higher is better, they do not cross, they slope down and are convex",
  "The optimum is where the budget line is tangent: MRS = Px/Py"]}]},

{id:"ex",t:"Externalities and public goods",n:5,tier:2,mk:33,why:"2 of 4 papers · inside 'do you agree' statements: externalities, welfare",q:[
 {w:"Externalities and how to correct them",ctx:"Asked in statements",pts:[
  "Externality: a cost or benefit that falls on a third party",
  "Negative externality: social cost above private cost, the market produces too much",
  "Positive externality: social benefit above private benefit, the market produces too little",
  "Correct with a Pigouvian tax (negative) or a subsidy (positive), or with regulation or tradable permits",
  "Coase: private bargaining can solve it if transaction costs are low and property rights are clear",
  "The efficient quantity is where marginal social benefit equals marginal social cost"]},
 {w:"Public goods and common resources",ctx:"Core",pts:[
  "Public good: non-excludable and non-rival, so there is free riding and the market under-supplies it",
  "Common resource: non-excludable but rival, so it is overused (the tragedy of the commons)",
  "Club good: excludable and non-rival. Private good: excludable and rival",
  "Solutions: government provision, property rights, regulation, user fees"]}]}
];
