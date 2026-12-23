import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MapPin, ShieldCheck, Truck, Zap } from "lucide-react";
import { footerData } from "@/config/catalog";

const footerHubLinks: { label: string; href: string }[] = [
  { label: "Vape Delivery Malviya Nagar", href: "/locations/malviya-nagar" },
  { label: "Vape Shop C-Scheme & MI Road", href: "/locations/c-scheme" },
  { label: "Vape Delivery Vaishali Nagar", href: "/locations/vaishali-nagar" },
  { label: "Vape Store Mansarovar & Gopalpura", href: "/locations/mansarovar" },
  { label: "Vape Shop Raja Park & Tilak Nagar", href: "/locations/raja-park" },
  { label: "Same-Day Delivery Tonk Road", href: "/locations/tonk-road" },
  { label: "Vape Delivery Bani Park & Civil Lines", href: "/locations/bani-park" },
  { label: "Vape Delivery Jagatpura & Sitapura", href: "/locations/jagatpura" },
  { label: "All 210+ Jaipur Delivery Areas", href: "/locations" },
];

const trendingTagLinks: { label: string; href: string }[] = [
  { label: "Vape Shop Jaipur", href: "/" },
  { label: "Buy Vapes Online Jaipur", href: "/#products" },
  { label: "Same Day Vape Delivery Jaipur", href: "/locations" },
  { label: "Elf Bar BC5000 Jaipur", href: "/products/elfbar-bc5000-grape-energy-p2" },
  { label: "Uwell Caliburn Pod Kit Jaipur", href: "/products/uwell-caliburn-g3-pro-35w-p2" },
  { label: "Lost Mary 35000 Puffs Jaipur", href: "/products/lost-mary-mt35000-turbo-pineapple-lime-p2" },
  { label: "Vaporesso XROS Jaipur", href: "/products/vaporesso-xros-5-pod-kit-p2" },
  { label: "Jaipur Vape Buying Guides", href: "/blog" },
  { label: "Vape Shop Malviya Nagar", href: "/locations/malviya-nagar" },
  { label: "Vape Delivery Vaishali Nagar", href: "/locations/vaishali-nagar" },
  { label: "Authentic E-Liquids Jaipur", href: "/blog/nicotine-salt-e-liquids-guide" },
  { label: "QR Authenticity Guide", href: "/blog/verify-original-vape-qr-code-jaipur" },
];

export function Footer() {
  return (
    <footer className="bg-[#071f24] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        {/* Top 4 Columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3fd0de]"
            >
              <Image
                src="/logo.webp"
                alt="Vape Shop Jaipur Logo — Authentic Vapes & Same-Day Delivery"
                width={512}
                height={213}
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 text-xs leading-relaxed text-slate-300/90 sm:text-sm">
              Vape Shop Jaipur is your local destination for 100% verified,
              original imported disposable vapes, refillable pod kits, coils,
              and nicotine salts. Serving Jaipur neighborhoods with same-day
              30–60 minute express delivery, plain discreet tamper-evident
              packaging, and manufacturer scannable QR verification.
            </p>

            {/* 4 Trust Badges */}
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2 rounded-xl border border-[#097883]/40 bg-[#0b2b31] px-3 py-2 text-xs font-semibold text-white">
                <ShieldCheck className="h-4 w-4 text-[#3fd0de]" aria-hidden="true" />
                <span>100% Authentic</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-[#097883]/40 bg-[#0b2b31] px-3 py-2 text-xs font-semibold text-white">
                <Truck className="h-4 w-4 text-[#3fd0de]" aria-hidden="true" />
                <span>30–60m Express</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-[#097883]/40 bg-[#0b2b31] px-3 py-2 text-xs font-semibold text-white">
                <CheckCircle2 className="h-4 w-4 text-[#3fd0de]" aria-hidden="true" />
                <span>QR Code Verified</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-[#097883]/40 bg-[#0b2b31] px-3 py-2 text-xs font-semibold text-white">
                <Zap className="h-4 w-4 text-[#3fd0de]" aria-hidden="true" />
                <span>Same-Day Dispatch</span>
              </div>
            </div>
          </div>

          {/* Top Brands Jaipur */}
          <div className="lg:col-span-3">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-2 w-2 rounded-full bg-[#3fd0de]" aria-hidden="true" />
              <span>TOP BRANDS JAIPUR</span>
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              {footerData.topBrands.map((brand) => (
                <li key={brand}>
                  <a
                    href="#products"
                    className="inline-flex items-center gap-1.5 transition hover:text-[#3fd0de]"
                  >
                    <span className="text-[#3fd0de]">&rsaquo;</span>
                    <span>{brand}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-2 w-2 rounded-full bg-[#3fd0de]" aria-hidden="true" />
              <span>CATEGORIES</span>
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              {footerData.categories.map((cat) => (
                <li key={cat}>
                  <a
                    href="#products"
                    className="inline-flex items-center gap-1.5 transition hover:text-[#3fd0de]"
                  >
                    <span className="text-[#3fd0de]">&rsaquo;</span>
                    <span>{cat}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Jaipur Express Hubs */}
          <div className="lg:col-span-3">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-2 w-2 rounded-full bg-[#3fd0de]" aria-hidden="true" />
              <span>JAIPUR EXPRESS HUBS</span>
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              {footerHubLinks.map((hub) => (
                <li key={hub.href}>
                  <Link
                    href={hub.href}
                    className="inline-flex items-center gap-1.5 transition hover:text-[#3fd0de]"
                  >
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-[#3fd0de]"
                      aria-hidden="true"
                    />
                    <span>{hub.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trending Searches Tag Cloud */}
        <div className="mt-10 border-t border-[#097883]/30 pt-8">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
            TRENDING JAIPUR VAPE SEARCHES •{" "}
            <span className="text-[#3fd0de]">100% AUTHENTIC STOCK</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {trendingTagLinks.map((tag) => (
              <Link
                key={tag.label}
                href={tag.href}
                className="rounded-lg border border-[#097883]/30 bg-[#0b2b31] px-3 py-1.5 text-[11px] font-medium text-slate-200 transition hover:border-[#3fd0de] hover:text-white"
              >
                {tag.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Age Notice */}
        <div className="mt-8 flex flex-col gap-3 border-t border-[#097883]/30 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Vape Shop Jaipur. All rights reserved.</p>
          <p>
            Adult-use only (21+). Verify manufacturer QR codes before use.
          </p>
        </div>
      </div>
    </footer>
  );
}
