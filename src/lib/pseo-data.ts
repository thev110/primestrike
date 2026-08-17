// ─── Programmatic SEO data ───────────────────────────────
// Each entry generates a unique /services/[slug] page targeting
// high-intent search queries for trading courses and local Chennai keywords.

export interface PseoPage {
  slug: string;
  title: string;
  h1: string;
  metaDescription: string;
  intro: string;
  whatWeOffer: string[];
  whyChooseUs: string;
  popularVenues: string[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
  eventType: string;
  location: string;
}

export const PSEO_PAGES: PseoPage[] = [
  {
    slug: "trading-classes-in-chennai",
    title: "Trading Classes in Chennai | Prime Strike Academy",
    h1: "Trading Classes in Chennai",
    metaDescription:
      "Join interactive trading classes in Chennai. Prime Strike offers live stock market webinars and option trading courses led by Saranya.",
    intro:
      "Learning to trade requires a structured path. Prime Strike has been conducting trading classes for students across Chennai. From basic stock market structures to complex option strategies, our courses led by Saranya focus on building real-time market analysis skills so you can trade with confidence.",
    whatWeOffer: [
      "Live webinars covering price action and market structures",
      "Interactive doubt-solving sessions during market hours",
      "Option buying and selling strategies with risk limits",
      "Step-by-step guidance on setting up charts and indicators",
      "Personal trade journal audits and performance feedback",
    ],
    whyChooseUs:
      "We focus on risk management over finding perfect setups. Our founder Saranya personally conducts the webinars and reviews your trade journals to help you build execution discipline.",
    popularVenues: [
      "Live Online Webinars via Zoom",
      "In-person Meetups at Alandur Office",
      "One-on-One Mentoring Session Rooms",
    ],
    faqs: [
      {
        q: "What is the fee for trading classes in Chennai?",
        a: "Our foundation packages start from ₹9,000 for basic webinars and go up to ₹25,000 for the full Pro Trader mentorship program including live market sessions.",
      },
      {
        q: "Do you offer offline classes?",
        a: "Our main teaching is done via interactive online webinars. However, we hold monthly doubt-clearing sessions and portfolio review meetups at our Alandur office.",
      },
      {
        q: "Who is this course suitable for?",
        a: "The program is structured for beginners who want to start trading systematically, as well as intermediate traders struggling to maintain risk discipline.",
      },
    ],
    relatedSlugs: [
      "stock-market-classes-in-tamil",
      "options-trading-course-online",
      "stock-market-training-chennai",
    ],
    eventType: "Trading Class",
    location: "Chennai",
  },
  {
    slug: "stock-market-classes-in-tamil",
    title: "Stock Market Classes in Tamil | Online & Chennai | Prime Strike",
    h1: "Stock Market Classes in Tamil",
    metaDescription:
      "Learn share market trading in Tamil. Prime Strike offers beginner to advanced stock market courses, options trading, and price action training in Tamil.",
    intro:
      "Master the stock market in your own language. Prime Strike provides comprehensive stock market classes in Tamil, explaining complex financial concepts, candlestick patterns, and options hedging in clear, simple terms with live market chart examples.",
    whatWeOffer: [
      "Complete share market fundamentals taught in 100% simple Tamil",
      "Live candlestick chart reading and price action analysis",
      "Nifty and BankNifty option buying and selling setups",
      "Practical risk management and position sizing in Tamil",
      "Daily homework reviews and student trade journal audits",
    ],
    whyChooseUs:
      "We eliminate the language barrier in trading education. Saranya breaks down professional institutional market structures into practical Tamil explanations without confusing financial jargon.",
    popularVenues: [
      "Live Interactive Zoom Webinars in Tamil",
      "Recorded Video Portal for Lifetime Revision",
      "Dedicated Tamil Student Mentorship Community",
    ],
    faqs: [
      {
        q: "Are the classes taught completely in Tamil?",
        a: "Yes, all lessons, chart explanations, and doubt clearing sessions are conducted in conversational Tamil and simple English terms.",
      },
      {
        q: "Can beginners with zero stock market knowledge join?",
        a: "Absolutely. The course starts from opening a Demat account, understanding orders, and reading basic charts before moving into advanced options.",
      },
      {
        q: "Are weekend batches available in Tamil?",
        a: "Yes, we run dedicated weekend live batches specifically designed for working professionals and college students.",
      },
    ],
    relatedSlugs: [
      "trading-classes-in-chennai",
      "nifty-options-trading-course-tamil",
      "stock-market-training-chennai",
    ],
    eventType: "Tamil Trading Course",
    location: "Tamil Nadu & Online",
  },
  {
    slug: "options-trading-course-online",
    title: "Options Trading Course Online | Prime Strike Academy",
    h1: "Options Trading Course Online",
    metaDescription:
      "Learn options trading online. Prime Strike conducts webinar-based options courses covering option chain, hedging, and volatility strategies.",
    intro:
      "Options trading is about managing risk, not just predicting direction. Our online options course covers everything from basic call and put options to complex multi-leg hedging strategies. We show you how to read option chains and manage trades under changing market volatility.",
    whatWeOffer: [
      "Option Greeks analysis (Delta, Gamma, Theta, Vega)",
      "Hedging strategies like spreads, iron condors, and butterflies",
      "Live option chain analysis during market hours",
      "Implied Volatility (IV) and IV Rank analysis",
      "Position sizing guidelines for options buyers and sellers",
    ],
    whyChooseUs:
      "Unlike generic video courses, our classes are interactive online webinars. You can ask questions in real-time and see how strategies are adjusted as the market moves.",
    popularVenues: [
      "Live Interactive Zoom Webinars",
      "Recorded Video Archive for Revision",
      "Discord Trading Community Rooms",
    ],
    faqs: [
      {
        q: "Is options trading risky for beginners?",
        a: "Yes, without proper risk management. That is why our course starts with position sizing and hedging before introducing complex strategies.",
      },
      {
        q: "Do you teach option buying or option selling?",
        a: "We teach both. We explain when to buy options to benefit from momentum and when to sell options to benefit from time decay.",
      },
    ],
    relatedSlugs: [
      "nifty-options-trading-course-tamil",
      "futures-and-options-trading-classes-chennai",
      "technical-analysis-webinars",
    ],
    eventType: "Options Course",
    location: "Online",
  },
  {
    slug: "stock-market-training-chennai",
    title: "Stock Market Training in Chennai | Prime Strike",
    h1: "Stock Market Training in Chennai",
    metaDescription:
      "Learn stock market basics and equity trading in Chennai. Master price action and chart reading with Prime Strike webinars.",
    intro:
      "Get a solid foundation in equity markets. Our stock market training program is designed to help beginners understand market mechanics, choose the right broker, read candlestick charts, and place orders systematically.",
    whatWeOffer: [
      "Introduction to stock exchanges and market participants",
      "How to open and configure trading accounts",
      "Basic candlestick patterns and trend analysis",
      "Support and resistance zone plotting",
      "Introduction to delivery and intraday equity trading",
    ],
    whyChooseUs:
      "We avoid complicated jargon. We explain stock market fundamentals in plain Tamil and English, focusing on rules that protect your initial capital.",
    popularVenues: [
      "Live Webinars and Interactive Sessions",
      "Weekend Meetups in Alandur Office",
      "Chennai Trading Community Discussion Rooms",
    ],
    faqs: [
      {
        q: "Do I need a prior finance background to join?",
        a: "Not at all. The training starts from absolute basics, explaining how shares are traded and how to analyze charts from scratch.",
      },
      {
        q: "How long is the training program?",
        a: "The foundation program spans 4 weeks of live weekend webinars, followed by 1 month of group mentorship support.",
      },
    ],
    relatedSlugs: [
      "trading-classes-in-chennai",
      "stock-market-classes-in-tamil",
      "stock-market-course-for-beginners-chennai",
    ],
    eventType: "Stock Market Training",
    location: "Chennai",
  },
  {
    slug: "trading-classes-in-velachery",
    title: "Trading Classes in Velachery, Chennai | Stock Market Mentorship | Prime Strike",
    h1: "Trading Classes in Velachery, Chennai",
    metaDescription:
      "Looking for trading classes in Velachery? Prime Strike provides practical stock market coaching, options trading, and price action training for IT professionals & traders.",
    intro:
      "Conveniently located for South Chennai and OMR professionals, Prime Strike offers structured stock market classes and options mentorship. Learn to trade part-time or full-time with proven risk management systems and flexible weekend schedules.",
    whatWeOffer: [
      "Evening and weekend live interactive batches suited for IT professionals",
      "Practical price action chart reading and entry-exit rules",
      "Option buying setups for Nifty, BankNifty, and FinNifty indices",
      "Risk-defined trading plans that work alongside full-time jobs",
      "Direct trade reviews and mentorship by founder Saranya",
    ],
    whyChooseUs:
      "We tailor our schedules for working professionals in Velachery and OMR. You learn rules-based trading setups that don't require staring at market screens all day.",
    popularVenues: [
      "Interactive Live Zoom Sessions",
      "South Chennai Weekend Mentorship Hub",
      "Online Doubt Solving Portal",
    ],
    faqs: [
      {
        q: "Can I manage trading classes while working in IT on OMR/Velachery?",
        a: "Yes. Our batches are conducted on weekends and weekday evenings, with full recordings accessible 24/7 on our student portal.",
      },
      {
        q: "Are the classes practical with live market examples?",
        a: "Yes, we analyze real-time live market charts and discuss setup execution and risk allocation in every session.",
      },
    ],
    relatedSlugs: [
      "trading-classes-in-chennai",
      "share-market-coaching-tambaram",
      "stock-market-training-in-guindy",
    ],
    eventType: "Trading Class",
    location: "Velachery, Chennai",
  },
  {
    slug: "stock-market-training-anna-nagar",
    title: "Stock Market Training in Anna Nagar, Chennai | Prime Strike",
    h1: "Stock Market Training in Anna Nagar",
    metaDescription:
      "Premium stock market training in Anna Nagar, Chennai. Learn price action, options trading strategies, and risk discipline with Prime Strike.",
    intro:
      "Looking for top-rated stock market coaching in Anna Nagar? Prime Strike provides structured trading courses for beginners, entrepreneurs, and active traders wanting to master index options and equity price action.",
    whatWeOffer: [
      "In-depth technical analysis and candlestick pattern recognition",
      "Multi-leg options hedging and risk control setups",
      "Trade journal auditing and personalized performance feedback",
      "Live interactive Q&A during market sessions",
      "Lifetime access to student community and webinar archives",
    ],
    whyChooseUs:
      "We prioritize consistency over quick-rich promises. Our structured curriculum ensures every student understands risk parameters before executing trades.",
    popularVenues: [
      "Live Interactive Webinar Stream",
      "Anna Nagar Regional Student Meetups",
      "1-on-1 Mentorship Video Rooms",
    ],
    faqs: [
      {
        q: "What topics are covered in the Anna Nagar training batch?",
        a: "We cover stock market foundations, price action trading, support-resistance zones, options chain analysis, and trader psychology.",
      },
      {
        q: "Do you teach in both Tamil and English?",
        a: "Yes, our training sessions are bilingual to ensure maximum conceptual clarity for all participants.",
      },
    ],
    relatedSlugs: [
      "trading-classes-in-chennai",
      "trading-classes-in-t-nagar",
      "stock-market-classes-in-tamil",
    ],
    eventType: "Stock Market Training",
    location: "Anna Nagar, Chennai",
  },
  {
    slug: "share-market-coaching-tambaram",
    title: "Share Market Coaching in Tambaram, Chennai | Prime Strike",
    h1: "Share Market Coaching in Tambaram",
    metaDescription:
      "Best share market coaching in Tambaram, Chennai. Master stock trading, technical charts, and options in Tamil & English with Prime Strike.",
    intro:
      "Begin your trading journey with structured guidance. Prime Strike offers comprehensive share market coaching for students and professionals across Tambaram, Chromepet, and GST Road.",
    whatWeOffer: [
      "Step-by-step introduction to share market trading basics",
      "How to read volume profile and price trends",
      "Intraday and swing trading strategies",
      "Capital protection and stop-loss placement rules",
      "Weekly homework assignments and chart analysis practice",
    ],
    whyChooseUs:
      "Our focus is 100% practical. We provide weekly homework review assignments through our student portal to ensure you are analyzing charts correctly.",
    popularVenues: [
      "Live Weekend Online Classes",
      "South Chennai Regional Mentorship Hub",
      "Online Interactive Portal",
    ],
    faqs: [
      {
        q: "Is there any offline support in South Chennai?",
        a: "Yes, students can attend our monthly in-person portfolio reviews and doubt-clearing sessions at our Alandur center.",
      },
      {
        q: "How much starting capital is needed to practice?",
        a: "We advise starting with paper trading and small capital (₹5,000–₹10,000) until your strategy and discipline are proven.",
      },
    ],
    relatedSlugs: [
      "trading-classes-in-velachery",
      "share-market-training-in-guindy",
      "stock-market-classes-in-tamil",
    ],
    eventType: "Share Market Coaching",
    location: "Tambaram, Chennai",
  },
  {
    slug: "trading-classes-in-t-nagar",
    title: "Trading Classes in T Nagar, Chennai | Prime Strike Academy",
    h1: "Trading Classes in T Nagar",
    metaDescription:
      "Join top trading classes in T Nagar, Chennai. Master stock market price action, option strategies, and intraday setups with Prime Strike.",
    intro:
      "Located in the heart of Chennai, T Nagar traders can now access premium trading mentorship. Prime Strike delivers high-impact webinars and mentorship covering equity, index options, and technical chart reading.",
    whatWeOffer: [
      "Advanced price action setups for equity and derivatives",
      "Option chain OI shift analysis and strike price selection",
      "Position sizing models for intraday and swing trading",
      "Doubt solving sessions with real market examples",
      "Comprehensive digital course material and webinar recordings",
    ],
    whyChooseUs:
      "Led by experienced mentor Saranya, Prime Strike provides honest, realistic trading education focused on sustainable risk management.",
    popularVenues: [
      "Live Interactive Webinar Classrooms",
      "Central Chennai Trading Meetup Venues",
      "Private Student Telegram & Portal Network",
    ],
    faqs: [
      {
        q: "Are the classes suitable for business owners in T Nagar?",
        a: "Yes, we teach swing trading and positional option strategies that require only 15–30 minutes of daily analysis outside business hours.",
      },
    ],
    relatedSlugs: [
      "stock-market-training-anna-nagar",
      "share-market-classes-nungambakkam",
      "trading-classes-in-chennai",
    ],
    eventType: "Trading Class",
    location: "T Nagar, Chennai",
  },
  {
    slug: "share-market-training-in-guindy",
    title: "Share Market Training in Guindy & Alandur | Prime Strike",
    h1: "Share Market Training in Guindy & Alandur",
    metaDescription:
      "Join share market training in Guindy & Alandur, Chennai. Prime Strike office at Alandur provides live webinars and in-person review sessions.",
    intro:
      "Looking for stock market training near Guindy and Alandur? Prime Strike's office is at No 519 MKN Road, Alandur, Chennai. We offer live interactive webinars paired with monthly in-person student reviews.",
    whatWeOffer: [
      "Direct access to Alandur office for one-on-one portfolio reviews",
      "Comprehensive stock market and options curriculum",
      "Live market chart analysis and breakout validation",
      "Trade journal auditing to eliminate repeat errors",
      "Interactive Q&A in Tamil and English",
    ],
    whyChooseUs:
      "With our physical office in Alandur, you get the flexibility of online webinars combined with the trust and accountability of local in-person support.",
    popularVenues: [
      "Alandur Center (No 519 MKN Road, Chennai 600016)",
      "Live Zoom Interactive Broadcast",
      "Guindy Tech Hub Study Circles",
    ],
    faqs: [
      {
        q: "Where is the Alandur office located?",
        a: "We are at No 519 MKN Road, Alandur, Chennai 600016. Appointments can be scheduled via WhatsApp or phone at +91 95002 98631.",
      },
    ],
    relatedSlugs: [
      "trading-classes-in-velachery",
      "share-market-coaching-tambaram",
      "trading-classes-in-chennai",
    ],
    eventType: "Share Market Training",
    location: "Guindy & Alandur, Chennai",
  },
  {
    slug: "nifty-options-trading-course-tamil",
    title: "Nifty & BankNifty Options Trading Course in Tamil | Prime Strike",
    h1: "Nifty & BankNifty Options Trading in Tamil",
    metaDescription:
      "Learn Nifty and BankNifty options trading in Tamil. Master option buying, selling, expiry day strategies, and risk control with Prime Strike.",
    intro:
      "Index options offer high liquidity and fast moves, but without discipline they carry significant risk. Our Nifty and BankNifty options course in Tamil teaches you how to identify high-probability momentum setups, manage stop-losses, and trade expiry days systematically.",
    whatWeOffer: [
      "Nifty & BankNifty price action and key level plotting",
      "Option buying momentum setups with tight stop-losses",
      "Expiry day trading strategies and zero-hero risk limits",
      "How to read Option Chain Open Interest (OI) in Tamil",
      "Risk mitigation rules to prevent capital erosion",
    ],
    whyChooseUs:
      "We teach retail traders how to protect capital first. We show you why chasing random call/put tips fails and how to trade your own verified setups.",
    popularVenues: [
      "Live Market Hours Webinar Demonstrations",
      "Tamil Options Trading Discord Community",
      "Lifetime Video Library for Strategy Revision",
    ],
    faqs: [
      {
        q: "Do you teach Option Buying or Option Selling in Nifty?",
        a: "We cover both. We focus on high-momentum option buying setups for small accounts, and defined-risk option selling for consistent income.",
      },
      {
        q: "How do you handle expiry day volatility?",
        a: "We have specific risk rules for expiry trading that limit max capital exposure to 1–2% per trade.",
      },
    ],
    relatedSlugs: [
      "options-trading-course-online",
      "stock-market-classes-in-tamil",
      "intraday-price-action-trading-chennai",
    ],
    eventType: "Options Course",
    location: "Tamil Nadu & Online",
  },
  {
    slug: "stock-market-course-fees-chennai",
    title: "Stock Market Course Fees in Chennai | Pricing & Packages | Prime Strike",
    h1: "Stock Market Course Fees in Chennai",
    metaDescription:
      "Compare stock market course fees in Chennai. Prime Strike offers transparent, affordable packages starting at ₹9,000 with live mentorship.",
    intro:
      "Looking for transparent, value-packed trading education in Chennai without paying ₹50,000+ for generic courses? Prime Strike offers affordable, high-quality mentorship packages starting from ₹9,000 with live webinars, video access, and personal feedback.",
    whatWeOffer: [
      "Foundation Package (₹9,000): Stock market basics, chart reading, and community access",
      "Pro Trader Mentorship (₹25,000): Advanced options, weekly live trading rooms, and trade audits",
      "Transparent fee structure with zero hidden charges",
      "Lifetime access to recorded webinars and study notes",
      "One-on-one trade journal review by founder Saranya",
    ],
    whyChooseUs:
      "We deliver high-touch mentorship at a fraction of typical institute fees. You get direct access to the founder and hands-on practice on real market charts.",
    popularVenues: [
      "Online Interactive Webinars",
      "Alandur Office Mentorship Center",
      "Student Homework & Review Portal",
    ],
    faqs: [
      {
        q: "What is included in the ₹9,000 Foundation course?",
        a: "It includes complete beginner webinars, core price action charting, risk management templates, and 1-month community support.",
      },
      {
        q: "Are installment payment options available?",
        a: "Yes, you can pay via UPI or bank transfer. Contact our team via WhatsApp to discuss batch enrollment options.",
      },
    ],
    relatedSlugs: [
      "trading-classes-in-chennai",
      "stock-market-training-chennai",
      "stock-market-course-for-beginners-chennai",
    ],
    eventType: "Course Pricing & Fees",
    location: "Chennai",
  },
  {
    slug: "intraday-price-action-trading-chennai",
    title: "Intraday Price Action Trading Course in Chennai | Prime Strike",
    h1: "Intraday Price Action Trading Course",
    metaDescription:
      "Master intraday price action trading in Chennai. Learn candlestick setups, breakout trading, and VWAP strategies with Prime Strike.",
    intro:
      "Stop cluttering your charts with 10 lagging indicators. Our Intraday Price Action course in Chennai teaches you how to read raw price charts, identify institutional buying/selling zones, and time high-probability intraday entries.",
    whatWeOffer: [
      "Pure price action principles without lagging indicators",
      "Identifying valid support, resistance, and supply-demand zones",
      "Breakout confirmation using volume and candlestick patterns",
      "VWAP and multi-timeframe analysis for intraday setups",
      "Disciplined trade management with strict 1:2+ risk-to-reward ratios",
    ],
    whyChooseUs:
      "We focus on clean, uncluttered chart analysis that helps you make fast, confident trading decisions during live market hours.",
    popularVenues: [
      "Live Market Chart Analysis Rooms",
      "Interactive Webinar Platform",
      "Student Practice Portal",
    ],
    faqs: [
      {
        q: "What timeframes do you use for intraday trading?",
        a: "We primarily teach multi-timeframe analysis using 1-day for trend context, 15-minute for key levels, and 5-minute for trade execution.",
      },
    ],
    relatedSlugs: [
      "day-trading-academy-chennai",
      "technical-analysis-webinars",
      "nifty-options-trading-course-tamil",
    ],
    eventType: "Price Action Course",
    location: "Chennai & Online",
  },
  {
    slug: "stock-market-course-for-beginners-chennai",
    title: "Stock Market Course for Beginners in Chennai | Prime Strike",
    h1: "Stock Market Course for Beginners",
    metaDescription:
      "Best stock market course for beginners in Chennai. Start from scratch with Demat setup, equity basics, and chart reading with Prime Strike.",
    intro:
      "Never traded before? Don't worry. Our beginner stock market course is designed for people with zero financial background. We guide you step-by-step from opening your trading account to analyzing your very first stock.",
    whatWeOffer: [
      "What is the stock market and how does the NSE/BSE work",
      "Step-by-step guide to opening and using your Demat broker account",
      "Understanding order types (Market, Limit, Stop-loss, Bracket orders)",
      "How to read basic candlestick charts and identify market trends",
      "Capital safety rules to avoid common beginner pitfalls",
    ],
    whyChooseUs:
      "We explain every concept with relatable real-world examples in English and Tamil. No complicated financial jargon, just practical knowledge.",
    popularVenues: [
      "Live Interactive Zoom Classes",
      "Weekend Beginner Batches",
      "Chennai Student Support Hub",
    ],
    faqs: [
      {
        q: "How long does it take for a beginner to understand trading?",
        a: "With our 4-week structured program and daily chart practice, most beginners develop a solid grasp of market fundamentals within 30 days.",
      },
    ],
    relatedSlugs: [
      "stock-market-training-chennai",
      "stock-market-classes-in-tamil",
      "stock-market-course-fees-chennai",
    ],
    eventType: "Beginner Course",
    location: "Chennai",
  },
  {
    slug: "futures-and-options-trading-classes-chennai",
    title: "Futures & Options (F&O) Trading Classes in Chennai | Prime Strike",
    h1: "Futures & Options (F&O) Trading Classes",
    metaDescription:
      "Comprehensive Futures and Options (F&O) training in Chennai. Master derivatives, hedging strategies, and risk mitigation with Prime Strike.",
    intro:
      "Derivatives are powerful instruments when traded with rules. Our F&O trading classes in Chennai cover future contracts, option pricing, hedging techniques, and position management for retail traders.",
    whatWeOffer: [
      "Futures trading mechanics, lot sizes, and margin calculations",
      "Option Greeks and their direct impact on premium pricing",
      "Multi-leg strategies: Bull Call Spreads, Bear Put Spreads, Iron Condors",
      "Managing overnight risk in F&O positions",
      "Live market options chain interpretation",
    ],
    whyChooseUs:
      "We ensure you understand the math and risk behind derivatives before putting real money on the line.",
    popularVenues: [
      "Live Interactive Webinar Platform",
      "F&O Strategy Discussion Rooms",
      "Alandur Mentorship Center",
    ],
    faqs: [
      {
        q: "What is the difference between Futures and Options?",
        a: "Futures obligate you to buy/sell at a set price, while Options give you the right without the obligation, creating asymmetric risk profiles.",
      },
    ],
    relatedSlugs: [
      "options-trading-course-online",
      "nifty-options-trading-course-tamil",
      "trading-classes-in-chennai",
    ],
    eventType: "F&O Course",
    location: "Chennai",
  },
  {
    slug: "swing-trading-course-online",
    title: "Swing Trading Course Online | Momentum Stock Strategies | Prime Strike",
    h1: "Swing Trading Course Online",
    metaDescription:
      "Learn swing trading online. Master momentum stock selection, multi-day setups, and risk management for working professionals.",
    intro:
      "Can't watch the screens all day during market hours? Swing trading is the ideal approach for working professionals. Learn how to identify stocks gearing up for 5%–15% moves over days to weeks.",
    whatWeOffer: [
      "Stock screening criteria for high-momentum swing setups",
      "Chart breakout patterns and pullback entry strategies",
      "Trailing stop-loss techniques to lock in profits",
      "Managing risk across a portfolio of 4–6 swing positions",
      "Weekend watchlist creation and pre-market preparation",
    ],
    whyChooseUs:
      "We show you how to trade profitably in just 20 minutes a day after work without the stress of rapid intraday scalping.",
    popularVenues: [
      "Live Weekend Masterclasses",
      "Weekly Swing Watchlist Updates",
      "Recorded Video Revision Portal",
    ],
    faqs: [
      {
        q: "How much time per day is needed for swing trading?",
        a: "Only 15–20 minutes in the evening to review your watchlist and set your entry and stop-loss orders for the next day.",
      },
    ],
    relatedSlugs: [
      "technical-analysis-webinars",
      "trading-classes-in-velachery",
      "stock-market-training-chennai",
    ],
    eventType: "Swing Trading",
    location: "Online",
  },
  {
    slug: "technical-analysis-webinars",
    title: "Technical Analysis Webinars | Prime Strike",
    h1: "Technical Analysis Webinars",
    metaDescription:
      "Master technical analysis and chart reading online. Learn price action, support-resistance, and volume profiles via live webinars.",
    intro:
      "Charts tell a story of buyer and seller behavior. Our technical analysis webinars show you how to read this story without cluttering your screen with lagging indicators. Learn to identify high-probability price action setups and manage your risk systematically.",
    whatWeOffer: [
      "Advanced price action trading setups",
      "Volume Profile and Market Profile analysis",
      "Drawing valid support and resistance zones",
      "Combining moving averages with momentum indicators",
      "Multi-timeframe analysis for intraday trading",
    ],
    whyChooseUs:
      "We focus on clean chart analysis. We teach you to read raw price movements and volume rather than relying on mathematical formulas that lag the market.",
    popularVenues: [
      "Interactive Webinar Platform",
      "Live Market Chart Analysis Rooms",
      "Mentorship Discord Channel",
    ],
    faqs: [
      {
        q: "What indicators do you teach in the webinars?",
        a: "We prioritize raw price action, candlesticks, and volume. We also explain how to use moving averages, RSI, and VWAP as secondary filters.",
      },
      {
        q: "Are the webinars recorded?",
        a: "Yes, all webinar sessions are recorded and uploaded to our student portal for lifelong access.",
      },
    ],
    relatedSlugs: [
      "options-trading-course-online",
      "algo-trading-webinars",
      "day-trading-academy-chennai",
    ],
    eventType: "Technical Analysis",
    location: "Online",
  },
  {
    slug: "day-trading-academy-chennai",
    title: "Day Trading Academy in Chennai | Prime Strike",
    h1: "Day Trading Academy in Chennai",
    metaDescription:
      "Professional day trading coaching in Chennai. Learn intraday setups, risk management, and trading psychology with Prime Strike.",
    intro:
      "Day trading requires speed, discipline, and a clear plan. Our Day Trading Academy in Chennai provides a structured curriculum to help you develop intraday setups, understand order flows, and maintain strict risk controls.",
    whatWeOffer: [
      "Intraday chart setups and price patterns",
      "Managing leverage and margin requirements",
      "Pre-market analysis and stock selection checklists",
      "Understanding bid-ask spreads and order books",
      "Trading psychology exercises to control panic",
    ],
    whyChooseUs:
      "We emphasize trading psychology. Having a good setup is only 20% of the game; the other 80% is execution discipline, which we build through journal reviews.",
    popularVenues: [
      "Live Intraday Webinar Rooms",
      "Alandur office trading meetups",
      "Online Interactive Q&A sessions",
    ],
    faqs: [
      {
        q: "Can I day trade while working a full-time job?",
        a: "It is difficult but possible. We teach specific setups that form in the first hour of the market, allowing you to plan your trades early.",
      },
      {
        q: "How much capital do I need to start day trading?",
        a: "We recommend starting with a small capital (e.g., ₹10,000) to practice execution and discipline before committing larger amounts.",
      },
    ],
    relatedSlugs: [
      "intraday-price-action-trading-chennai",
      "trading-classes-in-chennai",
      "technical-analysis-webinars",
    ],
    eventType: "Day Trading",
    location: "Chennai",
  },
  {
    slug: "share-market-classes-nungambakkam",
    title: "Share Market Classes in Nungambakkam, Chennai | Prime Strike",
    h1: "Share Market Classes in Nungambakkam",
    metaDescription:
      "Learn share trading near Nungambakkam, Chennai. Prime Strike offers stock market classes and mentorship with live webinars.",
    intro:
      "Looking for structured stock market coaching in central Chennai? Prime Strike conducts interactive online webinars paired with weekend meetups for student portfolio reviews and strategy discussions.",
    whatWeOffer: [
      "Interactive webinars on stock market basics",
      "In-person weekend mentorship reviews",
      "Option strategy workshops and trading setups",
      "Practical exercises in chart analysis",
      "Face-to-face feedback on your trade logs",
    ],
    whyChooseUs:
      "If you are stuck with a trading concept or want your trade journal audited, you can schedule an appointment with founder Saranya.",
    popularVenues: [
      "Central Chennai Meeting Rooms",
      "Live Webinar Broadcast System",
      "Online Discussion Rooms",
    ],
    faqs: [
      {
        q: "Do you teach share market classes in Tamil?",
        a: "Yes, our webinars and mentorship reviews are conducted in both Tamil and English to make learning comfortable for everyone.",
      },
    ],
    relatedSlugs: [
      "trading-classes-in-t-nagar",
      "trading-classes-in-chennai",
      "stock-market-training-chennai",
    ],
    eventType: "Share Market Class",
    location: "Nungambakkam, Chennai",
  },
  {
    slug: "forex-trading-course-chennai",
    title: "Forex Trading Course in Chennai | Prime Strike",
    h1: "Forex Trading Course in Chennai",
    metaDescription:
      "Learn currency and forex trading in Chennai. Master price action, global macro analysis, and risk controls via webinars.",
    intro:
      "The currency market operates with high liquidity. Our forex trading course teaches you how to trade major currency pairs and USDINR contracts systematically on Indian exchanges.",
    whatWeOffer: [
      "Understanding currency pairs and pip calculations",
      "Trading USDINR and cross-currency contracts on NSE",
      "Analyzing global economic calendars and news events",
      "Risk management setups for overnight positions",
      "Using leverage responsibly in currency trading",
    ],
    whyChooseUs:
      "We focus on exchange-traded currency derivatives, ensuring you trade legally and safely on Indian exchanges like NSE and BSE.",
    popularVenues: [
      "Live Evening Webinars",
      "Online Interactive Discussion Rooms",
      "Weekend Macro Review Webinars",
    ],
    faqs: [
      {
        q: "Is forex trading legal in India?",
        a: "Yes, trading currency pairs that are benchmarked against the Indian Rupee (like USDINR, EURINR, GBPINR) is legal on recognized Indian exchanges like NSE and BSE.",
      },
    ],
    relatedSlugs: [
      "trading-classes-in-chennai",
      "day-trading-academy-chennai",
      "technical-analysis-webinars",
    ],
    eventType: "Forex Course",
    location: "Chennai",
  },
  {
    slug: "algo-trading-webinars",
    title: "Algo Trading Webinars | Prime Strike",
    h1: "Algo Trading Webinars",
    metaDescription:
      "Learn systematic trading and algorithmic execution. Prime Strike teaches backtesting, API connection, and automated rules online.",
    intro:
      "Remove emotions from your trading by automating your rules. Our algorithmic trading webinars show you how to code basic setups, backtest them against historical data, and connect them to your broker's API for hands-free execution.",
    whatWeOffer: [
      "Python basics for financial data analysis",
      "Connecting to broker APIs for real-time data and order placement",
      "Backtesting trading strategies against historical charts",
      "Implementing risk limits and circuit breakers in code",
      "Cloud deployment for uninterrupted systematic trading",
    ],
    whyChooseUs:
      "We explain coding step-by-step. Even if you do not have a software background, we show you how to use visual builders and simple Python scripts to automate your setups.",
    popularVenues: [
      "Interactive Webinar Platforms",
      "API Testing Rooms",
      "Code Repository Sharing Portals",
    ],
    faqs: [
      {
        q: "Do I need coding experience to learn algo trading?",
        a: "No. Our webinars start with the absolute basics of Python variables and loops, focusing specifically on what is needed for trading API connections.",
      },
      {
        q: "Do you supply ready-made profitable algo bots?",
        a: "No. We teach you how to write and test your own rules. We believe that using unverified third-party bots is dangerous for your capital.",
      },
    ],
    relatedSlugs: [
      "options-trading-course-online",
      "technical-analysis-webinars",
      "day-trading-academy-chennai",
    ],
    eventType: "Algo Trading",
    location: "Online",
  },
  {
    slug: "master-stock-trader-course-chennai",
    title: "Master Stock Trader (MST) Course in Chennai | Prime Strike",
    h1: "Master Stock Trader (MST) Program",
    metaDescription:
      "Advanced Master Stock Trader (MST) mentorship in Chennai. Learn institutional price action, derivative hedging, and trade journal auditing with Saranya.",
    intro:
      "Looking for a comprehensive Master Stock Trader program in Chennai? Prime Strike offers a structured cohort covering market microstructure, institutional order flow, multi-leg options hedging, and personal trade journal reviews.",
    whatWeOffer: [
      "Complete 6-week intensive master trading curriculum",
      "Live market chart analysis during market hours",
      "Institutional supply-demand zone validation",
      "Advanced Option Greeks and volatility hedging setups",
      "Personal trade journal auditing by founder Saranya",
    ],
    whyChooseUs:
      "Unlike large institutes that rely on hired junior instructors, every masterclass at Prime Strike is personally taught and reviewed by lead mentor Saranya.",
    popularVenues: [
      "Live Interactive Zoom Masterclasses",
      "Alandur Mentorship Center (Chennai)",
      "Dedicated Private Student Telegram Network",
    ],
    faqs: [
      {
        q: "What is the duration of the Master Stock Trader program?",
        a: "The program spans 6 weeks of live interactive training followed by 3 months of live market mentoring and trade journal reviews.",
      },
    ],
    relatedSlugs: [
      "stock-market-training-chennai",
      "options-trading-course-online",
      "trading-classes-in-chennai",
    ],
    eventType: "Master Trader Program",
    location: "Chennai",
  },
  {
    slug: "share-market-investment-training-coimbatore",
    title: "Share Market Investment Training in Coimbatore & Tamil Nadu | Prime Strike",
    h1: "Share Market Investment Training in Coimbatore",
    metaDescription:
      "Join top-rated share market training in Coimbatore & Western Tamil Nadu. Master price action, equity investing, and options in Tamil with Prime Strike.",
    intro:
      "Traders and investors in Coimbatore, Tirupur, and Erode can now access Chennai's premier stock trading mentorship online. Learn institutional chart reading and options strategies in clear, practical Tamil.",
    whatWeOffer: [
      "Interactive live weekend webinars tailored for Coimbatore business owners & investors",
      "Equity swing trading and long-term portfolio building",
      "Nifty & BankNifty option buying and selling setups in Tamil",
      "Step-by-step risk management and capital allocation plans",
      "Lifetime access to recorded webinars and study resources",
    ],
    whyChooseUs:
      "We provide bilingual training in simple Tamil and English, with direct access to mentor Saranya for portfolio and trade journal feedback.",
    popularVenues: [
      "Live Interactive Online Classroom",
      "Coimbatore Regional Trader Community Hub",
      "Recorded Video Portal for Lifetime Revision",
    ],
    faqs: [
      {
        q: "Can students from Coimbatore join online?",
        a: "Yes! All live webinars are interactive with direct audio/chat Q&A, and recordings are uploaded immediately to the student dashboard.",
      },
    ],
    relatedSlugs: [
      "stock-market-classes-in-tamil",
      "nifty-options-trading-course-tamil",
      "trading-classes-in-chennai",
    ],
    eventType: "Investment Training",
    location: "Coimbatore & Tamil Nadu",
  },
  {
    slug: "top-share-market-classes-in-chennai",
    title: "Top Share Market Classes in Chennai | Compare & Enroll | Prime Strike",
    h1: "Top Share Market Classes in Chennai",
    metaDescription:
      "Discover top share market classes in Chennai. Learn how Prime Strike compares with other institutes with transparent fees, live webinars, and mentor reviews.",
    intro:
      "Searching for the top share market classes in Chennai? Prime Strike combines practical price action, risk-first derivative trading, and personal trade journal reviews led by experienced mentor Saranya.",
    whatWeOffer: [
      "Ranked among Chennai's highest-rated practical trading academies",
      "Zero get-rich-quick claims — 100% focus on risk control and discipline",
      "Bilingual instruction in Tamil and English",
      "Small cohort sizes for personalized attention",
      "Live trade execution reviews and strategy validation",
    ],
    whyChooseUs:
      "We prioritize execution quality over generic theory. You learn verified trading setups that work in live market conditions.",
    popularVenues: [
      "Live Zoom Interactive Webinars",
      "Alandur Office In-Person Reviews",
      "Student Mentorship Network",
    ],
    faqs: [
      {
        q: "What makes Prime Strike rank among top share market classes?",
        a: "Our emphasis on 1-on-1 trade journal audits and practical live market chart analysis sets us apart from institutes offering only pre-recorded videos.",
      },
    ],
    relatedSlugs: [
      "trading-classes-in-chennai",
      "stock-market-course-fees-chennai",
      "stock-market-classes-in-tamil",
    ],
    eventType: "Top Trading Academy",
    location: "Chennai",
  },
  {
    slug: "commodity-mcx-trading-classes-in-tamil",
    title: "MCX Commodity Trading Classes in Tamil | Crude Oil & Gold | Prime Strike",
    h1: "MCX Commodity Trading Classes in Tamil",
    metaDescription:
      "Learn MCX commodity trading in Tamil. Master Crude Oil, Natural Gas, and Gold technical setups and intraday levels with Prime Strike.",
    intro:
      "Trade the evening commodity markets systematically. Our MCX Commodity Trading course in Tamil covers Crude Oil, Natural Gas, Silver, and Gold price action setups, volume dynamics, and risk control.",
    whatWeOffer: [
      "Technical price action for MCX Crude Oil and Natural Gas",
      "Evening market setups ideal for working professionals (5:00 PM – 11:30 PM)",
      "Global energy inventory reports and macro event interpretation",
      "Strict margin management to prevent overnight commodity gaps",
      "Taught in 100% simple, conversational Tamil",
    ],
    whyChooseUs:
      "MCX markets offer great liquidity in the evenings. We show working professionals how to trade high-probability commodity moves without interfering with day jobs.",
    popularVenues: [
      "Live Evening Commodity Webinar Stream",
      "MCX Tamil Trader Discussion Rooms",
      "Recorded Strategy Portal",
    ],
    faqs: [
      {
        q: "What are the timings for MCX commodity trading in India?",
        a: "MCX commodity trading operates from 9:00 AM to 11:30 PM (or 11:55 PM during US daylight saving time), making it perfect for evening traders.",
      },
    ],
    relatedSlugs: [
      "stock-market-classes-in-tamil",
      "intraday-price-action-trading-chennai",
      "trading-classes-in-chennai",
    ],
    eventType: "Commodity Course",
    location: "Tamil Nadu & Online",
  },
  {
    slug: "mechanical-rule-based-trading-chennai",
    title: "Mechanical Rule-Based Trading Course in Chennai | Prime Strike",
    h1: "Mechanical Rule-Based Trading in Chennai",
    metaDescription:
      "Master mechanical, rule-based trading in Chennai. Eliminate emotions with systematic entry-exit setups, strict position sizing, and risk rules.",
    intro:
      "Eliminate emotional impulse trading. Our mechanical rule-based trading program teaches you predefined entry triggers, automated stop-loss rules, and systematic profit-taking frameworks.",
    whatWeOffer: [
      "Rules-based setups with zero subjective guesswork",
      "Mathematical position sizing based on portfolio risk tolerance",
      "Clear checklists for pre-market preparation and trade selection",
      "Backtested historical validation on NSE equity and index charts",
      "Trade journal auditing to enforce systematic compliance",
    ],
    whyChooseUs:
      "Consistent trading is not about predicting the future — it is about following a strict statistical edge. We help you build and execute this edge every trading day.",
    popularVenues: [
      "Live Interactive Classroom Stream",
      "Alandur Office Mentorship Room",
      "Student Backtesting Portal",
    ],
    faqs: [
      {
        q: "What is mechanical trading?",
        a: "Mechanical trading relies on strict, objective criteria for every trade entry, stop-loss, and exit, removing emotional hesitation and panic.",
      },
    ],
    relatedSlugs: [
      "technical-analysis-webinars",
      "intraday-price-action-trading-chennai",
      "algo-trading-webinars",
    ],
    eventType: "Systematic Trading",
    location: "Chennai",
  },
  {
    slug: "stock-market-training-institute-near-me",
    title: "Stock Market Training Institute Near Me | Chennai & Tamil Nadu | Prime Strike",
    h1: "Stock Market Training Institute Near Me",
    metaDescription:
      "Looking for a stock market training institute near you in Chennai? Prime Strike offers live interactive webinars and in-person mentorship in Alandur.",
    intro:
      "Convenient, accessible stock market training across Chennai and Tamil Nadu. Prime Strike provides live online webinar cohorts with in-person weekend doubt-clearing sessions at our Alandur office.",
    whatWeOffer: [
      "Centrally accessible for students across Chennai, Guindy, Velachery, Tambaram, and Anna Nagar",
      "Flexible weekend and evening interactive batches",
      "Direct mentorship and trade journal reviews by founder Saranya",
      "Complete beginner to advanced options curriculum in Tamil and English",
      "Affordable transparent pricing with lifetime community access",
    ],
    whyChooseUs:
      "Get the flexibility of studying from home on live screens, backed by the trust of a physical office at No 519 MKN Road, Alandur, Chennai.",
    popularVenues: [
      "Alandur Center (No 519 MKN Road, Chennai 600016)",
      "Live Interactive Zoom Platform",
      "Online Student Mentorship Network",
    ],
    faqs: [
      {
        q: "Where is Prime Strike located in Chennai?",
        a: "We are at No 519 MKN Road, Alandur, Chennai 600016 (near Guindy and Chennai Airport). Contact us at +91 95002 98631.",
      },
    ],
    relatedSlugs: [
      "trading-classes-in-chennai",
      "stock-market-training-chennai",
      "stock-market-classes-in-tamil",
    ],
    eventType: "Local Institute",
    location: "Chennai & Tamil Nadu",
  },
];

/** Lookup a page by slug — used by the dynamic route. */
export function getPseoPage(slug: string): PseoPage | undefined {
  return PSEO_PAGES.find((p) => p.slug === slug);
}

/** All slugs — used by generateStaticParams. */
export function getAllPseoSlugs(): string[] {
  return PSEO_PAGES.map((p) => p.slug);
}
