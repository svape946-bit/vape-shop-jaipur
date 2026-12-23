import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { blogPosts } from "@/config/pages-data";

export function BlogHighlightsSection() {
  const featuredGuides = blogPosts.slice(4, 8);

  return (
    <section
      id="guides"
      className="bg-slate-50/70 py-14 sm:py-16 border-b border-slate-200 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#097883]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>JAIPUR BUYING GUIDES</span>
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Helpful Vape Guides for Jaipur Buyers
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#097883] hover:underline"
          >
            <span>View All {blogPosts.length} Guides</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredGuides.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-[#097883] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#097883]">
                  <span>{post.category}</span>
                  <span className="text-slate-400 font-medium">
                    {post.readTime}
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-extrabold text-slate-900 transition group-hover:text-[#097883] line-clamp-2">
                  {post.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#097883]">
                <span>Read guide</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
