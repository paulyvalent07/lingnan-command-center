/* Last resort: knowledge blank pages on every major final-exam topic (English only, like the exam).
   Not cases: each page checks that you hold the knowledge you will need to use on any case.
   LMLAST[course]=[{id,t,n:chapter,why,q:[{w:topic prompt,ctx,pts:[checklist points to tick]}]}], in order of priority.
   Topics that never came up in the 4 past papers are left out on purpose. */
const LMLAST={BUS2205:[
{id:'p4',t:'The 4Ps',n:2,why:'30 marks · 4 of 4 papers · certain',q:[
 {w:"Marketing mix: definition and what each P covers",ctx:'Core',pts:[
  "Marketing mix (4Ps): the controllable factors (product, price, place, promotion) blended into one program",
  "Product: what is sold: quality, design and features, brand, packaging, service, new items",
  "Price: level versus rivals, strategy, deals, value for money",
  "Place: channels, outlets, locations, online or offline, how many outlets",
  "Promotion: advertising, PR, sales promotion, personal selling, direct and social media, events",
  "Marketing program: a plan that integrates the 4Ps for a target market",
  "The 4Ps are controllable, the 5 environment forces are not"]},
 {w:"Customer value proposition and points of difference",ctx:'Core',pts:[
  "Customer value proposition: the cluster of benefits promised to satisfy needs",
  "Points of difference: what makes the product better than substitutes",
  "Customer value: benefits received for the price",
  "Value strategies: best price, best product or best service",
  "Target market: the group the firm aims the program at"]},
 {w:"How to write a 4Ps answer: the method",ctx:'Method',pts:[
  "Read the case and underline one fact per P",
  "Start with 2 lines on who the target customer is",
  "One paragraph per P: fact from the case, why it fits the target, how it differs from a named rival",
  "Sentence: Unlike [rival], [brand] [fact]. This makes it [word] for [target]",
  "End: the 4Ps send the same message",
  "Same case also feeds Q2: target traits (segmentation), rivals (positioning), good and bad points (SWOT)"]},
 {w:"Words to use for each P",ctx:'Vocabulary',pts:[
  "Product: quality, design, taste, fresh, healthy, authentic, craftsmanship, limited edition, signature item",
  "Price: premium, affordable, value for money, discount, set meal, entry level",
  "Place: convenient, easy to find, flagship store, selective, exclusive, delivery, online and offline",
  "Promotion: awareness, engagement, trendy, viral, collaboration, word of mouth, loyal customers",
  "Link words: because, so, this means, as a result, unlike, compared with, this helps the brand to"]}]},

{id:'pos',t:'Positioning and perceptual map',n:9,why:'4 of 4 papers · 7 to 25 marks · very high',q:[
 {w:"Positioning: definitions and why it is important",ctx:'Asked 4 of 4',pts:[
  "Positioning: the place a product has in customers' minds, on important attributes, compared with rivals",
  "Repositioning: changing that place on purpose",
  "Positioning statement: target segment, category, points of difference",
  "Product differentiation: using marketing mix actions so customers see the product as different and better",
  "Why important 1: helps the brand stand out in a crowded market",
  "Why important 2: gives a clear image, so customers remember what it is for",
  "Why important 3: guides all 4Ps so they match, and helps reach the right target"]},
 {w:"The two positioning approaches",ctx:'Asked 4 of 4',pts:[
  "Head-to-head: compete directly with similar products on the same key attributes",
  "Head-to-head fits a strong firm in a big market. Risk: costly fight",
  "Differentiation: take a less crowded space with attributes rivals do not own",
  "Differentiation fits a small or new firm. Risk: small niche",
  "Ways to differentiate: price, quality, design, service, brand image, convenience"]},
 {w:"Perceptual map: the steps and what to write",ctx:'Asked 4 of 4',pts:[
  "Step 1: choose the important attributes of the product class (two become the axes)",
  "Step 2: find how customers rate rival brands on them",
  "Step 3: find where customers place your brand",
  "Step 4: decide whether to reposition to a better, less crowded spot",
  "On paper: a cross, both axes labelled low and high, a title",
  "5 dots: your brand and 4 rivals, named, with a reason for each position",
  "Finish: the gap in the market and stay or move",
  "Pick two attributes that mean different things. Positions are how customers see the brands"]},
 {w:"Attribute pairs by industry (for the axes)",ctx:'Vocabulary',pts:[
  "Luxury fashion: price level and exclusivity; classic and trendy; heritage and modern design",
  "Sneakers: price and style (sport to fashion); comfort and design; durability",
  "Instant noodles: price and taste or premium quality; healthy and tasty; cooking time and variety",
  "Bubble or milk tea: price and traditional to modern; sweet and healthy",
  "Fast food: price and speed; healthy and indulgent. Coffee: price and premium experience",
  "Airline: price and service. Theme park: price and thrill. Supermarket: price and range. Tech: price and innovation"]}]},

{id:'res',t:'Marketing research',n:8,why:'4 of 4 papers · focus group, online survey, secondary 3 times in a row',q:[
 {w:"Primary and secondary data: definitions and the test",ctx:'Asked 4 of 4',pts:[
  "Marketing research: define a problem, collect and analyse information, recommend action",
  "Primary data: new facts collected for this project",
  "Secondary data: facts already recorded before this project",
  "Test: was it collected for THIS project? Yes = primary, no = secondary",
  "Primary examples: own survey, interviews with own staff, feedback you ask for now",
  "Secondary examples: government statistics, industry reports, company records, past studies, Nielsen ratings",
  "Someone else's study made for another purpose is secondary for you",
  "Primary in general: flexible and specific, but costly and slow. Secondary: cheap and fast, but may be old or not a fit"]},
 {w:"Focus group: definition, 2 advantages, 2 disadvantages",ctx:'Asked 3 of 4',pts:[
  "Focus group: 8 to 12 people, about 10 guided questions, informal qualitative talk",
  "Advantage: deep insight into feelings and reasons",
  "Advantage: you can ask follow-up questions and ideas build on each other",
  "Disadvantage: small group, not representative",
  "Disadvantage: costly (room, moderator, gifts); loud people can lead the others; moderator bias"]},
 {w:"Online survey: definition, 2 advantages, 2 disadvantages",ctx:'Asked 3 of 4',pts:[
  "Online survey: questionnaire answered on the internet or an app",
  "Advantage: cheap and fast",
  "Advantage: wide reach (tourists too) and easy to count and compare answers",
  "Disadvantage: low response rate, only some people answer (self-selected)",
  "Disadvantage: no way to ask why or explain a question; rushed or fake answers"]},
 {w:"Secondary research: kinds, 2 advantages, 2 disadvantages",ctx:'Asked 3 of 4',pts:[
  "Kinds: government statistics, industry reports, company records, published studies, news and websites",
  "Advantage: cheap",
  "Advantage: saves time, large and reliable sources",
  "Disadvantage: may be out of date",
  "Disadvantage: may not fit your problem, categories or specific question"]},
 {w:"The 5 steps of marketing research and the 3 types",ctx:'Core',pts:[
  "1 Define the problem: objectives, type of research, measures of success",
  "2 Develop the research plan: constraints, data needed, method, sample",
  "3 Collect the information: secondary first, then primary",
  "4 Develop findings: analyse (for example cross-tabulation)",
  "5 Take action: recommend, carry out, judge the decision and the process",
  "Exploratory: early, vague problem. Descriptive: who, what, where, when. Causal: does A cause B"]},
 {w:"Other primary methods and question types",ctx:'Core',pts:[
  "Observation (people meter, mystery shopper): real behaviour, but not why",
  "Personal, telephone, mail, online, mall-intercept and in-depth interviews",
  "Experiment or test market: change one thing and watch the result",
  "Panel: same people measured again and again",
  "Social media listening and big data (data mining, predictive modelling)",
  "Question types: open-ended, yes/no, multiple choice, Likert scale, semantic differential, usage, demographic"]}]},

{id:'prc',t:'Pricing for a launch',n:14,why:'4 of 4 papers · 9 to 10 marks each time',q:[
 {w:"Skimming, penetration and prestige pricing: definition, when it fits, risk",ctx:'Asked 4 of 4',pts:[
  "Skimming: very high first price, lowered over time",
  "Skimming fits: new, unique product, high development cost, early adopters. Risk: rivals enter, slow sales",
  "Penetration: low first price to win the mass market fast",
  "Penetration fits: price-sensitive buyers, easy-to-copy product. Risk: low profit, hard to raise price later",
  "Prestige: high price on purpose to signal quality and status",
  "Prestige fits: luxury, status buyers. Risk: small market"]},
 {w:"Other pricing tactics: price lining, odd-even, bundle, yield management, target, competition",ctx:'Asked 4 of 4',pts:[
  "Price lining: a few set price points for a line (small, medium, large)",
  "Odd-even: just under a round number (99 not 100)",
  "Bundle: several items for one price (value meal, ticket plus meal)",
  "Yield management: price changes with demand when capacity is fixed (seats, tickets). Peak high, off-peak low. Surge pricing is the same idea; critics say unfair",
  "Target pricing: start from the price customers accept, work back to cost",
  "Competition-oriented: above, at or below market. Loss leader: below cost to bring people in. Price war",
  "Other families: cost-oriented (markup), profit-oriented (target profit, return)"]},
 {w:"The 4 pricing approaches and the methods under each",ctx:'Core · names and meaning only, calculations are out',pts:[
  "Demand-oriented: skimming, penetration, prestige, price lining, odd-even, target, bundle, yield management",
  "Cost-oriented: standard markup (cost plus a markup gives the selling price), cost-plus (percentage of cost, or fixed fee), experience curve pricing",
  "Profit-oriented: target profit (a set yearly profit), target return-on-sales (profit as a set % of sales), target return-on-investment (price set to reach an ROI goal)",
  "Competition-oriented: customary pricing, above-, at- or below-market pricing, loss-leader pricing",
  "Target pricing: start from the price consumers would pay, work back through retailer and wholesaler markups",
  "Cost and profit methods start from the firm's numbers and can ignore demand; demand methods start from the customer",
  "Also know: price war (successive price cuts), fixed-price policy, product line pricing"]},
 {w:"Which strategy fits which situation",ctx:'Core',pts:[
  "New, unique, needs explaining: skimming (and prestige if status). Later penetration when rivals arrive",
  "Limited capacity service: yield management, premium price, bundle",
  "Entrance fee: yield management (weekday, weekend, early bird) and bundle (ticket plus meal)",
  "Retail and dining: odd-even, price lining, bundle, loss leader",
  "Mass food or drink: penetration with odd-even and price lining",
  "Luxury or eco-premium: prestige or value pricing"]},
 {w:"Price foundations: objectives, constraints, demand, elasticity, value",ctx:'Core · steps 1 to 4',pts:[
  "Price: money given for a product. Value: perceived benefits divided by price. Value pricing: more benefits at the same or lower price",
  "Objectives: profit, sales or market share, survival, social",
  "Constraints: demand, costs, rivals' prices, buyers' ability to compare, law and ethics",
  "A price change moves you along the demand curve. A change in taste, income or rivals shifts the curve",
  "Elastic: quantity changes more than the price. Inelastic: less (necessities)",
  "Law: price fixing is illegal. Price discrimination is regulated (Robinson-Patman Act)"]}]},

{id:'prm',t:'Promotion and IMC',n:18,why:'4 of 4 papers · 10 to 15 marks each time',q:[
 {w:"The 5 promotional mix elements: strength and weakness of each",ctx:'Asked 4 of 4',pts:[
  "Promotional mix: the tools used to inform, persuade and remind",
  "Advertising (paid, not personal, mass): efficient reach. Weakness: high total cost, little feedback",
  "Personal selling (two-way, face to face): instant feedback, persuasive, explains complex things. Weakness: very costly per person",
  "Public relations (publicity, indirectly paid): credible, no direct media payment. Weakness: hard to get media cooperation",
  "Sales promotion (short-term offer): changes behaviour fast. Weakness: easy to copy, promotion wars",
  "Direct marketing (direct response): measurable, one-to-one. Weakness: falling response, database cost"]},
 {w:"IMC: definition and how to build the plan",ctx:'Asked 2 of 4',pts:[
  "IMC: coordinating all promotional tools so the message is consistent and stronger",
  "Why: one clear image, no mixed messages, saves money",
  "Target audience (age, interests, media use) and goal (awareness, trial, sales, loyalty)",
  "Budget, then choose the tools, design them and schedule them",
  "Same message across all tools",
  "Per tactic: name it, what you do, why it fits the target, one drawback"]},
 {w:"Advertising: 3 types, appeals and media (advantage and drawback)",ctx:'Core',pts:[
  "Types: pioneering (tell about a new product), competitive (persuade), reminder (keep the brand in mind)",
  "Appeals: fear, sex, humour. Creativity: original and right for the message",
  "TV: huge audience, sound and motion. Costly, short",
  "Radio: cheap, local. No picture. Magazines: targeted, good colour. Slow, costly",
  "Newspapers: local, quick changes. Short life. Internet: interactive, many options. Ad fatigue, hard to measure",
  "Out-of-home and transit: cheap, repeats. Short message. Direct mail: selective. Junk-mail image",
  "Choose by target audience, product, message, timing, cost"]},
 {w:"Consumer sales promotion tools and publicity tools",ctx:'Core',pts:[
  "Coupons: boost demand; people delay buying",
  "Deals (short price cut): increase trial; lower perceived value",
  "Premiums (free or cheap extra item): goodwill; buy for the gift",
  "Contests and sweepstakes: involvement; sales drop after",
  "Samples: encourage trial; costly",
  "Loyalty programs, in-store displays, rebates, product placement",
  "Publicity tools: news release, news conference, public service announcement"]},
 {w:"Social media, influencers and direct marketing",ctx:'Core',pts:[
  "Social media program: create content people share. Aim: customer engagement",
  "7 content types: educational, inspirational, interactive, connecting, promotional, newsworthy, entertaining",
  "Choose a platform by who the users are and how many",
  "User-generated content: made by customers. Influencer marketing: people with followers advocate the brand",
  "Timing: weekday mornings best, weekends worse",
  "Direct marketing: direct orders, leads, traffic. Issues: databases, opt-in rules, privacy"]},
 {w:"Which tools for which situation",ctx:'Core',pts:[
  "New product that needs explaining: personal selling and pioneering ads, PR for trust, samples for trial, website and social media",
  "Event: social media and influencers before, early-bird coupons and bundles, PR and news release, outdoor and MTR ads, on-site samples, loyalty and user content after",
  "Youth target: social media, influencers, short video, limited items",
  "Family target: coupons, bundles, PR, outdoor, loyalty"]}]},

{id:'seg',t:'Segmentation',n:9,why:'3 of 4 papers · 15 to 25 marks · high',q:[
 {w:"Segmentation: definition and the 3 strategies",ctx:'Asked 3 of 4',pts:[
  "Market segmentation: grouping buyers who (1) have common needs and (2) respond in the same way to marketing action",
  "One product, multiple segments: one mostly unchanged product (books, magazines)",
  "Multiple products, multiple segments: different versions for each segment (car model line-ups)",
  "Segments of one (mass customization): made to order, one customer at a time",
  "Market: people with desire and ability to buy. Target market: the segment chosen"]},
 {w:"The 4 segmentation variables and examples",ctx:'Asked 3 of 4',pts:[
  "Geographic: where people live or work (country, district, city, climate)",
  "Demographic: measurable traits (age, gender, income, education, family size)",
  "Psychographic: lifestyle and personality (values, activities, interests, opinions)",
  "Behavioral: what people do (usage rate, loyalty, occasion, benefit sought)",
  "For each: name the trait of the target and link it to the product"]},
 {w:"Good segment, usage rate, B2B, personas, trade-off",ctx:'Core',pts:[
  "Good segment: easy and cheap to identify, profitable, alike inside, different from others, reachable",
  "Usage rate: how much or how often people buy. 80/20 rule: about 80% of sales come from 20% of customers",
  "B2B variables: geographic, industry, number of employees, usage rate",
  "Personas: made-up typical customers that bring data to life",
  "Trade-off: synergy versus cannibalization (new offer steals own sales)"]}]},

{id:'swot',t:'SWOT',n:2,why:'2 of 4 papers · 16 to 20 marks · high',q:[
 {w:"SWOT: definition and what to do with each box",ctx:'Asked 2 of 4',pts:[
  "Strengths and weaknesses: INSIDE the firm (brand, product, money, skills, people)",
  "Opportunities and threats: OUTSIDE the firm (market, trends, rivals, law, economy)",
  "Build on a strength, correct a weakness, exploit an opportunity, avoid a threat",
  "SWOT is step 1 of planning (situation analysis)",
  "How to write: 3 items per box from the facts with a short reason, then a conclusion in 3 lines",
  "Decision question: yes or no first, main supporting points, main risk and how to manage it"]},
 {w:"Idea bank for the four boxes",ctx:'Vocabulary',pts:[
  "Strengths: strong brand, quality, loyal customers, good locations, low cost, technology, wide range",
  "Weaknesses: high price, narrow range, small scale, one main product, weak online presence, little local knowledge",
  "Opportunities: tourism, cross-border visitors, online shopping and delivery, health trend, social media, young consumers",
  "Threats: strong local rivals, high rent and costs, price war, changing tastes, rules, weak economy"]}]},

{id:'chn',t:'Distribution channels',n:15,why:'2 of 4 papers · 15 marks · medium',q:[
 {w:"The 3 questions when choosing a channel and the key factors",ctx:'Asked 2 of 4',pts:[
  "1 Coverage of the target market: intensive, selective or exclusive",
  "2 Buyer requirements: information, convenience, variety, service before and after the sale",
  "3 Profitability: the margin each channel member earns",
  "Plan by profit, not only by sales"]},
 {w:"Intensive, selective and exclusive distribution",ctx:'Asked 2 of 4',pts:[
  "Intensive: as many outlets as possible. Convenience goods (water, soft drinks)",
  "Selective: several chosen outlets. Shopping goods (phones, clothes)",
  "Exclusive: one outlet per area. Specialty goods (luxury watches, cars)",
  "Convenience goods need many outlets; premium image needs fewer"]},
 {w:"Marketing channel, intermediaries, functions, utilities",ctx:'Core',pts:[
  "Marketing channel: firms that make a product available to consumers or business users",
  "Agent or broker (acts for the maker), wholesaler (sells to retailers), retailer (sells to consumers), distributor, dealer",
  "Functions: buying, selling, risk; sorting, storing, transport; financing, grading, information",
  "4 utilities: time, place, form, possession"]},
 {w:"Channel structures and systems",ctx:'Core',pts:[
  "Consumer: producer to consumer; via retailer; via wholesaler and retailer; with agents",
  "Business: producer to user; via distributor; via agents",
  "Direct-to-consumer: own shop, website, app, catalog, phone",
  "Multichannel: for example buy online pick up in store (BOPUS)",
  "Dual distribution: reach different buyers by different channels",
  "Vertical marketing systems: corporate (one owner), contractual (franchising), administered (led by a powerful member)"]}]},

{id:'pur',t:'Purchase decision and consumer behavior',n:5,why:'2 of 4 papers · 13 to 20 marks · high',q:[
 {w:"The 5 stages of the purchase decision",ctx:'Asked 2 of 4',pts:[
  "1 Problem recognition: a gap between ideal and real situation",
  "2 Information search: inside (memory) and outside: personal (friends, family), public (reviews, media), marketer (ads, sellers)",
  "3 Alternative evaluation: criteria, narrow to a consideration set of acceptable brands",
  "4 Purchase decision: choose from whom and when to buy",
  "5 Postpurchase behavior: satisfied or not; cognitive dissonance",
  "For each stage the firm can act: ads, reviews, clear differences, easy ordering, follow-up"]},
 {w:"Postpurchase behavior and cognitive dissonance",ctx:'Core',pts:[
  "Cognitive dissonance: doubt or tension after buying, especially for costly choices",
  "Satisfied customers tell about 3 people, unhappy ones about 9",
  "About 90% of unhappy customers do not buy again",
  "Firm actions: guarantees, thank-you messages, follow-up, easy returns, reassuring ads",
  "Satisfaction leads to repeat buying and loyalty"]},
 {w:"Psychological influences on consumer behavior",ctx:'Core',pts:[
  "Motivation (Maslow): physiological, safety, social, esteem, self-actualization",
  "Perception: selective exposure, comprehension, retention",
  "Perceived risk: reduce with free trial, guarantee, reviews, endorsements, clear instructions",
  "Learning: drive, cue, response, reinforcement. Brand loyalty: repeat buying of one brand",
  "Attitude: learned like or dislike. Change it by changing beliefs, changing importance, or adding an attribute",
  "Lifestyle and VALS: ideals, achievement, self-expression, shaped by resources"]},
 {w:"Sociocultural and situational influences, touchpoints",ctx:'Core',pts:[
  "Opinion leaders and word of mouth (basis of influencer marketing)",
  "Reference groups: associative, aspiration, dissociative",
  "Social class; family roles (information gatherer, influencer, decision maker, purchaser, user)",
  "Culture and subculture",
  "Situational: purchase task, social surroundings, physical surroundings, time, mood and money at that moment",
  "Touchpoints: all points where the brand meets the customer. Journey map: all touchpoints before, during and after buying"]}]},

{id:'env',t:'Environment forces',n:3,why:'2 of 4 papers · 15 marks in both 25-26 papers · high',q:[
 {w:"Environmental scanning and the 5 forces",ctx:'Asked 2 of 4',pts:[
  "Environmental scanning: always collecting information about outside events to spot and understand trends",
  "5 forces (SET-CR): social, economic, technological, competitive, regulatory",
  "The firm cannot control them. It controls the 4Ps. Do not mix the two lists",
  "Answer shape: name ONE trend per force, one fact, what it means for the plan"]},
 {w:"Social forces: demographics, generations, culture",ctx:'Core',pts:[
  "Demographics: age, gender, ethnicity, income, occupation",
  "Baby Boomers 1946 to 1964; Generation X 1965 to 1980; Millennials 1981 to 1996; Generation Z 1997 to 2010",
  "Culture: values, ideas and attitudes learned and shared in a group",
  "Multicultural marketing: a mix that reflects the attitudes, language and lifestyles of different groups",
  "Trends: ageing, gender-neutral messages, green and conscious buying, value consciousness"]},
 {w:"Economic forces: macro and consumer income",ctx:'Core',pts:[
  "Inflation: rising prices and costs. Recession: falling economic activity",
  "Consumer confidence: how people expect their own finances to be, watched by marketers",
  "Gross income: all money earned in a year",
  "Disposable income: after tax, used for necessities",
  "Discretionary income: after tax and necessities, free to spend on extras"]},
 {w:"Technological forces",ctx:'Core',pts:[
  "E-commerce: new companies, convenience, choice, interactivity, customer control",
  "Internet of Things: connected smart devices that give behaviour data",
  "Social media: user-generated content, used for advertising",
  "Artificial intelligence: personalisation, dynamic pricing, chatbots, generative content",
  "Big data and marketing analytics: very large data sets studied to judge performance"]},
 {w:"Competitive and regulatory forces",ctx:'Core',pts:[
  "Pure competition: many sellers, same product. Monopolistic competition: many brands (coffee, tea). Oligopoly: few big sellers (telecom). Monopoly: one seller",
  "Barriers to entry make it hard for new firms to enter; also power of buyers and suppliers, rivals, substitutes",
  "Sherman Act (against monopoly), Clayton Act (unfair practices), Robinson-Patman Act (price discrimination)",
  "Other rules: product safety and labels, advertising and privacy law",
  "Self-regulation: industries police themselves"]},
 {w:"Trend ideas for each force (Hong Kong examples)",ctx:'Vocabulary',pts:[
  "Social: Gen Z and millennial fandom and collecting; ageing society; green buying",
  "Economic: high cost of living, careful spending, tourist and cross-border spending, subscriptions",
  "Technological: AI personal ads, mobile payment and e-tickets, short video and social commerce",
  "Competitive: many events and online fun compete for the same weekend; new local and mainland brands; shift to experiences",
  "Regulatory: stricter data privacy and online advertising rules; consumer protection on prices; less plastic"]}]},

{id:'inv',t:'Involvement and brand equity',n:5,why:'1 of 4 papers · 12 and 13 marks · medium to high',q:[
 {w:"Involvement and the 3 types of problem solving",ctx:'Asked 1 of 4',pts:[
  "Involvement: how important a purchase is to the buyer (personal, social, money)",
  "Extended problem solving (high): long search. Give detailed information, comparison ads, trained sellers, guarantees",
  "Limited problem solving (medium): some search, few brands. Show clear key benefits and deals",
  "Routine problem solving (low): habit. Keep quality, never run out, use price, displays, reminder ads, samples"]},
 {w:"Brand equity: definition, advantages, how to build it",ctx:'Asked 1 of 4',pts:[
  "Brand: a name, phrase, design or symbol that identifies a product and sets it apart",
  "Brand equity: the added value a brand name gives a product beyond its functional benefits",
  "Advantage: customers pay a premium; loyal customers and repeat sales",
  "Advantage: easier to launch new products; more power with retailers; protection in price wars; can be sold or licensed",
  "Build it: 1 awareness and positive link to the product class. 2 set the brand meaning. 3 get the right response (trust, feelings). 4 build strong loyalty",
  "Ways: consistent message, quality, certificates or story, customer experience, loyalty program, reviews, influencers"]},
 {w:"Brand names and branding strategies",ctx:'Core',pts:[
  "Good brand name: suggests a benefit, memorable, different, positive, fits the image, legal, simple, works in other languages",
  "Brand personality: human traits linked to a brand. Brand purpose: why the brand exists",
  "Multiproduct branding: one name for a product class (line extension, brand extension, subbranding, co-branding)",
  "Multibranding: a different name per segment",
  "Private branding: the maker uses the reseller's name. Mixed branding: both",
  "Licensing: a contract to use a brand name for a royalty fee"]}]},

{id:'prd',t:'Product classification and new products',n:10,why:'1 of 4 papers · 10 marks · medium',q:[
 {w:"Consumer product classes: convenience, shopping, specialty, unsought",ctx:'Asked 1 of 4',pts:[
  "Convenience: bought often, little effort, low price, many outlets (water, soap). Accept substitutes",
  "Shopping: compare options, fairly high price, selective outlets (phones, flights). Prefer brands but accept substitutes",
  "Specialty: special effort, very high price, very few outlets (Rolex). Very loyal, no substitutes",
  "Unsought: not known or not wanted (burial insurance). Needs awareness",
  "How to decide: price, how often bought, effort, brand loyalty",
  "Link to channel: convenience goods need many outlets"]},
 {w:"New products: newness, extensions, why they fail",ctx:'Core',pts:[
  "Continuous: no new habit. Dynamically continuous: small change. Discontinuous: new habit to learn",
  "Line extension: new item in the same product class. Brand extension: current brand in a different product class",
  "Failure: small point of difference",
  "Failure: unclear target or product idea; needs not met; bad timing",
  "Failure: no access to buyers; poor marketing mix; small market; poor quality",
  "Also feature bloat and groupthink"]},
 {w:"Product item, line, mix; business products",ctx:'Core',pts:[
  "Product item: one version. Product line: group of close items. Product mix: all lines of the firm",
  "Business products: components, installations, accessories, supplies, services",
  "Derived demand: business demand comes from consumer demand"]}]}
]};
