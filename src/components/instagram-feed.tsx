"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Instagram, Play, ArrowUpRight, Sparkles, Heart, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/animated-section";

interface Post {
  id: string;
  caption?: string;
  media_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp?: string;
}

const DEFAULT_POSTS: Post[] = [
  {
    id: "post-1",
    caption: "Nifty Expiry Setup & Option Chain Analysis breakdown. How we identified the 24,800 PE rejection in live market! 📈🎯 #nifty #optionsinTamil #primestrike",
    media_type: "VIDEO",
    media_url: "/images/instagram/insta-1.jpg",
    permalink: "https://www.instagram.com/prime__strike/",
    timestamp: "Recent",
  },
  {
    id: "post-2",
    caption: "Student trade journal review! +₹18,500 profit captured using pure Price Action and Supply-Demand retest. Discipline > Greed. 💡",
    media_type: "IMAGE",
    media_url: "/images/instagram/insta-2.jpg",
    permalink: "https://www.instagram.com/prime__strike/",
    timestamp: "Recent",
  },
  {
    id: "post-3",
    caption: "Why 90% of beginners lose money in Option Buying: The Theta Decay trap explained in simple Tamil. Watch till the end! 📉",
    media_type: "VIDEO",
    media_url: "/images/instagram/insta-3.jpg",
    permalink: "https://www.instagram.com/prime__strike/",
    timestamp: "Recent",
  },
  {
    id: "post-4",
    caption: "Weekend classroom meetup at our Alandur, Chennai office! Great energy discussing BankNifty multi-timeframe structures with Batch 4 students. 🔥",
    media_type: "IMAGE",
    media_url: "/images/instagram/insta-4.jpg",
    permalink: "https://www.instagram.com/prime__strike/",
    timestamp: "Recent",
  },
  {
    id: "post-5",
    caption: "Stock of the week: Breakout analysis above 200 EMA with 3x average volume. Risk-reward 1:3 planned setup. 📊",
    media_type: "IMAGE",
    media_url: "/images/instagram/insta-5.jpg",
    permalink: "https://www.instagram.com/prime__strike/",
    timestamp: "Recent",
  },
  {
    id: "post-6",
    caption: "Live webinar highlights with Saranya — Demystifying Option Greeks (Delta, Theta, Gamma) for retail traders in Tamil Nadu. 🚀",
    media_type: "VIDEO",
    media_url: "/images/instagram/insta-6.jpg",
    permalink: "https://www.instagram.com/prime__strike/",
    timestamp: "Recent",
  },
];

export function InstagramFeed() {
  const [posts, setPosts] = useState<Post[]>(DEFAULT_POSTS);

  useEffect(() => {
    async function loadFeed() {
      try {
        const res = await fetch("/api/instagram/feed");
        if (res.ok) {
          const data = await res.json();
          if (data.posts && Array.isArray(data.posts) && data.posts.length > 0) {
            setPosts(data.posts);
          }
        }
      } catch (err) {
        console.error("Failed to load instagram feed:", err);
      }
    }
    loadFeed();
  }, []);

  return (
    <section className="py-24 md:py-32 bg-black text-white border-t border-white/5 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-gradient-to-tr from-pink-500/5 via-purple-500/5 to-yellow-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-semibold mb-3">
                <Instagram className="h-3.5 w-3.5" />
                Live Instagram Updates &middot; @prime__strike
              </div>
              <h2 className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-poppins)] tracking-tight">
                Daily Market Reels &amp; <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-amber-300">
                  Trade Breakdown Highlights
                </span>
              </h2>
              <p className="mt-3 text-white/50 text-base max-w-xl">
                Catch Saranya&apos;s daily pre-market outlook, Nifty expiry level analysis, and student trade reviews directly on Instagram.
              </p>
            </div>

            <Button
              asChild
              className="rounded-full bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90 text-white font-semibold px-7 h-11 text-xs uppercase tracking-wider self-start md:self-end shadow-lg shadow-pink-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <a
                href="https://www.instagram.com/prime__strike"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Instagram className="h-4 w-4" />
                <span>Follow @prime__strike</span>
                <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
              </a>
            </Button>
          </div>
        </AnimatedSection>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, idx) => {
            const isVideo = post.media_type === "VIDEO" || (!post.media_type && idx % 2 === 0);
            const imageSrc = post.media_url || post.thumbnail_url;

            return (
              <AnimatedSection key={post.id || idx} delay={idx * 0.05}>
                <a
                  href={post.permalink || "https://www.instagram.com/prime__strike"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full"
                >
                  <div className="apple-glass-card rounded-3xl p-6 h-full flex flex-col justify-between border border-white/10 hover:border-pink-500/40 relative overflow-hidden transition-all duration-300">
                    <div>
                      {/* Media Header / Image if available */}
                      <div className="w-full h-48 rounded-2xl bg-neutral-900 border border-white/5 relative overflow-hidden mb-5 flex items-center justify-center group-hover:scale-[1.01] transition-transform">
                        {imageSrc ? (
                          <Image
                            src={imageSrc}
                            alt="Instagram post from prime__strike"
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-neutral-900 via-black to-neutral-900 p-6 text-center">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#833ab4]/20 via-[#fd1d1d]/20 to-[#fcb045]/20 border border-white/10 flex items-center justify-center mb-2 text-pink-400 group-hover:scale-110 transition-transform">
                              {isVideo ? <Play className="h-5 w-5 fill-current ml-0.5" /> : <Instagram className="h-5 w-5" />}
                            </div>
                            <span className="text-[11px] font-semibold text-white/40 uppercase tracking-wider">
                              {isVideo ? "Instagram Reel" : "Chart Breakdown"}
                            </span>
                          </div>
                        )}

                        {/* Video Badge */}
                        {isVideo && (
                          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full text-[10px] font-semibold text-white flex items-center gap-1 border border-white/10">
                            <Play className="h-2.5 w-2.5 fill-current" />
                            Reel
                          </div>
                        )}
                      </div>

                      {/* Caption */}
                      <p className="text-xs text-white/70 leading-relaxed line-clamp-3 mb-4 group-hover:text-white transition-colors">
                        {post.caption || "Latest chart setup & student mentorship update from Saranya on Instagram."}
                      </p>
                    </div>

                    {/* Card Footer */}
                    <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-pink-400 font-medium">
                      <span className="flex items-center gap-1.5 text-white/40 text-[11px]">
                        <Heart className="h-3 w-3 text-pink-400/70" />
                        <span>Watch on Instagram</span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </a>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
