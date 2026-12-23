import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import type { BlogPosting, BreadcrumbList, Graph } from "schema-dts";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { blogPosts } from "@/config/pages-data";
import { getWhatsAppHref, siteConfig, siteUrl } from "@/config/seo";

interface BlogDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Guide Not Found | Vape Shop Jaipur",
    };
  }

  return {
    title: `${post.title} | Vape Shop Jaipur`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Vape Shop Jaipur`,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const articleUrl = `${siteUrl}/blog/${post.slug}`;

  const blogPostingSchema: BlogPosting = {
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.isoDate,
    dateModified: post.isoDate,
    inLanguage: siteConfig.language,
    url: articleUrl,
    image: `${siteUrl}/opengraph-image`,
    author: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icon-192.png`,
      },
    },
  };

  const breadcrumbSchema: BreadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [blogPostingSchema, breadcrumbSchema],
  };

  const safeJson = JSON.stringify(graph).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJson }}
      />
      <Header />
      <main id="main-content" className="flex-1 bg-white">
        <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 transition hover:text-[#097883]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="transition hover:text-[#097883]">
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#097883] line-clamp-1">{post.title}</span>
          </nav>

          {/* Meta */}
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{post.date}</span>
            <span aria-hidden="true">&bull;</span>
            <span>{post.readTime}</span>
            <span aria-hidden="true">&bull;</span>
            <span className="rounded-full bg-[#e6f4f5] px-2.5 py-0.5 font-bold text-[#097883]">
              {post.category}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {post.excerpt}
          </p>

          {/* Key Takeaways */}
          <div className="mt-7 rounded-2xl border border-[#097883]/25 bg-[#f2fbfb] p-5 sm:p-6">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#097883]">
              Key Takeaways
            </h2>
            <ul className="mt-3 space-y-2.5">
              {post.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#097883]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Sections */}
          <div className="mt-8 space-y-7">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {section.heading}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {/* Related Internal Links */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
              Recommended Links on Vape Shop Jaipur
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {post.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#097883] transition hover:border-[#097883] hover:bg-[#e6f4f5] sm:text-sm"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
              <a
                href={getWhatsAppHref(
                  `Hi Vape Shop Jaipur, I read "${post.title}" and want to check live stock.`
                )}
                data-whatsapp-link=""
                data-whatsapp-text={`Hi Vape Shop Jaipur, I read "${post.title}" and want to check live stock.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#097883] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#065860] sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order / Ask on WhatsApp</span>
              </a>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#097883] hover:text-[#097883] sm:text-sm"
              >
                <span>All Jaipur Vape Guides</span>
              </Link>
            </div>
          </div>

          {/* More Guides */}
          <div className="mt-12 border-t border-slate-200 pt-10">
            <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
              More Guides from Vape Shop Jaipur
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-[#097883] hover:shadow-sm"
                >
                  <span className="text-[11px] font-bold text-[#097883]">
                    {rel.category}
                  </span>
                  <h3 className="mt-1.5 text-sm font-extrabold text-slate-900 group-hover:text-[#097883] line-clamp-2">
                    {rel.title}
                  </h3>
                  <p className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#097883]">
                    <span>Read guide</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
