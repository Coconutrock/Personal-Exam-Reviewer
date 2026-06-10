// PrepForge E-commerce Exam Prep Pro - JavaScript Controller

// --- E-COMMERCE QUESTIONS DATABASE (EXTRACTED FROM MATERIALS PDFS) ---
const QUESTIONS_DB = {
    "6": [ // Chapter 6: Marketing & Advertising
        {
            id: "ch6_q1",
            question: "Which two factors are identified as the most important in shaping a consumer's decision to purchase online?",
            options: ["Brand name and social emulation", "Utility and trust", "Latency and website usability", "Demographics and product pricing"],
            correct: "B",
            explanation: "According to Slide 177-179, utility (better prices, convenience, speed) and trust (credibility, ease of use, honesty, delivery reputation) are the two most critical drivers of online purchasing decisions."
        },
        {
            id: "ch6_q2",
            question: "In the 5-stage consumer decision process, which stage is primarily supported by online Search Engine Marketing (SEM)?",
            options: ["Post-purchase contact", "Awareness of need", "Evaluation of alternatives", "Search for more information"],
            correct: "D",
            explanation: "In the five-stage consumer decision process (Slide 80-87), search engine marketing is highly effective for Stage 2 ('Search for more information') to help intentional, goal-oriented consumers find vendors."
        },
        {
            id: "ch6_q3",
            question: "Which display advertising format is identified in the slides as being far more effective than other display formats?",
            options: ["Banner ads", "Native advertising", "Video ads", "Rich media graphic banners"],
            correct: "C",
            explanation: "Slide 340-343 explicitly notes that video ads are 'far more effective than other display formats' due to richer engagement."
        },
        {
            id: "ch6_q4",
            question: "What is 'Clickstream Behavior'?",
            options: ["The rate at which email campaigns generate checkout clicks", "The digital trail consumers establish as they move about the web", "The latency of website servers during a checkout click", "An automated bidding mechanism on digital ad networks"],
            correct: "B",
            explanation: "Slide 106 defines clickstream behavior as the digital trail that consumers establish as they move about the web."
        },
        {
            id: "ch6_q5",
            question: "What is the standard click-through rate (CTR) for direct e-mail marketing campaigns sent to interested users?",
            options: ["Under 0.5%", "Around 3% to 4%", "Exactly 10%", "Between 15% and 20%"],
            correct: "B",
            explanation: "Slide 393 details that direct e-mail marketing to interested users is inexpensive and generates average click-through rates of around 3% to 4%."
        },
        {
            id: "ch6_q6",
            question: "Which pricing strategy involves creating multiple versions of information goods and selling essentially the same product to different segments at different prices?",
            options: ["Price discrimination", "Versioning", "Bundling", "Dynamic pricing"],
            correct: "B",
            explanation: "Slide 500 defines versioning as creating multiple versions of information goods and selling essentially the same product to different market segments at different prices."
        },
        {
            id: "ch6_q7",
            question: "Which technology collects a firm's transactional and customer data in a single location for offline analysis?",
            options: ["Relational database", "Data warehouse", "Data lake", "Web transaction log"],
            correct: "B",
            explanation: "Slide 610 explains that a data warehouse collects a firm's transactional and customer data in a single location for offline analysis by marketers and managers."
        },
        {
            id: "ch6_q8",
            question: "What occurs during 'Click Fraud' in search engine advertising?",
            options: ["A bot automatically redirects search engine queries to competitor sites", "A competitor clicks on search ads to force the advertiser to pay without making legitimate purchases", "A browser extension blocks sponsored banner placements", "An advertiser charges publishers for views that never actually occurred"],
            correct: "B",
            explanation: "Slide 324 defines click fraud as occurring when a competitor or publisher clicks on search engine results and ads, forcing the advertiser to pay for the click even though it is not legitimate."
        },
        {
            id: "ch6_q9",
            question: "What is a 'Data Lake'?",
            options: ["A subset of a data warehouse in which summarized data is placed", "A database of transactional logs for mobile devices", "A repository of raw unstructured or structured data that has not yet been analyzed", "An offline server containing customer demographic profiles"],
            correct: "C",
            explanation: "Slide 610 defines a data lake as a repository of raw unstructured or structured data that has not yet been analyzed."
        },
        {
            id: "ch6_q10",
            question: "Which of the following is the process of attracting and converting strangers or prospects who have indicated interest in your company's product or service?",
            options: ["Affiliate marketing", "Lead generation", "Behavioral targeting", "Contextual advertising"],
            correct: "B",
            explanation: "Slide 259 defines lead generation as the process of attracting and converting strangers or prospects into individuals who have indicated interest in your company's product or service."
        },
        {
            id: "ch6_q11",
            question: "According to 2022 statistics, approximately how many people in the United States have Internet access?",
            options: ["150 million", "200 million", "300 million", "450 million"],
            correct: "C",
            explanation: "Slide 28 details that around 300 million in the U.S. have Internet access in 2022."
        },
        {
            id: "ch6_q12",
            question: "Which demographic group in the U.S. has the highest intensity and percentage of online usage?",
            options: ["Older adults living in rural communities", "Low-income household teens", "Highly educated, high-income young adults", "Middle-aged adults with high-school education only"],
            correct: "C",
            explanation: "Slide 34 shows that high online usage correlates directly with high income, young adults, and college degrees or higher."
        },
        {
            id: "ch6_q13",
            question: "What phenomenon refers to a consumer researching a product online but executing the final purchase offline in a physical store?",
            options: ["Showrooming", "Webrooming", "Disintermediation", "Contextual conversion"],
            correct: "B",
            explanation: "Slide 54 details that social networks and online research increase the practice of researching online and purchasing offline, known as Webrooming."
        },
        {
            id: "ch6_q14",
            question: "What percentage of U.S. Internet users shop online (shoppers), and what percentage actually execute purchases (buyers)?",
            options: ["50% shoppers, 25% buyers", "92.5% shoppers, 83.5% buyers", "75% shoppers, 70% buyers", "98% shoppers, 95% buyers"],
            correct: "B",
            explanation: "Slide 118-119 shows that shoppers make up 92.5% of Internet users, with 83.5% being actual buyers and 9% being browsers who buy offline."
        },
        {
            id: "ch6_q15",
            question: "Online research is estimated to influence approximately how much of total U.S. retail sales?",
            options: ["One-quarter (25%)", "Nearly two-thirds (66%)", "Over 90%", "Less than 10%"],
            correct: "B",
            explanation: "Slide 122 details that online research influences nearly two-thirds (approx. 66%) of all U.S. retail sales."
        },
        {
            id: "ch6_q16",
            question: "Where do highly intentional, goal-oriented shoppers typically go first when finding vendors online?",
            options: ["They click on banner display ads", "They go directly to online marketplaces (like Amazon) or search engines", "They browse social media influencer feeds", "They visit online local directories only"],
            correct: "B",
            explanation: "Slide 133-138 explains that display ad clicks are tiny. Shoppers are highly intentional and go directly to marketplaces like Amazon/eBay or use search engines."
        },
        {
            id: "ch6_q17",
            question: "What is predicted to be a major trend in Search Engine Result Pages (SERP) in 2025?",
            options: ["Elimination of organic listings", "Zero-Click Searches", "Removal of all search ads", "Audio-only search interfaces"],
            correct: "B",
            explanation: "Slide 170-172 identifies 'Zero-Click Searches' as a major emerging trend for SERP in 2025."
        },
        {
            id: "ch6_q18",
            question: "Which of the following is NOT one of the four defining features of effective Internet marketing?",
            options: ["Personalized", "Participatory", "One-way broadcasting", "Communal"],
            correct: "C",
            explanation: "Slide 196-200 notes that Internet marketing is personalized, participatory, peer-to-peer, and communal. Broadcasting is a traditional offline trait."
        },
        {
            id: "ch6_q19",
            question: "What represents a digital marketplace that uses automated auctions for display ads, known as programmatic advertising?",
            options: ["Advertising Network", "Ad Exchange", "Affiliate Channel", "Lead Database"],
            correct: "B",
            explanation: "Slide 360-362 defines an Ad Exchange as a digital marketplace using automated auction methods (programmatic advertising) with real-time bidding."
        },
        {
            id: "ch6_q20",
            question: "What display advertising issue is defined as falsifying web or mobile traffic to charge advertisers for impressions or clicks that never occurred?",
            options: ["Click-through decay", "Ad fraud", "Viewability loss", "Search spamming"],
            correct: "B",
            explanation: "Slide 378 defines ad fraud as falsifying web or mobile traffic to charge advertisers for fake impressions, clicks, or actions."
        },
        {
            id: "ch6_q21",
            question: "What occurs in a 'Link Farm'?",
            options: ["Advertisers pay multiple websites to post identical text articles", "A group of websites link to one another to artificially boost search engine rankings", "Spammers send mass emails with clickbait hyperlinks", "A database dynamically matches keyword bids in real-time"],
            correct: "B",
            explanation: "Slide 333 defines link farms as groups of websites that link to one another, thereby boosting their linking in search engine algorithms."
        },
        {
            id: "ch6_q22",
            question: "Which customer retention strategy involves showing the same or similar ads to individuals across multiple websites after they leave the brand's site?",
            options: ["Contextual advertising", "Retargeting", "Customer co-production", "One-to-one customization"],
            correct: "B",
            explanation: "Slide 460 defines retargeting as showing the same or similar ads to individuals across multiple websites."
        },
        {
            id: "ch6_q23",
            question: "Which pricing strategy involves offering consumers two or more goods together for a single, reduced price?",
            options: ["Dynamic pricing", "Surge pricing", "Bundling", "Versioning"],
            correct: "C",
            explanation: "Slide 503 defines bundling as offering consumers two or more goods for a reduced price."
        },
        {
            id: "ch6_q24",
            question: "What pricing mechanism uses high prices dynamically to balance supply and demand (used by platforms like Uber)?",
            options: ["Yield management", "Surge pricing", "Flash marketing", "VERSIONING"],
            correct: "B",
            explanation: "Slide 509 identifies surge pricing as using high prices to balance supply and demand dynamically, citing Uber as an example."
        },
        {
            id: "ch6_q25",
            question: "What tracking method utilizes a tiny graphic file embedded in email messages and websites to record user activity?",
            options: ["First-party cookie", "Third-party cookie", "Web beacon (or bug)", "Transaction registry"],
            correct: "C",
            explanation: "Slide 580 defines web beacons (or bugs) as a tracking method that uses a tiny graphic file embedded in email messages and on websites."
        }
    ],
    "7": [ // Chapter 7: Social, Mobile, Local Marketing
        {
            id: "ch7_q1",
            question: "What is the primary focus of social marketing compared to traditional online marketing?",
            options: ["Deliver corporate messages to the maximum number of consumers", "Encourage consumers to become fans, enter conversations, and build community", "Maximize banner impressions and search CTR", "Eliminate traditional print and television advertising"],
            correct: "B",
            explanation: "Slide 60 explains that social marketing focuses on encouraging consumers to become fans and enter conversations to strengthen the brand."
        },
        {
            id: "ch7_q2",
            question: "What is 'Dark Social' in digital marketing?",
            options: ["Social media advertising that occurs on the dark web", "The sharing of content outside of major social networks via email, texts, or instant messages", "User-generated content that criticizes a brand", "Secret accounts managed by brand influencers"],
            correct: "B",
            explanation: "Slide 80 defines dark social as sharing of content outside of major social networks (e.g. email, IM, texts)."
        },
        {
            id: "ch7_q3",
            question: "What was the result of Malaysian luxury brand Bonia's campaign when they partnered with creators using product tags on Instagram?",
            options: ["A 50% drop in website traffic", "A significant lift in conversion rates compared to ads without product tags", "A click fraud penalty from Meta", "Near-zero engagement among Gen Z users"],
            correct: "B",
            explanation: "Slide 218 details that Bonia partnered with three content creators using product tags, resulting in a significant lift in conversion rates compared to photo ads without product tags."
        },
        {
            id: "ch7_q4",
            question: "What is the TikTok native ad format that allows brands to amplify organic user-generated content?",
            options: ["Spark ads", "TopView ads", "Programmatic Pangle ads", "Advantage+ ads"],
            correct: "A",
            explanation: "Slide 293 defines spark ads as a native ad format that allows brands to amplify organic user-generated content (UGC)."
        },
        {
            id: "ch7_q5",
            question: "In social marketing metrics, which term refers to the rate at which visitors share likes and comments with their friends, extending reach?",
            options: ["Fan acquisition", "Engagement", "Amplification", "Community"],
            correct: "C",
            explanation: "Slide 98 defines amplification (reach) as encouraging visitors to share their likes and comments with their friends."
        },
        {
            id: "ch7_q6",
            question: "What is 'Social Density'?",
            options: ["The count of active social networks used by a brand", "The number of interactions among members of a group", "The ratio of mobile ad clicks to desktop ad clicks", "The percentage of internet users who belong to social networks"],
            correct: "B",
            explanation: "Slide 125 defines social density as referring to the connectedness of a group (the number of interactions among members)."
        },
        {
            id: "ch7_q7",
            question: "PepsiCo Pakistan's campaign utilizing a 'Branded Hashtag Challenge' (#NewPepsiHitMeLike) resulted in how many user-generated content submissions?",
            options: ["Around 1 million", "Around 11 million", "Exactly 100 million", "500 million"],
            correct: "B",
            explanation: "Slide 321 details that the PepsiCo Pakistan campaign generated 896 million video views and around 11 million pieces of user-generated content (UGC)."
        },
        {
            id: "ch7_q8",
            question: "What is the average time adults spend daily on mobile devices, and where does most of this time occur?",
            options: ["1 hour, mostly during commutes", "2.5 hours, mostly at offices", "4.5 hours, with almost 70% occurring in the home", "8 hours, split equally"],
            correct: "C",
            explanation: "Slide 509 details that average daily mobile device usage is 4.5 hours, and almost 70% of that time occurs at home."
        },
        {
            id: "ch7_q9",
            question: "What local marketing technique targets recommendations to users within a defined perimeter around a specific physical location?",
            options: ["Geo-aware marketing", "Proximity marketing", "Meta-search targeting", "Direct-to-Consumer local"],
            correct: "B",
            explanation: "Slide 665 explains that proximity marketing involves identifying a perimeter around a location and targeting ads and recommendations within that perimeter."
        },
        {
            id: "ch7_q10",
            question: "What percentage of smartphone users visit a physical store within 1 day of conducting a local search on their mobile device?",
            options: ["10%", "25%", "50%", "80%"],
            correct: "C",
            explanation: "Slide 682 details that 50% of smartphone users visit a store within 1 day of a local search, and 18% make a purchase."
        },
        {
            id: "ch7_q11",
            question: "Mobile local advertising comprises approximately what percentage of total mobile advertising and total local online marketing?",
            options: ["5% mobile, 10% local", "20% mobile, 40% local", "50% mobile, 50% local", "75% mobile, 90% local"],
            correct: "B",
            explanation: "Slide 52 details that mobile local advertising comprises about 20% of total mobile advertising and about 40% of total local online marketing."
        },
        {
            id: "ch7_q12",
            question: "In social marketing metrics, what does 'fan acquisition' measure?",
            options: ["The conversion of fans into paying customers", "The number of impressions generated to attract people to pages", "The number of shares or retweets a post receives", "The stable growth of engaged communities over time"],
            correct: "B",
            explanation: "Slide 93 explains that fan acquisition (impressions) involves using means to attract people to fan pages and accounts."
        },
        {
            id: "ch7_q13",
            question: "Which social marketing metric evaluates the conversation rate and interaction intensity of visitors with your content?",
            options: ["Fan acquisition", "Engagement", "Amplification", "Community strength"],
            correct: "B",
            explanation: "Slide 95 defines engagement (conversation rate) as encouraging visitors to interact with your content and brand."
        },
        {
            id: "ch7_q14",
            question: "Which visual platform allows brands to organize lifestyles and themes using thematic boards of pinned photos?",
            options: ["TikTok", "Pinterest", "Snapchat", "LinkedIn"],
            correct: "B",
            explanation: "Slide 396-407 explains Pinterest marketing where users pin photos to lifestyle and theme-based boards."
        },
        {
            id: "ch7_q15",
            question: "What South Korean footwear brand achieved a 22% lower cost per purchase by using Meta's Advantage+ Shopping Campaign on Instagram?",
            options: ["Bonia Shoes", "Chaakan Shoes", "NEXT Footwear", "Seoul DTC Shoes"],
            correct: "B",
            explanation: "Slide 232-254 details that Chaakan Shoes used Advantage+ Shopping Campaigns on Instagram, resulting in 22% lower cost per purchase and 34% higher return on ad spend."
        },
        {
            id: "ch7_q16",
            question: "TikTok is owned by which parent company?",
            options: ["Tencent", "Alibaba", "ByteDance", "Meta"],
            correct: "C",
            explanation: "Slide 278 details that TikTok is owned by the Chinese company ByteDance."
        },
        {
            id: "ch7_q17",
            question: "What premium TikTok video ad placement appears as the first thing users see when they open the application?",
            options: ["Spark Ads", "In-Feed Ads", "TopView Ads", "Pangle Ads"],
            correct: "C",
            explanation: "Slide 298 defines TopView ads as premium video ad placements that appear as the first thing users see when opening TikTok."
        },
        {
            id: "ch7_q18",
            question: "Boots UK leveraged what TikTok format during the 2022 holidays to achieve a 133% increase in return on ad spend?",
            options: ["Organic hashtag challenges", "Video Shopping Ads", "In-feed image ads", "Duet challenges"],
            correct: "B",
            explanation: "Slide 340-348 details that Boots UK used Video Shopping Ads shown on For You feeds, yielding a 133% increase in ROAS."
        },
        {
            id: "ch7_q19",
            question: "What Twitter promotional format suggested in the slides is a paid format where advertisers pay to suggest their accounts directly to interested users?",
            options: ["Promoted Ads", "Follower Ads", "Twitter Takeover", "Twitter Cards"],
            correct: "B",
            explanation: "Slide 380 defines Follower Ads as a format where advertisers pay to have their brand suggested to users who are interested."
        },
        {
            id: "ch7_q20",
            question: "What Snapchat marketing tool relies on location-aware filters overlaying sponsored visuals on user messages?",
            options: ["Snap Ads", "Sponsored Geofilters", "Sponsored Lenses", "Discover placements"],
            correct: "B",
            explanation: "Slide 456-457 identifies Snapchat's local marketing tools, highlighting Sponsored Geofilters as location-bound overlays."
        },
        {
            id: "ch7_q21",
            question: "What major downside of social marketing is highlighted in the slides?",
            options: ["High latency of social ad servers", "Loss of control over what people say and where ads appear", "Strict government bans on mobile display formats", "Zero adoption among the 18-to-34 demographic"],
            correct: "B",
            explanation: "Slide 481 explains that the major downside is the loss of control: companies lose control over what people say on pages and where their ads physically appear next to user content."
        },
        {
            id: "ch7_q22",
            question: "In 2022, mobile commerce (m-commerce) accounted for approximately what percentage of all retail and travel e-commerce revenues?",
            options: ["10%", "25%", "40%", "80%"],
            correct: "C",
            explanation: "Slide 494 details that m-commerce accounts for about 40% of all retail and travel e-commerce revenues."
        },
        {
            id: "ch7_q23",
            question: "How does time spent in mobile apps compare to time spent in mobile browsers?",
            options: ["Browser time is double app time", "App time is twice browser time", "App time is almost four times browser time", "They are equal"],
            correct: "C",
            explanation: "Slide 524 details that users spend almost four times the amount of time using apps compared to mobile browsers."
        },
        {
            id: "ch7_q24",
            question: "Which location-aware marketing technique targets ads based on identifying the location of a user's device?",
            options: ["Geo-aware techniques", "Proximity marketing", "Meta-search targeting", "Surge positioning"],
            correct: "A",
            explanation: "Slide 662 defines geo-aware techniques as identifying the location of a user's device and targeting ads or recommending actions within reach."
        },
        {
            id: "ch7_q25",
            question: "What tracking technologies are listed as methods to identify location for mobile marketing campaigns?",
            options: ["Cookies and web logs", "GPS signals, Wi-Fi locations, and cell-tower locations", "Registration forms and shopping carts", "Database mining and relational SQL queries"],
            correct: "B",
            explanation: "Slide 669 details that mobile locations are identified using GPS, Wi-Fi, and cell-tower locations."
        }
    ],
    "9": [ // Chapter 9: Retail and Services
        {
            id: "ch9_q1",
            question: "How is a firm's 'Working Capital' calculated on a financial balance sheet?",
            options: ["Total Assets minus Long-Term Debt", "Revenues minus Cost of Sales", "Current Assets minus Current Liabilities", "Operating Income divided by Revenues"],
            correct: "C",
            explanation: "Slide 102 defines working capital as the firm's current assets minus its current liabilities."
        },
        {
            id: "ch9_q2",
            question: "Which approach to analyzing economic viability focuses on barriers to entry, suppliers, customers, and substitute products?",
            options: ["Strategic Analysis", "Financial Analysis", "Value Chain Analysis", "Synergy Assessment"],
            correct: "A",
            explanation: "Slide 42 and Slide 51 detail that Strategic Analysis focuses on key industry strategic factors (barriers, suppliers, customers, substitutes, competition)."
        },
        {
            id: "ch9_q3",
            question: "E-commerce retail model 'Virtual Merchants' refer to firms that:",
            options: ["Have physical stores and sell online", "Sell directly from factory to consumer", "Generate almost all revenue from online sales", "Use catalogs as their primary channel"],
            correct: "C",
            explanation: "Slide 248 defines Virtual Merchants as single-channel e-commerce firms that generate almost all revenue from online sales (e.g. Amazon, Wayfair)."
        },
        {
            id: "ch9_q4",
            question: "What represents the primary challenge for 'Manufacturer-Direct' online models?",
            options: ["High cost of physical store buildings and staff", "Print and mailing costs of national catalogs", "Channel conflict and switching from supply-push to demand-pull", "Loss of reputation review engines"],
            correct: "C",
            explanation: "Slide 328 details that manufacturer-direct models face challenges in channel conflict (with retail partners) and switching from a supply-push to a demand-pull model."
        },
        {
            id: "ch9_q5",
            question: "In online financial services, what is a 'Neobank'?",
            options: ["A traditional bank that recently added a website", "An independent, digitally native, digital-only bank", "A fintech firm that does peer-to-peer lending only", "A robo-advisor that manages stock portfolios"],
            correct: "B",
            explanation: "Slide 415 defines neobanks as independent, digitally native, digital-only banks (e.g. Rakuten Bank, NEXT Bank)."
        },
        {
            id: "ch9_q6",
            question: "Which startup company is an example of 'Insurtech' disrupting the traditional insurance industry?",
            options: ["Betterment", "Rocket Mortgage", "Lemonade", "Qualia"],
            correct: "C",
            explanation: "Slide 466 explains that insurtechs are startup companies using technology to disrupt traditional insurance, offering examples like Lemonade and Hippo."
        },
        {
            id: "ch9_q7",
            question: "Why are online travel services highly popular and successful on the Internet?",
            options: ["Because travel components are information-intensive digital products requiring no inventory", "Because airlines offer guaranteed commission-free tickets", "Because travel does not face meta-search competition", "Because consumers prefer offline travel agents"],
            correct: "A",
            explanation: "Slide 523 and Slide 527 detail that travel is popular because it is an information-intensive digital product requiring no physical inventory or expensive multi-channel presence."
        },
        {
            id: "ch9_q8",
            question: "What travel company owns Travelocity, Orbitz, Hotels.com, and Trivago?",
            options: ["TripAdvisor", "Expedia", "Booking Holdings", "Airbnb"],
            correct: "B",
            explanation: "Slide 564 details that the travel industry has seen massive consolidation, with Expedia owning Travelocity, Orbitz, Hotels.com, and Trivago."
        },
        {
            id: "ch9_q9",
            question: "What role do platforms like GlassDoor play in online recruitment and career services?",
            options: ["Job listing aggregation", "Online reviews of companies", "Professional networking", "Classified printing"],
            correct: "B",
            explanation: "Slide 583 and Slide 584 detail the online recruitment players: LinkedIn (professional network), Indeed (aggregator), and Glassdoor (online reviews of companies)."
        },
        {
            id: "ch9_q10",
            question: "Which platform is an example of an on-demand service company?",
            options: ["Warby Parker", "Betterment", "Uber", "Rocket Mortgage"],
            correct: "C",
            explanation: "Slide 622 details that on-demand service companies are platforms for users to share/lease assets or labor, citing Uber, Airbnb, Instacart, and TaskRabbit."
        },
        {
            id: "ch9_q11",
            question: "What represents 'EBITDA' (pro forma earnings) in a firm's Statement of Operations?",
            options: ["Earnings before interest, taxes, depreciation, and amortization", "Revenues minus Cost of Sales", "Net assets divided by total current liabilities", "Operating income plus long-term debt value"],
            correct: "A",
            explanation: "Slide 89 defines pro forma earnings (EBITDA) as Earnings Before Interest, Taxes, Depreciation, and Amortization."
        },
        {
            id: "ch9_q12",
            question: "Personal consumption of retail goods in the U.S. accounts for approximately what size and GDP percentage?",
            options: ["$1.5 trillion (5% GDP)", "$3.0 trillion (15% GDP)", "$5.5 trillion (24% GDP)", "$10 trillion (50% GDP)"],
            correct: "C",
            explanation: "Slide 109-111 details that U.S. personal consumption of retail goods accounted for $5.5 trillion (about 24%) of total GDP."
        },
        {
            id: "ch9_q13",
            question: "Which channel strategy purposefully integrates physical and digital cues to drive foot traffic or online cross-channel cue purchases?",
            options: ["Single Channel", "Multichannel (unconnected)", "Omnichannel (integrated)", "O2O (Online-to-Offline)"],
            correct: "D",
            explanation: "Slide 162-163 identifies O2O (Online-to-Offline) as combining online and offline purposefully to drive foot traffic or purchases via cross-channel cues."
        },
        {
            id: "ch9_q14",
            question: "Approximately what percentage of the total U.S. retail industry is made up of the online retail segment today?",
            options: ["Around 5%", "Around 15%", "Around 45%", "Over 70%"],
            correct: "B",
            explanation: "Slide 200 details that the online retail sector is one of the smallest segments of the retail industry, comprising about 15%."
        },
        {
            id: "ch9_q15",
            question: "What category of online goods generated the highest percentage of online retail revenue in 2021?",
            options: ["Apparel and accessories", "Food and beverage", "Computers and consumer electronics", "Gasoline and fuel"],
            correct: "C",
            explanation: "Slide 202 details that Computers and consumer electronics generated the highest percentage of revenue, followed by apparel."
        },
        {
            id: "ch9_q16",
            question: "Which of the following is an example of a 'Virtual Merchant'?",
            options: ["Walmart", "Lands' End", "Blue Nile", "Apple Store"],
            correct: "C",
            explanation: "Slide 251 lists examples of Virtual Merchants: Amazon, Wayfair, Overstock, and Blue Nile."
        },
        {
            id: "ch9_q17",
            question: "What business segment of Amazon.com represents the largest positive contributor to its operating profit?",
            options: ["Amazon Prime memberships", "Amazon Web Services (AWS)", "Third-party marketplace commissions", "Direct retail shipping"],
            correct: "B",
            explanation: "Slide 293-294 highlights that the profitability of Amazon Web Services (AWS) is a major positive contributor to Amazon's financials."
        },
        {
            id: "ch9_q18",
            question: "Omnichannel merchants (bricks-and-clicks) face which primary structural challenge?",
            options: ["Switching from demand-pull to supply-push", "High costs of physical buildings and staff, and coordinating prices across channels", "High costs of printing national mail catalogs", "Zero experience in logistics or bulk shipping"],
            correct: "B",
            explanation: "Slide 312-314 defines omnichannel challenges: high cost of physical buildings/staff, coordinating prices across channels, and building credible e-commerce presence."
        },
        {
            id: "ch9_q19",
            question: "Startup companies focused on direct sourcing, vertical channel control, and direct connection to customers are called:",
            options: ["On-demand service hubs", "Digital Native Verticals", "Corporate Booking Solutions", "Virtual Aggregators"],
            correct: "B",
            explanation: "Slide 341 defines digital native verticals as online startup companies focused on direct sourcing, channel control, and direct customer connection (e.g. Warby Parker, Casper)."
        },
        {
            id: "ch9_q20",
            question: "Which of the following describes 'transaction brokering' in the service sector?",
            options: ["Taking physical inventory of goods to sell to brokers", "Acting as an intermediary to facilitate a transaction (e.g. online mortgage)", "Coordinating shipping logs on programmatic ad networks", "Manufacturing products directly based on estimated demand"],
            correct: "B",
            explanation: "Slide 376 defines transaction brokering as acting as an intermediary to facilitate a transaction, such as online mortgages or travel."
        },
        {
            id: "ch9_q21",
            question: "What are independent, digitally native, digital-only banks like Rakuten Bank or NEXT Bank called?",
            options: ["Robo-banks", "Fintech lenders", "Neobanks", "Brokerage banks"],
            correct: "C",
            explanation: "Slide 415 defines neobanks as independent, digitally native, digital-only banks."
        },
        {
            id: "ch9_q22",
            question: "Startup companies using big data, machine learning, and AI to disrupt traditional insurance are grouped under what label?",
            options: ["Insurtech", "Fintech", "Robo-insurance", "Neo-underwriting"],
            correct: "A",
            explanation: "Slide 466 defines Insurtech as startup companies using big data, ML, and AI to disrupt the traditional insurance industry."
        },
        {
            id: "ch9_q23",
            question: "What digital real estate closing platform is designed to facilitate online document management, progress tracking, and closing signatures?",
            options: ["OpenDoor", "Betterment", "Qualia", "LendingClub"],
            correct: "C",
            explanation: "Slide 484-492 identifies Qualia as a digital real estate closing platform that enables parties to collaborate online."
        },
        {
            id: "ch9_q24",
            question: "Expedia owns which collection of travel sites as a result of industry consolidation?",
            options: ["Travelocity, Orbitz, Hotels.com, and Trivago", "TripAdvisor, Booking.com, and Kayak", "Airbnb and Waze", "Rocket Travel and SoFi"],
            correct: "A",
            explanation: "Slide 564 details that Expedia consolidated the travel market by acquiring Travelocity, Orbitz, Hotels.com, and Trivago."
        },
        {
            id: "ch9_q25",
            question: "Lending Club, Social Finance Inc. (SoFi), and Prosper are fintech startups specializing in what segment?",
            options: ["Robo-advising", "Online Lending Services", "Insurtech platforms", "Real estate closing"],
            correct: "B",
            explanation: "Slide 453 identifies Lending Club, Social Finance Inc. (SoFi), and Prosper as online lending services (fintechs)."
        }
    ]
};

// --- APP STATE ---
const state = {
    highScores: {
        "6": null,
        "7": null,
        "9": null,
        "mock": null
    },
    quizHistory: [],      // Attempts log: { date, scope, score, total, pct, timeElapsed }
    activeQuiz: null      // Active session: { questions: [], currentIndex, score, correctCount, incorrectCount, elapsedSeconds, intervalId, isChecked, selectedOption, timeLimit, scopeName }
};

// --- DOM REFERENCES ---
const elements = {
    // Stats Header
    get readinessBar() { return document.getElementById('readiness-bar'); },
    get readinessValue() { return document.getElementById('readiness-value'); },
    get quizAvgValue() { return document.getElementById('quiz-avg-value'); },
    get testsTakenCount() { return document.getElementById('tests-taken-count'); },
    get tabDashBtn() { return document.getElementById('tab-dash-btn'); },
    get tabStudyBtn() { return document.getElementById('tab-study-btn'); },

    // Tab Views
    get viewDashboard() { return document.getElementById('view-dashboard'); },
    get viewStudy() { return document.getElementById('view-study'); },
    get scoreLogCard() { return document.getElementById('score-log-card'); },
    get attemptsLogTbody() { return document.getElementById('attempts-log-tbody'); },
    get btnResetScores() { return document.getElementById('btn-reset-scores'); },
    get btnPrintGuide() { return document.getElementById('btn-print-guide'); },

    // High Scores
    get scoreCh6() { return document.getElementById('score-ch6'); },
    get scoreCh7() { return document.getElementById('score-ch7'); },
    get scoreCh9() { return document.getElementById('score-ch9'); },
    get scoreMock() { return document.getElementById('score-mock'); },

    // Quiz Overlay Player
    get quizPlayer() { return document.getElementById('quiz-player'); },
    get activeQuizScope() { return document.getElementById('active-quiz-scope'); },
    get quizTimerText() { return document.getElementById('quiz-timer-text'); },
    get quizProgressTextNum() { return document.getElementById('quiz-current-num'); },
    get quizProgressTextTotal() { return document.getElementById('quiz-total-num'); },
    get quizProgressBar() { return document.getElementById('quiz-progress-bar'); },
    get quizQuestionText() { return document.getElementById('quiz-question-text'); },
    get quizOptionsContainer() { return document.getElementById('quiz-options-container'); },
    get quizExplanationPanel() { return document.getElementById('quiz-explanation-panel'); },
    get quizExplanationText() { return document.getElementById('quiz-explanation-text'); },
    get btnQuitQuiz() { return document.getElementById('btn-quit-quiz'); },
    get btnNextQuestion() { return document.getElementById('btn-next-question'); },

    // Quiz Score Result Overlay
    get quizScoreOverlay() { return document.getElementById('quiz-score'); },
    get scoreGradeTitle() { return document.getElementById('score-grade-title'); },
    get scorePctValue() { return document.getElementById('score-pct-value'); },
    get scoreFractionValue() { return document.getElementById('score-fraction-value'); },
    get scoreScopeLabel() { return document.getElementById('score-scope-label'); },
    get scoreTimeElapsed() { return document.getElementById('score-time-elapsed'); },
    get scoreCorrectCount() { return document.getElementById('score-correct-count'); },
    get scoreIncorrectCount() { return document.getElementById('score-incorrect-count'); },
    get btnCloseScore() { return document.getElementById('btn-close-score'); }
};

// --- INITIALIZE APP ---
function init() {
    loadScoresAndHistory();
    setupEventListeners();
    updateDashboardUI();
    
    // Lucide Icon activation
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// --- LOCAL STORAGE LOADER ---
function loadScoresAndHistory() {
    const rawScores = localStorage.getItem('prepforge_ecommerce_scores');
    if (rawScores) {
        try {
            state.highScores = JSON.parse(rawScores);
        } catch (e) {
            console.error("Error parsing scores:", e);
        }
    }

    const rawHistory = localStorage.getItem('prepforge_ecommerce_history');
    if (rawHistory) {
        try {
            state.quizHistory = JSON.parse(rawHistory);
        } catch (e) {
            console.error("Error parsing history:", e);
        }
    }
}

function saveScoresAndHistory() {
    localStorage.setItem('prepforge_ecommerce_scores', JSON.stringify(state.highScores));
    localStorage.setItem('prepforge_ecommerce_history', JSON.stringify(state.quizHistory));
    updateDashboardUI();
}

// --- SETUP EVENT HANDLERS ---
function setupEventListeners() {
    // Tab switching
    elements.tabDashBtn.addEventListener('click', () => switchTab('dashboard'));
    elements.tabStudyBtn.addEventListener('click', () => switchTab('study'));

    // Start Quiz Buttons
    document.querySelectorAll('.btn-start-quiz').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const chapter = e.currentTarget.getAttribute('data-chapter');
            startQuizSession(chapter);
        });
    });

    // Quiz Player Actions
    elements.btnQuitQuiz.addEventListener('click', quitActiveQuiz);
    elements.btnNextQuestion.addEventListener('click', nextQuestion);
    elements.btnCloseScore.addEventListener('click', closeScoreScreen);

    // Reset records button
    elements.btnResetScores.addEventListener('click', resetPerformanceRecords);

    // Print button
    elements.btnPrintGuide.addEventListener('click', () => window.print());

    // Export/Import progress buttons
    document.getElementById('btn-export-progress').addEventListener('click', exportProgressJSON);
    document.getElementById('btn-import-progress-trigger').addEventListener('click', () => {
        document.getElementById('import-progress-input').click();
    });
    document.getElementById('import-progress-input').addEventListener('change', importProgressJSON);
}

// --- SWITCH TAB VIEW ---
function switchTab(tabName) {
    if (tabName === 'dashboard') {
        elements.tabDashBtn.classList.add('active');
        elements.tabStudyBtn.classList.remove('active');
        elements.viewDashboard.classList.add('active');
        elements.viewStudy.classList.remove('active');
    } else {
        elements.tabDashBtn.classList.remove('active');
        elements.tabStudyBtn.classList.add('active');
        elements.viewDashboard.classList.remove('active');
        elements.viewStudy.classList.add('active');
    }
}

// --- UPDATE DASHBOARD UI STATS & HIGHSCORES ---
function updateDashboardUI() {
    // 1. Render High Scores on cards
    elements.scoreCh6.innerText = state.highScores["6"] !== null ? `${state.highScores["6"]}%` : 'N/A';
    elements.scoreCh7.innerText = state.highScores["7"] !== null ? `${state.highScores["7"]}%` : 'N/A';
    elements.scoreCh9.innerText = state.highScores["9"] !== null ? `${state.highScores["9"]}%` : 'N/A';
    elements.scoreMock.innerText = state.highScores["mock"] !== null ? `${state.highScores["mock"]}%` : 'N/A';

    // 2. Render Header Stats
    elements.testsTakenCount.innerText = state.quizHistory.length;

    // Calculate Total Progress (Mastery of the three chapters: average of chapter highscores)
    let totalPctSum = 0;
    let chaptersRatedCount = 0;
    const chapters = ["6", "7", "9"];
    chapters.forEach(ch => {
        if (state.highScores[ch] !== null) {
            totalPctSum += state.highScores[ch];
            chaptersRatedCount++;
        }
    });

    const overallProgress = chaptersRatedCount > 0 ? Math.round(totalPctSum / 3) : 0;
    elements.readinessBar.style.width = overallProgress + '%';
    elements.readinessValue.innerText = overallProgress + '%';

    // Calculate Quiz Average from History
    if (state.quizHistory.length > 0) {
        const historySum = state.quizHistory.reduce((sum, item) => sum + item.pct, 0);
        const avg = Math.round(historySum / state.quizHistory.length);
        elements.quizAvgValue.innerText = avg + '%';
    } else {
        elements.quizAvgValue.innerText = 'N/A';
    }

    // 3. Render Attempts Table Log
    renderAttemptsLog();
}

function renderAttemptsLog() {
    elements.attemptsLogTbody.innerHTML = '';
    
    if (state.quizHistory.length === 0) {
        elements.scoreLogCard.style.display = 'none';
        return;
    }

    elements.scoreLogCard.style.display = 'block';

    // Render in reverse order (newest first)
    const reversedHistory = [...state.quizHistory].reverse();
    reversedHistory.slice(0, 5).forEach(attempt => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${attempt.date}</td>
            <td><strong>${attempt.scope}</strong></td>
            <td>${attempt.score} / ${attempt.total}</td>
            <td class="text-accent"><strong>${attempt.pct}%</strong></td>
            <td>${attempt.timeElapsed}</td>
        `;
        elements.attemptsLogTbody.appendChild(tr);
    });
}

// --- QUIZ PLAYER ENGINE ---
function startQuizSession(chapterId) {
    let pool = [];
    let scopeName = "";
    let timeLimitVal = null;

    if (chapterId === 'mock') {
        // Mock Exam pulls 10 random questions from Ch 6, 10 from Ch 7, and 10 from Ch 9
        const q6 = shuffleArray(QUESTIONS_DB["6"]).slice(0, 10);
        const q7 = shuffleArray(QUESTIONS_DB["7"]).slice(0, 10);
        const q9 = shuffleArray(QUESTIONS_DB["9"]).slice(0, 10);
        pool = [...q6, ...q7, ...q9];
        scopeName = "Master Mock Exam";
        timeLimitVal = 30 * 60; // 30 minutes
    } else {
        // Chapter Quiz loads all 25 questions of the chosen chapter
        pool = shuffleArray(QUESTIONS_DB[chapterId]);
        scopeName = `Chapter ${chapterId} Quiz`;
    }

    // Initialize Quiz state
    state.activeQuiz = {
        questions: pool,
        currentIndex: 0,
        score: 0,
        correctCount: 0,
        incorrectCount: 0,
        elapsedSeconds: 0,
        intervalId: null,
        isChecked: false,
        selectedOption: null,
        timeLimit: timeLimitVal,
        chapterId: chapterId,
        scopeName: scopeName
    };

    // Prepare UI
    elements.activeQuizScope.innerText = scopeName;
    elements.quizTimerText.innerText = '00:00';
    elements.quizPlayer.style.display = 'flex';

    // Start Timer
    startTimer();

    // Render Question
    renderActiveQuestion();
}

function startTimer() {
    state.activeQuiz.intervalId = setInterval(() => {
        state.activeQuiz.elapsedSeconds++;
        const minutes = Math.floor(state.activeQuiz.elapsedSeconds / 60);
        const seconds = state.activeQuiz.elapsedSeconds % 60;
        elements.quizTimerText.innerText = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

        // Verify limit
        if (state.activeQuiz.timeLimit && state.activeQuiz.elapsedSeconds >= state.activeQuiz.timeLimit) {
            clearInterval(state.activeQuiz.intervalId);
            alert("Time limit reached! Completing practice test.");
            finishQuizSession();
        }
    }, 1000);
}

function renderActiveQuestion() {
    const quiz = state.activeQuiz;
    const qObj = quiz.questions[quiz.currentIndex];

    // Update Progress Indicators
    elements.quizProgressTextNum.innerText = quiz.currentIndex + 1;
    elements.quizProgressTextTotal.innerText = quiz.questions.length;
    
    const progressPct = ((quiz.currentIndex + 1) / quiz.questions.length) * 100;
    elements.quizProgressBar.style.width = progressPct + '%';

    // Set Question text
    elements.quizQuestionText.innerText = qObj.question;

    // Clear Options and Explanations
    elements.quizOptionsContainer.innerHTML = '';
    elements.quizExplanationPanel.style.display = 'none';
    elements.btnNextQuestion.disabled = true;

    // Render options
    const optionLetters = ['A', 'B', 'C', 'D'];
    qObj.options.forEach((optText, index) => {
        const letter = optionLetters[index];
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.setAttribute('data-letter', letter);
        
        btn.innerHTML = `
            <span class="option-badge">${letter}</span>
            <span class="option-text">${optText}</span>
        `;
        
        btn.addEventListener('click', () => evaluateChoice(letter));
        elements.quizOptionsContainer.appendChild(btn);
    });

    // Reset interaction variables
    quiz.isChecked = false;
    quiz.selectedOption = null;
}

function evaluateChoice(letter) {
    const quiz = state.activeQuiz;
    if (quiz.isChecked) return; // Prevent double checking

    quiz.selectedOption = letter;
    quiz.isChecked = true;

    const qObj = quiz.questions[quiz.currentIndex];
    const correctLetter = qObj.correct;

    // Loop through buttons to add styling feedback
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.disabled = true; // Lock choice
        const btnLetter = btn.getAttribute('data-letter');
        
        if (btnLetter === correctLetter) {
            btn.classList.add('correct');
        } else if (btnLetter === letter) {
            btn.classList.add('incorrect');
        }
    });

    // Adjust Scores
    if (letter === correctLetter) {
        quiz.score++;
        quiz.correctCount++;
    } else {
        quiz.incorrectCount++;
    }

    // Display Explanation Box
    if (qObj.explanation) {
        elements.quizExplanationText.innerText = qObj.explanation;
        elements.quizExplanationPanel.style.display = 'block';
    }

    // Activate next button
    elements.btnNextQuestion.disabled = false;
}

function nextQuestion() {
    const quiz = state.activeQuiz;

    if (quiz.currentIndex + 1 < quiz.questions.length) {
        quiz.currentIndex++;
        renderActiveQuestion();
    } else {
        // Complete Quiz session
        clearInterval(quiz.intervalId);
        finishQuizSession();
    }
}

function finishQuizSession() {
    const quiz = state.activeQuiz;
    const finalPct = Math.round((quiz.correctCount / quiz.questions.length) * 100);
    const timeText = elements.quizTimerText.innerText;

    // 1. Update High Scores
    const chKey = quiz.chapterId;
    if (state.highScores[chKey] === null || finalPct > state.highScores[chKey]) {
        state.highScores[chKey] = finalPct;
    }

    // 2. Append to Attempts log history
    state.quizHistory.push({
        date: new Date().toLocaleDateString(),
        scope: quiz.scopeName,
        score: quiz.correctCount,
        total: quiz.questions.length,
        pct: finalPct,
        timeElapsed: timeText
    });

    // Save
    saveScoresAndHistory();

    // 3. Render Results Screen Overlay
    elements.scorePctValue.innerText = finalPct + '%';
    elements.scoreFractionValue.innerText = `${quiz.correctCount} / ${quiz.questions.length}`;
    elements.scoreScopeLabel.innerText = quiz.scopeName;
    elements.scoreTimeElapsed.innerText = timeText;
    elements.scoreCorrectCount.innerText = quiz.correctCount;
    elements.scoreIncorrectCount.innerText = quiz.incorrectCount;

    // Set Custom Title
    if (finalPct >= 90) elements.scoreGradeTitle.innerText = "Excellent Mastery! 🎓";
    else if (finalPct >= 70) elements.scoreGradeTitle.innerText = "Solid Effort! 👍";
    else elements.scoreGradeTitle.innerText = "Needs More Review 📚";

    // Hide Player, show Score Screen
    elements.quizPlayer.style.display = 'none';
    elements.quizScoreOverlay.style.display = 'flex';
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function quitActiveQuiz() {
    if (confirm("Are you sure you want to quit the quiz? Your score will not be saved.")) {
        clearInterval(state.activeQuiz.intervalId);
        state.activeQuiz = null;
        elements.quizPlayer.style.display = 'none';
    }
}

function closeScoreScreen() {
    state.activeQuiz = null;
    elements.quizScoreOverlay.style.display = 'none';
}

// --- UTILITY RESET SCORES ---
function resetPerformanceRecords() {
    if (confirm("Are you sure you want to clear your high scores and attempt history logs? This resets your progress to 0%.")) {
        state.highScores = {
            "6": null,
            "7": null,
            "9": null,
            "mock": null
        };
        state.quizHistory = [];
        saveScoresAndHistory();
    }
}

// --- UTILITY ARRAY SHUFFLE ---
function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// --- EXPORT PROGRESS AS JSON ---
function exportProgressJSON() {
    const backup = {
        highScores: state.highScores,
        quizHistory: state.quizHistory
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ECommerce_Prep_Progress_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

// --- IMPORT PROGRESS FROM JSON ---
function importProgressJSON(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            if (data.highScores) {
                state.highScores = { ...state.highScores, ...data.highScores };
            }
            if (data.quizHistory) {
                state.quizHistory = [...state.quizHistory, ...data.quizHistory];
            }
            saveScoresAndHistory();
            alert("Progress imported successfully!");
        } catch (err) {
            alert("Invalid progress file format.");
        }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset input
}
