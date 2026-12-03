/* Review sheet data. FLASH['COURSE:n']={t,f:[formula,note],k:[[keyword,[points],toneIdx?]],ex}. A point "A => B" renders as a tag plus text. */
var FLASH=window.FLASH||{};
FLASH['BUS2105:4']={t:'Elasticity',f:['PED = %ΔQd ÷ %ΔP','Midpoint method: %Δ = change ÷ average. Absolute value. Same result up or down.'],k:[
['PED scale',['0 => perfectly inelastic','below 1 => inelastic','1 => unit elastic','above 1 => elastic','∞ => perfectly elastic'],0],
['Demand is more elastic when',['Close substitutes','Big share of income','More time to adjust','Necessity = inelastic, luxury = elastic'],1],
['Along a straight demand line',['High price => elastic','Midpoint => PED = 1','Low price => inelastic'],2],
['Total revenue test (TR = P × Q)',['P down, TR up => elastic','P down, TR down => inelastic','TR unchanged => unit elastic','TR is maximal where PED = 1'],3],
['Income elasticity',['Above 1 => normal, elastic','0 to 1 => normal, inelastic','Below 0 => inferior good'],0],
['Cross elasticity',['Positive => substitutes (burger, pizza)','Negative => complements'],4],
['Elasticity of supply',['Easy resource substitution => more elastic','More time => more elastic','Momentary supply is perfectly inelastic'],1]
],ex:'Pizza: $20.50 to $19.50, quantity 9 to 11. %ΔQ = 20%, %ΔP = 5%, so PED = 4, elastic.'};
FLASH['BUS2105:1']={t:'What is economics?',f:['Scarcity → choice → incentives','We want more than we can get, so we choose, and choices respond to incentives.'],k:[
['Two big questions',['What, how and for whom are goods produced?','When do choices in self-interest also serve the social interest?'],0],
['Micro vs macro',['Micro => choices of individuals and firms, markets, government influence','Macro => national and global performance: unemployment, inflation, growth'],1],
['Factors of production',['Land => rent','Labor => wages (quality = human capital)','Capital => interest','Entrepreneurship => profit'],2],
['Social interest',['Efficiency => nobody can gain without someone losing','Fair shares => equity'],3],
['Six key ideas',['A choice is a tradeoff','Rational choice compares benefits and costs','Cost = opportunity cost (best alternative given up)','Choices are made at the margin: marginal benefit vs marginal cost','Choices respond to incentives'],4],
['Positive vs normative',['Positive => what is, testable against facts','Normative => what ought to be, an opinion'],5],
['Themes',['Globalization','Information-age monopolies','Climate change','Pandemic and isolation'],0]
],ex:'Trip: forgone job $6,000 + costs $3,000 + $200 + $1,400 = opportunity cost $10,600.'};
FLASH['BUS2105:3']={t:'Demand and supply',f:['Equilibrium: Qd = Qs','Below it a shortage pushes price up, above it a surplus pushes price down.'],k:[
['Demand: law and effects',['Higher price, smaller quantity demanded','Substitution effect => relative price up, buy substitutes','Income effect => price up relative to income, buy less','Demand curve = willingness to pay = marginal benefit'],0],
['6 shifters of demand',['Prices of related goods (substitutes, complements)','Expected future price','Income (normal vs inferior)','Expected future income and credit','Population','Preferences'],1],
['Supply: law',['Higher price, larger quantity supplied','Because marginal cost rises with output','Supply curve = minimum supply price = marginal cost'],2],
['6 shifters of supply',['Prices of factors of production','Prices of related goods produced','Expected future price','Number of suppliers','Technology','State of nature (weather)'],3],
['Movement vs shift',['Own price changes => movement ALONG the curve','Anything else => the curve SHIFTS (change in demand or supply)'],4],
['Equilibrium predictions',['Demand up => price up, quantity up','Demand down => price down, quantity down','Supply up => price down, quantity up','Supply down => price up, quantity down','Both shift => one of P or Q is ambiguous'],5]
],ex:'Energy bars: $1.00 shortage 9m, $2.00 surplus 6m, $1.50 Qd = Qs.'};
FLASH['BUS2105:5']={t:'Efficiency and equity',f:['Efficient when MSB = MSC','Total surplus = consumer surplus + producer surplus, maximal at the efficient quantity.'],k:[
['Allocation methods',['Market price','Command','Majority rule','Contest','First-come first-served','Lottery','Personal characteristics','Force'],0],
['Surplus',['Consumer surplus => marginal benefit minus price','Producer surplus => price minus marginal cost','Demand curve = marginal benefit, supply curve = marginal cost','Market curves = horizontal sum of individual curves'],1],
['Efficient market',['Competitive equilibrium: MSB = MSC','Invisible hand (Adam Smith) sends resources to highest-valued use','Under or overproduction => deadweight loss'],2],
['6 sources of market failure',['Price and quantity regulations','Taxes and subsidies','Externalities','Public goods and common resources','Monopoly','High transactions costs'],3],
['Public goods and commons',['Public good => free-rider problem, underproduction','Common resource => tragedy of the commons, overuse'],4],
['Fairness: two views',['Fair result => utilitarianism (greatest happiness for the greatest number)','Fair rules => symmetry principle, equality of opportunity (Nozick)'],5]
],ex:'Pizza: efficient quantity 10,000 a day; restricting to 5,000 creates a deadweight loss.'};
FLASH['BUS2105:6']={t:'Government actions in markets',f:['Ceiling below or floor above equilibrium binds','Above-equilibrium ceilings and below-equilibrium floors have no effect.'],k:[
['Price ceiling (rent ceiling)',['Below equilibrium => shortage','Search activity rises','Black markets','Housing supplied below efficient quantity','Unfair on both rules and results'],0],
['Price floor (minimum wage)',['Above equilibrium => surplus of labor = unemployment','Employment below efficient quantity','Only those who keep jobs benefit','Unfair on both views'],1],
['Tax incidence',['Tax = wedge between buyer price and seller price','Quantity falls','Burden split between buyers and sellers, not set by law'],2],
['Incidence and elasticity',['More inelastic demand => buyers pay more','More elastic supply => buyers pay more','Perfectly inelastic demand => buyers pay all','Perfectly inelastic supply => sellers pay all'],3],
['Tax principles',['Benefits principle => pay by benefit received','Ability-to-pay principle => pay by capacity'],4],
['Quotas and subsidies',['Production quota => higher price, lower quantity','Subsidy => lower cost, more produced, overproduction'],5],
['Illegal goods',['Penalties on sellers => supply down, price up','Penalties on buyers => demand down, price down','Legalize and tax: a high tax mimics prohibition'],2]
],ex:'Cigarette tax $3 a pack: price $6 to $8 for buyers, quantity falls from 350m packs.'};
FLASH['BUS2105:8']={t:'Utility and demand',f:['MUA/PA = MUB/PB','Spend all income and equalize marginal utility per dollar across goods.'],k:[
['Budget line',['Shows consumption possibilities given income and prices','Points on or inside are affordable','Preferences decide the choice on the line'],0],
['Utility',['Total utility rises with quantity','Marginal utility = change in TU from one more unit','Diminishing marginal utility: MU falls as quantity rises'],1],
['Consumer equilibrium',['All income spent','MU per dollar equal across goods','Spending too much on A: MUA/PA below MUB/PB, so buy less A and more B'],2],
['Predictions',['Price falls => quantity demanded rises (law of demand)','Price of one good falls => demand for the other can shift','Income rises => more of both = normal goods'],3],
['Behavioral economics',['Bounded rationality => rules of thumb','Bounded willpower => regretted choices','Bounded self-interest => fairness, helping others','Endowment effect => value more what you own','Neuroeconomics => brain activity'],4]
],ex:'Lisa: $40, movie $8, soda $4. She picks the affordable mix with the highest total utility.'};
FLASH['BUS2105:9']={t:'Preferences and choices',f:['Best choice: on budget line, highest indifference curve, MRS = relative price','Tangency of the budget line and an indifference curve.'],k:[
['Budget line',['Budget equation: PS·QS + PM·QM = Y','Slope = relative price','Price change => line rotates','Income change => parallel shift','Real income = Y / P'],0],
['Indifference curves',['Combinations the consumer is indifferent between','Higher curve = preferred (preference map)','Curves are downward-sloping and never cross'],1],
['MRS',['Rate of giving up y for one more x, staying on the same curve','Diminishing MRS => curves bowed toward the origin'],2],
['Substitutability',['Ordinary goods => bowed curves','Perfect substitutes => straight lines','Perfect complements => L-shaped'],3],
['Price effect = substitution + income',['Substitution effect => move along the same indifference curve','Income effect => move to a different curve','Normal good: price down, quantity up always','Inferior good: income effect works against substitution'],4]
],ex:'Lisa: $40, movie $8, soda $4. Budget line from (0 movies, 10 soda) to (5 movies, 0 soda).'};
FLASH['BUS2105:11']={t:'Output and costs',f:['TC = TFC + TVC · ATC = AFC + AVC','MC cuts AVC and ATC at their minimum.'],k:[
['Time frames',['Short run => at least one input fixed (plant)','Long run => all inputs variable','Sunk cost => cannot be recovered, ignore it'],0],
['Product curves',['TP, MP and AP of labor','Increasing then diminishing marginal returns','MP above AP => AP rises; MP below AP => AP falls','MP = AP at maximum AP'],1],
['Short-run costs',['TFC, TVC, TC, MC, AFC, AVC, ATC','MC falls then rises (diminishing returns)','AVC and ATC are U-shaped','AFC keeps falling (spreading)'],2],
['Link product and cost',['MC minimum where MP maximum','AVC minimum where AP maximum','More productivity => cost curves shift down','Higher factor prices => cost curves shift up'],3],
['Long run',['LRAC = lowest ATC for each output, plant can change','Economies of scale => LRAC falls','Constant returns => LRAC flat','Diseconomies of scale => LRAC rises','Minimum efficient scale => smallest output with lowest LRAC'],4]
],ex:'Sweaters: 13 a day costs ATC $7.69 with 1 machine, then less with more machines up to the best plant.'};
FLASH['BUS2105:12']={t:'Perfect competition',f:['Profit-maximizing output: MR = MC (price taker: P = MC)','Shut down if P below minimum AVC; long run P = minimum ATC.'],k:[
['Perfect competition',['Many firms, identical product, many buyers','Free entry and exit','Perfect information','Firm is a price taker: demand perfectly elastic, MR = P'],0],
['Output decision',['Economic profit = TR − TC (TC includes normal profit)','Produce where MR = MC','Profit can be positive, zero or a loss'],1],
['Shutdown',['Loss if shut down = TFC','Produce if P ≥ AVC (covers variable costs)','Shutdown point = minimum AVC','Sunk costs ignored, only avoidable costs matter'],2],
['Supply',['Firm supply curve = MC above minimum AVC','Short-run market supply = sum of firm supplies'],3],
['Long-run equilibrium',['Profit => entry => supply up => price falls','Loss => exit => supply down => price rises','Result: P = minimum ATC, zero economic profit'],4],
['Shocks',['Demand falls => price falls, losses, exit, back to zero profit','New technology => costs fall, profit, entry, lower price, bigger quantity'],5],
['Efficiency',['MSB = MSC at equilibrium','Each firm produces at lowest possible average cost','Consumer plus producer surplus maximal'],1]
],ex:'Campus Sweaters: price $25, sells 9 a day, total revenue $225. Shutdown point at P = $17 (min AVC).'};
FLASH['BUS2105:13']={t:'Monopoly',f:['Produce where MR = MC, charge the highest price demand allows','For a single-price monopoly MR < P, so it produces less than competition at a higher price.'],k:[
['What is a monopoly',['No close substitute','Barrier to entry protects the single seller','Natural => economies of scale, one firm cheapest','Ownership => key resource (De Beers)','Legal => franchise, patent'],0],
['MR below price',['To sell more it cuts the price on ALL units','MR positive if demand elastic','MR zero at unit elasticity, negative if inelastic','Monopoly is a price setter, never operates on inelastic part'],1],
['Monopoly vs competition',['Lower quantity, higher price','MSB above MSC => deadweight loss','Rent seeking wastes more resources','Social cost = deadweight loss + resources spent chasing rent'],2],
['Price discrimination',['Needs separable buyers and no resale','Captures consumer surplus => more profit','Perfect discrimination: each unit at max willingness to pay, MR = demand, efficient quantity, no consumer surplus'],3],
['Regulation theories',['Social interest theory => regulate to remove deadweight loss','Capture theory => regulator serves the producer'],4],
['Regulating a natural monopoly',['Marginal cost pricing => efficient but loss, needs subsidy','Average cost pricing => zero profit, second best','Rate of return regulation','Price cap regulation'],5]
],ex:'Single price: sells 2 units at $16, cutting to $14 sells 3. Loses $4 on old units, gains $14 on the new one: MR = $10.'};
FLASH['BUS2105:14']={t:'Monopolistic competition',f:['Long run: P = ATC, zero profit, but P > MC and excess capacity','Product variety is the gain, excess capacity is the cost.'],k:[
['Four features',['Large number of firms','Product differentiation (quality, price, marketing)','Free entry and exit','Competition on price, quality and marketing'],0],
['Short run',['Behaves like a mini monopoly: MR = MC for its own variant','Can make profit, zero, or loss'],1],
['Long run',['Profit => entry => demand for each firm shifts left','Loss => exit','End: zero economic profit, P = ATC'],2],
['Inefficiency',['Excess capacity => output below minimum ATC (efficient scale)','Markup => P above MC','Trade-off with product variety'],3],
['Innovation and advertising',['New products keep profit alive, rivals copy','Selling costs are fixed costs => raise ATC at low output','Advertising can make demand more elastic and cut markup'],4],
['Signaling',['Costly advertising or brand name signals quality','Informed seller sends a message to uninformed buyers'],5]
],ex:'No advertising: 25 units at ATC $60. Advertising raises fixed cost but may lower ATC if output rises enough.'};
FLASH['BUS2105:15']={t:'Oligopoly',f:['Nash equilibrium: best response to the other player','Everyone chooses best for self given the others, even if the outcome is worse for all.'],k:[
['What is oligopoly',['Barriers to entry (natural or legal)','Small number of firms','Interdependence: each firm reacts to the rivals','Temptation to collude: cartel is illegal'],0],
['Game theory',['Rules, strategies, payoffs','Payoff matrix shows every outcome','Dominant strategy => best whatever the other does','Nash equilibrium => each best given the other'],1],
['Prisoners dilemma',['Both confess is the Nash equilibrium (3 years each)','Both deny would be better (1 year each)','Same logic for duopolists: cheat on the cartel'],2],
['Repeated games',['Tit-for-tat => copy last move','Trigger strategy => cooperate until cheated, then Nash forever','Cooperation can last when the game repeats'],3],
['Entry threat',['Contestable market => easy entry disciplines even a few firms','Limit pricing => highest price that keeps entrants out'],4],
['Antitrust',['Resale price maintenance','Tying arrangement','Predatory pricing','Law stops oligopolies behaving like monopolies'],5]
],ex:'Art and Bob: confess/confess 3 and 3 years, deny/deny 1 and 1, one confesses 1 vs 10.'};
