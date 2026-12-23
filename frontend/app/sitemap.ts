import type { MetadataRoute } from "next";
import { catalogProducts } from "@/config/catalog";
import { jaipurLocationPages } from "@/config/locations-200";
import { blogPosts } from "@/config/pages-data";
import { siteUrl } from "@/config/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/locations`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = catalogProducts.map(
    (product) => ({
      url: `${siteUrl}/products/${product.id}`,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  const locationRoutes: MetadataRoute.Sitemap = jaipurLocationPages.map(
    (loc) => ({
      url: `${siteUrl}/locations/${loc.slug}`,
      changeFrequency: "weekly",
      priority: 0.7,
    })
  );

  return [...staticRoutes, ...blogRoutes, ...productRoutes, ...locationRoutes];
}
