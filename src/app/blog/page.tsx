import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Sparkles, ChevronRight, CheckCircle2 } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog-data";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Trading Guides & Stock Market Articles | Prime Strike Academy",
  description:
    "Explore in-depth trading guides on NISM certification, price action, options trading in Tamil, balance sheet analysis, and algorithmic trading by Saranya.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Trading Guides & Stock Market Articles | Prime Strike Academy",
    description:
      "Explore in-depth trading guides on NISM certification, price action, options trading in Tamil, balance sheet analysis, and algorithmic trading by Saranya.",
    url: "https://www.primestrike.co.in/blog",
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Prime Strike Trading & Stock Market Knowledge Hub",
    description:
      "Educational articles and practical trading guides covering price action, options in Tamil, NISM certifications, and stock market analysis.",
    url: "https://www.primestrike.co.in/blog",
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-gold/30 selection:text-white pt-28 pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[11px] text-white/30 mb-8 uppercase tracking-widest"
        >
          <Link href="/" className="hover:text-white/60 transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gold">Trading Guides &amp; Knowledge Hub</span>
        </nav>

        {/* Hero Title */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-medium mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Educational Guides &middot; Market Insights
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight display-title text-white mb-6">
            Trading Knowledge &amp; <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-gold">
              Stock Market Guides
            </span>
          </h1>
          <p className="text-base md:text-lg text-white/50 leading-relaxed">
            Practical, zero-jargon articles on price action setups, NISM exam preparation, options strategies in Tamil, and balance sheet analysis written by mentor Saranya.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block h-full"
            >
              <article className="apple-glass-card rounded-3xl p-8 h-full flex flex-col justify-between border border-white/10 hover:border-gold/40">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gold bg-gold/10 px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs text-white/40 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readingTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-white font-[family-name:var(--font-poppins)] mb-3 group-hover:text-gold transition-colors leading-snug">
                    {post.h1}
                  </h2>

                  <p className="text-xs text-white/50 leading-relaxed line-clamp-3 mb-6">
                    {post.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gold/70 group-hover:text-gold font-medium">
                  <span>Read Guide</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
