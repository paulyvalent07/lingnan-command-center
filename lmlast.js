/* Last resort: blank-page questions on every major final-exam topic (English only, like the exam).
   LMLAST[course]=[{id,t,n:chapter,why,q:[{w:question,ctx,pts:[model-answer points to tick]}]}], in order of priority.
   Topics that never came up in the 4 past papers are left out on purpose. */
const LMLAST={BUS2205:[
{id:'p4',t:'The 4Ps case',n:2,why:'30 marks · 4 of 4 papers · certain',q:[
 {w:"Gucci. Identify and explain the 4Ps and how each P makes the brand different from its rivals. (30 marks)",ctx:'Past paper · 30 marks',pts:[
  "Start: the target customer (rich, status and fashion lovers, now also younger buyers)",
  "Product: leather goods and fashion, iconic design and logo, craftsmanship, strong brand story. It sells an identity, not only a bag",
  "Price: very high, prestige pricing. The price itself signals quality and status",
  "Place: own flagship stores in luxury areas, a few selected partners, limited online. Exclusive: never everywhere",
  "Promotion: fashion shows, celebrities and ambassadors, collaborations, social media, PR events. Bolder and trendier image than Hermes or Chanel",
  "Each P: fact, why it fits the target, how it differs from a named rival",
  "End: the 4Ps send one message (luxury, exclusive, trendy)"]},
 {w:"Yakult. Identify and explain the 4Ps and how each P makes the brand different from its rivals. (30 marks)",ctx:'Past paper · 30 marks',pts:[
  "Start: the target (families, health-conscious people, all ages)",
  "Product: small probiotic bottle, one clear health benefit (good bacteria), simple sweet taste, small size and a science story",
  "Price: low price per bottle, affordable for daily use, multipacks",
  "Place: supermarkets and convenience stores, very wide distribution, home delivery in some markets",
  "Promotion: health messages, samples, TV and in-store displays, trust built over many years",
  "Difference from Vitagen or Calpis: scientific story, small daily dose, trusted brand",
  "End: simple, healthy, affordable message in all 4Ps"]},
 {w:"Silk bubble tea. Identify and explain the 4Ps and how each P makes the brand different from its rivals. (30 marks)",ctx:'Past paper · 30 marks',pts:[
  "Start: the target (young people who like trendy drinks). Use the facts of the case first",
  "Product: tea drinks and toppings, choice of sugar and ice, fresh ingredients, seasonal drinks, nice cup and look",
  "Price: middle to premium versus street tea shops, value for money for the quality",
  "Place: shops in busy youth areas (MTR, malls, schools), delivery apps, easy to find",
  "Promotion: Instagram and Xiaohongshu photos, influencers, loyalty points, limited editions",
  "Difference from Chatime, Gong Cha or HEYTEA: name one concrete point per P",
  "End: young, fashionable, convenient message everywhere"]},
 {w:"McDonald's Hong Kong. Identify and explain the 4Ps and how each P makes the brand different from its rivals. (30 marks)",ctx:'Past paper · 30 marks',pts:[
  "Start: the target (families, students, workers, all ages who want a fast, cheap meal)",
  "Product: burgers and sets, breakfast, local menu items, new anniversary item, same quality in every shop",
  "Price: affordable value meals, deals and app coupons, set prices that look low",
  "Place: very many outlets (MTR, malls, streets), delivery, app and kiosks. Convenient",
  "Promotion: TV and digital ads, app offers, collaborations, kids meal toys, anniversary campaign",
  "Difference from KFC, Cafe de Coral, Fairwood: global brand, speed, same taste, strong value",
  "End: fast, cheap, easy message in all 4Ps"]},
 {w:"A brand you choose (for example Pop Mart, Cathay Pacific or Hong Kong Disneyland). Write its 4Ps and one point of difference per P. (30 marks)",ctx:'Likely variant · any new case',pts:[
  "Target: age, income, lifestyle in one line",
  "Product: what is sold, quality, design, brand, packaging, service",
  "Price: level versus rivals and the strategy name (prestige, penetration, value, bundle, price lining)",
  "Place: where and how it is sold, number of outlets, online or offline",
  "Promotion: at least 2 tools with a reason (social media, events, PR, coupons, influencers)",
  "A point of difference for EACH P versus one named rival",
  "Closing line: the 4Ps work together"]}]},

{id:'pos',t:'Positioning and perceptual map',n:9,why:'4 of 4 papers · 7 to 25 marks · very high',q:[
 {w:"Define product positioning and explain why it is important. (7 marks)",ctx:'Past paper',pts:[
  "Positioning: the place a product has in customers' minds, on important attributes, compared with rivals",
  "It helps the brand stand out in a crowded market",
  "It gives a clear image so customers remember what the brand is for",
  "It guides all 4Ps so they match",
  "It helps reach the right target segment",
  "Repositioning: changing that place on purpose. Positioning statement: target, category, points of difference"]},
 {w:"Describe two positioning approaches. Give an example of each. (8 marks)",ctx:'Past paper',pts:[
  "Head-to-head: compete directly on the same key attributes as rivals",
  "Use it when the firm is strong and the market is big. Example: a big brand against another big brand",
  "Differentiation: take a less crowded space with attributes rivals do not own",
  "Use it when the firm is small or new. Example: a niche premium or healthy brand",
  "Link each approach to a brand you know and say the risk"]},
 {w:"Sneakers. Name two key attributes, draw a perceptual map with 4 competitors and explain each position. (10 marks)",ctx:'Past paper',pts:[
  "Two different attributes customers use to compare (for example price and style)",
  "One sentence on why each attribute matters",
  "A drawn cross, both axes labelled low and high, a title",
  "5 dots: your brand and 4 rivals, each named",
  "One reason for each dot (for example Nike high price and performance, Puma mid price and fashion, Skechers lower price and comfort)",
  "The gap in the market and whether the brand should stay or reposition"]},
 {w:"Luxury fashion (Gucci). Define positioning, name two approaches, then draw a perceptual map with 4 rivals. (25 marks)",ctx:'Past paper · 25 marks',pts:[
  "Definition of positioning plus why it matters",
  "Head-to-head and differentiation, each tied to the brand",
  "Two attributes (price level and exclusivity, or classic and trendy) with a reason",
  "Map with brand plus Louis Vuitton, Hermes, Prada, Chanel (or Dior), labelled axes",
  "A reason for every position",
  "Conclusion: where the gap is and the best move"]},
 {w:"Instant noodles. Name two attributes, draw a perceptual map with 4 brands and explain. (25 marks)",ctx:'Past paper · 25 marks',pts:[
  "Attributes: price and taste or premium quality, or healthy and tasty, or cooking time and variety",
  "Why customers care about each",
  "Map: your brand plus 4 rivals, axes with low and high",
  "A reason for each dot (budget brands low price and basic taste, premium brands high price and better taste)",
  "The gap (for example healthy and premium)",
  "Recommend head-to-head or differentiation and why"]},
 {w:"Bubble tea shops in Hong Kong. Draw a perceptual map with 4 rivals and say where a new shop should sit. (15 marks)",ctx:'Likely variant · new industry',pts:[
  "Attributes: price and traditional to modern, or price and tea quality",
  "Reason why customers use them to choose",
  "Map with Chatime, Gong Cha, HEYTEA, Tiger Sugar (or a street shop) and the new shop",
  "A reason for each position",
  "The gap and the move for the new shop",
  "Approach named (head-to-head or differentiation)"]},
 {w:"How do you build a perceptual map? Give the 4 steps. (6 marks)",ctx:'Likely variant',pts:[
  "1 Choose the important attributes of the product class (two become the axes)",
  "2 Find how customers rate rival brands on them",
  "3 Find where customers place your brand",
  "4 Decide whether to reposition to a better, less crowded spot"]}]},

{id:'res',t:'Marketing research',n:8,why:'4 of 4 papers · focus group, online survey, secondary 3 times in a row',q:[
 {w:"MTR. Primary or secondary data? (1) a government population projection (2) customer feedback at a tea meeting (3) a research centre study on demand (4) interviews with MTR staff. (12 marks)",ctx:'Past paper',pts:[
  "Test: was it collected for THIS project? Yes = primary, no = secondary",
  "(1) Secondary: collected earlier for another purpose",
  "(2) Primary: new facts gathered for this project",
  "(3) Secondary for MTR: someone else made it before",
  "(4) Primary: MTR collects it now",
  "Definitions: primary = new facts for this project, secondary = already recorded"]},
 {w:"Star Ferry. Give 2 advantages and 2 disadvantages of using focus groups. (8 marks)",ctx:'Past paper',pts:[
  "Focus group: 8 to 12 people, about 10 guided questions, informal talk",
  "Advantage: deep insight into feelings and reasons",
  "Advantage: you can ask follow-up questions and ideas build on each other",
  "Disadvantage: small group, not representative of all riders",
  "Disadvantage: costly and one loud person can lead the others",
  "Tie to the case: tourists versus residents"]},
 {w:"Peak Tram. Give 2 advantages and 2 disadvantages of using an online survey. (8 marks)",ctx:'Past paper',pts:[
  "Advantage: cheap and fast",
  "Advantage: wide reach, tourists too, and easy to count and compare answers",
  "Disadvantage: low response rate and only certain people answer (self-selected)",
  "Disadvantage: no way to ask why or explain a question",
  "Tie to the case: language and tourists"]},
 {w:"M+ museum. Name one kind of secondary data and give 2 advantages and 2 disadvantages. (9 marks)",ctx:'Past paper',pts:[
  "A kind: government tourism statistics, industry report, past studies or the museum's own visitor records",
  "Advantage: cheap",
  "Advantage: saves time and often reliable",
  "Disadvantage: may be out of date",
  "Disadvantage: may not fit your exact problem or categories"]},
 {w:"A new Hong Kong attraction wants to know why tourists do not visit. Describe the 5 steps of marketing research. (10 marks)",ctx:'Likely variant',pts:[
  "1 Define the problem: objectives, type of research, how success is measured",
  "2 Plan the research: constraints, data needed, method, sample",
  "3 Collect the data: secondary first, then primary",
  "4 Analyse the data and find the results",
  "5 Take action: recommend, carry out, then judge the decision and the process",
  "Name exploratory, descriptive or causal research for the case"]},
 {w:"Name 3 primary research methods (not focus groups or online surveys). Give one advantage and one disadvantage of each. (9 marks)",ctx:'Likely variant',pts:[
  "Observation (people meter, mystery shopper): real behaviour, but it does not show why",
  "Personal or mall-intercept interview: can explain and probe, but costly and slow",
  "Experiment or test market: shows cause and effect, but costly and hard to control",
  "Panel: same people measured again and again, but members may change over time",
  "Social media listening: reads what people say online, but not representative"]},
 {w:"Design a short questionnaire. Name 5 question types and give an example of each. (6 marks)",ctx:'Likely variant',pts:[
  "Open-ended (what do you like?)",
  "Closed yes or no (have you visited?)",
  "Multiple choice (which of these?)",
  "Likert scale (agree to disagree)",
  "Semantic differential (cheap to expensive) and demographic questions (age, income)"]}]},

{id:'prc',t:'Pricing for a launch',n:14,why:'4 of 4 papers · 9 to 10 marks each time',q:[
 {w:"An innovative product that needs explanation is launched. Explain two suitable pricing strategies. (10 marks)",ctx:'Past paper',pts:[
  "Skimming: very high first price, lowered later",
  "Why it fits: early adopters pay for novelty, product is unique, high development cost",
  "Risk: rivals enter, slow sales",
  "Second strategy, for example prestige pricing (high price signals quality) or penetration later",
  "Say what price level each means and name the target"]},
 {w:"Tesla humanoid robot. Explain two pricing strategies. (9 marks)",ctx:'Past paper',pts:[
  "Skimming: high first price for rich early adopters, lower later as rivals arrive",
  "Fit: unique technology, high cost, buyers want to be first",
  "Bundle: robot plus service plan or software, one price",
  "Or prestige pricing: high price shows status and quality",
  "Risk of each, for example slow sales or rivals"]},
 {w:"Cathay Pacific allows pets in the cabin. Explain two pricing strategies. (9 marks)",ctx:'Past paper',pts:[
  "Yield management: price changes with demand, flight and pet size. Space is limited",
  "Peak seasons high, off-peak lower. Risk: customers say it is unfair",
  "Premium or prestige price for a special, careful service",
  "Bundle: pet ticket with priority boarding or a pet kit",
  "Link to target: pet owners who pay for comfort"]},
 {w:"Ocean Park. Suggest pricing strategies for (a) the entrance fee and (b) retail and dining. (10 marks)",ctx:'Past paper',pts:[
  "Entrance fee: yield management (weekday, weekend, early bird) because capacity is fixed",
  "Entrance fee: bundle (ticket plus meal voucher or ride pass)",
  "Retail: odd-even prices and price lining for souvenirs",
  "Dining: set meals as bundles, a cheap drink as a loss leader",
  "Say why each fits families and tourists and one risk"]},
 {w:"A new bubble tea shop opens in a busy area. Choose and justify a pricing strategy. (9 marks)",ctx:'Likely variant',pts:[
  "Penetration: low first price to win share fast (price-sensitive young buyers, easy to copy)",
  "Or value pricing: more benefits at the same price",
  "Odd-even and price lining (small, medium, large)",
  "Bundle (drink plus snack)",
  "Risk: low profit and hard to raise price later",
  "Match to the target and to rivals' prices"]},
 {w:"Define skimming, penetration and prestige pricing. When does each fit? (9 marks)",ctx:'Likely variant',pts:[
  "Skimming: high first price, lowered later. Fits new, unique products and early adopters",
  "Penetration: low first price to win the mass market. Fits price-sensitive buyers, easy-to-copy products",
  "Prestige: high price on purpose to signal quality and status. Fits luxury and status buyers",
  "One risk for each",
  "Mention price lining, odd-even and bundle in one line"]},
 {w:"What must a firm consider before setting a price? Explain elastic and inelastic demand. (8 marks)",ctx:'Likely variant · steps 1 to 4',pts:[
  "Objectives: profit, sales or market share, survival, social",
  "Constraints: demand, costs, rivals' prices, law and ethics",
  "Demand and revenue: how many will buy at each price",
  "Costs, volume and profit, then the approximate price level",
  "Elastic: a price change moves quantity more than the price. Inelastic: less (necessities)"]}]},

{id:'prm',t:'Promotion and IMC',n:18,why:'4 of 4 papers · 10 to 15 marks each time',q:[
 {w:"A new product needs a lot of explaining. Which promotion elements would you use and why? Give a strength and a weakness of each. (15 marks)",ctx:'Past paper',pts:[
  "Personal selling: explains and persuades, instant feedback. Very costly per person",
  "Advertising (pioneering ads): reaches many people at low cost per person. Costly in total, little feedback",
  "Public relations: credible, no direct media payment. Hard to control",
  "Sales promotion (samples, coupons): triggers trial fast. Easy to copy",
  "Direct marketing or social media: one-to-one and measurable. Database and response problems",
  "Pick the mix for this product and say why"]},
 {w:"Ocean Park carnival. Write an IMC plan with 3 promotional tactics. (15 marks)",ctx:'Past paper',pts:[
  "IMC: coordinate all tools so the message is the same everywhere",
  "Target audience and goal (awareness, visits, sales)",
  "Tactic 1: social media and influencers before the event",
  "Tactic 2: early-bird tickets and bundles (sales promotion)",
  "Tactic 3: PR and news release, outdoor and MTR ads",
  "For each tactic: what you do, why it fits the target, one drawback",
  "One theme and message linking them all"]},
 {w:"ACGHK (anime, comics, games fair). Suggest 2 promotional tactics. (10 marks)",ctx:'Past paper',pts:[
  "Target: young fans, collectors, gamers",
  "Tactic 1: influencers and fan communities on social media, short video, user content",
  "Tactic 2: limited merchandise, early-bird and bundle tickets",
  "Possible: collaboration with brands, cosplay events, PR",
  "For each: what, why it fits the target, one drawback"]},
 {w:"Hong Kong Book Fair. Suggest 2 promotional tactics. (10 marks)",ctx:'Past paper',pts:[
  "Target: families, students, readers",
  "Tactic 1: author events and PR (news release, media coverage) for credibility",
  "Tactic 2: coupons, discounts, loyalty or school group offers (sales promotion)",
  "Possible: social media with book influencers, outdoor and MTR ads",
  "For each: what, why it fits the target, one drawback"]},
 {w:"Define IMC and explain why a firm needs it. How is an IMC program built? (10 marks)",ctx:'Likely variant',pts:[
  "IMC: coordinating all promotional tools so the message is consistent and stronger",
  "Why: one clear image, avoids mixed messages, saves money",
  "Steps: target audience, goal, budget, choose tools, design, schedule, measure",
  "Same message across advertising, PR, sales promotion, social media and selling"]},
 {w:"Social media for a launch. Name the content types and explain how to use influencers. (10 marks)",ctx:'Likely variant',pts:[
  "Aim: customer engagement and sharing",
  "7 content types: educational, inspirational, interactive, connecting, promotional, newsworthy, entertaining",
  "Choose the platform by who the users are",
  "User-generated content: made by customers",
  "Influencer marketing: people with followers advocate the brand",
  "Risks: fake enthusiasm, little control, hard to measure"]},
 {w:"Compare TV, radio, magazines, internet and outdoor advertising: one advantage and one drawback each. (10 marks)",ctx:'Likely variant',pts:[
  "TV: huge audience, sound and motion. Costly, short",
  "Radio: cheap, local. No picture",
  "Magazines: targeted, good colour. Slow to prepare, costly",
  "Internet: interactive, many options. Ad fatigue, hard to measure",
  "Outdoor and transit: cheap, repeats. Short message, not selective",
  "Choose by target audience, product, message, timing, cost"]},
 {w:"Name 5 sales promotion tools for consumers and give a drawback of each. (10 marks)",ctx:'Likely variant',pts:[
  "Coupons: boost demand. People delay buying",
  "Deals (short price cuts): increase trial. Lower perceived value",
  "Premiums (free or cheap extra item): goodwill. Buy for the gift only",
  "Contests and sweepstakes: involvement. Sales drop after",
  "Samples: encourage trial. Costly",
  "Also loyalty programs, in-store displays, rebates, product placement"]}]},

{id:'seg',t:'Segmentation',n:9,why:'3 of 4 papers · 15 to 25 marks · high',q:[
 {w:"Define market segmentation. Explain 3 segmentation strategies with an example of each. (15 marks)",ctx:'Past paper',pts:[
  "Segmentation: grouping buyers who have common needs and respond in the same way to marketing action",
  "One product, multiple segments: one mostly unchanged product (books, magazines)",
  "Multiple products, multiple segments: different versions for each segment (car model line-ups)",
  "Segments of one: mass customization, made to order",
  "Say when each fits"]},
 {w:"An upscale restaurant. Choose two segmentation variables and explain how they help. (10 marks)",ctx:'Past paper',pts:[
  "Demographic: high income, business people, ages 30 to 55",
  "Behavioral: dines out often, special occasions, wants quality over price",
  "Geographic: tourists and business districts (if you have time)",
  "Say how each guides menu, price, place and promotion"]},
 {w:"OneDegree pet insurance. Give four ways to segment the pet owner market. (16 marks)",ctx:'Past paper',pts:[
  "Geographic: urban districts with many flats and pet owners",
  "Demographic: age 25 to 45, income, couples and families",
  "Psychographic: the pet is part of the family, health-conscious",
  "Behavioral: vet visits, pets with chronic illness, wants lifetime cover",
  "Link each trait to the product and the message"]},
 {w:"McDonald's launches a new item. Choose the item and the target group using the four types of segmentation. (20 marks)",ctx:'Past paper · 20 marks',pts:[
  "Name ONE item and ONE target group first",
  "Geographic: where the target lives or works and why",
  "Demographic: age, income, family",
  "Psychographic: lifestyle and values",
  "Behavioral: when and how often they buy",
  "Each time link the trait to the item",
  "Closing: why this segment is profitable and reachable"]},
 {w:"Bubble tea in Hong Kong. Segment the market using four bases and choose a target segment. (15 marks)",ctx:'Likely variant',pts:[
  "Geographic: districts with schools, offices, malls, tourist areas",
  "Demographic: age 15 to 30, student or young worker income",
  "Psychographic: trendy, social media lovers, health-conscious or indulgent",
  "Behavioral: heavy users, after school or lunch, loyalty",
  "Pick one segment and say why it is profitable, reachable and different"]},
 {w:"What makes a good segment? What is the 80/20 rule? Name business-to-business segmentation variables. (8 marks)",ctx:'Likely variant',pts:[
  "Easy to identify, profitable, alike inside, different from other segments, reachable",
  "80/20: about 80% of sales come from 20% of customers (heavy users)",
  "B2B: geographic, industry, number of employees, usage rate",
  "Trade-off: synergy versus cannibalization"]}]},

{id:'swot',t:'SWOT',n:2,why:'2 of 4 papers · 16 to 20 marks · high',q:[
 {w:"Yakult. Write a SWOT analysis. (20 marks)",ctx:'Past paper · 20 marks',pts:[
  "Strengths: strong health brand, trusted product, wide distribution, small and cheap",
  "Weaknesses: one main product, sugar content, easy to copy",
  "Opportunities: health trend, ageing and wellness market, new flavours, online sales",
  "Threats: strong rivals, supermarket own brands, changing tastes, rules on health claims",
  "3 items per box from the case with a short reason",
  "Conclusion: build on strengths, correct weaknesses, exploit opportunities, avoid threats"]},
 {w:"Walmart is thinking of entering Hong Kong. Write a SWOT and say whether it should enter. (16 marks)",ctx:'Past paper · 16 marks',pts:[
  "Strengths: low prices, big scale, supply chain, strong global brand",
  "Weaknesses: little local knowledge, big stores do not suit small flats and small spaces",
  "Opportunities: cross-border visitors, online shopping, demand for low prices",
  "Threats: strong local chains, very high rent, loyal customers of local shops",
  "Decision: yes or no first, with the main reasons",
  "Main risk and how to manage it, link to price, place and promotion"]},
 {w:"Ocean Park or Hong Kong Disneyland. Write a SWOT and give a recommendation. (16 marks)",ctx:'Likely variant · new case',pts:[
  "Strengths: strong brand, many attractions, family appeal, location",
  "Weaknesses: high ticket price, crowds, weather, ageing rides",
  "Opportunities: tourism recovery, mainland visitors, events and new attractions, social media",
  "Threats: other attractions and holidays abroad, costs, rules, economy",
  "Conclusion: one clear recommendation tied to the SWOT"]},
 {w:"A local cafe brand you know. Write a SWOT and two actions that follow from it. (12 marks)",ctx:'Likely variant · new case',pts:[
  "Strengths and weaknesses are INSIDE the firm (product, brand, money, skills, people)",
  "Opportunities and threats are OUTSIDE (trends, rivals, law, economy)",
  "3 items per box from the facts",
  "Action 1: use a strength to take an opportunity",
  "Action 2: fix a weakness or avoid a threat"]}]},

{id:'chn',t:'Distribution channels',n:15,why:'2 of 4 papers · 15 marks · medium',q:[
 {w:"State the three questions to ask when choosing a marketing channel and the key factors. (15 marks)",ctx:'Past paper',pts:[
  "1 Coverage of the target market: intensive, selective or exclusive",
  "2 Buyer requirements: information, convenience, variety, service before and after the sale",
  "3 Profitability: the margin each channel member earns",
  "Plan by profit, not only by sales",
  "A short example to show you can use it"]},
 {w:"A beverage firm. Discuss target market coverage and buyer requirements. (15 marks)",ctx:'Past paper',pts:[
  "Water and soft drinks are convenience goods: intensive coverage",
  "Supermarkets, convenience stores, vending machines, restaurants, delivery",
  "A premium or craft drink: selective, shops that fit its image",
  "Buyers want it close and cheap (convenience), some want variety",
  "Information and service: clear labels, easy payment",
  "Margins for retailers must be enough"]},
 {w:"Compare intensive, selective and exclusive distribution with a product example for each. (9 marks)",ctx:'Likely variant',pts:[
  "Intensive: as many outlets as possible. Convenience goods (soft drinks)",
  "Selective: several chosen outlets. Shopping goods (phones, clothes)",
  "Exclusive: one outlet per area. Specialty goods (Rolex, luxury cars)",
  "Why each fits the buyer and the brand image"]},
 {w:"A new premium product (for example a luxury skincare brand). Choose a channel structure and explain. (10 marks)",ctx:'Likely variant · new case',pts:[
  "Direct (own shop, website, app) or via a few retailers",
  "Selective or exclusive coverage to protect the image",
  "Buyer needs: information, service, a good shopping experience",
  "Profit for each member",
  "Multichannel: buy online and pick up in store"]},
 {w:"What do intermediaries do and why are they used? Name the four utilities and the main channel structures. (10 marks)",ctx:'Likely variant',pts:[
  "Agent or broker, wholesaler, retailer, distributor",
  "They do the jobs the maker would otherwise do: buying, selling, risk, sorting, storing, transport, financing, information",
  "4 utilities: time, place, form, possession",
  "Structures: producer to consumer, via retailer, via wholesaler and retailer",
  "Vertical marketing systems: corporate, contractual (franchising), administered"]}]},

{id:'pur',t:'Purchase decision',n:5,why:'2 of 4 papers · 13 to 20 marks · high',q:[
 {w:"Your smartphone stops working. Describe the 5 stages of your purchase decision. (13 marks)",ctx:'Past paper',pts:[
  "1 Problem recognition: a gap between ideal and real (the phone is broken)",
  "2 Information search: memory, friends and family, reviews, ads and sellers",
  "3 Alternative evaluation: criteria (price, battery, camera, brand), a consideration set",
  "4 Purchase decision: from whom and when (shop, online, sale day)",
  "5 Postpurchase behavior: satisfied or not, cognitive dissonance",
  "Apply each stage to your own phone, not only the definition"]},
 {w:"How can Silk use the 5 stages to attract young consumers? (20 marks)",ctx:'Past paper · 20 marks · Section A Q2',pts:[
  "1 Problem recognition: trendy posts and friends create the want. Brand: social media ads, new flavours",
  "2 Information search: Instagram, Xiaohongshu, friends' photos. Brand: influencers, reviews, easy-to-find menu",
  "3 Evaluation: compare price, taste, look and image. Brand: clear points of difference, trial offers",
  "4 Purchase: easy ordering, many outlets, delivery, offers. Brand: app and QR order, coupons",
  "5 Postpurchase: photo-worthy cup, loyalty points, ask for reviews, fix problems fast",
  "Customer does / brand does for each stage, linked to the 4Ps"]},
 {w:"Explain postpurchase behavior and cognitive dissonance. What can a firm do? (8 marks)",ctx:'Likely variant',pts:[
  "Postpurchase: satisfaction or dissatisfaction after buying",
  "Cognitive dissonance: doubt or tension after buying, especially for costly choices",
  "Satisfied customers tell about 3 people, unhappy ones about 9",
  "Firm actions: guarantees, thank-you messages, follow-up, easy returns, reassure with ads",
  "Satisfaction leads to repeat buying and loyalty"]},
 {w:"Name 3 psychological and 3 sociocultural influences on buying, with a marketing use for each. (10 marks)",ctx:'Likely variant',pts:[
  "Motivation (Maslow): match the product to the need level",
  "Perception: selective exposure, comprehension, retention. Make the message simple and repeated",
  "Perceived risk: reduce with trials, guarantees, reviews",
  "Learning, attitudes or lifestyle: change beliefs or add an attribute",
  "Personal influence: opinion leaders, word of mouth, influencers",
  "Reference groups, family roles, culture and subculture, social class"]},
 {w:"Name the situational influences on a purchase and explain consumer touchpoints and journey maps. (6 marks)",ctx:'Likely variant',pts:[
  "Purchase task (gift or own use)",
  "Social surroundings and physical surroundings (store, music)",
  "Time pressure and mood or money at that moment",
  "Touchpoints: all points where the brand meets the customer",
  "Journey map: all touchpoints before, during and after buying"]}]},

{id:'env',t:'Environment forces',n:3,why:'2 of 4 papers · 15 marks both 25-26 papers · high',q:[
 {w:"ACGHK. Identify one major trend in each of the 5 environmental forces to guide its IMC plan. (15 marks)",ctx:'Past paper · 15 marks',pts:[
  "Social: Gen Z and millennials love fandom and collecting; ageing society; green buying",
  "Economic: high cost of living, careful spending, tourist and cross-border spending",
  "Technological: AI personal ads, mobile payment and e-tickets, short video and social commerce",
  "Competitive: many events and online fun compete for the same weekend",
  "Regulatory: stricter data privacy and online advertising rules",
  "For each: name the trend, one fact, what it means for promotion (3 marks each)"]},
 {w:"Hong Kong Book Fair. Identify one major trend in each of the 5 environmental forces, then suggest 2 tactics based on them. (25 marks)",ctx:'Past paper',pts:[
  "Social: reading habits, ageing readers, young people online",
  "Economic: prices and spending power",
  "Technological: e-books, audiobooks, online buying",
  "Competitive: online retailers and other leisure",
  "Regulatory: copyright, privacy",
  "Tactic 1 answers a trend (for example social media for young readers)",
  "Tactic 2 answers another trend (for example early-bird price for careful spenders)"]},
 {w:"A new tourist app for Hong Kong. Give one trend in each force and one tactic that follows. (15 marks)",ctx:'Likely variant · new case',pts:[
  "Social: more independent and young travellers",
  "Economic: price-sensitive tourists, exchange rates",
  "Technological: smartphones, mobile payment, AI",
  "Competitive: other travel apps and booking sites",
  "Regulatory: data privacy and advertising rules",
  "One tactic that clearly uses a trend (for example influencers on social media)"]},
 {w:"Define environmental scanning and list the 5 forces. Which can the firm control? (6 marks)",ctx:'Likely variant',pts:[
  "Scanning: always collecting information about outside events to spot trends",
  "5 forces (SET-CR): social, economic, technological, competitive, regulatory",
  "The firm cannot control them",
  "The 4Ps it can control",
  "Trap: do not mix the two lists"]},
 {w:"Economic forces: define gross, disposable and discretionary income, inflation, recession and consumer confidence. (8 marks)",ctx:'Likely variant',pts:[
  "Gross income: all money earned in a year",
  "Disposable income: after tax, used for necessities",
  "Discretionary income: after tax and necessities, free to spend",
  "Inflation: rising prices and costs. Recession: falling economic activity",
  "Consumer confidence: how people expect their finances to be, watched by marketers"]},
 {w:"Competitive and regulatory forces: name the forms of competition, barriers to entry and the main laws. (8 marks)",ctx:'Likely variant',pts:[
  "Pure competition (many sellers, same product), monopolistic competition (many brands, coffee and tea), oligopoly (few big sellers), monopoly (one)",
  "Barriers to entry make it hard for new firms to enter",
  "Sherman Act (against monopoly), Clayton Act (unfair practices), Robinson-Patman Act (price discrimination)",
  "Other rules: product safety and labels, advertising and privacy law",
  "Self-regulation: industries police themselves"]},
 {w:"Social forces: name the four generation groups with birth years and define multicultural marketing. (6 marks)",ctx:'Likely variant',pts:[
  "Baby Boomers 1946 to 1964",
  "Generation X 1965 to 1980",
  "Millennials 1981 to 1996",
  "Generation Z 1997 to 2010",
  "Multicultural marketing: a mix that reflects the attitudes, language and lifestyles of different groups"]}]},

{id:'inv',t:'Involvement and brand equity',n:5,why:'1 of 4 papers · 12 and 13 marks · medium to high',q:[
 {w:"EcoClean (eco-friendly cleaning brand). Define brand equity, give 3 advantages and 2 ways to build it. (13 marks)",ctx:'Past paper · 13 marks',pts:[
  "Brand equity: the added value a brand name gives a product beyond its functional benefits",
  "Advantage: customers pay a premium",
  "Advantage: loyal customers and repeat sales, easier to launch new products",
  "Advantage: more power with retailers, protection in price wars, can be sold or licensed",
  "Build 1: clear green identity (certificates, recyclable pack, honest story, same message everywhere)",
  "Build 2: customer experience and community (loyalty points, reviews, influencers, refill offers)",
  "Steps: awareness, meaning, response, loyalty"]},
 {w:"Define consumer involvement. How should EcoClean adjust its marketing for high and for low involvement buyers? (12 marks)",ctx:'Past paper · 12 marks',pts:[
  "Involvement: how important a purchase is to the buyer (personal, social, money)",
  "High involvement (extended problem solving): people search a lot",
  "High: give ingredients, certificates, comparisons, staff advice, guarantee",
  "Low involvement (routine): little thinking",
  "Low: price offers, good shelf position, simple message, reminder ads, free samples, never run out",
  "Middle: limited problem solving, show clear key benefits"]},
 {w:"Name the three types of problem solving with an example of each. (6 marks)",ctx:'Likely variant',pts:[
  "Extended: high involvement, long search (a car, a laptop)",
  "Limited: medium involvement, some search (a pair of shoes)",
  "Routine: low involvement, habit (milk, soap)",
  "Say what the marketer does in each"]},
 {w:"Name 6 qualities of a good brand name and the main branding strategies. (8 marks)",ctx:'Likely variant',pts:[
  "Suggests a benefit, memorable, different, positive, fits the image, legal, simple, works in other languages",
  "Multiproduct branding: one name for a product class (line extension, brand extension, co-branding)",
  "Multibranding: a different name per segment",
  "Private branding: the maker uses the reseller's name",
  "Mixed branding and licensing (royalty fee)"]}]},

{id:'prd',t:'Product classification and new products',n:10,why:'1 of 4 papers · 10 marks · medium',q:[
 {w:"A beverage firm sells bottled water, a premium craft drink, a smartphone-controlled water bottle and funeral insurance. Classify each as convenience, shopping, specialty or unsought and explain. (10 marks)",ctx:'Past paper style',pts:[
  "Convenience: bought often with little effort, low price, many outlets (bottled water)",
  "Shopping: compare options, fairly high price, selective outlets (smart bottle)",
  "Specialty: special effort, very high price, loyal buyers, few outlets (premium craft drink for fans)",
  "Unsought: not known or not wanted, needs awareness (insurance)",
  "Give reasons: price, how often bought, effort and brand loyalty",
  "Link to channel: convenience goods need many outlets"]},
 {w:"Why do new products fail? Give 5 reasons and one fix for each. (10 marks)",ctx:'Likely variant',pts:[
  "Small point of difference: make a clear benefit",
  "Unclear target or product idea: define both first",
  "Needs not met: research the customer",
  "Bad timing: watch the market",
  "No access to buyers: build the channel; poor marketing mix or poor quality",
  "Also small market, feature bloat, groupthink"]},
 {w:"Explain continuous, dynamically continuous and discontinuous innovation. Define line extension and brand extension. (8 marks)",ctx:'Likely variant',pts:[
  "Continuous: no new habit to learn (a new flavour)",
  "Dynamically continuous: small change in habits (electric toothbrush)",
  "Discontinuous: new habit to learn (the first smartphone)",
  "Line extension: new item in the same product class",
  "Brand extension: current brand used in a different product class"]},
 {w:"Define product item, product line and product mix. Why does demand for business products come from consumers? (6 marks)",ctx:'Likely variant',pts:[
  "Product item: one product (a single version)",
  "Product line: group of close items",
  "Product mix: all lines of the firm",
  "Business products: components, installations, accessories, supplies, services",
  "Derived demand: business demand comes from consumer demand"]}]}
]};
