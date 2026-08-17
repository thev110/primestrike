import { NextResponse } from "next/server";

export interface InstagramMedia {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp?: string;
}

// Fallback curated posts when access token is not configured yet
const FALLBACK_POSTS: InstagramMedia[] = [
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

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const feedUrl = process.env.NEXT_PUBLIC_INSTAGRAM_FEED_URL;

  // 1. If user configured a third-party JSON feed (e.g. Behold.so)
  if (feedUrl) {
    try {
      const res = await fetch(feedUrl, {
        next: { revalidate: 3600 }, // Cache for 1 hour
      });
      if (res.ok) {
        const data = await res.json();
        return NextResponse.json({
          source: "live_feed_service",
          posts: Array.isArray(data) ? data.slice(0, 6) : data.posts?.slice(0, 6) || FALLBACK_POSTS,
        });
      }
    } catch (err) {
      console.error("Failed to fetch custom feed URL:", err);
    }
  }

  // 2. If user configured official Instagram Graph API access token
  if (token) {
    try {
      const graphUrl = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&access_token=${token}&limit=6`;
      const res = await fetch(graphUrl, {
        next: { revalidate: 3600 },
      });
      if (res.ok) {
        const json = await res.json();
        if (json.data && Array.isArray(json.data)) {
          return NextResponse.json({
            source: "instagram_graph_api",
            posts: json.data,
          });
        }
      }
    } catch (err) {
      console.error("Failed to fetch Instagram Graph API:", err);
    }
  }

  // 3. Fallback to curated spotlight
  return NextResponse.json({
    source: "curated_fallback",
    posts: FALLBACK_POSTS,
  });
}
