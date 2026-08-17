import Link from "next/link";
import { Instagram, MapPin, Mail, Phone, Facebook, Send, ArrowUpRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  SITE_NAME,
  SITE_EMAIL,
  SITE_PHONE,
  OFFICES,
  NAV_LINKS,
  SOCIAL_LINKS,
  FOUNDER_NAME,
} from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-[family-name:var(--font-poppins)] text-white">
              {SITE_NAME}
            </h3>
            <p className="text-xs text-white/50 leading-relaxed">
              Chennai&apos;s structured trading and options academy led by mentor {FOUNDER_NAME}. Live market sessions, practical price action, and trade journal auditing.
            </p>
            <div className="flex gap-2 pt-2">
              {SOCIAL_LINKS.map(({ label, href }: { label: string; href: string }) => {
                const Icon = label === "Instagram" ? Instagram : label === "Telegram" ? Send : Facebook;
                return (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-white/5 hover:bg-gold/20 text-white/70 hover:text-gold transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 2: Educational Guides */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-4 text-gold/80">
              Trading Guides &amp; Blog
            </h4>
            <ul className="space-y-2.5 text-xs text-white/60">
              <li>
                <Link
                  href="/blog/nism-certification-course-chennai-guide"
                  className="hover:text-gold transition-colors flex items-center gap-1 group"
                >
                  <span>NISM Certification Guide</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/price-action-trading-and-candlestick-patterns-guide"
                  className="hover:text-gold transition-colors flex items-center gap-1 group"
                >
                  <span>Price Action &amp; Candlesticks</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/nifty-banknifty-options-trading-strategies-in-tamil"
                  className="hover:text-gold transition-colors flex items-center gap-1 group"
                >
                  <span>Options Strategies in Tamil</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/how-to-read-balance-sheet-and-financial-ratios"
                  className="hover:text-gold transition-colors flex items-center gap-1 group"
                >
                  <span>Balance Sheet &amp; Financial Ratios</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-gold transition-colors font-medium text-gold/90 flex items-center gap-1 group pt-1"
                >
                  <span>View All Guides &rarr;</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Courses & Locations */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-4 text-gold/80">
              Top Locations & Courses
            </h4>
            <ul className="space-y-2.5 text-xs text-white/60">
              <li>
                <Link href="/services/stock-market-classes-in-tamil" className="hover:text-gold transition-colors">
                  Stock Market Classes in Tamil
                </Link>
              </li>
              <li>
                <Link href="/services/nifty-options-trading-course-tamil" className="hover:text-gold transition-colors">
                  Nifty & Options in Tamil
                </Link>
              </li>
              <li>
                <Link href="/services/trading-classes-in-velachery" className="hover:text-gold transition-colors">
                  Trading Classes in Velachery
                </Link>
              </li>
              <li>
                <Link href="/services/stock-market-training-anna-nagar" className="hover:text-gold transition-colors">
                  Trading Course in Anna Nagar
                </Link>
              </li>
              <li>
                <Link href="/services/stock-market-course-fees-chennai" className="hover:text-gold transition-colors">
                  Stock Market Course Fees Chennai
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Office */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-4 text-gold/80">
              Office & Contact
            </h4>
            <ul className="space-y-2.5 text-xs text-white/60">
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-gold shrink-0" />
                <a href={`mailto:${SITE_EMAIL}`} className="hover:text-gold transition-colors">
                  {SITE_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-gold shrink-0" />
                <a href={`tel:${SITE_PHONE}`} className="hover:text-gold transition-colors">
                  {SITE_PHONE}
                </a>
              </li>
              {OFFICES.map((office) => (
                <li key={office.city} className="flex items-start gap-2 pt-2 border-t border-white/5">
                  <MapPin className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5" />
                  <span>{office.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME}. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/saranya" className="hover:text-white transition-colors">
              About Mentor Saranya
            </Link>
            <Link href="/join" className="hover:text-white transition-colors">
              Join Batch
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
