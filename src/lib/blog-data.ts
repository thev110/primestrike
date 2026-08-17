// ─── Blog & Educational Guides Data ───────────────────────────────
// Maps to the exact keyword categories in primestrike_keywords_1200.xlsx:
// Educational Blog, Technical Analysis, Options & Derivatives, NISM, Basics, etc.

export interface BlogPost {
  slug: string;
  title: string;
  h1: string;
  metaDescription: string;
  category: string;
  readingTime: string;
  date: string;
  author: string;
  summary: string;
  keywords: string[];
  sections: {
    heading: string;
    content: string[];
  }[];
  faqs: { q: string; a: string }[];
  relatedCourseSlug: string;
  relatedCourseName: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "nism-certification-course-chennai-guide",
    title: "Complete NISM Certification Guide for Traders in Chennai | Series VIII & XV",
    h1: "Complete NISM Certification Guide for Traders in Chennai",
    metaDescription:
      "Planning for NISM certification in Chennai? Learn syllabus details, passing strategies, and exam prep for NISM Series VIII (Equity Derivatives) and Series XV (Research Analyst).",
    category: "NISM & Certification",
    readingTime: "6 min read",
    date: "August 2026",
    author: "Saranya",
    summary:
      "A comprehensive roadmap on preparing for SEBI-mandated NISM certifications in Chennai, covering Series VIII Equity Derivatives and Series XV Research Analyst exams alongside practical trading mentorship.",
    keywords: [
      "nism certification course chennai",
      "nism series viii equity derivatives",
      "nism series xv research analyst",
      "nism exam preparation chennai",
      "sebi registered investment advisor course",
    ],
    sections: [
      {
        heading: "Why Take NISM Certifications?",
        content: [
          "The National Institute of Securities Markets (NISM), established by SEBI, provides benchmark qualifications for financial market professionals across India. Whether you want to work as an equity research analyst, derivatives dealer, or simply master the regulatory and technical foundations of the market, NISM certification provides official industry credibility.",
          "While passing the NISM exam grants theoretical and regulatory clearance, combining it with live chart practice and trade journaling ensures you can execute strategies profitably in real market conditions.",
        ],
      },
      {
        heading: "Key NISM Certifications for Active Traders",
        content: [
          "1. NISM Series VIII: Equity Derivatives Certification — Essential for anyone trading or advising on futures and options. It covers derivative mechanics, Option Greeks, hedging models, and exchange clearing frameworks.",
          "2. NISM Series XV: Research Analyst Certification — Mandatory for professionals issuing stock recommendations and market research. Covers macroeconomic analysis, corporate financial statement evaluation, and valuation methodologies.",
          "3. NISM Series X-A / X-B: Investment Adviser — Required for individuals registering as SEBI Registered Investment Advisers (RIA) to provide fee-based wealth planning.",
        ],
      },
      {
        heading: "Exam Format & Preparation Strategy in Chennai",
        content: [
          "NISM exams consist of 100 multiple-choice questions (MCQs) with a 2-hour duration and a 25% negative marking penalty for incorrect answers. A passing score of 60% is required.",
          "Focus 70% of your prep time on core numerical calculations (such as cost-of-carry for futures, Black-Scholes Greek formulas, and beta calculations) and regulatory compliance rules. At Prime Strike in Chennai, we help students master these derivative concepts on live market charts.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where are NISM test centers located in Chennai?",
        a: "NISM test centers in Chennai are located across Guindy, Nungambakkam, and Ambattur. You can book slots directly through the NISM certification portal.",
      },
      {
        q: "What is the validity of NISM certificates?",
        a: "Most NISM certificates (including Series VIII and Series XV) are valid for 3 years from the examination date, after which you can renew through a Continuing Professional Education (CPE) program.",
      },
    ],
    relatedCourseSlug: "futures-and-options-trading-classes-chennai",
    relatedCourseName: "Futures & Options (F&O) Classes",
  },
  {
    slug: "price-action-trading-and-candlestick-patterns-guide",
    title: "Price Action Trading & Candlestick Patterns Guide | Prime Strike",
    h1: "Price Action Trading & Candlestick Patterns: Practical Guide",
    metaDescription:
      "Master price action trading and high-probability candlestick patterns. Learn support-resistance, volume profile, and smart money concepts without lagging indicators.",
    category: "Technical Analysis",
    readingTime: "8 min read",
    date: "August 2026",
    author: "Saranya",
    summary:
      "Learn how to trade raw candlestick charts, plot institutional supply-demand zones, and confirm breakout trades with volume without cluttering your screen with lagging indicators.",
    keywords: [
      "price action trading course",
      "candlestick patterns course",
      "support and resistance trading course",
      "volume profile trading course",
      "smart money concept course",
    ],
    sections: [
      {
        heading: "The Flaw with Lagging Indicators",
        content: [
          "Most retail traders fail because they clutter their charts with 5 to 10 overlapping indicators like RSI, MACD, Stochastic, and Bollinger Bands. These indicators are mathematical derivatives of past price — they lag behind real-time market execution.",
          "Institutional trading desks trade based on order flow, liquidity pools, and raw price action. By learning to read candlesticks and market structure, you see what buyers and sellers are doing at the exact moment orders are filled.",
        ],
      },
      {
        heading: "Core High-Probability Candlestick Formations",
        content: [
          "1. Rejection Pinbars (Hammers & Shooting Stars): Long wicks extending outside key support or resistance zones indicate failed breakout attempts and aggressive counter-party buying or selling.",
          "2. Bullish & Bearish Engulfing Candles: When a candle's real body completely absorbs the preceding candle at a major daily level, it signals a strong institutional momentum shift.",
          "3. Inside Bar Consolidation Breakouts: Identifies volatility contraction before explosive momentum expansions.",
        ],
      },
      {
        heading: "Plotting Valid Supply and Demand Zones",
        content: [
          "Instead of drawing arbitrary horizontal lines, plot horizontal zones where price previously experienced violent, high-volume departures. These zones represent unfilled institutional limit orders.",
          "When price returns to an unmitigated demand zone with declining volume, it offers an asymmetric entry setup with a tight invalidation stop-loss and a 1:2 or 1:3 reward target.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the best timeframe for price action trading?",
        a: "Multi-timeframe analysis works best: use Daily charts for overall trend context, 1-Hour or 15-Minute charts for key level plotting, and 5-Minute charts for precise entry triggers.",
      },
      {
        q: "Can price action be applied to Nifty and BankNifty options?",
        a: "Yes. Index options derive their premiums directly from underlying index price action. Reading spot index charts is the foundation of options buying.",
      },
    ],
    relatedCourseSlug: "intraday-price-action-trading-chennai",
    relatedCourseName: "Intraday Price Action Course",
  },
  {
    slug: "nifty-banknifty-options-trading-strategies-in-tamil",
    title: "Nifty & BankNifty Options Trading Strategies in Tamil | Prime Strike",
    h1: "Nifty & BankNifty Options Trading Strategies in Tamil",
    metaDescription:
      "Learn Nifty and BankNifty options trading strategies in Tamil. Understand option chain OI analysis, option buying setups, and risk management with Saranya.",
    category: "Options & Derivatives",
    readingTime: "7 min read",
    date: "August 2026",
    author: "Saranya",
    summary:
      "A complete Tamil-language guide to trading index options, managing Theta decay, interpreting Open Interest (OI) buildup, and protecting trading capital.",
    keywords: [
      "option trading course in tamil",
      "bank nifty option trading course",
      "futures and options trading course",
      "option buying strategies in tamil",
      "pangu sandhai payirchi vagupugal",
    ],
    sections: [
      {
        heading: "Options Trading Basics in Simple Tamil",
        content: [
          "பங்கு சந்தையில் Options வர்த்தகம் என்பது குறைந்த முதலீட்டில் அதிக லாபம் ஈட்டக்கூடிய ஒரு வழிமுறையாக பார்க்கப்பட்டாலும், சரியான இடர் மேலாண்மை (Risk Management) இல்லாமல் இதில் ஈடுபடுவது முதலீட்டை இழக்க வழிவகுக்கும்.",
          "Call Option (CE) என்பது சந்தை உயரும் போது வாங்குவதற்கும், Put Option (PE) என்பது சந்தை சரியும் போது வாங்குவதற்கும் பயன்படுகிறது. ஆனால் Strike Price தேர்வு மற்றும் Theta Decay (நேர மதிப்பு இழப்பு) ஆகியவற்றை புரிந்து கொள்வது மிக முக்கியம்.",
        ],
      },
      {
        heading: "Reading the Option Chain & Open Interest (OI)",
        content: [
          "Option Chain-ல் அதிக Open Interest உள்ள Strike விலைகள் சந்தையின் வலுவான Support மற்றும் Resistance நிலைகளாக செயல்படுகின்றன.",
          "Calls-ல் அதிக Open Interest உருவானால் அது Resistance ஆகவும், Puts-ல் அதிக Open Interest உருவானால் அது Support ஆகவும் செயல்படும். இந்த OI மாற்றங்களை நேரடி சந்தையில் அவதானித்து வர்த்தகம் செய்வதை எங்கள் வகுப்புகளில் கற்றுத் தருகிறோம்.",
        ],
      },
      {
        heading: "Expiry Day Trading Risk Rules",
        content: [
          "1. Never risk more than 1% to 2% of total capital on expiry day zero-hero trades.",
          "2. Avoid holding out-of-the-money (OTM) options past 2:00 PM due to rapid time decay.",
          "3. Trade strictly with pre-defined stop-loss orders in the broker terminal, never mental stop-losses.",
        ],
      },
    ],
    faqs: [
      {
        q: "வகுப்புகள் முழுமையாக தமிழில் நடைபெறுமா?",
        a: "ஆம், எங்கள் நேரடி வெபினார் மற்றும் சந்தேகங்களை தீர்க்கும் அமர்வுகள் அனைத்தும் எளிமையான தமிழ் மற்றும் ஆங்கில கலவையில் நடத்தப்படுகின்றன.",
      },
    ],
    relatedCourseSlug: "nifty-options-trading-course-tamil",
    relatedCourseName: "Nifty Options in Tamil",
  },
  {
    slug: "how-to-read-balance-sheet-and-financial-ratios",
    title: "How to Read a Company Balance Sheet & 5 Vital Financial Ratios | Guide",
    h1: "How to Read a Balance Sheet & 5 Vital Financial Ratios",
    metaDescription:
      "Learn how to read an Indian company balance sheet, income statement, and cash flow report. Understand P/E ratio, ROE, ROCE, and debt metrics for fundamental analysis.",
    category: "Basics & Investing",
    readingTime: "7 min read",
    date: "August 2026",
    author: "Saranya",
    summary:
      "Step-by-step framework to evaluate company financial health, detect accounting red flags, and calculate essential valuation ratios like P/E, ROE, and Debt-to-Equity.",
    keywords: [
      "how to read a company balance sheet",
      "cash flow statement explained simply",
      "5 financial ratios every investor must know",
      "pe ratio for indian stocks",
      "debt to equity ratio calculator",
    ],
    sections: [
      {
        heading: "The Three Core Financial Statements",
        content: [
          "Fundamental stock analysis relies on three interdependent reports: the Balance Sheet (a snapshot of assets, debt, and equity at a specific date), the Income Statement / P&L (revenue, expenses, and net profit over a period), and the Cash Flow Statement (actual cash moving into and out of operations, investing, and financing).",
          "A profitable company on paper can go bankrupt if its cash flow is tied up in uncollectible receivables or unsold inventory. Always cross-check Net Profit with Cash Flow from Operations (CFO).",
        ],
      },
      {
        heading: "5 Financial Ratios Every Indian Investor Must Know",
        content: [
          "1. Price-to-Earnings (P/E) Ratio: Compares current share price to earnings per share. Compare a stock's P/E against its historical 5-year median and industry sector peers.",
          "2. Return on Equity (ROE): Measures how efficiently management generates profit from shareholder equity. Look for consistent ROE above 15% to 18%.",
          "3. Return on Capital Employed (ROCE): Evaluates total operating profit generated across both debt and equity. Ideal for capital-intensive manufacturing companies.",
          "4. Debt-to-Equity (D/E) Ratio: High debt (>1.0) increases bankruptcy risk during economic slowdowns. Look for companies with low or declining leverage.",
          "5. Current Ratio: Measures short-term liquidity (Current Assets / Current Liabilities). A ratio above 1.5 indicates healthy working capital.",
        ],
      },
      {
        heading: "Spotting Balance Sheet Red Flags",
        content: [
          "Watch out for promoter share pledging exceeding 20%, sudden spikes in trade receivables growing faster than revenue, and frequent auditor resignations.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good P/E ratio for Indian stocks?",
        a: "A 'good' P/E depends on the industry sector and earnings growth rate. High-growth FMCG or IT companies often trade at 30-50 P/E, while cyclical commodity stocks trade at 8-15 P/E.",
      },
    ],
    relatedCourseSlug: "stock-market-training-chennai",
    relatedCourseName: "Stock Market Training Chennai",
  },
  {
    slug: "best-stock-market-classes-in-chennai-fees-and-syllabus",
    title: "Best Stock Market Classes in Chennai | Fees, Syllabus & Comparison",
    h1: "Best Stock Market Classes in Chennai: Fees & Syllabus Guide",
    metaDescription:
      "Comparing stock market courses in Chennai? Read our comprehensive review of fee structures, syllabus topics, live vs recorded batches, and mentorship options.",
    category: "Institute & Coaching",
    readingTime: "6 min read",
    date: "August 2026",
    author: "Saranya",
    summary:
      "An honest comparison guide for choosing the right trading academy in Chennai, breaking down average course fees, live trading support, and curriculum essentials.",
    keywords: [
      "which is the best stock market course in chennai",
      "best share market classes in chennai",
      "top 10 stock market training institutes in chennai",
      "stock market course fees in chennai",
      "share market training cost in chennai",
    ],
    sections: [
      {
        heading: "What to Look for in a Chennai Trading Institute",
        content: [
          "Chennai is home to dozens of trading classes, ranging from traditional classroom centers to online webinar cohorts. When evaluating an academy, avoid institutes that promise 'guaranteed daily profits' or sell unverified trading tips.",
          "The three non-negotiables for high-quality education: (1) Direct live interaction with the primary mentor, (2) Systematic coverage of risk management and trade sizing, and (3) Individual trade journal reviews where your mistakes are diagnosed.",
        ],
      },
      {
        heading: "Average Stock Market Course Fees in Chennai",
        content: [
          "Basic Equity & Chart Reading: ₹8,000 – ₹15,000 (usually 3 to 4 weeks of weekend sessions).",
          "Advanced F&O & Derivatives Mentorship: ₹18,000 – ₹35,000 (includes live market sessions, option hedging, and personalized trade audits).",
          "At Prime Strike, our Foundation package starts at ₹9,000 and Pro Trader Mentorship is priced transparently at ₹25,000 with lifetime access to webinar archives and student community reviews.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are offline classroom classes better than online webinars?",
        a: "Live webinars allow students to analyze charts directly on their personal trading screens with zero commute. Hybrid models like Prime Strike pair interactive webinars with in-person weekend reviews at our Alandur office.",
      },
    ],
    relatedCourseSlug: "stock-market-course-fees-chennai",
    relatedCourseName: "Course Fees & Pricing",
  },
  {
    slug: "stock-market-trading-for-beginners-step-by-step",
    title: "Stock Market for Beginners in India | Step-by-Step Practical Guide",
    h1: "Stock Market for Beginners in India: Step-by-Step Guide",
    metaDescription:
      "Beginner guide to starting stock market trading in India. Learn how to open a Demat account, understand order types, and place your first trade safely.",
    category: "Basics & Investing",
    readingTime: "5 min read",
    date: "August 2026",
    author: "Saranya",
    summary:
      "A zero-jargon roadmap for complete beginners in India to open a broker account, understand NSE market hours, and execute trades without risking capital.",
    keywords: [
      "stock market for beginners course",
      "share market basics course",
      "how to invest in share market course",
      "equity investing course",
      "demat account setup guide",
    ],
    sections: [
      {
        heading: "Step 1: Setting Up Your Trading Infrastructure",
        content: [
          "To start trading on the National Stock Exchange (NSE) or Bombay Stock Exchange (BSE), you need three linked accounts: a Bank Savings Account, a Demat Account (to hold electronic share certificates), and a Trading Account with a SEBI-registered broker (such as Zerodha, Groww, AngelOne, or Dhan).",
          "Opening an account takes under 15 minutes online using your Aadhaar-linked mobile number and PAN card.",
        ],
      },
      {
        heading: "Step 2: Understanding Order Types & Market Timing",
        content: [
          "Indian equity markets operate Monday through Friday from 9:15 AM to 3:30 PM IST (with a pre-market session from 9:00 AM to 9:08 AM).",
          "Limit Order: Sets the maximum price you are willing to buy or minimum price to sell.",
          "Market Order: Executes instantly at the current best available bid/ask price.",
          "Stop-Loss (SL) Order: Automatically triggers an exit if the price drops below your risk threshold.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much starting money is required to begin trading?",
        a: "You can start buying fractional shares or small equity lots with as little as ₹1,000. For active trading practice, ₹5,000 to ₹10,000 is recommended.",
      },
    ],
    relatedCourseSlug: "stock-market-course-for-beginners-chennai",
    relatedCourseName: "Beginner Course in Chennai",
  },
  {
    slug: "trading-course-for-working-professionals-chennai",
    title: "Stock Trading for Working Professionals in Chennai | Part-Time & Swing Strategies",
    h1: "Stock Trading for Working Professionals in Chennai",
    metaDescription:
      "Can working professionals trade stocks successfully? Learn swing trading, weekend watchlist creation, and part-time equity setups tailored for IT & corporate employees.",
    category: "Trading Course — Core",
    readingTime: "6 min read",
    date: "August 2026",
    author: "Saranya",
    summary:
      "Practical strategies for IT engineers and corporate professionals in Chennai (OMR, Velachery, Guindy) to build wealth through swing trading without watching market screens all day.",
    keywords: [
      "stock market trading course for working professionals",
      "stock market trading course for students",
      "swing trading strategies part time",
      "weekend trading classes in chennai",
    ],
    sections: [
      {
        heading: "Why Day Trading is Wrong for Corporate Employees",
        content: [
          "Trying to scalp 1-minute or 5-minute index options while attending corporate meetings or writing code leads to missed stop-losses and intense emotional stress.",
          "Working professionals should focus on Swing Trading on Daily and Weekly charts. Positions are held for 3 to 15 days, capturing 5% to 15% price expansions with zero need to watch the screen during office hours.",
        ],
      },
      {
        heading: "The 20-Minute Evening Routine",
        content: [
          "1. 8:00 PM: Run stock scans for volume breakout candidates above 20-day moving averages.",
          "2. 8:15 PM: Set GTT (Good-Till-Triggered) entry and stop-loss orders in your broker app.",
          "3. Market Open (9:15 AM): Your orders execute automatically without manual intervention.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are weekend batches available for IT professionals?",
        a: "Yes, Prime Strike runs dedicated live weekend batches with session recordings available 24/7 on the student portal.",
      },
    ],
    relatedCourseSlug: "swing-trading-course-online",
    relatedCourseName: "Swing Trading Course Online",
  },
  {
    slug: "algorithmic-trading-in-python-for-beginners-india",
    title: "Algorithmic Trading in Python for Beginners in India | Prime Strike",
    h1: "Algorithmic Trading in Python: Beginner Guide for India",
    metaDescription:
      "Learn algorithmic trading in India. Understand Python API connections, backtesting frameworks, and automating rule-based trading systems with Prime Strike.",
    category: "Algorithmic Trading",
    readingTime: "7 min read",
    date: "August 2026",
    author: "Saranya",
    summary:
      "A beginner-friendly guide to coding rule-based trading algorithms in Python, testing them against historical NSE data, and deploying them to broker APIs.",
    keywords: [
      "algo trading course india",
      "algo trading in python course",
      "automated trading course",
      "python for trading course",
      "backtesting trading strategies course",
    ],
    sections: [
      {
        heading: "What is Algorithmic Trading?",
        content: [
          "Algorithmic trading uses computer code to execute trading orders automatically based on pre-defined technical rules (such as moving average crosses, breakout levels, or volatility filters).",
          "The main benefit of algorithmic execution is the complete elimination of human fear and greed. Orders execute with millisecond precision according to your plan.",
        ],
      },
      {
        heading: "Connecting Python to Indian Broker APIs",
        content: [
          "Most major Indian discount brokers (including Zerodha Kite Connect, Dhan, and Fyers) provide REST APIs and WebSocket feeds that allow Python scripts to place market/limit orders and stream live tick data.",
          "We teach students how to write modular Python scripts using `pandas`, `ta-lib`, and `backtrader` to verify that a strategy was historically profitable before committing live capital.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need an engineering or software degree to learn algo trading?",
        a: "No. You only need basic Python logic (variables, if-else statements, loops), which we teach step-by-step in our webinars.",
      },
    ],
    relatedCourseSlug: "algo-trading-webinars",
    relatedCourseName: "Algo Trading Webinars",
  },
];

export function getAllBlogSlugs(): string[] {
  return BLOG_POSTS.map((b) => b.slug);
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug);
}
