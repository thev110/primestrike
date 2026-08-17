"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Quote,
  Play,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  TrendingUp,
  BarChart2,
  BookOpen,
  Award,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection } from "@/components/animated-section";
import { CTA } from "@/components/cta";
import {
  SITE_TAGLINE,
  EXPERTISE_SERVICES,
  CASE_STUDY,
  TESTIMONIALS,
  HOMEPAGE_PROCESS,
  EST_YEAR,
} from "@/lib/constants";
import { BLOG_POSTS } from "@/lib/blog-data";
import { InstagramFeed } from "@/components/instagram-feed";

const serviceImages = [
  { src: "/images/service-party.png", alt: "Stock market basics classes in Chennai" },
  { src: "/images/service-corporate.png", alt: "Options and derivatives trading course online" },
  { src: "/images/service-concert.png", alt: "Technical analysis webinar session" },
  { src: "/images/service-wedding.png", alt: "Advanced algorithmic trading mentorship" },
];

const CURRICULUM_MODULES = [
  {
    module: "Module 01",
    title: "Market Fundamentals & Equity Foundations",
    description:
      "Understand stock exchange mechanics, market participants, order placement (Limit, Market, SL-M, Bracket Orders), and broker tools. Build a solid foundation in market cycles and liquidity dynamics.",
    topics: [
      "NSE/BSE Architecture & Index Calculations",
      "Market Orders vs Pending Limit Orders",
      "Risk per Trade & Position Sizing Rules",
      "TradingView Chart Setup & Configuration",
    ],
  },
  {
    module: "Module 02",
    title: "Price Action Mastery & Market Structure",
    description:
      "Read pure price action without lagging indicators. Identify institutional supply and demand zones, multi-timeframe trend alignment, and breakout confirmation setups.",
    topics: [
      "Candlestick Psychology & Contextual Signals",
      "Support, Resistance & Liquidity Sweep Levels",
      "Volume Spread Analysis (VSA)",
      "Entry Triggers with High Risk-to-Reward (1:2+)",
    ],
  },
  {
    module: "Module 03",
    title: "Options Derivatives & Greek Hedging",
    description:
      "Master Call and Put mechanics, Open Interest (OI) interpretation, and Option Greeks. Learn how professional traders hedge capital in trending and sideways markets.",
    topics: [
      "Delta, Theta Decay, Vega & Gamma Mechanics",
      "Directional Option Buying with Momentum",
      "Non-Directional Spreads: Straddles & Condors",
      "Option Chain Analysis & Implied Volatility",
    ],
  },
  {
    module: "Module 04",
    title: "Trading Psychology & Mentored Journaling",
    description:
      "Overcome emotional trading pitfalls like FOMO and revenge trading. Develop a rule-based trading plan, track trades in a structured journal, and participate in mentor audits.",
    topics: [
      "Emotional Discipline & Drawdown Management",
      "Daily Pre-Market Prep & Post-Market Review",
      "Personal Trade Journal Audit Sessions",
      "Long-term Capital Growth Framework",
    ],
  },
];

const FAQS = [
  {
    question: "What makes Prime Strike different from other trading classes in Chennai?",
    answer:
      "Prime Strike focuses on live market analysis, practical price action, and disciplined risk management rather than theoretical textbook concepts. Founder Saranya leads interactive sessions where students analyze charts in real time, ask questions directly, and receive personalized feedback on their trade journals.",
  },
  {
    question: "Do I need prior financial knowledge or trading experience to enroll?",
    answer:
      "No prior finance or market background is required. Our curriculum is structured progressively, starting from beginner-friendly market basics and broker platform setups before moving into advanced technical indicators, options Greeks, and hedging strategies.",
  },
  {
    question: "Are classes conducted in Tamil or English?",
    answer:
      "Classes and live webinars are delivered in a practical bilingual mix of Tamil and English. This ensures that complex financial and technical trading concepts are simple, engaging, and easy to apply for learners in Chennai, across Tamil Nadu, and globally.",
  },
  {
    question: "What if I miss a live webinar session?",
    answer:
      "All students receive high-definition video recordings of every webinar along with downloadable notes and presentation slides. You can access the student portal to review lessons anytime at your own pace.",
  },
  {
    question: "How does the 1-on-1 trade journal review process work?",
    answer:
      "As an enrolled student, you submit your trade entries, stop-loss parameters, and rationale using our structured template. Mentor Saranya and the team review your executions to help eliminate emotional mistakes and tighten your risk-to-reward ratios.",
  },
  {
    question: "How do I join the upcoming batch and pay the fees?",
    answer:
      "You can visit our Join & Pay Fees page to select your preferred batch, make payment securely via UPI (Google Pay, PhonePe, Paytm, or BHIM), and submit your transaction screenshot for instant enrollment verification.",
  },
];

export default function HomePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <>
      {/* ══════════════════════════════════════════════════
          HERO
          ══════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero.png"
          alt="Premium stock market trading chart interface and candlestick analysis"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center pt-24 pb-16">
          <AnimatedSection>
            <p className="text-xs uppercase tracking-[0.4em] text-gold/80 mb-8 font-[family-name:var(--font-poppins)] font-semibold">
              Premium Trading Academy &middot; Est. {EST_YEAR} &middot; Chennai, India
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.08}>
            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold text-white font-[family-name:var(--font-poppins)] tracking-tighter leading-[0.95]">
              {SITE_TAGLINE}
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.16}>
            <p className="mt-8 text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Master the financial markets through interactive online webinars, live market chart analysis, and direct mentorship by founder Saranya in Chennai.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.24}>
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="text-base font-semibold px-10 py-6 bg-[#E7B45F] text-black hover:bg-[#f3c678] rounded-full group transition-all duration-300 shadow-lg shadow-[#E7B45F]/20"
              >
                <Link href="/join">
                  Join Upcoming Batch
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-base px-10 py-6 border-white/40 text-white hover:bg-white hover:text-black hover:border-white rounded-full backdrop-blur-md transition-all duration-300"
              >
                <Link href="/services">Explore Curriculum</Link>
              </Button>
            </div>
          </AnimatedSection>

          {/* Quick Credibility Badges */}
          <AnimatedSection delay={0.32}>
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-white/10 max-w-4xl mx-auto text-left">
              <div className="flex items-center gap-3">
                <Users className="h-6 w-6 text-[#E7B45F] shrink-0" />
                <div>
                  <p className="text-lg font-bold text-white">10k+ Traders</p>
                  <p className="text-xs text-white/50">Trained in Chennai & Beyond</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Award className="h-6 w-6 text-[#E7B45F] shrink-0" />
                <div>
                  <p className="text-lg font-bold text-white">500+ Sessions</p>
                  <p className="text-xs text-white/50">Live Webinars Delivered</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-[#E7B45F] shrink-0" />
                <div>
                  <p className="text-lg font-bold text-white">Risk First</p>
                  <p className="text-xs text-white/50">Capital Protection Focus</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <TrendingUp className="h-6 w-6 text-[#E7B45F] shrink-0" />
                <div>
                  <p className="text-lg font-bold text-white">Tamil & English</p>
                  <p className="text-xs text-white/50">Bilingual Instruction</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">Scroll</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-gold/40 to-transparent" />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          EXPERTISE / PROGRAMS
          ══════════════════════════════════════════════════ */}
      <section className="py-24 md:py-36 bg-neutral-950 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <div className="max-w-2xl mb-16">
              <p className="text-xs uppercase tracking-[0.3em] text-gold/70 mb-4 font-[family-name:var(--font-poppins)] font-semibold">
                Comprehensive Training Pathways
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-poppins)] tracking-tight leading-[1.1]">
                Stock Market &amp; Options
                <br />
                Course Specializations
              </h2>
              <p className="mt-4 text-white/60 text-base md:text-lg leading-relaxed">
                Whether you are stepping into equity markets for the first time or looking to scale your derivative trading with advanced options hedging, Prime Strike offers structured learning designed for consistent profitability.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERTISE_SERVICES.map((service, i) => (
              <AnimatedSection key={service.title} delay={i * 0.05}>
                <Link href="/services" className="block group">
                  <div className="group relative overflow-hidden rounded-3xl cursor-pointer aspect-[4/3] border border-white/10 bg-neutral-900 apple-glass-card">
                    <Image
                      src={serviceImages[i].src}
                      alt={serviceImages[i].alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-90"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent transition-all duration-500" />
                    <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
                      <h3 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-poppins)] mb-2 tracking-tight text-white group-hover:text-gold transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-lg mb-4">
                        {service.description}
                      </p>
                      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold group-hover:text-white transition-colors font-semibold">
                        <span>View Detailed Syllabus</span>
                        <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          EDUCATIONAL GUIDES & KNOWLEDGE HUB SPOTLIGHT
          ══════════════════════════════════════════════════ */}
      <section className="py-24 md:py-32 bg-black text-white border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/[0.03] rounded-full blur-[140px] pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
                  Practical Market Education
                </p>
                <h2 className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-poppins)] tracking-tight">
                  Trading Guides &amp; Research
                </h2>
                <p className="mt-3 text-white/50 text-base max-w-xl">
                  Deep-dive articles on NISM certification, candlestick price action, options in Tamil, and balance sheet analysis.
                </p>
              </div>
              <Button
                asChild
                variant="outline"
                className="border-white/10 text-white hover:border-gold hover:text-gold rounded-full px-6 h-11 text-xs uppercase tracking-wider font-semibold self-start md:self-end"
              >
                <Link href="/blog">Browse All Guides</Link>
              </Button>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post, i) => (
              <AnimatedSection key={post.slug} delay={i * 0.06}>
                <Link href={`/blog/${post.slug}`} className="block group h-full">
                  <div className="apple-glass-card rounded-3xl p-8 h-full flex flex-col justify-between border border-white/10 hover:border-gold/40">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-gold bg-gold/10 px-2.5 py-1 rounded-full">
                          {post.category}
                        </span>
                        <span className="text-xs text-white/40">{post.readingTime}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white font-[family-name:var(--font-poppins)] mb-3 group-hover:text-gold transition-colors leading-snug">
                        {post.h1}
                      </h3>
                      <p className="text-xs text-white/50 leading-relaxed line-clamp-3 mb-6">
                        {post.summary}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-gold pt-4 border-t border-white/5">
                      Read Full Guide
                      <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          LIVE INSTAGRAM REELS & UPDATES FEED
          ══════════════════════════════════════════════════ */}
      <InstagramFeed />

      {/* ══════════════════════════════════════════════════
          DETAILED CURRICULUM SYLLABUS BREAKDOWN
          ══════════════════════════════════════════════════ */}
      <section className="py-24 md:py-36 bg-neutral-900 text-white border-y border-white/5">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <p className="text-xs uppercase tracking-[0.3em] text-gold/70 mb-4 font-[family-name:var(--font-poppins)] font-semibold">
                Syllabus &amp; Structure
              </p>
              <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-poppins)] tracking-tight">
                What You Will Learn at Prime Strike
              </h2>
              <p className="mt-4 text-white/60 text-base md:text-lg leading-relaxed">
                A 4-stage systematic journey engineered to transform novices into disciplined, self-sufficient traders capable of executing high-probability setups.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CURRICULUM_MODULES.map((item, idx) => (
              <AnimatedSection key={item.module} delay={idx * 0.08}>
                <Card className="h-full bg-neutral-950/80 border-white/10 backdrop-blur-sm hover:border-[#E7B45F]/40 transition-all duration-300 p-8 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold px-3 py-1 bg-[#E7B45F]/10 text-[#E7B45F] rounded-full uppercase tracking-wider">
                      {item.module}
                    </span>
                    <BookOpen className="h-5 w-5 text-white/30" />
                  </div>
                  <h3 className="text-2xl font-bold font-[family-name:var(--font-poppins)] text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <div className="space-y-2 pt-4 border-t border-white/5">
                    {item.topics.map((topic) => (
                      <div key={topic} className="flex items-center gap-2 text-xs text-white/80">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#E7B45F] shrink-0" />
                        <span>{topic}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CASE STUDY / LIVE SESSION SPOTLIGHT
          ══════════════════════════════════════════════════ */}
      <section className="py-0 bg-neutral-950 text-white">
        <div className="grid md:grid-cols-2 min-h-[80vh]">
          <AnimatedSection className="relative overflow-hidden">
            <div className="relative h-full min-h-[50vh] md:min-h-full">
              <Image
                src="/images/case-study.png"
                alt="Interactive live trading room session with live charts in Chennai"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-neutral-950/30 hidden md:block" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 cursor-pointer hover:bg-white/20 transition-colors group">
                  <Play className="h-8 w-8 text-white ml-1 group-hover:scale-110 transition-transform" />
                </div>
              </div>
            </div>
          </AnimatedSection>

          <div className="flex items-center px-8 md:px-16 lg:px-24 py-20 md:py-0">
            <AnimatedSection delay={0.1}>
              <p className="text-xs uppercase tracking-[0.3em] text-gold/70 mb-6 font-[family-name:var(--font-poppins)] font-semibold">
                Live Market Mentorship
              </p>
              <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-poppins)] tracking-tight leading-[1.1] mb-8">
                {CASE_STUDY.title}
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-10">
                {CASE_STUDY.description}
              </p>
              <div className="flex flex-wrap gap-8 text-sm text-white/40 mb-10">
                <div>
                  <p className="text-3xl font-bold text-[#E7B45F] font-[family-name:var(--font-poppins)]">10k+</p>
                  <p className="text-xs text-white/60">Community Members</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#E7B45F] font-[family-name:var(--font-poppins)]">500+</p>
                  <p className="text-xs text-white/60">Interactive Webinars</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#E7B45F] font-[family-name:var(--font-poppins)]">92%</p>
                  <p className="text-xs text-white/60">Practical Execution Rate</p>
                </div>
              </div>
              <Button
                asChild
                variant="outline"
                className="border-white/20 text-white hover:bg-white hover:text-black hover:border-white rounded-full px-8 py-6 group transition-all duration-300"
              >
                <Link href="/services">
                  Explore All Programs
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          TESTIMONIALS
          ══════════════════════════════════════════════════ */}
      <section className="py-24 md:py-36 bg-neutral-950 text-white border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-20">
              <p className="text-xs uppercase tracking-[0.3em] text-gold/70 mb-4 font-[family-name:var(--font-poppins)] font-semibold">
                Student Success Stories
              </p>
              <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-poppins)] tracking-tight">
                Trusted by Retail Traders Across Tamil Nadu
              </h2>
              <p className="mt-4 text-white/60 text-base">
                Real feedback from working professionals, beginners, and full-time traders who transformed their trading journey with Saranya at Prime Strike.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 0.06}>
                <Card className="h-full bg-white/[0.03] border-white/[0.08] backdrop-blur-sm hover:bg-white/[0.05] transition-colors duration-500 rounded-2xl">
                  <CardContent className="p-8 flex flex-col justify-between h-full gap-6">
                    <div>
                      <Quote className="h-8 w-8 text-[#E7B45F]/30 mb-4" />
                      <p className="text-white/70 leading-relaxed text-[15px]">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-6 border-t border-white/[0.06]">
                      <p className="font-semibold text-base text-white">{t.name}</p>
                      <p className="text-xs text-[#E7B45F]/70 mt-1">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          PROCESS
          ══════════════════════════════════════════════════ */}
      <section className="py-24 md:py-36 bg-neutral-900 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-20">
              <p className="text-xs uppercase tracking-[0.3em] text-gold/70 mb-4 font-[family-name:var(--font-poppins)] font-semibold">
                Our Learning Methodology
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-poppins)] tracking-tight">
                How Our Mentorship Works
              </h2>
              <p className="mt-4 text-white/60 text-base">
                A simple, 3-step structured progression designed to guide you from foundational understanding to live execution confidence.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {HOMEPAGE_PROCESS.map((step, i) => (
              <AnimatedSection key={step.title} delay={i * 0.07}>
                <div className="relative group px-8 py-12 md:py-16 border-l border-white/[0.06] first:border-l-0 md:first:border-l hover:bg-white/[0.02] transition-colors duration-500">
                  <span className="text-7xl md:text-8xl font-bold text-gold/[0.08] font-[family-name:var(--font-poppins)] absolute top-6 right-8 select-none group-hover:text-gold/[0.15] transition-colors duration-500">
                    0{step.step}
                  </span>
                  <div className="relative">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#E7B45F] mb-4 font-semibold">
                      Step 0{step.step}
                    </p>
                    <h3 className="text-2xl font-bold font-[family-name:var(--font-poppins)] text-white mb-4 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-sm text-white/60 leading-relaxed max-w-xs">
                      {step.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          FAQ SECTION (Increases On-Page Text Depth & SEO)
          ══════════════════════════════════════════════════ */}
      <section className="py-24 md:py-36 bg-neutral-950 text-white border-t border-white/5">
        <div className="mx-auto max-w-5xl px-6">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-xs uppercase tracking-[0.3em] text-gold/70 mb-4 font-[family-name:var(--font-poppins)] font-semibold">
                Got Questions?
              </p>
              <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-poppins)] tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-white/60 text-base">
                Everything you need to know about our trading classes, mentorship sessions, and enrollment process in Chennai.
              </p>
            </div>
          </AnimatedSection>

          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <AnimatedSection key={faq.question} delay={index * 0.04}>
                  <div
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "bg-neutral-900 border-[#E7B45F]/40 shadow-lg shadow-black/40"
                        : "bg-neutral-900/40 border-white/5 hover:border-white/15"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 font-semibold text-lg md:text-xl font-[family-name:var(--font-poppins)]"
                    >
                      <span className={isOpen ? "text-[#E7B45F]" : "text-white"}>
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-white/60 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#E7B45F]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 text-white/70 text-base leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CTA
          ══════════════════════════════════════════════════ */}
      <CTA
        title="Start Your Trading Journey with Prime Strike"
        description="From stock market fundamentals to advanced options hedging and price action mastery. Enroll in the next live cohort in Chennai."
        buttonText="Enroll in Next Batch"
      />
    </>
  );
}
