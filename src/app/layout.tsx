import type { Metadata } from "next";
import Script from "next/script";
import { Poppins, Inter } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CTAPopup } from "@/components/cta-popup";
import { WhatsAppFAB } from "@/components/whatsapp-fab";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.primestrike.co.in"),
  title: "Prime Strike | Interactive Trading School in Chennai",
  description:
    "Learn stock market trading and options hedging strategies from Saranya. Join our live webinars and online classes in Chennai.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Prime Strike | Interactive Trading School in Chennai",
    description:
      "Learn stock market trading and options hedging strategies from Saranya. Join our live webinars and online classes in Chennai.",
    url: "https://www.primestrike.co.in",
    siteName: "Prime Strike",
    images: [
      {
        url: "/images/services-hero.png",
        width: 1200,
        height: 630,
        alt: "Prime Strike - Premium Trading Academy in Chennai",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prime Strike | Interactive Trading School in Chennai",
    description:
      "Learn stock trading from Saranya in Chennai.",
    images: ["/images/services-hero.png"],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": "https://www.primestrike.co.in/#organization",
      name: "Prime Strike",
      alternateName: "Prime Strike Trading School",
      url: "https://www.primestrike.co.in",
      logo: "https://www.primestrike.co.in/icon.png",
      image: "https://www.primestrike.co.in/images/services-hero.png",
      description:
        "Interactive trading academy and stock market school in Chennai. Learn stock market trading, options hedging, and technical analysis from Saranya.",
      telephone: "+91-9500298631",
      email: "contact@primestrike.co.in",
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: "No 519 MKN Road, Alandur",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600016",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 13.0034,
        longitude: 80.2015,
      },
      areaServed: [
        { "@type": "City", name: "Chennai" },
        { "@type": "AdministrativeArea", name: "Tamil Nadu" },
        { "@type": "Country", name: "India" },
      ],
      currenciesAccepted: "INR",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "09:00",
          closes: "20:00",
        },
      ],
      founder: {
        "@type": "Person",
        "@id": "https://www.primestrike.co.in/#founder",
        name: "Saranya",
        jobTitle: "Founder & Lead Stock Market Mentor",
        description:
          "Professional stock trader and options specialist teaching retail investors and traders in Chennai.",
      },
      sameAs: [
        "https://www.instagram.com/prime__strike",
        "https://t.me/prime_strik",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.primestrike.co.in/#website",
      url: "https://www.primestrike.co.in",
      name: "Prime Strike",
      publisher: {
        "@id": "https://www.primestrike.co.in/#organization",
      },
    },
    {
      "@type": "Course",
      "@id": "https://www.primestrike.co.in/#course",
      name: "Stock Market & Options Trading Masterclass",
      description:
        "Comprehensive stock market training, price action, and options hedging mentorship program by Saranya in Chennai.",
      provider: {
        "@id": "https://www.primestrike.co.in/#organization",
      },
      inLanguage: ["ta", "en"],
      courseMode: "online",
      offers: {
        "@type": "Offer",
        category: "Paid",
        priceCurrency: "INR",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.primestrike.co.in/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What makes Prime Strike different from other trading classes in Chennai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Prime Strike focuses on live market analysis, practical price action, and disciplined risk management rather than theoretical textbook concepts. Founder Saranya leads interactive sessions where students analyze charts in real time, ask questions directly, and receive personalized feedback on their trade journals.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need prior financial knowledge or trading experience to enroll?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No prior finance or market background is required. Our curriculum is structured progressively, starting from beginner-friendly market basics and broker platform setups before moving into advanced technical indicators, options Greeks, and hedging strategies.",
          },
        },
        {
          "@type": "Question",
          name: "Are classes conducted in Tamil or English?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Classes and live webinars are delivered in a practical bilingual mix of Tamil and English. This ensures that complex financial and technical trading concepts are simple, engaging, and easy to apply for learners in Chennai, across Tamil Nadu, and globally.",
          },
        },
        {
          "@type": "Question",
          name: "What if I miss a live webinar session?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "All students receive high-definition video recordings of every webinar along with downloadable notes and presentation slides. You can access the student portal to review lessons anytime at your own pace.",
          },
        },
        {
          "@type": "Question",
          name: "How does the 1-on-1 trade journal review process work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "As an enrolled student, you submit your trade entries, stop-loss parameters, and rationale using our structured template. Mentor Saranya and the team review your executions to help eliminate emotional mistakes and tighten your risk-to-reward ratios.",
          },
        },
        {
          "@type": "Question",
          name: "How do I join the upcoming batch and pay the fees?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can visit our Join & Pay Fees page to select your preferred batch, make payment securely via UPI (Google Pay, PhonePe, Paytm, or BHIM), and submit your transaction screenshot for instant enrollment verification.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${poppins.variable} ${inter.variable}`}>
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-R3XWDH1CYG"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-R3XWDH1CYG');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-[family-name:var(--font-inter)] bg-black text-white min-h-screen antialiased">
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CTAPopup />
          <WhatsAppFAB />
        </AuthProvider>
      </body>
    </html>
  );
}

