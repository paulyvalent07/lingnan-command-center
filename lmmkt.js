/* Marketing (BUS2205) speed run, scoped to the official final-exam coverage slide (8 Dec 2026).
   NOT examined: Ch1, 3, 5, 10, 11 (whole); Ch2 organization structure + dashboards/metrics; Ch8 sales forecasting;
   Ch9 steps 3-5; Ch13/14 steps 5-6 and all calculations; Ch15 channel conflict, logistics, supply chain; Ch18-20 communication process. */
const LMEXC={
 'BUS2205:2':{h:[/Dashboards and Metrics/i],b:[/dashboards? and marketing metrics/i,/^Designing the marketing organization/i,/Concevoir la marketing organization/i],s:[[/ Figure 2-10 shows the organization.*$/,'']],
  k:[/^Dashboards and metrics$/i],p:[/Design the marketing organization/i,/Concevoir la marketing organization/i],
  add:[["Planning (3 steps)",["1 Situation (SWOT) analysis: strengths, weaknesses, opportunities, threats","2 Market-product focus, customer value proposition and goals","3 Design the marketing program (the 4Ps)"],1],["Value proposition",["Customer value proposition = cluster of benefits promised to satisfy needs","Points of difference = what makes the product superior to substitutes"],2]],
  addfr:[["Planning (3 steps)",["1 Situation (SWOT) analysis : strengths, weaknesses, opportunities, threats","2 Market-product focus, customer value proposition et goals","3 Concevoir le marketing program (les 4Ps)"],1],["Value proposition",["Customer value proposition = l'ensemble des bénéfices promis pour satisfaire les besoins","Points of difference = ce qui rend le produit supérieur aux substituts"],2]]},
 'BUS2205:8':{h:[/Sales Forecasting/i],b:[/sales forecast/i],k:[/^Sales forecasting$/i]},
 'BUS2205:9':{h:[/^Step [345]\b/],b:[/market-product grid to identify/i,/Construire un market-product grid/i],r:[/^Market-product grid/i],k:[/^5 steps$/i,/^Targeting criteria$/i],
  add:[["Steps 1 and 2 only",["1 Group buyers into segments (geographic, demographic, psychographic, behavioral)","2 Group products into categories"],1]],
  addfr:[["Steps 1 and 2 only",["1 Regrouper les acheteurs en segments (geographic, demographic, psychographic, behavioral)","2 Regrouper les produits en catégories"],1]]},
 'BUS2205:13':{h:[/^4\. Total Revenue/i],b:[/break-even/i,/Total revenue \(TR\)/i,/Total cost \(TC\)/i,/compute TR/i],k:[/^Revenue and cost$/i,/^Break-even/i],
  f:["Value = perceived benefits ÷ price","Demand curve and price elasticity drive revenue."],ffr:["Value = perceived benefits ÷ price","Demand curve et price elasticity déterminent le revenue."]},
 'BUS2205:14':{h:[/^2\. Calculations/i],s:[[/3\. Special Adjustments and Legal Aspects/,'3. Legal Aspects (one line is enough)']],b:[/special adjustments to the list/i,/ajustements spéciaux/i,/Compute prices with markup/i,/I can compute a markup/i,/^\*\*Fixed-price policy/i,/^\*\*Product line pricing/i,/Calculer des prix avec/i,/Je sais calculer un markup/i],k:[/^Line and policy$/i],p:[/Break-even/i]},
 'BUS2205:15':{h:[/^4\. Logistics/i],b:[/Channel conflict/i,/Disintermediation/i,/Total logistics cost/i,/Customer service \(logistics\)/i,/Bullwhip/i,/Reverse logistics/i,/Blockchain/i,/Vendor-managed/i,/^\*\*Supply chain\*\*/,/^\*\*Logistics\*\*/,/supply chain dynamics/i,/supply chain and logistics management/i,/responsive with an efficient/i,/Expliquer ce que sont la supply chain/i],k:[/^Conflict$/i,/^Logistics$/i]}
};

LM.BUS2205={date:"2026-12-10T14:00",when:"Thu 10 Dec · 14:00–16:00 · Jackie Chan Gymnasium",
 fmt:"2 hours, closed book. Section A: both questions, 50 marks, with a case. Section B: any 2 of 4, 50 marks. Essays only, no calculations. Official coverage: every chapter and part of the course except the excluded list below, with questions balanced across sections.",
 tip:"The compulsory case question is the 4Ps (30 marks): one paragraph per P, then say how each P sets the brand apart. Product is no longer its own chapter (Ch10 and Ch11 are out), so build it from the customer value proposition and points of difference (Ch2) and from positioning (Ch9). Price = Ch13 and 14, Place = Ch15, Promotion = Ch18, 19 and 20. Questions are balanced across sections, so touch every chapter once.",
 skip:"Not examined (official slide): Ch1, 3, 5, 10 and 11 entirely. Ch2 organization structure, dashboards and metrics. Ch8 sales forecasting. Ch9 steps 3 to 5. Ch13 and 14 steps 5 and 6 (list price policy, special adjustments) and all calculations, including break-even. Ch15 channel conflict, logistics and supply chain. Ch18 to 20 communication process. Legal aspects of pricing (price fixing, discrimination) are not named on the slide, so know them in one line.",
 core:[
  {k:"BUS2205:9",why:"In 4 of 4 past papers (positioning and perceptual map), segmentation in 3 of 4. Steps 1 and 2 only.",ask:{w:"Explain product positioning and two approaches. Give two attributes that matter in the industry, then draw a perceptual map with four competitors and explain each position. (Puma, 25-26 T1; Doll Noodles, 25-26 T2)",kw:"positioning",
   pts:["Positioning = the place a product holds in consumers' minds relative to competitors","Two approaches: head-to-head (same attributes as the leader) and differentiation (a unique position)","Pick two attributes customers care about as the two axes (for example price and fashion, or price and taste)","Place your brand and four competitors by how customers rate them, and justify each in one sentence","Link to segmentation: variables are geographic, demographic, psychographic, behavioural; strategies are one product for several segments or a different product per segment"]}},
  {k:"BUS2205:8",why:"In 4 of 4 past papers: focus group versus online survey, and secondary data.",ask:{w:"Explain two advantages and two disadvantages of focus groups and of an online survey, then of secondary research. (Star Ferry, Peak Tram, M+)",kw:"questionnaires",
   pts:["Primary data = new, collected for this project. Secondary data = already recorded","Focus group, advantages: rich in-depth insights, you can probe, ideas build on each other","Focus group, disadvantages: small unrepresentative sample, dominant voices, moderator bias, costly per person","Online survey, advantages: cheap, fast, wide reach, easy to analyse","Online survey, disadvantages: low response rate, self-selection, no probing","Secondary research, advantages: cheap and quick. Disadvantages: may be outdated or not tailored to your question","Always tie each point to the case (residents and tourists)"]}},
  {k:"BUS2205:14",why:"In 3 of 4 past papers: pick pricing strategies for a launch. Price P of the case.",ask:{w:"Explain two pricing strategies that fit the launch of a new product. (Tesla humanoid robot, 25-26 T1; Cathay pets in the cabin, 25-26 T2)",kw:"skimming",
   pts:["Skimming: very high initial price, aimed at innovators who are less price sensitive, then lower the price over time","Fits a unique, protected product with high development cost","Penetration: low initial price to win share fast and reach scale","Fits a price-sensitive mass market, but profit per unit is low at first","Other options to name if useful: prestige, bundle, price lining, odd-even","Always link to the target customers, the competition and the launch objective"]}},
  {k:"BUS2205:13",why:"Price P of the case: objectives, demand and elasticity. Break-even and other calculations are excluded.",ask:{w:"A company sets the price of a new product. Explain the pricing objectives and constraints it should consider, and use price elasticity to predict what a price cut does to revenue. (Typical essay format)",kw:"elasticity",
   pts:["Price = money exchanged for a product. Value = perceived benefits ÷ price, so more benefits at the same price raises value (value pricing)","Objectives: profit (maximise, target return), sales (volume, market share), social and survival objectives","Constraints: demand, costs, competitors' prices, legal and ethical limits","Demand curve: a price change moves you along the curve; a change in tastes, substitutes or income shifts the curve","Elastic demand: quantity rises by more than the % price cut, so revenue rises. Inelastic demand: revenue falls when price falls (necessities)","Close with the case: say whether your product is elastic and which price you recommend"]}},
  {k:"BUS2205:2",why:"Feeds the Product P (value proposition, points of difference) and any 'recommend a strategy' question. Dashboards, metrics and organization structure are excluded.",ask:{w:"Use a SWOT analysis and the BCG matrix (or the Ansoff growth matrix) to recommend a growth strategy for the firm in the case, and explain the three phases of the strategic marketing process. (Typical essay format)",kw:"swot",
   pts:["Strategic marketing process: planning, then implementation, then evaluation","Planning step 1, SWOT: internal strengths and weaknesses, external opportunities and threats; build on strengths, fix weaknesses, exploit opportunities, avoid threats","Planning step 2: choose a market-product focus and a customer value proposition built on points of difference (your Product P)","BCG: stars (high share, high growth), question marks (low share, high growth), cash cows (high share, low growth), dogs (low, low)","Ansoff: market penetration, market development, product development, diversification","Evaluation: compare actual with planned results; exploit positive deviations and correct negative ones"]}},
  {k:"BUS2205:15",why:"Place P of the case. Channel conflict, logistics and supply chains are excluded.",ask:{w:"Recommend a distribution strategy for the product in the case: draw the channel, choose the distribution intensity and name a vertical marketing system if relevant. (Typical essay format)",kw:"intensive",
   pts:["Channel = the firms that make a product available to consumers. Intermediaries (agents, wholesalers, retailers) perform transactional, logistical and facilitating functions","They create four utilities: time, place, form and possession","Draw it: producer → consumer (direct), producer → retailer → consumer, or producer → wholesaler → retailer → consumer","Digital and multichannel: D2C, BOPUS, BORIS, dual distribution","Intensity: intensive (as many outlets as possible, convenience goods), selective (several, shopping goods), exclusive (one per area, specialty goods)","Vertical marketing systems: corporate (one owner), contractual (franchise, voluntary chains), administered (a dominant firm leads)","Justify with coverage of the target market, buyer requirements and channel profit"]}},
  {k:"BUS2205:19",why:"Promotion P of the case: the tools (ads, media, consumer promotions, PR).",ask:{w:"Plan the advertising and a sales promotion for a new product: choose the type of ad, two media with an advantage and a disadvantage each, and two consumer promotions. (Typical essay format)",kw:"media",
   pts:["Ad types: pioneering (inform about a new product), competitive (persuade), reminder (keep the brand in mind). A launch starts pioneering","Media: TV (huge audience, but high cost and short exposure), radio (cheap and local, no visual), print (targeted), digital and outdoor","Pick media by the audience's media habits, product, message complexity, timing and cost","Consumer promotions: coupons, deals, premiums, samples, loyalty programs, point-of-purchase displays, rebates, sweepstakes","Give one drawback: coupons and deals make consumers delay purchases, samples are costly, rebates are easy to copy","Public relations: news release, news conference, public service announcement; low direct cost and credible"]}},
  {k:"BUS2205:18",why:"Promotion P of the case: the framework (five elements, IMC, direct marketing).",ask:{w:"Explain integrated marketing communications and compare the five promotional elements for the product in the case. (Typical essay format)",kw:"IMC",
   pts:["Promotional mix = the tools used to inform, persuade and remind buyers","Five elements: advertising, personal selling, public relations, sales promotion, direct marketing","Advertising = paid, nonpersonal, mass. Strength: efficient reach. Weakness: high absolute cost, poor feedback","Personal selling = two-way and customized. Strength: immediate feedback, persuasive. Weakness: extremely expensive per exposure, messages differ between salespeople","Public relations = publicity, indirectly paid. Sales promotion = short-term inducement. Direct marketing = direct response","IMC = coordinate every tool so the message is consistent, for a stronger impact","Direct marketing issues: customer databases, opt-in rules, privacy"]}},
  {k:"BUS2205:20",why:"Promotion P of the case: social media programs and engagement.",ask:{w:"Design a social media program for the brand in the case: choose the platforms, the content types and the timing. (Typical essay format)",kw:"engagement",
   pts:["Goal = customer engagement: the interaction and connection between customers and the brand","Choose platforms by visitor characteristics and number of unique visitors; compare audience size with market share","Content types: educational, inspirational, interactive, connecting, promotional, newsworthy, entertaining","Ask whether content is promotional, entertaining or educational and how it complements the rest of the IMC","Use user-generated content and influencer marketing to spread the message","Timing: Monday before noon is best, Sunday worst; weekend and evening posts get low engagement","Example: the Carmex Half-Court Hero Contest went viral; mix social with traditional media"]}}],
 more:[]};

LMQ["BUS2205:13"]=[
 ["Which move is 'value pricing'?","More benefits at the same or a lower price",["Raising the price to signal quality","Cutting benefits to protect the margin","Setting the price just under a round number"],"Value = perceived benefits ÷ price. Value pricing raises benefits while holding or cutting the price."],
 ["Consumers' income rises. What happens to the demand curve?","The whole curve shifts",["The firm slides along the same curve","Demand becomes perfectly elastic","Nothing, unless the price also changes"],"A price change moves you along the curve. A change in tastes, substitutes or income shifts the curve."],
 ["Quantity demanded rises by 3% when the price falls by 1%. What happens to total revenue?","It rises, because demand is elastic",["It falls, because demand is elastic","It rises, because demand is inelastic","It falls, because demand is inelastic"],"Elastic demand means quantity rises by more than the % price cut, so revenue rises."],
 ["Which item is a pricing constraint rather than a pricing objective?","Competitors' prices",["Maximising profit","Winning market share","Survival"],"Constraints limit the range of prices: demand, costs, competitors, legal and ethical limits. Profit, sales and survival are objectives."],
 ["A firm prices to reach 25% market share. Which kind of pricing objective?","A sales objective",["A profit objective","A social objective","A survival objective"],"Market share and volume are sales objectives. Profit objectives target return or maximum profit."]];
LMQ["BUS2205:2"]=[
 ["A firm is strong at design, weak in distribution, sees a growing market and a new rival. Which tool lists these four things?","SWOT analysis",["BCG matrix","Gantt chart","Action item list"],"SWOT covers internal strengths and weaknesses and external opportunities and threats."],
 ["A product with low market share in a fast-growing market is a?","Question mark",["Star: high share, high growth","Cash cow: high share, low growth","Dog: low share, low growth"],"Stars: high share, high growth. Question marks: low share, high growth. Cash cows: high share, low growth. Dogs: low, low."],
 ["A firm sells its current product in a new country. Which Ansoff strategy?","Market development",["Market penetration","Product development","Diversification"],"Current product, new market = market development. Penetration stays in the current market."],
 ["Actual sales are above plan. What does the evaluation phase say to do?","Exploit the positive deviation",["Ignore it, only negatives matter","Cut the marketing budget","Rewrite the mission statement"],"Evaluation compares actual with plan. Exploit positive deviations and correct negative ones."],
 ["Which order is the strategic marketing process?","Planning, implementation, evaluation",["Implementation, planning, evaluation","Evaluation, planning, implementation","Planning, evaluation, implementation"],"Plan first, implement the plan, then evaluate results against it."],
 ["The cluster of benefits a firm promises to satisfy customer needs is its?","Customer value proposition",["The organizational mission statement","A day-to-day marketing tactic","A long-term business model"],"The value proposition rests on points of difference over competitors."]];
LMQ["BUS2205:15"]=[
 ["A producer sells to wholesalers, who sell to retailers, who sell to consumers. How many intermediaries?","Two: wholesaler and retailer",["One only: the retailer","Three: agent, wholesaler and retailer","None, it is a direct channel"],"Producer → wholesaler → retailer → consumer has two layers of intermediaries."],
 ["Chewing gum is sold in as many outlets as possible. Which distribution intensity?","Intensive",["Selective","Exclusive","Direct"],"Intensive suits convenience products. Selective suits shopping products. Exclusive suits specialty products."],
 ["Franchising is an example of which vertical marketing system?","Contractual",["Corporate","Administered","Strategic alliance"],"Contractual systems link independent firms by contract. Corporate means one owner. Administered means a dominant firm leads."],
 ["Which is NOT one of the four utilities that channels create?","Brand utility",["Time utility","Place utility","Possession utility"],"Channels create time, place, form and possession utility."],
 ["General Mills and Nestlé forming Cereal Partners Worldwide is an example of?","A strategic channel alliance",["A corporate vertical system","Intensive distribution of cereal","A voluntary retail chain"],"A strategic channel alliance uses one firm's channel to sell another firm's products."],
 ["Buy online, pick up in store is known as?","BOPUS",["BORIS","D2C","Dual distribution"],"BOPUS = buy online, pick up in-store. BORIS = buy online, return in-store."]];
LMQ["BUS2205:19"]=[
 ["An ad introducing a brand-new electric car to people who do not know it yet is?","Pioneering",["Competitive","Reminder","Institutional"],"Pioneering (informational) ads tell people about a new product. Competitive ads persuade. Reminder ads reinforce."],
 ["Which medium reaches about 96% of households but is costly with short exposure?","Television",["Local radio stations","Magazines and newspapers","Out-of-home billboards"],"TV has a huge audience and sight, sound and motion, but high cost and short exposure."],
 ["What is the main drawback of coupons?","Consumers delay purchases",["Retailers refuse to support them","They cannot raise trial","They are paid for by consumers"],"Coupons stimulate demand and win retailer support, but consumers wait for the next coupon."],
 ["A free toy offered with a purchase and paid for by the consumer is a?","Self-liquidating premium",["Cash rebate with proof of purchase","Prize drawing needing no skill","Short-term price deal"],"A premium is an item offered free or cheaply. Self-liquidating means the consumer pays for it."],
 ["Which is a publicity tool?","News release",["Coupon","Product placement","Loyalty program"],"Publicity tools: news release, news conference, public service announcement."]];
LMQ["BUS2205:18"]=[
 ["Which promotional element is a two-way, customized flow of communication?","Personal selling",["Advertising","Public relations","Sales promotion"],"Personal selling is two-way and tailored to the buyer. Advertising is mass."],
 ["A short-term inducement of value that arouses interest in buying is?","Sales promotion",["Publicity","Direct marketing","Advertising"],"Sales promotion offers a short-term incentive, to consumers and to intermediaries."],
 ["What does IMC require?","One consistent message across every tool",["The biggest possible budget for advertising","A different message tailored to each medium","Dropping personal selling to save cost"],"IMC coordinates all promotional tools so the message is consistent."],
 ["Which is a weakness of advertising?","Poor feedback from the audience",["It cannot reach large audiences","It is always customized","It cannot be repeated"],"Advertising reaches many people efficiently but has high absolute costs and poor feedback."],
 ["Publicity differs from advertising because it is?","Nonpersonal and indirectly paid",["Paid directly by an identified sponsor","A two-way personal exchange","A short-term price cut"],"Publicity is a nonpersonal, indirectly paid presentation. Advertising is paid directly by an identified sponsor."],
 ["Which is an issue of direct marketing?","Privacy concerns and opt-in rules",["It cannot reach individual customers","It cannot generate leads or orders","It needs no customer database at all"],"Direct marketing relies on customer databases, which raise privacy and opt-in issues."]];
LMQ["BUS2205:20"]=[
 ["Content that invites the audience to take part, such as a poll, is?","Interactive",["Educational","Inspirational","Newsworthy"],"Interactive content invites participation. Educational teaches. Inspirational motivates."],
 ["A brand recruits well-known creators to advocate its products. This is?","Influencer marketing",["Product placement in films","Direct marketing by mail","Publicity through news releases"],"Influencer marketing recruits influencers to advocate the brand."],
 ["Content created by end users and publicly available is called?","User-generated content",["Promotional content from the brand","Content written by influencers","Brand-owned content on its site"],"UGC is created by end users, not by the company."],
 ["What is the goal of a social media marketing program?","Customer engagement",["Maximum posting frequency","Replacing advertising","Direct orders only"],"The aim is interaction and connection between customers and the brand."],
 ["Which posting time gets the best engagement according to the course?","Monday before noon",["Sunday evening","Saturday afternoon","Friday night"],"Monday before noon is best, Sunday is worst, and weekend and evening posts get low engagement."],
 ["How should a brand choose which social media to use?","By audience characteristics and size",["By the cheapest platform available to buy","By whichever platform launched most recently","By the founder's own personal habits"],"Assess visitor characteristics and the number of unique visitors, and compare audience size with market share."]];

/* ===================== Franglais ===================== */
LMFR.BUS2205={when:"Jeu. 10 déc. · 14h–16h · Jackie Chan Gymnasium",
 fmt:"2 heures, closed book. Section A : les deux questions, 50 points, sur un case. Section B : 2 questions sur 4, 50 points. Essais uniquement, pas de calculs. Couverture officielle : tous les chapitres et parties du cours sauf la liste ci-dessous, avec des questions équilibrées entre les sections.",
 tip:"La question case obligatoire porte sur les 4Ps (30 points) : un paragraphe par P, puis explique en quoi chaque P distingue la marque. Le Product n'a plus de chapitre dédié (Ch10 et Ch11 sont hors examen) : construis-le avec la customer value proposition et les points of difference (Ch2) et le positioning (Ch9). Price = Ch13 et 14, Place = Ch15, Promotion = Ch18, 19 et 20. Les questions sont équilibrées entre sections : touche chaque chapitre au moins une fois.",
 skip:"Hors examen (slide officielle) : Ch1, 3, 5, 10 et 11 en entier. Ch2 organization structure, dashboards et metrics. Ch8 sales forecasting. Ch9 steps 3 à 5. Ch13 et 14 steps 5 et 6 (list price policy, special adjustments) et tous les calculs, break-even compris. Ch15 channel conflict, logistics et supply chain. Ch18 à 20 communication process. Les aspects légaux du pricing (price fixing, discrimination) ne sont pas cités sur la slide : retiens-les en une ligne.",
 core:[
  {k:"BUS2205:9",why:"Dans 4 annales sur 4 (positioning et perceptual map), segmentation dans 3 sur 4. Steps 1 et 2 seulement.",ask:{w:"Explique le product positioning et deux approches. Donne deux attributes importants dans le secteur, puis dessine une perceptual map avec quatre concurrents et explique chaque position. (Puma, 25-26 T1 ; Doll Noodles, 25-26 T2)",
   pts:["Positioning = la place qu'un produit occupe dans l'esprit des consommateurs par rapport à ses concurrents","Deux approches : head-to-head (mêmes attributes que le leader) et differentiation (une position unique)","Choisis deux attributes qui comptent pour les clients comme axes (par exemple price et fashion, ou price et taste)","Place ta marque et quatre concurrents selon la perception des clients, et justifie chaque position en une phrase","Lien avec la segmentation : variables geographic, demographic, psychographic, behavioral ; stratégies : un produit pour plusieurs segments ou un produit différent par segment"]}},
  {k:"BUS2205:8",why:"Dans 4 annales sur 4 : focus group vs online survey, et secondary data.",ask:{w:"Explique deux avantages et deux inconvénients des focus groups et d'un online survey, puis de la secondary research. (Star Ferry, Peak Tram, M+)",
   pts:["Primary data = nouvelles données collectées pour ce projet. Secondary data = déjà enregistrées","Focus group, avantages : insights riches et approfondis, on peut creuser, les idées se nourrissent entre elles","Focus group, inconvénients : petit échantillon non représentatif, voix dominantes, moderator bias, coût élevé par personne","Online survey, avantages : peu cher, rapide, large reach, analyse facile","Online survey, inconvénients : faible response rate, self-selection, pas de probing","Secondary research, avantages : peu cher et rapide. Inconvénients : données parfois périmées ou pas adaptées à ta question","Relie chaque point au case (résidents et touristes)"]}},
  {k:"BUS2205:14",why:"Dans 3 annales sur 4 : choisir des stratégies de prix pour un lancement. Le Price P du case.",ask:{w:"Explique deux pricing strategies adaptées au lancement d'un nouveau produit. (Tesla humanoid robot, 25-26 T1 ; Cathay pets in the cabin, 25-26 T2)",
   pts:["Skimming : prix initial très élevé, vise les innovators moins sensibles au prix, puis baisse progressive","Convient à un produit unique, protégé, avec un fort coût de développement","Penetration : prix initial bas pour gagner vite des parts de marché et atteindre l'échelle","Convient à un marché de masse sensible au prix, mais marge faible au début","Autres options à citer si utile : prestige, bundle, price lining, odd-even","Toujours relier au target market, à la competition et à l'objectif du lancement"]}},
  {k:"BUS2205:13",why:"Le Price P du case : objectives, demand et elasticity. Break-even et autres calculs hors examen.",ask:{w:"Une entreprise fixe le prix d'un nouveau produit. Explique les pricing objectives et constraints à considérer, et utilise la price elasticity pour prédire l'effet d'une baisse de prix sur le revenue. (Format d'essai typique)",
   pts:["Price = l'argent échangé contre un produit. Value = perceived benefits ÷ price : plus de bénéfices au même prix = plus de value (value pricing)","Objectives : profit (maximize, target return), sales (volume, market share), objectifs social et survival","Constraints : demand, costs, prix des concurrents, limites légales et éthiques","Demand curve : un changement de prix = déplacement le long de la courbe ; un changement de tastes, substitutes ou income = shift de la courbe","Elastic demand : la quantité monte de plus que le % de baisse de prix, donc le revenue monte. Inelastic : le revenue baisse quand le prix baisse (necessities)","Termine sur le case : dis si ton produit est elastic et quel prix tu recommandes"]}},
  {k:"BUS2205:2",why:"Alimente le Product P (value proposition, points of difference) et toute question « recommande une stratégie ». Dashboards, metrics et organization structure hors examen.",ask:{w:"Utilise une SWOT analysis et la BCG matrix (ou la growth matrix d'Ansoff) pour recommander une stratégie de croissance à l'entreprise du case, et explique les trois phases du strategic marketing process. (Format d'essai typique)",
   pts:["Strategic marketing process : planning, puis implementation, puis evaluation","Planning step 1, SWOT : strengths et weaknesses internes, opportunities et threats externes ; s'appuyer sur les strengths, corriger les weaknesses, exploiter les opportunities, éviter les threats","Planning step 2 : choisir un market-product focus et une customer value proposition fondée sur des points of difference (ton Product P)","BCG : stars (high share, high growth), question marks (low share, high growth), cash cows (high share, low growth), dogs (low, low)","Ansoff : market penetration, market development, product development, diversification","Evaluation : comparer résultats réels et planifiés ; exploiter les positive deviations et corriger les negative ones"]}},
  {k:"BUS2205:15",why:"Le Place P du case. Channel conflict, logistics et supply chains hors examen.",ask:{w:"Recommande une distribution strategy pour le produit du case : dessine le channel, choisis la distribution intensity et cite un vertical marketing system si pertinent. (Format d'essai typique)",
   pts:["Channel = les firmes qui rendent un produit disponible aux consommateurs. Les intermediaries (agents, wholesalers, retailers) assurent des fonctions transactional, logistical et facilitating","Ils créent quatre utilities : time, place, form et possession","Dessine-le : producer → consumer (direct), producer → retailer → consumer, ou producer → wholesaler → retailer → consumer","Digital et multichannel : D2C, BOPUS, BORIS, dual distribution","Intensity : intensive (un maximum de points de vente, convenience goods), selective (plusieurs, shopping goods), exclusive (un par zone, specialty goods)","Vertical marketing systems : corporate (un seul propriétaire), contractual (franchise, voluntary chains), administered (une firme dominante pilote)","Justifie par la couverture du target market, les besoins des acheteurs et le profit du channel"]}},
  {k:"BUS2205:19",why:"Le Promotion P du case : les outils (ads, media, consumer promotions, PR).",ask:{w:"Planifie la publicité et une sales promotion pour un nouveau produit : choisis le type d'ad, deux media avec un avantage et un inconvénient chacun, et deux consumer promotions. (Format d'essai typique)",
   pts:["Types d'ads : pioneering (informer sur un nouveau produit), competitive (persuader), reminder (garder la marque en tête). Un lancement commence en pioneering","Media : TV (énorme audience, mais coût élevé et exposition courte), radio (peu chère et locale, pas de visuel), print (ciblé), digital et outdoor","Choisis les media selon les media habits de l'audience, le produit, la complexité du message, le timing et le coût","Consumer promotions : coupons, deals, premiums, samples, loyalty programs, point-of-purchase displays, rebates, sweepstakes","Donne un inconvénient : coupons et deals font retarder les achats, samples coûtent cher, rebates sont faciles à copier","Public relations : news release, news conference, public service announcement ; faible coût direct et crédible"]}},
  {k:"BUS2205:18",why:"Le Promotion P du case : le cadre (cinq éléments, IMC, direct marketing).",ask:{w:"Explique les integrated marketing communications et compare les cinq promotional elements pour le produit du case. (Format d'essai typique)",
   pts:["Promotional mix = les outils pour informer, persuader et rappeler aux acheteurs","Cinq éléments : advertising, personal selling, public relations, sales promotion, direct marketing","Advertising = payant, nonpersonal, mass. Force : reach efficace. Faiblesse : coût absolu élevé, poor feedback","Personal selling = two-way et customized. Force : feedback immédiat, persuasif. Faiblesse : extrêmement cher par exposure, messages différents selon les vendeurs","Public relations = publicity, indirectement payée. Sales promotion = incitation à court terme. Direct marketing = direct response","IMC = coordonner tous les outils pour un message cohérent, donc plus d'impact","Issues du direct marketing : customer databases, règles d'opt-in, privacy"]}},
  {k:"BUS2205:20",why:"Le Promotion P du case : social media programs et engagement.",ask:{w:"Conçois un social media program pour la marque du case : choisis les plateformes, les content types et le timing. (Format d'essai typique)",
   pts:["Objectif = customer engagement : l'interaction et la connexion entre clients et marque","Choisis les plateformes selon les caractéristiques des visiteurs et le nombre de unique visitors ; compare la taille de l'audience à la market share","Content types : educational, inspirational, interactive, connecting, promotional, newsworthy, entertaining","Demande-toi si le contenu est promotional, entertaining ou educational et comment il complète le reste de l'IMC","Utilise le user-generated content et l'influencer marketing pour diffuser le message","Timing : lundi avant midi = meilleur, dimanche = pire ; les posts de weekend et de soirée ont peu d'engagement","Exemple : le Carmex Half-Court Hero Contest est devenu viral ; mélange social et media traditionnels"]}}]};

FLASHFR["BUS2205:13"]={t:"Building the price foundation",f:["Value = perceived benefits ÷ price","Demand curve et price elasticity déterminent le revenue."],k:[
 ["Price and value",["Price = l'argent échangé contre un produit","Value = perceived benefits ÷ price","Value pricing : plus de bénéfices au même prix ou moins cher"],0],
 ["Pricing objectives",["Profit : maximize, target return","Sales : market share, volume","Objectifs social et survival"],1],
 ["Constraints",["Demand, costs, competition, limites légales et éthiques"],2],
 ["Demand curve",["Prix vs quantité","Un changement de prix = mouvement le long de la courbe","Un changement de tastes, substitutes ou income = shift de la courbe"],3],
 ["Elasticity",["Elastic : la quantité monte de plus que le % de baisse de prix, donc le revenue monte","Inelastic : le revenue baisse quand le prix baisse","Les necessities sont inelastic"],4]]};
FLASHFR["BUS2205:2"]={t:"Organizational and marketing strategy",f:["Strategic marketing process : Plan → Implement → Evaluate","Planning : SWOT, market-product focus et value proposition, marketing program."],k:[
 ["3 levels of strategy",["Corporate level => direction globale","Business unit (SBU) level","Functional level => marketing, finance, etc."],0],
 ["Visionary organization",["Foundation => purpose, core values, mission, culture","Direction => business, goals, KPIs","Strategies => business model, marketing plan"],1],
 ["BCG matrix",["Stars => high share, high growth","Question marks => low share, high growth","Cash cows => high share, low growth","Dogs => low share, low growth"],3],
 ["Growth matrix (Ansoff)",["Market penetration => produits actuels, marchés actuels","Market development => produits actuels, nouveaux marchés","Product development => nouveaux produits, marchés actuels","Diversification => nouveau, nouveau"],4],
 ["Implementation",["Obtenir les ressources","Définir tasks, responsibilities, deadlines (action item list, Gantt chart)","Exécuter le programme : strategy => tactics"],5],
 ["Evaluation",["Comparer résultats réels et planifiés (planning gap)","Positive deviation => exploiter ; negative deviation => corriger"],0]]};
FLASHFR["BUS2205:15"]={t:"Marketing channels",f:["Channel = producer → intermediaries → consumer","Distribution intensity : intensive, selective, exclusive."],k:[
 ["Intermediaries",["Agent ou broker => agit pour le fabricant","Wholesaler => vend aux retailers","Retailer => vend aux consommateurs","Direct channel => pas d'intermédiaire"],0],
 ["Functions and utilities",["Transactional : buying, selling, risk taking","Logistical : assorting, storing, sorting, transporting","Facilitating : financing, grading, market information","Utilities : time, place, form, possession"],1],
 ["Channel structure",["Producer → consumer (direct)","Producer → retailer → consumer","Producer → wholesaler → retailer → consumer","Dual distribution, multichannel (BOPUS, BORIS), D2C"],2],
 ["Vertical marketing systems",["Corporate => un seul propriétaire","Contractual => franchise, voluntary chains (le plus répandu)","Administered => piloté par une firme dominante","Strategic channel alliance => utiliser le channel d'une autre firme"],3],
 ["Distribution density",["Intensive => un maximum de points de vente (convenience)","Selective => plusieurs (shopping)","Exclusive => un par zone (specialty)"],4],
 ["Channel choice",["Coverage du target market, besoins des acheteurs, profitabilité"],5]]};
FLASHFR["BUS2205:18"]={t:"IMC and direct marketing",f:["Promotional mix : advertising, personal selling, PR, sales promotion, direct marketing","IMC = coordonner tous les outils en un seul message."],k:[
 ["5 promotional elements",["Advertising => payant, nonpersonal, mass","Personal selling => two-way, customized","Public relations => publicity, indirectement payée","Sales promotion => incitation à court terme","Direct marketing => direct response"],0],
 ["IMC",["Coordonner toute la promotion (et le mix de media)","Message cohérent, impact plus fort"],1],
 ["Strengths and weaknesses",["Advertising : reach efficace ; coût élevé, poor feedback","Personal selling : feedback immédiat, persuasif ; extrêmement cher par exposure","Sales promotion : court terme"],2],
 ["Direct marketing",["Direct mail, catalogs, telemarketing, online","Orders, lead generation, traffic","Issues : databases, opt-in, privacy","Online behavioral targeting"],3]]};
FLASHFR["BUS2205:19"]={t:"Advertising, sales promotion and PR",f:["Types d'ads : pioneering (informer), competitive (persuader), reminder","Plus consumer sales promotions et publicity tools."],k:[
 ["Types of ads",["Pioneering => informer sur un nouveau produit","Competitive => persuader","Reminder => garder la marque en tête"],0],
 ["Media",["Television => énorme audience, 96 % des foyers ; coût élevé, exposition courte","Radio => peu cher, local ; pas de visuel","Print, digital, outdoor","Product placement, dynamic ad insertion"],1],
 ["Media selection",["Media habits de l'audience, product attributes, complexité du message, timing, coût","But : maximiser l'exposure, minimiser le coût"],2],
 ["Consumer promotions",["Coupons => stimulent la demande ; achats retardés","Deals => baisse de prix à court terme","Premiums => article gratuit","Samples => trial ; coûteux","Loyalty programs","Point-of-purchase displays","Rebates","Sweepstakes"],3],
 ["Public relations",["Publicity tools : news release, news conference, public service announcement","Nonpersonal, sans coût direct, souvent plus crédible"],4]]};
FLASHFR["BUS2205:20"]={t:"Social media and mobile marketing",f:["But du social media marketing : customer engagement","Educate, inspire, interact, connect."],k:[
 ["Social media",["Media en ligne où les utilisateurs postent commentaires, photos, vidéos","User-generated content (UGC)"],0],
 ["Content types",["Educational => enseigner","Inspirational => motiver","Interactive => inviter à participer","Connecting => créer une communauté","Promotional, newsworthy, entertaining"],1],
 ["Choosing platforms",["Caractéristiques des visiteurs et nombre de unique visitors","Comparer taille de l'audience et market share"],2],
 ["Influencer marketing",["Recruter des influencers pour défendre la marque","Carmex et le LeBron James Half-Court Hero Contest"],3],
 ["Timing",["Meilleur : lundi avant midi","Pire : dimanche ; weekend et soir = peu d'engagement"],4]]};

LMQFR["BUS2205:13"]=[
 ["Quel mouvement est du « value pricing » ?","Plus de bénéfices au même prix ou moins cher",["Monter le prix pour signaler la qualité","Réduire les bénéfices pour protéger la marge","Fixer le prix juste sous un chiffre rond"],"Value = perceived benefits ÷ price. Le value pricing augmente les bénéfices en gardant ou baissant le prix."],
 ["Le revenu des consommateurs augmente. Que devient la demand curve ?","Toute la courbe se déplace (shift)",["L'entreprise glisse le long de la même courbe","La demande devient parfaitement élastique","Rien, sauf si le prix change aussi"],"Un changement de prix = mouvement le long de la courbe. Un changement de tastes, substitutes ou income = shift."],
 ["La quantité demandée monte de 3 % quand le prix baisse de 1 %. Que devient le total revenue ?","Il monte, car la demande est elastic",["Il baisse, car la demande est elastic","Il monte, car la demande est inelastic","Il baisse, car la demande est inelastic"],"Elastic = la quantité monte de plus que le % de baisse de prix, donc le revenue monte."],
 ["Quel élément est une pricing constraint et non un pricing objective ?","Les prix des concurrents",["Maximiser le profit","Gagner des parts de marché","La survie"],"Constraints : demand, costs, concurrents, limites légales et éthiques. Profit, sales et survival sont des objectives."],
 ["Une entreprise fixe son prix pour atteindre 25 % de market share. Quel type de pricing objective ?","Un sales objective",["Un profit objective","Un social objective","Un survival objective"],"Market share et volume sont des sales objectives. Les profit objectives visent un target return ou un profit maximal."]];
LMQFR["BUS2205:2"]=[
 ["Une firme est forte en design, faible en distribution, voit un marché en croissance et un nouveau rival. Quel outil liste ces quatre choses ?","La SWOT analysis",["La BCG matrix","Le Gantt chart","L'action item list"],"SWOT : strengths et weaknesses internes, opportunities et threats externes."],
 ["Un produit à faible market share dans un marché en forte croissance est un ?","Question mark",["Star: high share, high growth","Cash cow: high share, low growth","Dog: low share, low growth"],"Stars : high share, high growth. Question marks : low share, high growth. Cash cows : high share, low growth. Dogs : low, low."],
 ["Une firme vend son produit actuel dans un nouveau pays. Quelle stratégie d'Ansoff ?","Market development",["Market penetration","Product development","Diversification"],"Produit actuel, nouveau marché = market development. Penetration reste sur le marché actuel."],
 ["Les ventes réelles dépassent le plan. Que dit l'evaluation phase ?","Exploiter la positive deviation",["L'ignorer, seuls les négatifs comptent","Réduire le budget marketing","Réécrire la mission statement"],"L'evaluation compare réel et plan. On exploite les positive deviations et on corrige les negative ones."],
 ["Quel est l'ordre du strategic marketing process ?","Planning, implementation, evaluation",["Implementation, planning, evaluation","Evaluation, planning, implementation","Planning, evaluation, implementation"],"On planifie, on implémente le plan, puis on évalue les résultats par rapport à lui."],
 ["L'ensemble des bénéfices qu'une firme promet pour satisfaire les besoins clients, c'est sa ?","Customer value proposition",["The organizational mission statement","A day-to-day marketing tactic","A long-term business model"],"La value proposition repose sur des points of difference face aux concurrents."]];
LMQFR["BUS2205:15"]=[
 ["Un producteur vend à des wholesalers, qui vendent à des retailers, qui vendent aux consommateurs. Combien de types d'intermediaries ?","Deux : wholesaler et retailer",["Un seul : le retailer","Trois : agent, wholesaler et retailer","Aucun, c'est un direct channel"],"Producer → wholesaler → retailer → consumer = deux niveaux d'intermediaries."],
 ["Un chewing-gum est vendu dans un maximum de points de vente. Quelle distribution intensity ?","Intensive",["Selective","Exclusive","Direct"],"Intensive : convenience products. Selective : shopping products. Exclusive : specialty products."],
 ["Le franchising est un exemple de quel vertical marketing system ?","Contractual",["Corporate","Administered","Strategic alliance"],"Contractual : des firmes indépendantes liées par contrat. Corporate : un seul propriétaire. Administered : une firme dominante pilote."],
 ["Laquelle n'est PAS une des quatre utilities créées par les channels ?","Brand utility",["Time utility","Place utility","Possession utility"],"Les channels créent time, place, form et possession utility."],
 ["General Mills et Nestlé qui forment Cereal Partners Worldwide, c'est un exemple de ?","Un strategic channel alliance",["Un système corporate vertical","Une intensive distribution de céréales","Une voluntary retail chain"],"Un strategic channel alliance utilise le channel d'une firme pour vendre les produits d'une autre."],
 ["Acheter en ligne et retirer en magasin s'appelle ?","BOPUS",["BORIS","D2C","Dual distribution"],"BOPUS = buy online, pick up in-store. BORIS = buy online, return in-store."]];
LMQFR["BUS2205:19"]=[
 ["Une pub qui présente une toute nouvelle voiture électrique à des gens qui ne la connaissent pas est ?","Pioneering",["Competitive","Reminder","Institutional"],"Pioneering (informational) : informer sur un nouveau produit. Competitive : persuader. Reminder : renforcer."],
 ["Quel media touche environ 96 % des foyers mais coûte cher avec une exposition courte ?","Television",["Local radio stations","Magazines and newspapers","Out-of-home billboards"],"La TV a une énorme audience et image, son et mouvement, mais coût élevé et exposition courte."],
 ["Quel est le principal inconvénient des coupons ?","Les consommateurs retardent leurs achats",["Les retailers refusent de les soutenir","Ils ne peuvent pas augmenter le trial","Ils sont payés par les consommateurs"],"Les coupons stimulent la demande et gagnent le soutien des retailers, mais les consommateurs attendent le prochain coupon."],
 ["Un jouet gratuit offert avec un achat et payé par le consommateur est un ?","Self-liquidating premium",["Cash rebate with proof of purchase","Prize drawing needing no skill","Short-term price deal"],"Un premium est un article offert gratuitement ou à bas prix. Self-liquidating : le consommateur le paie."],
 ["Lequel est un publicity tool ?","News release",["Coupon","Product placement","Loyalty program"],"Publicity tools : news release, news conference, public service announcement."]];
LMQFR["BUS2205:18"]=[
 ["Quel promotional element est un flux de communication two-way et customized ?","Personal selling",["Advertising","Public relations","Sales promotion"],"Le personal selling est two-way et adapté à l'acheteur. L'advertising est mass."],
 ["Une incitation de valeur à court terme pour susciter l'intérêt d'achat, c'est ?","Sales promotion",["Publicity","Direct marketing","Advertising"],"La sales promotion offre une incitation à court terme, aux consommateurs et aux intermediaries."],
 ["Que demande l'IMC ?","Un message cohérent sur tous les outils",["Le plus gros budget possible pour l'advertising","Un message différent adapté à chaque media","Abandonner le personal selling pour économiser"],"L'IMC coordonne tous les promotional tools pour un message cohérent."],
 ["Quelle est une faiblesse de l'advertising ?","Un poor feedback de l'audience",["Il ne touche pas de grandes audiences","Il est toujours customized","Il ne peut pas être répété"],"L'advertising touche beaucoup de monde efficacement mais a des coûts absolus élevés et un poor feedback."],
 ["La publicity diffère de l'advertising parce qu'elle est ?","Nonpersonal et indirectement payée",["Payée directement par un sponsor identifié","Un échange personnel two-way","Une baisse de prix à court terme"],"La publicity est une présentation nonpersonal, indirectement payée. L'advertising est payée directement par un sponsor identifié."],
 ["Quelle est une issue du direct marketing ?","Privacy et règles d'opt-in",["Il ne touche pas les clients individuels","Il ne génère ni leads ni commandes","Il n'a besoin d'aucune customer database"],"Le direct marketing repose sur des customer databases, qui soulèvent des questions de privacy et d'opt-in."]];
LMQFR["BUS2205:20"]=[
 ["Un contenu qui invite l'audience à participer, comme un sondage, est ?","Interactive",["Educational","Inspirational","Newsworthy"],"Interactive : invite à participer. Educational : enseigne. Inspirational : motive."],
 ["Une marque recrute des créateurs connus pour défendre ses produits. C'est ?","Influencer marketing",["Product placement in films","Direct marketing by mail","Publicity through news releases"],"L'influencer marketing recrute des influencers pour défendre la marque."],
 ["Un contenu créé par les utilisateurs et public s'appelle ?","User-generated content",["Promotional content from the brand","Content written by influencers","Brand-owned content on its site"],"L'UGC est créé par les utilisateurs, pas par l'entreprise."],
 ["Quel est le but d'un social media marketing program ?","Le customer engagement",["Une fréquence de posts maximale","Remplacer l'advertising","Uniquement des commandes directes"],"Le but est l'interaction et la connexion entre clients et marque."],
 ["Quel moment de post donne le meilleur engagement d'après le cours ?","Lundi avant midi",["Dimanche soir","Samedi après-midi","Vendredi soir"],"Lundi avant midi = meilleur, dimanche = pire, weekend et soirée = faible engagement."],
 ["Comment une marque choisit-elle ses social media ?","Selon les caractéristiques et la taille de l'audience",["Selon la plateforme la moins chère à acheter","Selon la plateforme lancée le plus récemment","Selon les habitudes personnelles du fondateur"],"On évalue les caractéristiques des visiteurs et le nombre de unique visitors, et on compare la taille de l'audience à la market share."]];

/* ===================== Cours complets en franglais (scopés à l'examen) ===================== */
(function(){
const H=(x)=>({t:'h',l:2,x}),h=(x)=>({t:'h',l:3,x}),P=(x)=>({t:'p',x}),L=(x)=>({t:'li',x}),T=(rows)=>({t:'table',rows});
LESSFR['BUS2205:2']=[
P("Week 2 · Objectif : décrire les décisions majeures pour construire une stratégie d'organisation et de marketing, de la planification à l'évaluation. (Dashboards, metrics et organization structure : hors examen.)"),
H("Learning Objectives"),
L("Décrire les trois kinds of organizations et les trois levels of strategy."),
L("Décrire organizational purpose, core values, mission, culture, business, goals et strategies."),
L("Expliquer comment une organisation évalue où elle en est et où elle veut aller."),
L("Les trois étapes de la planning phase du strategic marketing process."),
L("Les composantes de l'implementation phase, puis comment agir sur les deviations."),
P("Opening case : Ben & Jerry's a une mission en trois parties (product mission, economic mission, social mission). Stratégies : regenerative farming, sustainable packaging, Free Cone Day, Fairtrade, certification B-Corp."),
H("1. Kinds of Organizations and Levels of Strategy"),
L("**For-profit organizations : **existent pour gagner un profit."),
L("**Nonprofit organizations : **poursuivent une mission sociale plutôt que le profit."),
L("**Government agencies.**"),
P("Une industry = un groupe d'entreprises aux offres similaires. Dans une organisation, le board of directors supervise trois niveaux de stratégie :"),
T([["Niveau","Focus"],["Corporate level","La direction (CMO inclus) fixe la direction globale pour toutes les SBUs."],["Strategic Business Unit (SBU) level","Chaque business ou division autonome, avec sa mission, ses concurrents et sa stratégie."],["Functional level","Les groupes de spécialistes (marketing, finance) qui créent de la value ; les cross-functional teams relient les départements."]]),
L("**Profit : **ce qui reste quand une firme for-profit soustrait ses dépenses totales de ses revenus totaux ; la récompense du risque pris."),
P("Une stratégie ne peut pas être « all things to all people ». Social entrepreneurship : utiliser des concepts business pour répondre à des besoins sociaux (Earth Cup compostable, Teach For America)."),
H("2. Strategy in Visionary Organizations"),
P("Trois temps : (1) foundation, (2) direction, (3) strategies."),
h("(1) Organizational foundation : Why does it exist ?"),
L("**Organizational purpose : **pourquoi l'organisation existe, quels problèmes elle veut résoudre."),
L("**Core values : **principes fondamentaux, passionnés et durables qui guident la conduite."),
L("**Mission (souvent = vision) : **la fonction de l'organisation dans la société ; claire, concise, porteuse de sens."),
L("**Organizational culture : **les valeurs, idées, attitudes et normes partagées par les membres."),
h("(2) Organizational direction : What will it do ?"),
L("**Business : **le secteur large et sous-jacent de l'offre : « dans quel business sommes-nous vraiment ? » (les business models changent, ex. Uber)."),
L("**Goals / Objectives : **un accomplissement à atteindre, souvent à une date précise (profit, sales, market share, quality, customer satisfaction, social responsibility)."),
L("**Key Performance Indicators (KPIs) : **montrent à quel point les goals sont atteints."),
h("(3) Organizational strategies : How will it do it ?"),
L("**Strategy : **le plan d'action long terme pour offrir une expérience client unique tout en atteignant les goals."),
L("**Business model : **les stratégies pour apporter de la value aux clients."),
L("**Marketing plan : **la feuille de route des actions marketing sur une période (un an, cinq ans)."),
H("3. Setting Strategic Direction : Where Are We Now ? Where Do We Want to Go ?"),
h("A look around : where are we now ?"),
L("**Core competencies : **ce que l'organisation fait de mieux."),
L("**Competitive advantage : **une force unique par rapport aux concurrents."),
L("Comprendre les customer preferences et scanner le competitive landscape (global)."),
h("Growth strategies : la BCG (Business Portfolio) Matrix"),
P("On traite les SBUs/produits comme un portefeuille d'investissements, placés selon le market growth rate (vertical) et le relative market share (horizontal) :"),
T([["Quadrant","Growth","Share","Action typique"],["Stars","High","High","Leaders sur marché en forte croissance : investir pour maintenir/grandir."],["Question marks","High","Low","Potentiel incertain : investir sélectivement ou se désengager (divest)."],["Cash cows","Low","High","Génèrent beaucoup de cash avec peu d'investissement : les « traire » pour financer le reste."],["Dogs","Low","Low","Faible potentiel : désinvestir ou limiter."]]),
h("Diversification analysis (la growth matrix d'Ansoff)"),
T([["Stratégie","Produits","Marchés","Exemple"],["Market penetration","Current","Current","Vendre plus du produit actuel sur le marché actuel (plus de promotion, loyalty programs)."],["Market development","Current","New","Vendre les produits actuels à de nouveaux marchés (nouvelle géographie, nouveau segment)."],["Product development","New","Current","Vendre de nouveaux produits aux clients actuels."],["Diversification","New","New","Nouveaux produits sur de nouveaux marchés (le plus risqué)."]]),
H("4. The Strategic Marketing Process"),
P("**Strategic marketing process = **l'approche par laquelle une organisation alloue ses ressources de marketing mix pour atteindre ses target markets. Quatre principes : les clients sont différents ; ils changent ; les concurrents changent et réagissent ; les ressources sont limitées. Trois phases : Planning → Implementation → Evaluation."),
h("Phase 1 : Planning (3 steps)"),
L("**1. Situation (SWOT) analysis : **faire le point sur où la firme/le produit a été, est, va. SWOT = strengths et weaknesses (internes), opportunities et threats (externes). Actions génériques : s'appuyer sur une strength, corriger une weakness, exploiter une opportunity, éviter une threat."),
L("**2. Market-product focus, customer value proposition et goals : **on segmente le marché (acheteurs aux besoins similaires) et on définit la customer value proposition (l'ensemble des bénéfices promis pour satisfaire les besoins) fondée sur des points of difference (ce qui rend le produit supérieur aux substituts). C'est la base de ton Product P."),
L("**3. Design a marketing program : **mélanger les 4Ps (product, price, promotion, place) en un programme cohérent."),
h("Phase 2 : Implementation"),
L("Obtenir les ressources (people, money, time)."),
L("Définir tasks, responsibilities et deadlines : l'action item list (task / personne responsable / date / deliverable) et le Gantt chart (tâches séquentielles et concurrentes)."),
L("Exécuter le programme : transformer la marketing strategy (le moyen d'atteindre un goal) en marketing tactics (actions opérationnelles quotidiennes). Un plan sans exécution ne vaut rien."),
h("Phase 3 : Evaluation"),
P("On compare les résultats réels au plan pour repérer les deviations ; l'écart entre planifié et réel = le **planning gap**. Positive deviation (mieux que prévu) => on l'exploite. Negative deviation (moins bien que prévu) => on la corrige."),
H("Key definitions"),
T([["Terme","Définition"],["Strategic marketing process","Allouer les ressources de marketing mix pour atteindre les target markets."],["Situation analysis","Faire le point sur le passé récent, le présent et la trajectoire du produit, et les forces externes."],["SWOT analysis","Strengths et weaknesses internes, opportunities et threats externes."],["Business portfolio analysis","Quantifier la performance et les growth targets des SBUs (BCG matrix)."],["Diversification analysis","Chercher la croissance parmi produits/marchés actuels et nouveaux (Ansoff)."],["Marketing strategy","Le moyen d'atteindre un goal."],["Marketing tactics","Les actions opérationnelles quotidiennes."],["Planning gap","L'écart entre résultats planifiés et réels."]])
];
LESSFR['BUS2205:13']=[
H("Learning Objectives"),
L("Nommer les éléments de la pricing decision et son rôle dans le marketing mix."),
L("Identifier les pricing objectives et constraints."),
L("Expliquer comment demand et price elasticity affectent le revenue."),
P("(Calculs de total revenue, total cost et break-even : hors examen.)"),
H("Key Definitions"),
L("**Price : **l'argent ou autre contrepartie (y compris d'autres produits et services) échangé contre la propriété ou l'usage d'un produit ou service."),
L("**Value : **le ratio perceived benefits ÷ price."),
L("**Value pricing : **augmenter en même temps les bénéfices du produit et du service tout en maintenant ou baissant le prix."),
L("**Pricing objectives : **le rôle du prix dans les plans marketing et stratégiques de l'organisation."),
L("**Pricing constraints : **les facteurs qui limitent la fourchette de prix possible."),
L("**Demand curve : **un graphique reliant quantité vendue et prix ; il montre le nombre maximal d'unités vendues à un prix donné."),
L("**Demand factors : **ce qui détermine la willingness and ability to pay : tastes, prix et disponibilité de produits similaires, income."),
L("**Price elasticity of demand : **le % de variation de la quantité demandée par rapport au % de variation du prix."),
H("1. Nature and Importance of Price"),
L("Le prix est l'endroit où toutes les autres décisions business se rejoignent : le client doit accepter de payer, il doit couvrir les opérations et dégager un profit."),
L("Price = ce que le consommateur paie ; value = ce qu'il reçoit. Plus le perceived benefit monte, plus la value monte."),
H("2. Pricing Objectives and Constraints"),
L("**Objectives : **profit (maximize, target return), sales (volume, market share), objectifs social et survival."),
L("**Constraints : **demand, costs, prix des concurrents et capacité des consommateurs à comparer, actions pilotées par les consommateurs ou les revendeurs, considérations légales et éthiques."),
H("3. Estimating Demand and Revenue"),
L("Demand factors : tastes, prix et disponibilité de produits similaires, income."),
L("Un changement de prix = mouvement **le long** de la demand curve ; un changement d'un demand factor = **shift** de la courbe (exemple Red Baron pizza)."),
T([["Elasticity","Effet d'une baisse de prix de 1 %","Effet sur le total revenue"],["Elastic","La quantité monte de plus de 1 %","Le revenue monte quand le prix baisse"],["Inelastic","La quantité monte de moins de 1 %","Le revenue baisse quand le prix baisse"]]),
L("Les necessities sont price inelastic. L'elasticity influence les décisions marketing et de politique publique."),
H("Self-check"),
L("Je sais définir price et value."),
L("Je sais lister les pricing constraints et les trois demand factors."),
L("Je sais distinguer un mouvement le long de la demand curve d'un shift."),
L("Je sais classer une demande en elastic ou inelastic et prédire l'effet sur le revenue.")
];
LESSFR['BUS2205:15']=[
H("Learning Objectives"),
L("Expliquer ce qu'est un marketing channel et pourquoi on a besoin d'intermediaries."),
L("Distinguer channels traditionnels, digital channels et types de vertical marketing systems."),
L("Décrire les facteurs de choix et de gestion d'un marketing channel."),
P("(Channel conflict, logistics et supply chain management : hors examen.)"),
H("Key Definitions"),
L("**Marketing channel : **l'ensemble des individus et firmes qui rendent un produit ou service disponible aux consommateurs ou aux entreprises."),
L("**Intermediaries : **les « middlemen » (agents, brokers, wholesalers, retailers, distributors, dealers) qui créent de la value en assurant des channel functions."),
L("**Agent ou broker : **intermediary légalement autorisé à agir pour le fabricant."),
L("**Wholesaler : **vend à d'autres intermediaries, surtout des retailers. **Retailer : **vend aux consommateurs."),
L("**Direct channel : **le producteur vend directement, sans intermediary."),
L("**Dual distribution : **atteindre des acheteurs différents par des channels différents."),
L("**Strategic channel alliance : **le channel d'une firme sert à vendre les produits d'une autre."),
L("**Multichannel (omnichannel) marketing : **mélanger plusieurs channels de communication et de livraison (BOPUS, BORIS)."),
L("**Vertical marketing system : **un channel géré professionnellement et coordonné centralement pour obtenir des économies et un impact maximal."),
L("**Intensive / Selective / Exclusive distribution : **respectivement un maximum d'outlets ; quelques retailers dans une zone ; un seul retailer dans une zone."),
L("**Direct-to-consumer (D2C) : **le consommateur achète via des media imprimés ou électroniques sans vendeur en face-à-face."),
P("Opening case : Eddie Bauer et sa stratégie multichannel « brick, click, and flip » (magasins, site web, catalogues)."),
H("1. Nature and Importance of Marketing Channels"),
L("Les intermediaries créent de la value : ils assurent des fonctions que le producteur devrait faire lui-même."),
T([["Type de fonction","Activités"],["Transactional","Buying, selling, risk taking"],["Logistical","Assorting, storing, sorting, transporting"],["Facilitating","Financing, grading, marketing information and research"]]),
L("Les channels créent quatre **utilities : **time (quand le consommateur le veut), place (où), form (plus attractif) et possession (aider à en prendre possession)."),
H("2. Channel Structure"),
T([["Consumer products","Business products"],["Producer → Consumer (direct)","Producer → Industrial user (direct)"],["Producer → Retailers → Consumers","Producer → Industrial distributor → Industrial user"],["Producer → Wholesalers → Retailers → Consumers","Producer → Agents → Industrial user"]]),
L("Digital marketing channels : mélange d'intermediaries électroniques et traditionnels ; ils créent aussi time, place, form et possession utility."),
L("D2C : mail order, direct mail, catalogs, telemarketing, websites, home shopping TV. Multichannel : BOPUS (buy online, pick up in-store), BORIS (buy online, return in-store)."),
L("Dual distribution et strategic channel alliances : Cereal Partners Worldwide (General Mills fabrique et vend aux US ; Nestlé distribue dans le monde, 130+ marchés)."),
h("Vertical marketing systems"),
T([["Type","Sens","Exemple"],["Corporate","Un seul propriétaire à plusieurs niveaux : forward integration (le producteur possède l'intermediary) ou backward integration (le retailer possède la fabrication)","Magasins du producteur"],["Contractual","Firmes indépendantes liées par contrat ; le plus répandu","Voluntary chains, retailer cooperatives, franchising"],["Administered","Une firme dominante coordonne les autres par sa taille et son pouvoir","Un grand fabricant ou retailer"]]),
L("Franchising : manufacturer-sponsored retail (concessionnaires auto), manufacturer-sponsored wholesale (embouteilleurs de sodas), service-sponsored retail (hôtels), service-sponsored (services fiscaux)."),
L("Les strategic alliances sont populaires en marketing global : plus faciles et moins chères."),
H("3. Channel Choice and Management"),
L("Trois questions : quel channel donne la meilleure couverture du target market, satisfait le mieux les acheteurs et est le plus profitable ?"),
T([["Coverage","Outlets","Produits typiques"],["Intensive","Un maximum","Convenience products"],["Selective","Plusieurs","Shopping products"],["Exclusive","Un par zone","Specialty products"]]),
L("Besoins des acheteurs : information, convenience, variety, service avant ou après vente. Profitabilité : les marges de chaque membre ; allouer les fonds selon le profit, pas seulement le chiffre d'affaires."),
H("Self-check"),
L("Je sais lister les fonctions en trois groupes et les quatre utilities."),
L("Je sais dessiner les consumer et business channels."),
L("Je sais distinguer corporate, contractual et administered VMS."),
L("Je sais choisir intensive, selective ou exclusive distribution pour un produit.")
];
LESSFR['BUS2205:18']=[
H("Learning Objectives"),
L("Décrire le promotional mix et les cinq promotional elements."),
L("Expliquer les integrated marketing communications (IMC)."),
L("Décrire les étapes pour développer un IMC program."),
L("Expliquer la valeur et les issues du direct marketing."),
P("(Communication process : hors examen.)"),
H("Key Definitions"),
L("**Promotional mix : **la combinaison d'outils de communication pour informer les acheteurs, les persuader d'essayer, puis leur rappeler."),
L("**Integrated marketing communications (IMC) : **coordonner toutes les activités promotionnelles (advertising, personal selling, sales promotion, public relations, direct marketing) pour un message cohérent auprès de toutes les audiences."),
L("**Advertising : **toute forme payante de communication nonpersonal sur une organisation, un produit, un service ou une idée, par un sponsor identifié."),
L("**Personal selling : **flux de communication two-way entre acheteur et vendeur, souvent face-à-face, pour influencer l'achat."),
L("**Public relations : **gestion de la communication qui influence les sentiments, opinions ou croyances des clients, actionnaires, fournisseurs, employés et autres publics."),
L("**Publicity : **présentation nonpersonal et indirectement payée d'une organisation, d'un produit ou d'un service."),
L("**Sales promotion : **une incitation de valeur à court terme pour susciter l'intérêt d'achat."),
L("**Direct marketing : **communication directe avec les consommateurs pour obtenir une réponse : commande, demande d'info ou visite en magasin."),
L("**Online behavioral targeting : **utiliser le comportement en ligne pour personnaliser les bannières et display ads."),
H("1. The Five Promotional Elements"),
L("**Advertising : **mass selling ; payant, nonpersonal, via les mass media."),
L("**Personal selling : **two-way, face-à-face, flexible ; attention au wasted coverage (toucher des gens hors target market)."),
L("**Public relations : **influencer par la publicity, indirectement payée (ex. le Twitter de McDonald's)."),
L("**Sales promotion : **offre à court terme, aux intermediaries autant qu'aux consommateurs finaux."),
L("**Direct marketing : **communication directe via direct mail, catalogs, téléphone, etc."),
T([["Element","Mass / customized","Coût","Forces","Faiblesses"],["Advertising","Mass","Frais d'espace ou de temps","Reach efficace d'un grand nombre","Coûts absolus élevés ; poor feedback"],["Personal selling","Customized","Salaires ou commissions","Feedback immédiat ; très persuasif ; choisit l'audience ; info complexe","Extrêmement cher par exposure ; messages différents selon les vendeurs"],["Public relations","Mass","Aucun paiement direct aux media","Souvent la source la plus crédible","Difficile d'obtenir la coopération des media"],["Sales promotion","Mass","Frais variables","Change le comportement à court terme ; flexible","Facile à abuser ; promotion wars ; facile à copier"],["Direct marketing","Customized","Coût du courrier, téléphone ou ordinateur","Rapide à préparer ; construit la relation","Response rate en baisse ; la gestion de database coûte cher"]]),
H("2. Developing an IMC Program"),
L("Identifier la target audience (demographics, intérêts, préférences, media use, comportements d'achat) et utiliser l'online behavioral targeting."),
L("Une fois le budget fixé : choisir les bons promotional tools, concevoir la promotion, la planifier."),
L("Équilibrer les éléments et coordonner un effort cohérent ; la cible peut être consommateurs, entreprises et intermediaries."),
h("Direct marketing"),
L("Personnalise la communication et crée des interactions one-to-one ; valeur : direct orders, lead generation, traffic generation."),
L("Issues : customer databases, croiser avec l'activité sur les réseaux sociaux, l'e-mail bat la pub sur social media 3 contre 1, opt-in obligatoire dans beaucoup de pays, privacy et lois."),
H("Self-check"),
L("Je sais nommer les cinq éléments et dire si chacun est mass ou customized."),
L("Je sais donner une force et une faiblesse de chaque élément."),
L("Je sais définir l'IMC et expliquer pourquoi la cohérence compte."),
L("Je sais lister la valeur du direct marketing et ses issues de privacy.")
];
LESSFR['BUS2205:19']=[
H("Learning Objectives"),
L("Décrire les trois formes de product advertisements."),
L("Expliquer comment concevoir la pub et choisir les bons media."),
L("Décrire les consumer-oriented sales promotions, avantages et inconvénients."),
L("Expliquer les publicity tools de la public relations."),
H("Key Definitions"),
L("**Product advertisements : **pubs qui vendent un produit ou service : pioneering (informational), competitive (persuasive), reminder."),
L("**Advertising creativity : **originalité et pertinence du message."),
L("**Advertising media : **les moyens de communiquer le message."),
L("**Product placement : **outil de sales promotion : une marque dans un film, une série, un jeu vidéo ou une autre pub."),
L("**Coupon : **offre d'un prix réduit. **Deal : **réduction de prix à court terme."),
L("**Premium : **article offert gratuitement ou à gros rabais ; un self-liquidating premium est payé par le consommateur."),
L("**Sweepstakes : **tirage au sort qui ne demande aucune compétence."),
L("**Publicity tools : **moyens d'obtenir une présentation nonpersonal sans coût direct : news releases, news conferences, public service announcements (PSAs)."),
H("1. Advertising"),
T([["Forme","But","Exemple"],["Pioneering (informational)","Informer sur un nouveau produit","Nouvelle voiture Lucid"],["Competitive (persuasive)","Persuader de choisir cette marque","Surface Pro vs. MacBook Pro"],["Reminder","Renforcer une connaissance existante","Pub de fleurs"]]),
L("Appeals : fear (éviter une expérience négative), sex (attractivité), humor (fun) ; ils se combinent. La plupart des pubs mêlent informational et persuasive. La GenAI sert à améliorer contenu et créativité."),
L("Produire une pub coûte cher (design, artwork, layout peuvent dépasser 500 000 $)."),
h("Selecting the media"),
T([["Medium","Avantages","Inconvénients"],["Television","Énorme audience ; image, son, mouvement ; 96 % des foyers","Coût élevé ; exposition courte ; info complexe difficile ; wasted coverage"],["Radio","Peu cher ; local ; rapide ; 88 % des adultes","Pas de visuel ; exposition courte"],["Magazines","Ciblé ; belles couleurs ; longue durée de vie ; info complexe","Long lead time ; coût relativement élevé"],["Newspapers","Couverture locale ; changements rapides ; peu cher","Courte durée de vie ; couleurs médiocres"],["Internet","Vidéo, audio, interactif ; paid search ; mobile","Options complexes ; advertising fatigue ; impact difficile à mesurer"],["Out-of-home","Peu cher ; local ; exposition répétée","Message court ; faible sélectivité"],["Direct mail","Très sélectif ; personnalisé","Coût élevé par contact ; image de junk mail"]]),
L("Critères de sélection : media habits de l'audience, product attributes, complexité du message, timing, coût. But : maximiser l'exposure, minimiser le coût."),
L("TV : dynamic ad insertion (pubs adaptées à la scène et au viewer), out-of-home TV, infomercials de 30 minutes."),
H("2. Consumer-Oriented Sales Promotions"),
T([["Tool","Objectif","Avantage","Inconvénient"],["Coupons","Stimuler la demande","Soutien des retailers","Les consommateurs retardent leurs achats"],["Deals","Augmenter le trial ; riposter aux concurrents","Réduisent le risque du consommateur","Achats retardés ; baisse de la perceived value"],["Premiums","Créer de la goodwill","Les consommateurs aiment le gratuit","On achète pour le premium"],["Contests","Augmenter les achats ; créer du stock chez les entreprises","Encouragent l'implication","Demandent de la réflexion créative ou analytique"],["Sweepstakes","Faire acheter plus les clients actuels ; limiter le brand switching","Les clients utilisent le produit et le magasin plus souvent","Les ventes retombent ensuite"],["Samples","Encourager le trial","Faible risque pour le consommateur","Coût élevé pour l'entreprise"],["Loyalty programs","Encourager les achats répétés","Créent de la loyalty","Coût élevé"],["Point-of-purchase displays","Augmenter le trial ; soutien en magasin","Bonne visibilité","Difficile d'obtenir les zones à fort trafic"],["Rebates","Encourager l'achat ; stopper une baisse des ventes","Stimulent la demande","Faciles à copier ; volent les ventes futures"],["Product placements","Introduire de nouveaux produits ; montrer l'usage","Message positif dans un cadre non commercial","Peu de contrôle"]]),
L("Product placement : plus de 36 milliards $ par an ; règles de disclosure plus strictes. Contests : le consommateur applique une compétence pour gagner ; sweepstakes : aucune compétence."),
H("3. Public Relations"),
L("Publicity tools : news release (annonce de l'entreprise), news conference (réunion d'information), public service announcement (espace média gratuit). La publicity a souvent plus d'impact que l'advertising."),
L("Pour augmenter la valeur de la promotion : insister sur les relations long terme et augmenter l'auto-régulation."),
H("Self-check"),
L("Je sais classer une pub : pioneering, competitive ou reminder."),
L("Je sais donner deux avantages et deux inconvénients de chaque media."),
L("Je sais nommer les consumer sales promotion tools et un inconvénient de chacun."),
L("Je sais nommer les trois publicity tools.")
];
LESSFR['BUS2205:20']=[
H("Learning Objectives"),
L("Expliquer un social media marketing program et le customer engagement."),
L("Choisir les social media selon l'audience et la part."),
L("Identifier les types de contenu social media et comment planifier les posts."),
P("(Communication process : hors examen.)"),
H("Key Definitions"),
L("**Social media : **media en ligne où les utilisateurs postent commentaires, photos et vidéos, avec souvent un feedback pour identifier les sujets « populaires »."),
L("**User-generated content (UGC) : **contenu créé par les utilisateurs finaux et public (consumer-generated content)."),
L("**Influencer marketing : **identifier et recruter des influencers pour défendre les produits, services et marques d'une entreprise, plutôt que de ne viser que les acheteurs potentiels."),
L("**Social media marketing program : **la partie de l'IMC qui crée et diffuse du contenu en ligne convaincant, qui attire les viewers et les pousse à le partager."),
L("**Customer engagement : **l'interaction et la connexion entre clients et marque via les social media."),
H("1. Social Media Marketing Programs"),
L("Choisir les social media en évaluant les caractéristiques des visiteurs et le nombre de unique visitors. Les instituts d'études et les plateformes fournissent les données. Comparer taille de l'audience et market share."),
L("Pour le contenu : est-il promotional, entertaining ou educational ? Comment complète-t-il l'IMC ?"),
T([["Content type","But"],["Educational","Enseigner"],["Inspirational","Motiver"],["Interactive","Inviter à participer"],["Connecting","Créer une communauté"],["Promotional","Vendre"],["Newsworthy","Donner des news"],["Entertaining","Divertir"]]),
L("La qualité dépend surtout du creative. Scheduling : le meilleur moment est le lundi avant midi (CST) ; le pire jour est le dimanche ; weekend et soir = faible engagement ; les meilleurs moments varient selon la plateforme."),
L("Carmex : le Half-Court Hero Contest (75 000 $ pour un tir depuis le milieu du terrain) est devenu viral ; partenariat avec LeBron James ; leçon : saisir les opportunités, gérer la chance, mélanger social et media traditionnels."),
H("Self-check"),
L("Je sais définir social media, UGC et influencer marketing."),
L("Je sais lister les critères de choix des social media."),
L("Je sais nommer les sept content types."),
L("Je sais dire le meilleur et le pire jour pour poster.")
];
})();

/* ===== Order by where the marks fall (real 2024-26 papers: Section A = 4Ps with differentiation, 30 marks, every paper) ===== */
(function(){
 const ORDER=['2','14','9','19','15','18','8','13','20'].map(n=>'BUS2205:'+n);
 const WHY={
  en:{'BUS2205:2':"Biggest block of marks: Section A Q1 is the 4Ps with differentiation (30 marks) in every real paper. This card is your answer template; the next chapters give the content of each P. SWOT, BCG and Ansoff come free with it. Dashboards, metrics and organization structure are excluded.",
   'BUS2205:14':"Price P of the 30-mark 4Ps case, and a pricing question in 3 of 4 past papers.",
   'BUS2205:9':"Product P of the 4Ps case (value proposition, positioning), plus Section B: positioning and perceptual map in 4 of 4 past papers, segmentation in 3 of 4. Steps 1 and 2 only.",
   'BUS2205:19':"Promotion P of the 30-mark 4Ps case: ads, media, consumer promotions, PR.",
   'BUS2205:15':"Place P of the 30-mark 4Ps case. Channel conflict, logistics and supply chains are excluded.",
   'BUS2205:18':"Promotion P of the 4Ps case, and the IMC question of Section B.",
   'BUS2205:8':"Section B research question in 4 of 4 past papers: focus group versus online survey, and secondary data."},
  fr:{'BUS2205:2':"Le plus gros bloc de points : la Section A Q1 est les 4Ps avec differentiation (30 points) dans chaque vrai paper. Cette carte est ton modèle de réponse ; les chapitres suivants donnent le contenu de chaque P. SWOT, BCG et Ansoff viennent avec. Dashboards, metrics et organization structure hors examen.",
   'BUS2205:14':"Le Price P du case 4Ps de 30 points, et une question de pricing dans 3 annales sur 4.",
   'BUS2205:9':"Le Product P du case 4Ps (value proposition, positioning), plus Section B : positioning et perceptual map dans 4 annales sur 4, segmentation dans 3 sur 4. Steps 1 et 2 seulement.",
   'BUS2205:19':"Le Promotion P du case 4Ps de 30 points : ads, media, consumer promotions, PR.",
   'BUS2205:15':"Le Place P du case 4Ps de 30 points. Channel conflict, logistics et supply chains hors examen.",
   'BUS2205:18':"Le Promotion P du case 4Ps, et la question IMC de la Section B.",
   'BUS2205:8':"Question research de la Section B dans 4 annales sur 4 : focus group vs online survey, et secondary data."}};
 const ASK={
  en:{w:"With reference to the case, identify and explain the marketing strategy (4Ps) of the company and how each P differentiates the brand from its competitors. (Section A, compulsory, 30 marks in the real 2024-26 papers)",kw:"marketing program",
   pts:["Method: read the case first and underline one fact per P. One short paragraph per P, each in three beats: what the firm does (quote the case), why it fits the target customers, how it differs from competitors","Product: what is sold (quality, features, brand, packaging, service) and the customer value proposition with its points of difference (Ch2, Ch9 positioning)","Price: the price level versus competitors and the pricing approach, such as skimming, penetration, prestige or bundle, tied to demand and costs (Ch14, Ch13)","Place: the channels and intermediaries, direct or indirect, distribution intensity, online channels (Ch15)","Promotion: the promotional mix (advertising, PR, sales promotion, personal selling, direct, social media), media and message (Ch18, 19, 20)","Conclude: the four Ps are consistent with each other and with the target segment and positioning"]},
  fr:{w:"En te référant au case, identifie et explique la marketing strategy (4Ps) de l'entreprise et comment chaque P différencie la marque de ses concurrents. (Section A, obligatoire, 30 points dans les vrais papers 2024-26)",
   pts:["Méthode : lis d'abord le case et souligne un fait par P. Un court paragraphe par P, en trois temps : ce que fait l'entreprise (cite le case), pourquoi cela convient aux target customers, en quoi cela diffère des concurrents","Product : ce qui est vendu (quality, features, brand, packaging, service) et la customer value proposition avec ses points of difference (Ch2, Ch9 positioning)","Price : le niveau de prix face aux concurrents et l'approche (skimming, penetration, prestige, bundle), reliée à la demand et aux costs (Ch14, Ch13)","Place : les channels et intermediaries, direct ou indirect, distribution intensity, online channels (Ch15)","Promotion : le promotional mix (advertising, PR, sales promotion, personal selling, direct, social media), media et message (Ch18, 19, 20)","Conclus : les quatre Ps sont cohérents entre eux et avec le target segment et le positioning"]}};
 const TIP={en:"Where the marks fall (real 2024-26 papers): Section A is compulsory, 50 marks. Q1 is the 4Ps with differentiation (30 marks, in every paper). Q2 was the five-stage purchase decision (20 marks), which is Ch5 and is now excluded, so put that time into the 4Ps. Section B is any 2 of 4 questions (25 marks each): segmentation and pricing, positioning and a perceptual map, marketing research, IMC. Hence this order: the 4Ps first (Ch2 template, then Price Ch14, Product via Ch9, Promotion Ch19, Place Ch15), then the Section B topics (Ch9, 18, 8). Questions are balanced across sections, so touch every chapter once.",
  fr:"Où tombent les points (vrais papers 2024-26) : la Section A est obligatoire, 50 points. La Q1 porte sur les 4Ps avec differentiation (30 points, dans chaque paper). La Q2 était le five-stage purchase decision (20 points), qui est le Ch5 et qui est maintenant hors examen : mets ce temps sur les 4Ps. La Section B est 2 questions sur 4 (25 points chacune) : segmentation et pricing, positioning et perceptual map, marketing research, IMC. D'où cet ordre : les 4Ps d'abord (template Ch2, puis Price Ch14, Product via Ch9, Promotion Ch19, Place Ch15), puis les sujets de la Section B (Ch9, 18, 8). Les questions sont équilibrées entre sections : touche chaque chapitre au moins une fois."};
 for(const [L,lang] of [[LM.BUS2205,'en'],[LMFR.BUS2205,'fr']]){
  const by={};L.core.forEach(x=>by[x.k]=x);
  ORDER.forEach(k=>{if(WHY[lang][k])by[k].why=WHY[lang][k]});
  Object.assign(by['BUS2205:2'].ask,ASK[lang]);
  L.core=ORDER.map(k=>by[k]);L.tip=TIP[lang];
 }
 const X=LMEXC['BUS2205:2'];X.t='The 4Ps case: answer template and strategy';X.tfr='Le case 4Ps : modèle de réponse et strategy';
 X.add.push(["4Ps case template",["Product => what is sold, value proposition, points of difference (Ch2, 9)","Price => level vs competitors, approach (Ch14), demand and costs (Ch13)","Place => channels, intermediaries, intensity (Ch15)","Promotion => promotional mix, media, message (Ch18, 19, 20)","For each P: what the firm does, why it fits the target, how it differs from rivals"],0]);
 X.addfr.push(["4Ps case template",["Product => ce qui est vendu, value proposition, points of difference (Ch2, 9)","Price => niveau vs concurrents, approche (Ch14), demand et costs (Ch13)","Place => channels, intermediaries, intensity (Ch15)","Promotion => promotional mix, media, message (Ch18, 19, 20)","Pour chaque P : ce que fait la firme, pourquoi ça convient à la cible, en quoi ça diffère des rivaux"],0]);
})();

/* ===== Priority = frequency x marks, from the 4 real papers (24-25 T1/T2, 25-26 T1/T2). Never-asked content is hidden. ===== */
(function(){
 const DROP=(X,h,k,b)=>{X.h=(X.h||[]).concat(h||[]);X.k=(X.k||[]).concat(k||[]);X.b=(X.b||[]).concat(b||[])};
 /* Ch2: keep the 4Ps template, SWOT, planning and value proposition */
 let X=LMEXC['BUS2205:2'];
 DROP(X,[/Kinds of Organizations/i,/Strategy in Visionary/i,/Setting Strategic Direction/i,/^Phase [23]\b/],[/^3 levels/i,/^Visionary/i,/^BCG/i,/^Growth matrix/i,/^Implementation$/i,/^Evaluation$/i]);
 X.add=X.add.filter(e=>e[0]!=='4Ps case template');X.addfr=X.addfr.filter(e=>e[0]!=='4Ps case template');
 X.top=[["4Ps case template",["Product => what is sold, value proposition, points of difference (Ch2, 9)","Price => level vs competitors, approach (Ch14)","Place => channels, intermediaries, intensity (Ch15)","Promotion => promotional mix, media, message (Ch18, 19)","For each P: what the firm does, why it fits the target, how it differs from rivals"],0]];
 X.topfr=[["4Ps case template",["Product => ce qui est vendu, value proposition, points of difference (Ch2, 9)","Price => niveau vs concurrents, approche (Ch14)","Place => channels, intermediaries, intensity (Ch15)","Promotion => promotional mix, media, message (Ch18, 19)","Pour chaque P : ce que fait la firme, pourquoi ça convient à la cible, en quoi ça diffère des rivaux"],0]];
 X.add.push(["SWOT",["Strengths and weaknesses => internal (brand, resources, skills, product)","Opportunities and threats => external (trends, competitors, regulation, economy)","Format: 2 to 3 items per quadrant taken from the case, then a conclusion: build on strengths, fix weaknesses, exploit opportunities, avoid threats"],3]);
 X.addfr.push(["SWOT",["Strengths et weaknesses => internes (brand, ressources, compétences, produit)","Opportunities et threats => externes (tendances, concurrents, réglementation, économie)","Format : 2 à 3 éléments par quadrant tirés du case, puis une conclusion : s'appuyer sur les strengths, corriger les weaknesses, exploiter les opportunities, éviter les threats"],3]);
 /* Ch8: keep primary vs secondary and the pros and cons that are asked every year */
 X=LMEXC['BUS2205:8'];DROP(X,[/^Step [1245]\b/,/^Question formats/i],[/^Step 1/i,/^Step 2/i,/^Question formats/i,/^Big data/i,/^Steps 4-5/i]);
 X.top=[["Pros and cons (asked every year)",["Focus group, pros => rich insights, you can probe, ideas build on each other","Focus group, cons => small unrepresentative sample, dominant voices, moderator bias, costly per person","Online survey, pros => cheap, fast, wide reach, easy to analyse","Online survey, cons => low response rate, self-selection, no probing","Secondary data, pros => cheap and quick; cons => may be outdated or not tailored to your question"],0],["Primary or secondary?",["Primary => collected new for this project (interviews, feedback sessions, surveys)","Secondary => already recorded by someone else (government projections, published studies)","Trap: a study run by a research centre is secondary for you"],1]];
 X.topfr=[["Pros and cons (asked every year)",["Focus group, pros => insights riches, on peut creuser, les idées se nourrissent","Focus group, cons => petit échantillon non représentatif, voix dominantes, moderator bias, coût élevé par personne","Online survey, pros => peu cher, rapide, large reach, analyse facile","Online survey, cons => faible response rate, self-selection, pas de probing","Secondary data, pros => peu cher et rapide ; cons => parfois périmé ou pas adapté à ta question"],0],["Primary or secondary?",["Primary => collecté neuf pour ce projet (interviews, feedback sessions, surveys)","Secondary => déjà enregistré par quelqu'un d'autre (projections gouvernementales, études publiées)","Piège : une étude d'un research centre est secondary pour toi"],1]];
 /* Ch9: drop CLV and steps 2 to 5 */
 X=LMEXC['BUS2205:9'];DROP(X,[/Customer lifetime value|CLV/i],[/^CLV$/i,/^Steps 1 and 2 only$/i]);
 /* Ch14: keep the four approaches; drop profit/cost approaches and legal */
 X=LMEXC['BUS2205:14'];X.s=[];DROP(X,[/Special Adjustments and Legal/i],[/^Profit-oriented$/i,/^Cost-oriented$/i,/^Legal and ethical$/i],[/price fixing/i,/price discrimination/i]);
 /* Ch15: keep intermediaries, structure, density; add the three channel-choice questions */
 X=LMEXC['BUS2205:15'];DROP(X,[/^Vertical marketing systems/i],[/^Vertical marketing systems$/i],[/vertical marketing/i]);
 X.add=[["Channel choice: 3 questions (asked)",["Target market coverage => intensive (convenience goods), selective (shopping goods), exclusive (specialty goods)","Buyer requirements => information, convenience, variety, service before and after the sale","Profitability => margin of each channel member"],4]];
 X.addfr=[["Channel choice: 3 questions (asked)",["Target market coverage => intensive (convenience goods), selective (shopping goods), exclusive (specialty goods)","Buyer requirements => information, convenience, variety, service avant et après la vente","Profitability => marge de chaque membre du channel"],4]];
 /* Ch18, 19 */
 LMEXC['BUS2205:18']={h:[/^Direct marketing$/i],k:[/^Direct marketing$/i]};
 LMEXC['BUS2205:19']={k:[/^Creativity$/i]};
 /* quizzes: drop never-asked, add asked */
 const drop=(Q,k,ix)=>{Q[k]=Q[k].filter((_,i)=>!ix.includes(i))};
 [LMQ,LMQFR].forEach(Q=>{drop(Q,'BUS2205:14',[3]);drop(Q,'BUS2205:2',[1,2,3]);drop(Q,'BUS2205:15',[2,4,5]);drop(Q,'BUS2205:18',[5])});
 LMQ['BUS2205:2'].push(
  ["Which item belongs in the 'threats' box of a SWOT analysis?","A new rival opening 200 metres away",["A strong brand reputation built over years","A highly trained and loyal sales team","A weak online ordering system"],"Threats and opportunities are external. Strengths and weaknesses are internal."],
  ["In a SWOT analysis, strengths and weaknesses are...","Internal factors, opportunities and threats external",["External factors, opportunities and threats internal","Both internal, as are opportunities and threats","Both external, as are opportunities and threats"],"Strengths and weaknesses come from inside the firm. Opportunities and threats come from its environment."]);
 LMQFR['BUS2205:2'].push(
  ["Quel élément va dans la case « threats » d'une SWOT analysis ?","Un nouveau rival qui ouvre à 200 mètres",["Une forte réputation de marque bâtie sur des années","Une équipe de vente très formée et fidèle","Un système de commande en ligne faible"],"Threats et opportunities sont externes. Strengths et weaknesses sont internes."],
  ["Dans une SWOT analysis, les strengths et weaknesses sont...","Internes, les opportunities et threats externes",["Externes, les opportunities et threats internes","Toutes internes, comme les opportunities et threats","Toutes externes, comme les opportunities et threats"],"Strengths et weaknesses viennent de l'intérieur de la firme. Opportunities et threats viennent de son environnement."]);
 LMQ['BUS2205:15'].push(
  ["Which is a 'buyer requirement' when choosing a channel?","Convenience and after-sale service",["The margin earned by each intermediary","The number of outlets covering the market","The cost of running a warehouse"],"Buyer requirements are what customers want from the channel: information, convenience, variety, service."],
  ["Which three questions guide the choice of a channel?","Target market coverage, buyer requirements, profitability",["Market coverage, brand awareness, price level and packaging","Buyer requirements, product life cycle, media mix and cost","Profitability, supplier power, legal limits and storage"],"Coverage of the target market, buyer requirements and profitability are the three questions."]);
 LMQFR['BUS2205:15'].push(
  ["Laquelle est une « buyer requirement » dans le choix d'un channel ?","Convenience et service après-vente",["La marge de chaque intermediary","Le nombre de points de vente qui couvrent le marché","Le coût d'exploitation d'un entrepôt"],"Les buyer requirements sont ce que les clients attendent du channel : information, convenience, variety, service."],
  ["Quelles sont les trois questions pour choisir un channel ?","Target market coverage, buyer requirements, profitability",["Market coverage, brand awareness, price level et packaging","Buyer requirements, product life cycle, media mix et coût","Profitability, supplier power, limites légales et stockage"],"Couverture du target market, buyer requirements et profitability sont les trois questions."]);
 LMQ['BUS2205:8'].push(
  ["Which is a disadvantage of secondary research?","It may be outdated for your question",["It requires recruiting respondents one by one","It is always costlier than an online survey","It cannot be used next to primary data"],"Secondary data is cheap and quick, but it was not collected for your question and may be outdated."],
  ["In a focus group, what often distorts the results?","A few dominant voices",["A very large sample of respondents","Questions with fixed answer options only","Respondents who never meet each other"],"Dominant voices and moderator bias are classic focus-group weaknesses, alongside a small, unrepresentative sample."]);
 LMQFR['BUS2205:8'].push(
  ["Quel est un inconvénient de la secondary research ?","Elle peut être périmée pour ta question",["Elle demande de recruter les répondants un par un","Elle coûte toujours plus qu'un online survey","Elle ne peut pas être utilisée avec la primary data"],"La secondary data est peu chère et rapide, mais elle n'a pas été collectée pour ta question et peut être périmée."],
  ["Dans un focus group, qu'est-ce qui fausse souvent les résultats ?","Quelques voix dominantes",["Un très grand échantillon de répondants","Des questions à options fixes uniquement","Des répondants qui ne se rencontrent jamais"],"Voix dominantes et moderator bias sont des faiblesses classiques du focus group, avec un petit échantillon non représentatif."]);
 LMQ['BUS2205:9'].push(
  ["Which is NOT a way to segment a consumer market?","By the firm's production capacity",["By lifestyle, values and personality","By age, income and household size","By how often and how much people buy"],"Consumer segmentation variables are geographic, demographic, psychographic and behavioural."]);
 LMQFR['BUS2205:9'].push(
  ["Laquelle n'est PAS une façon de segmenter un marché de consommateurs ?","Par la capacité de production de la firme",["Par lifestyle, valeurs et personnalité","Par âge, revenu et taille du foyer","Par fréquence et volume d'achat"],"Les variables de segmentation sont geographic, demographic, psychographic et behavioral."]);
 /* order, tier labels and tip */
 const ORDER=['2','9','8','14','19','18','15'].map(n=>'BUS2205:'+n);
 const WHY={
  en:{'BUS2205:2':"Tier 1 · 156 marks over 4 papers. The 4Ps with differentiation is Section A Q1, 30 marks, in 4 of 4 papers. A SWOT came in 2 of 4 (20 and 16 marks).",
   'BUS2205:9':"Tier 1 · 141 marks. Positioning and perceptual map in 4 of 4 papers (20, 10, 25, 25 marks), segmentation in 3 of 4 (25, 16, 20). Also your Product P.",
   'BUS2205:8':"Tier 1 · 87 marks. Research in 4 of 4 papers: a full 25-mark question in 3 of them (focus group, online survey, secondary data), primary versus secondary examples in the fourth (12 marks).",
   'BUS2205:14':"Tier 2 · 38 marks. A launch pricing question in 4 of 4 papers (10, 10, 9, 9 marks), the quickest marks to learn. Also your Price P.",
   'BUS2205:19':"Tier 2 · 50 marks together with Ch18. Promotional tactics in 4 of 4 papers (15, 15, 10, 10 marks). Also your Promotion P.",
   'BUS2205:18':"Tier 2 · goes with Ch19. Which promotional elements to use and the IMC plan (24-25 T1 Q3a, T2 Q6a).",
   'BUS2205:15':"Tier 2 · 30 marks. Channel choice in 2 of 4 papers (15 marks each): target market coverage and buyer requirements. Also your Place P."},
  fr:{'BUS2205:2':"Tier 1 · 156 points sur 4 papers. Les 4Ps avec differentiation sont la Section A Q1, 30 points, dans 4 papers sur 4. Une SWOT est tombée 2 fois sur 4 (20 et 16 points).",
   'BUS2205:9':"Tier 1 · 141 points. Positioning et perceptual map dans 4 papers sur 4 (20, 10, 25, 25 points), segmentation dans 3 sur 4 (25, 16, 20). C'est aussi ton Product P.",
   'BUS2205:8':"Tier 1 · 87 points. Research dans 4 papers sur 4 : une question complète de 25 points dans 3 d'entre eux (focus group, online survey, secondary data), des exemples primary vs secondary dans le quatrième (12 points).",
   'BUS2205:14':"Tier 2 · 38 points. Une question de pricing de lancement dans 4 papers sur 4 (10, 10, 9, 9 points), les points les plus rapides à apprendre. C'est aussi ton Price P.",
   'BUS2205:19':"Tier 2 · 50 points avec le Ch18. Promotional tactics dans 4 papers sur 4 (15, 15, 10, 10 points). C'est aussi ton Promotion P.",
   'BUS2205:18':"Tier 2 · va avec le Ch19. Quels promotional elements utiliser et le plan IMC (24-25 T1 Q3a, T2 Q6a).",
   'BUS2205:15':"Tier 2 · 30 points. Channel choice dans 2 papers sur 4 (15 points chacun) : target market coverage et buyer requirements. C'est aussi ton Place P."}};
 const TIP={en:"Priority = how often a topic came × how many marks, counted in the 4 real papers (24-25 and 25-26, T1 and T2). The list below follows that order. Tier 1: the 4Ps case (30 marks, 4 of 4 papers), positioning and perceptual map (4 of 4), segmentation (3 of 4), research (4 of 4, up to 25 marks). Tier 2: launch pricing, promotional tactics, channels. You must answer all of Section A but only 2 of 4 in Section B, so master research and positioning first: they are formulaic and worth 25 marks each. Skip everything that never came.",
  fr:"Priorité = fréquence du sujet × nombre de points, comptés dans les 4 vrais papers (24-25 et 25-26, T1 et T2). La liste suit cet ordre. Tier 1 : le case 4Ps (30 points, 4 papers sur 4), positioning et perceptual map (4 sur 4), segmentation (3 sur 4), research (4 sur 4, jusqu'à 25 points). Tier 2 : pricing de lancement, promotional tactics, channels. Tu dois répondre à toute la Section A mais à seulement 2 questions sur 4 en Section B : maîtrise d'abord research et positioning, ce sont des questions formatées à 25 points. Saute tout ce qui n'est jamais tombé."};
 const SKIP={en:"Not examined (official slide): Ch1, 3, 5, 10 and 11, the excluded parts of Ch2, 8, 9, 13 to 15 and 18 to 20, and all calculations. Never asked in the 4 past papers, so skip: Ch13 price foundations (demand curve, elasticity), Ch20 social media, BCG and Ansoff matrices, organization levels, implementation and evaluation, CLV, question formats, big data, profit- and cost-based pricing, legal aspects of pricing, vertical marketing systems, direct marketing. Ch13 and Ch20 stay under 'If you still have time'.",
  fr:"Hors examen (slide officielle) : Ch1, 3, 5, 10 et 11, les parties exclues des Ch2, 8, 9, 13 à 15 et 18 à 20, et tous les calculs. Jamais tombé dans les 4 papers, donc à sauter : Ch13 price foundations (demand curve, elasticity), Ch20 social media, BCG et Ansoff, niveaux d'organisation, implementation et evaluation, CLV, question formats, big data, pricing basé sur profit et costs, aspects légaux du pricing, vertical marketing systems, direct marketing. Ch13 et Ch20 restent sous « Si tu as encore du temps »."};
 for(const [L,lang] of [[LM.BUS2205,'en'],[LMFR.BUS2205,'fr']]){
  const by={};L.core.forEach(x=>by[x.k]=x);
  ORDER.forEach(k=>{by[k].why=WHY[lang][k]});
  const w=by['BUS2205:2'].ask;w.pts=w.pts.concat(lang==='en'?["Also asked: a SWOT (Yakult, Walmart in Hong Kong): 2 to 3 items per quadrant from the case, then a conclusion"]:["Aussi demandé : une SWOT (Yakult, Walmart à Hong Kong) : 2 à 3 éléments par quadrant tirés du case, puis une conclusion"]);
  const more=lang==='en'?['BUS2205:13','BUS2205:20'].map(k=>by[k]):null;
  L.tip=TIP[lang];L.skip=SKIP[lang];
  if(lang==='en'){L.coreAll=L.core;}
  L.core=ORDER.map(k=>by[k]);
 }
 LM.BUS2205.more=['BUS2205:13','BUS2205:20'];
})();
(function(){
 let X=LMEXC['BUS2205:14'];
 X.f=["Pick the approach: demand-, profit-, cost- or competition-oriented","For a launch: skimming or penetration, justified by the target, the competition and the goal."];
 X.ffr=["Choisis l'approche : demand-, profit-, cost- ou competition-oriented","Pour un lancement : skimming ou penetration, justifié par la cible, la concurrence et l'objectif."];
 LMEXC['BUS2205:2'].r=[/^Business portfolio analysis/i,/^Diversification analysis/i,/^Planning gap/i,/^Marketing strategy$/i,/^Marketing tactics$/i];
 LMEXC['BUS2205:8'].r=[/^Big data/i,/^Data mining/i];
 for(const [L,lang] of [[LM.BUS2205,'en'],[LMFR.BUS2205,'fr']]){
  const a=L.core.find(x=>x.k==='BUS2205:15').ask;
  a.w=lang==='en'?"Recommend a distribution strategy for the product in the case: draw the channel, choose the distribution intensity and justify it with target market coverage, buyer requirements and profitability. (Channel choice came in 2 of 4 papers, 15 marks each)":"Recommande une distribution strategy pour le produit du case : dessine le channel, choisis la distribution intensity et justifie par target market coverage, buyer requirements et profitability. (Channel choice est tombé dans 2 papers sur 4, 15 points chacun)";
  a.pts=a.pts.filter(x=>!/^Vertical marketing/.test(x)).map(x=>/^Justif/.test(x)?(lang==='en'?"Justify with the three questions: target market coverage, buyer requirements (information, convenience, variety, service), profitability of each member":"Justifie avec les trois questions : target market coverage, buyer requirements (information, convenience, variety, service), profitability de chaque membre"):x);
 }
 LMQ['BUS2205:14'].push(["A luxury brand wants buyers to read its high price as a sign of status. Which strategy is this?","Prestige pricing",["Penetration pricing","Odd-even pricing","Price war pricing"],"Prestige pricing sets a high price to signal quality and status. Skimming starts high but then lowers the price."]);
 LMQFR['BUS2205:14'].push(["Une marque de luxe veut que les acheteurs lisent son prix élevé comme un signe de statut. Quelle stratégie ?","Prestige pricing",["Penetration pricing","Odd-even pricing","Price war pricing"],"Le prestige pricing fixe un prix élevé pour signaler qualité et statut. Le skimming démarre haut mais baisse ensuite le prix."]);
})();

/* ===== Scope fix (9 Dec): the slide excludes only the named parts. Ch5, 3, 10 (not the NPD process), 11 and 1 are examined.
   Ranked by how often the topic fell in the 4 real papers. ===== */
(function(){
 const EN=LM.BUS2205,FR=LMFR.BUS2205;
 const add=(L,it)=>{if(!L.core.find(x=>x.k===it.k))L.core.push(it)};
 const A={
  '5':{en:{why:"Tier 1 · the five-stage purchase decision came in 2 of 4 papers (13 marks in 24-25 T1, 20 marks in 25-26 T1). Involvement came in 24-25 T2 (12 marks).",
    ask:{w:"Explain how the firm applies each of the FIVE stages of the consumer purchase decision process to attract its target consumers. Then explain what consumer involvement is and how the strategy changes for high and low involvement. (25-26 T1, 20 marks; 24-25 T1, 13 marks; 24-25 T2, 12 marks)",kw:"purchase decision",
     pts:["Five stages: problem recognition, information search, alternative evaluation, purchase decision, postpurchase behavior","Write one paragraph per stage: what the consumer does there, then what the firm does for its target","Problem recognition: a gap between the ideal and the actual situation. The firm triggers it with ads, trends, events","Information search: memory plus outside sources (personal, public, marketer-dominated). The firm gives reviews, influencers, easy information","Alternative evaluation: criteria and a consideration set. The firm stresses its points of difference","Purchase decision: from whom and when. Easy ordering, promotions, good availability","Postpurchase: satisfaction or cognitive dissonance. Guarantees, follow-up, loyalty program","Involvement = the personal, social and economic importance of the purchase. High: extended problem solving, detailed information, comparison ads, personal selling. Low: routine, keep quality, avoid stockouts, price deals, reminder ads"]}},
   fr:{why:"Tier 1 · le five-stage purchase decision est tombé dans 2 papers sur 4 (13 points en 24-25 T1, 20 points en 25-26 T1). L'involvement est tombé en 24-25 T2 (12 points).",
    ask:{w:"Explique comment l'entreprise applique chacun des CINQ stages du consumer purchase decision process pour attirer ses target consumers. Puis explique ce qu'est l'involvement et comment la strategy change pour un high ou low involvement. (25-26 T1, 20 points ; 24-25 T1, 13 points ; 24-25 T2, 12 points)"}}},
  '3':{en:{why:"Tier 1 · the five environmental forces came in both 25-26 papers (15 marks each: one trend per force, tied to an IMC plan). Most recent pattern, so very likely again.",
    ask:{w:"Identify and analyze ONE major trend in each of the FIVE environmental forces that can guide the integrated marketing communication plan for the event. (25-26 T1 and 25-26 T2, 15 marks each)",kw:"environmental",
     pts:["Five forces: social, economic, technological, competitive, regulatory. The firm cannot control them","Exactly ONE trend per force, in 2 to 3 lines each: the trend, one fact, what it means for the plan","Social: ageing, Gen Z and millennial habits, conscious and green consumers, gender-neutral messages","Economic: inflation and cost of living, consumer confidence, discretionary income, subscriptions","Technological: AI personalisation, e-commerce, social commerce, mobile payment, big data","Competitive: type of competition (oligopoly, monopolistic), barriers to entry, rivals and substitutes, experiences","Regulatory: data privacy, advertising and consumer protection laws, self-regulation","Finish each trend with a link to the plan: message, media, timing or offer"]}},
   fr:{why:"Tier 1 · les five environmental forces sont tombées dans les deux papers 25-26 (15 points chacun : une tendance par force, reliée à un plan IMC). C'est le schéma le plus récent, donc très probable.",
    ask:{w:"Identifie et analyse UNE tendance majeure dans chacune des CINQ environmental forces pour guider le plan d'integrated marketing communication de l'événement. (25-26 T1 et T2, 15 points chacun)"}}},
  '11':{en:{why:"Tier 2 · brand equity and how to build it came in 24-25 T2 (13 marks). The rest of Ch11 (life cycle, branding strategies, packaging) never fell, so read it last.",
    ask:{w:"Explain what brand equity is and discuss its advantages. Then propose two marketing strategies the firm could use to build its brand equity. (24-25 T2, 13 marks)",kw:"brand equity",
     pts:["Brand = a name, phrase, design or symbol that identifies a product and sets it apart from rivals","Brand equity = the added value a brand name gives a product beyond its functional benefits","Advantages: customers pay a premium, loyal repeat buyers, easier new products, power with retailers, the brand can be sold or licensed","Build it: positive awareness and association with the product class, set the brand meaning, get the right response, build intense loyalty","Strategy 1 example: consistent quality and a clear story or certification","Strategy 2 example: loyalty program, influencers, strong customer experience","Link each strategy to the target customers"]}},
   fr:{why:"Tier 2 · brand equity et comment la construire sont tombés en 24-25 T2 (13 points). Le reste du Ch11 (life cycle, branding strategies, packaging) n'est jamais tombé : à lire en dernier.",
    ask:{w:"Explique ce qu'est la brand equity et discute ses avantages. Puis propose deux marketing strategies que l'entreprise pourrait utiliser pour construire sa brand equity. (24-25 T2, 13 points)"}}},
  '10':{en:{why:"Tier 2 · classifying products as convenience, shopping, specialty or unsought came in 24-25 T1 (10 marks). Only the new-product development process is excluded.",
    ask:{w:"Classify the firm's products as convenience, shopping, specialty or unsought products, and explain your reasoning. (24-25 T1, 10 marks)",kw:"convenience",
     pts:["Convenience: bought often, little effort, low price, many outlets, accepts substitutes","Shopping: compares options on price, quality or style, fairly expensive, selective outlets","Specialty: special effort, very expensive, few outlets, very brand loyal, no substitutes","Unsought: not known or not wanted yet, needs awareness","Pick ONE class per product and justify with price, how often bought, effort, brand loyalty","Link to channel intensity: convenience intensive, shopping selective, specialty exclusive"]}},
   fr:{why:"Tier 2 · classer les produits en convenience, shopping, specialty ou unsought est tombé en 24-25 T1 (10 points). Seul le new-product development process est hors examen.",
    ask:{w:"Classe les produits de l'entreprise en convenience, shopping, specialty ou unsought, et explique ton raisonnement. (24-25 T1, 10 points)"}}}
 };
 Object.keys(A).forEach(n=>{const k='BUS2205:'+n;
  add(EN,{k,why:A[n].en.why,ask:A[n].en.ask});
  add(FR,{k,why:A[n].fr.why,ask:A[n].fr.ask})});
 /* order by likelihood */
 const ORDER=['2','9','8','14','19','18','5','3','15','11','10'].map(n=>'BUS2205:'+n);
 [EN,FR].forEach(L=>{const by={};L.core.forEach(x=>by[x.k]=x);L.core=ORDER.filter(k=>by[k]).map(k=>by[k])});
 EN.more=['BUS2205:13','BUS2205:20','BUS2205:1'];
 /* lessons and trims */
 LMEXC['BUS2205:5']={};
 LMEXC['BUS2205:3']={};
 LMEXC['BUS2205:11']={};
 LMEXC['BUS2205:10']={h:[/^3\. The New-Product Development/i],b:[/^\*\*New-product development process\*\*/i,/^\*\*Commercialization\*\*/i,/each step of the new-product development process/i,/seven stages of new-product development/i,/new-product development process/i],k:[/^7 NPD stages$/i],f:['Four classes of consumer products: convenience, shopping, specialty, unsought','New products: newness, why they fail (8 reasons), item, line and mix.'],ffr:['Quatre classes de consumer products : convenience, shopping, specialty, unsought','New products : newness, pourquoi ils échouent (8 raisons), item, line et mix.']};
 /* un-hide never-asked but examined content: it stays in the cards, after the likely points */
 const un=(key,fields,rx)=>{const X=LMEXC[key];fields.forEach(f=>{if(X[f])X[f]=X[f].filter(r=>!rx.some(q=>q.test(r.source)))})};
 un('BUS2205:8',['h','k','r'],[/Step \[1245\]/,/Step 1/,/Step 2/,/Question formats/,/Big data/,/Steps 4-5/,/Data mining/]);
 un('BUS2205:14',['k'],[/Profit-oriented/,/Cost-oriented/]);
 un('BUS2205:15',['h','k','b'],[/Vertical marketing/]);
 LMEXC['BUS2205:18']={};
 LMEXC['BUS2205:19']={};
 /* texts */
 EN.tip="Priority = how often a topic came × how many marks, counted in the 4 real papers (24-25 and 25-26, T1 and T2). Tier 1: the 4Ps case (30 marks, 4 of 4 papers), positioning and perceptual map (4 of 4), research (4 of 4, up to 25 marks), segmentation (3 of 4), then launch pricing and promotion (4 of 4). Next: the five-stage purchase decision (2 of 4, up to 20 marks) and the five environmental forces (both 25-26 papers, 15 marks), then channels (2 of 4). Last: brand equity and product classes (1 of 4 each). You must answer all of Section A but only 2 of 4 in Section B, so master research and positioning first: they are formulaic and worth 25 marks each. Use the Last resort button for blank pages on every topic.";
 FR.tip="Priorité = fréquence du sujet × nombre de points, comptés dans les 4 vrais papers (24-25 et 25-26, T1 et T2). Tier 1 : le case 4Ps (30 points, 4 papers sur 4), positioning et perceptual map (4 sur 4), research (4 sur 4, jusqu'à 25 points), segmentation (3 sur 4), puis pricing de lancement et promotion (4 sur 4). Ensuite : le five-stage purchase decision (2 sur 4, jusqu'à 20 points) et les five environmental forces (les deux papers 25-26, 15 points), puis channels (2 sur 4). En dernier : brand equity et classes de produits (1 sur 4 chacun). Tu dois répondre à toute la Section A mais à seulement 2 questions sur 4 en Section B, donc maîtrise d'abord research et positioning : ce sont des questions formulaïques à 25 points chacune. Utilise le bouton Last resort pour des pages blanches sur chaque sujet.";
 EN.skip="Not examined (official slide), only these parts: Ch2 organization structure, dashboards and metrics. Ch8 sales forecasting. Ch9 steps 3 to 5. Ch10 the new-product development process. Ch13 and 14 steps 5 and 6 (list price policy, special adjustments) and all calculations, including break-even. Ch15 channel conflict, logistics and supply chain. Ch18 to 20 the communication process. Everything else in Ch1, 2, 3, 5, 8, 9, 10, 11, 13, 14, 15, 18, 19 and 20 is examined. Ch1 (value proposition, Ansoff, BCG), Ch13 price foundations and Ch20 social media never fell, so they sit under 'If you still have time'. The Ch2 card keeps only the 4Ps template, SWOT and value proposition (BCG, Ansoff, organization levels never fell).";
 FR.skip="Hors examen (slide officielle), uniquement ces parties : Ch2 organization structure, dashboards et metrics. Ch8 sales forecasting. Ch9 steps 3 à 5. Ch10 le new-product development process. Ch13 et 14 steps 5 et 6 (list price policy, special adjustments) et tous les calculs, break-even compris. Ch15 channel conflict, logistics et supply chain. Ch18 à 20 le communication process. Tout le reste des Ch1, 2, 3, 5, 8, 9, 10, 11, 13, 14, 15, 18, 19 et 20 est examiné. Ch1 (value proposition, Ansoff, BCG), Ch13 price foundations et Ch20 social media ne sont jamais tombés : ils sont sous « S'il te reste du temps ». La carte du Ch2 garde seulement le template 4Ps, la SWOT et la value proposition (BCG, Ansoff, niveaux d'organisation ne sont jamais tombés).";
 /* quizzes */
 const q=(Q,k,a)=>{(Q[k]=Q[k]||[]).push(...a)};
 q(LMQ,'BUS2205:5',[
  ["A shopper sees a friend's new phone and realises hers is outdated. Which stage is this?","Problem recognition",["Information search","Alternative evaluation","Postpurchase behavior"],"Problem recognition is perceiving a gap between the ideal and the actual situation."],
  ["Which describes the consideration set?","The acceptable brands the buyer actually compares",["All brands that exist in the category","The brands the buyer has bought before","The brands shown in the firm's ads"],"The consideration set is the group of acceptable brands compared in the alternative evaluation stage."],
  ["A buyer doubts a costly purchase right after paying. This is...","Cognitive dissonance",["Perceived risk before buying","Stimulus discrimination","Selective retention"],"Cognitive dissonance is the tension felt after a purchase, especially a high-involvement one."],
  ["For a LOW-involvement product, which strategy fits best?","Keep quality, avoid stockouts, use reminder ads",["Detailed information and personal selling","Comparison ads that explain every feature","Long free trials to reduce perceived risk"],"Routine problem solving means little search, so availability, quality and reminders matter most."]]);
 q(LMQFR,'BUS2205:5',[
  ["Une cliente voit le nouveau téléphone d'une amie et réalise que le sien est dépassé. Quel stage ?","Problem recognition",["Information search","Alternative evaluation","Postpurchase behavior"],"La problem recognition est la perception d'un écart entre la situation idéale et la situation réelle."],
  ["Que décrit le consideration set ?","Les marques acceptables que l'acheteur compare vraiment",["Toutes les marques de la catégorie","Les marques déjà achetées","Les marques montrées dans les pubs de la firme"],"Le consideration set est le groupe de marques acceptables comparées à l'alternative evaluation."],
  ["Un acheteur doute d'un achat coûteux juste après avoir payé. C'est...","De la cognitive dissonance",["Du perceived risk avant l'achat","De la stimulus discrimination","De la selective retention"],"La cognitive dissonance est la tension ressentie après un achat, surtout high-involvement."],
  ["Pour un produit LOW-involvement, quelle strategy convient ?","Garder la quality, éviter les stockouts, pubs de rappel",["Information détaillée et personal selling","Comparison ads qui expliquent chaque feature","Longs essais gratuits pour réduire le perceived risk"],"Routine problem solving = peu de recherche, donc disponibilité, qualité et rappels comptent le plus."]]);
 q(LMQ,'BUS2205:3',[
  ["Which list names the five environmental forces?","Social, economic, technological, competitive, regulatory",["Product, price, place, promotion, people","Strengths, weaknesses, opportunities, threats, risks","Political, legal, ethical, cultural, financial"],"Environmental scanning covers social, economic, technological, competitive and regulatory forces."],
  ["Income left after taxes AND necessities is called...","Discretionary income",["Gross income","Disposable income","Nominal income"],"Gross income is total earnings, disposable is after tax, discretionary is after tax and necessities."],
  ["Three big telecom firms control most of a market. This is...","An oligopoly",["Pure competition","Monopolistic competition","A pure monopoly"],"An oligopoly has a few sellers that control most sales."],
  ["Which law targets price discrimination that hurts competition?","Robinson-Patman Act",["Sherman Act","Lanham Act","CAN-SPAM Act"],"The Robinson-Patman Act (1936) prohibits price discrimination that harms competition."]]);
 q(LMQFR,'BUS2205:3',[
  ["Quelle liste nomme les cinq environmental forces ?","Social, economic, technological, competitive, regulatory",["Product, price, place, promotion, people","Strengths, weaknesses, opportunities, threats, risks","Political, legal, ethical, cultural, financial"],"L'environmental scanning couvre les forces social, economic, technological, competitive et regulatory."],
  ["Le revenu restant après impôts ET dépenses essentielles s'appelle...","Discretionary income",["Gross income","Disposable income","Nominal income"],"Gross income = total gagné, disposable = après impôts, discretionary = après impôts et nécessités."],
  ["Trois grands opérateurs télécom contrôlent la majorité du marché. C'est...","Un oligopoly",["De la pure competition","De la monopolistic competition","Un pure monopoly"],"Un oligopoly a quelques vendeurs qui contrôlent l'essentiel des ventes."],
  ["Quelle loi vise la price discrimination qui nuit à la concurrence ?","Robinson-Patman Act",["Sherman Act","Lanham Act","CAN-SPAM Act"],"Le Robinson-Patman Act (1936) interdit la price discrimination qui nuit à la concurrence."]]);
 q(LMQ,'BUS2205:10',[
  ["A Rolex watch, bought rarely with a long search and no substitute accepted, is a...","Specialty product",["Convenience product","Shopping product","Unsought product"],"Specialty products need special effort, are very expensive and have loyal buyers who accept no substitute."],
  ["A brand name put on a new product in a different category is a...","Brand extension",["Line extension","Jump in innovation","Continuous innovation"],"A brand extension uses an existing brand name on a new product; a line extension adds to the same product line."]]);
 q(LMQFR,'BUS2205:10',[
  ["Une montre Rolex, achetée rarement après longue recherche sans substitut accepté, est un...","Specialty product",["Convenience product","Shopping product","Unsought product"],"Les specialty products demandent un effort spécial, sont très chers et les acheteurs loyaux n'acceptent aucun substitut."],
  ["Un nom de marque existant mis sur un nouveau produit d'une autre catégorie est une...","Brand extension",["Line extension","Jump in innovation","Continuous innovation"],"Une brand extension utilise un nom de marque existant sur un nouveau produit ; une line extension ajoute à la même product line."]]);
 q(LMQ,'BUS2205:11',[
  ["Brand equity is...","The added value a brand name gives beyond functional benefits",["The money a firm spends on advertising","The share of the market a brand holds","The legal registration of a brand name"],"Brand equity is the extra value customers see in the name itself, which lets firms charge a premium."],
  ["Which is an advantage of strong brand equity?","Customers accept paying a premium",["The firm no longer needs to advertise","Competitors cannot copy the product","Costs fall in every stage"],"Strong brand equity brings premium prices, loyalty and an easier launch of new products."]]);
 q(LMQFR,'BUS2205:11',[
  ["La brand equity, c'est...","La valeur ajoutée qu'un nom de marque donne au-delà des bénéfices fonctionnels",["L'argent dépensé en publicité","La part de marché d'une marque","L'enregistrement légal d'un nom de marque"],"La brand equity est la valeur supplémentaire que les clients voient dans le nom, ce qui permet un premium."],
  ["Quel est un avantage d'une forte brand equity ?","Les clients acceptent de payer un premium",["La firme n'a plus besoin de faire de pub","Les concurrents ne peuvent pas copier le produit","Les coûts baissent à chaque étape"],"Une forte brand equity apporte des prix premium, de la loyauté et un lancement plus facile de nouveaux produits."]]);
})();
