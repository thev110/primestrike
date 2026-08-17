import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRight,
  ChevronRight,
  Clock,
  Calendar,
  User,
  Share2,
  BookOpen,
  CheckCircle2,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getBlogPost, getAllBlogSlugs, BLOG_POSTS } from "@/lib/blog-data";
import { SITE_NAME, SITE_PHONE, SITE_WHATSAPP, FOUNDER_NAME } from "@/lib/constants";

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} | ${SITE_NAME}`,
    description: post.metaDescription,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      type: "article",
      siteName: SITE_NAME,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 2);
  const whatsappUrl = `https://wa.me/${SITE_WHATSAPP.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hi Saranya, I read your guide on "${post.h1}" on Prime Strike. Can I discuss your next live mentorship batch?`)}`;

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    author: {
      "@type": "Person",
      name: FOUNDER_NAME,
      url: "https://www.primestrike.co.in/saranya",
    },
    publisher: {
      "@type": "EducationalOrganization",
      name: SITE_NAME,
      url: "https://www.primestrike.co.in",
    },
    mainEntityOfPage: `https://www.primestrike.co.in/blog/${post.slug}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-gold/30 selection:text-white pt-28 pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      {post.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="max-w-4xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[11px] text-white/30 mb-8 uppercase tracking-widest"
        >
          <Link href="/" className="hover:text-white/60 transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/blog" className="hover:text-white/60 transition-colors">
            Guides
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gold truncate max-w-[200px] sm:max-w-none">{post.category}</span>
        </nav>

        {/* Article Header */}
        <header className="mb-12 border-b border-white/10 pb-8">
          <div className="flex items-center gap-3 text-xs text-white/40 mb-4">
            <span className="text-gold font-semibold uppercase tracking-wider bg-gold/10 px-3 py-0.5 rounded-full">
              {post.category}
            </span>
            <span>&middot;</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readingTime}
            </span>
            <span>&middot;</span>
            <span className="flex items-center gap-1">
              <User className="h-3.5 w-3.5" />
              By {post.author}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight display-title text-white mb-6">
            {post.h1}
          </h1>

          <p className="text-lg text-white/60 leading-relaxed max-w-3xl">
            {post.summary}
          </p>
        </header>

        {/* Article Body */}
        <article className="space-y-12 text-white/80 leading-relaxed text-base">
          {post.sections.map((sec, idx) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="text-2xl font-bold text-white font-[family-name:var(--font-poppins)] tracking-tight">
                {sec.heading}
              </h2>
              {sec.content.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-white/70 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </article>

        {/* FAQs if present */}
        {post.faqs.length > 0 && (
          <section className="mt-16 pt-12 border-t border-white/10">
            <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-poppins)] mb-6">
              Frequently Asked Questions
            </h3>
            <div className="space-y-6">
              {post.faqs.map((faq) => (
                <div key={faq.q} className="apple-glass rounded-2xl p-6 border border-white/5">
                  <h4 className="text-base font-semibold text-white mb-2">{faq.q}</h4>
                  <p className="text-sm text-white/50 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Mentorship & Course CTA Banner */}
        <div className="mt-16 apple-glass rounded-3xl p-8 md:p-10 border border-gold/30 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-gold font-bold mb-2 block">
              Related Mentorship Course
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-white font-[family-name:var(--font-poppins)] mb-3">
              Master This in Our Live Cohort with Saranya
            </h3>
            <p className="text-sm text-white/50 mb-8 leading-relaxed">
              Explore our structured program in {post.relatedCourseName}. Receive personal trade journal feedback and learn to execute with strict risk control.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                className="rounded-full bg-gold text-gold-foreground hover:bg-gold/90 px-8 py-5 text-sm font-semibold group"
              >
                <Link href={`/services/${post.relatedCourseSlug}`}>
                  Explore {post.relatedCourseName}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-8 rounded-full border border-white/10 text-white font-semibold text-xs hover:bg-white/5 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-gold" />
                WhatsApp Mentor
              </a>
            </div>
          </div>
        </div>

        {/* More Articles */}
        {otherPosts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-white/10">
            <h3 className="text-xl font-bold text-white font-[family-name:var(--font-poppins)] mb-6">
              More Trading Guides
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="apple-glass-card rounded-2xl p-6 border border-white/5 hover:border-gold/30 block group"
                >
                  <span className="text-[10px] uppercase font-bold text-gold tracking-wider mb-2 block">
                    {p.category}
                  </span>
                  <h4 className="text-base font-bold text-white group-hover:text-gold transition-colors line-clamp-2">
                    {p.h1}
                  </h4>
                  <div className="flex items-center gap-1 text-xs text-gold/70 mt-3 font-medium">
                    Read Guide
                    <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
