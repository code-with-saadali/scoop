import type { MetadataRoute } from "next";
import { products } from "./_components/catalog";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://scoop.store";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, priority: 1, changeFrequency: "daily" as const },
    { url: `${SITE_URL}/shop`, priority: 0.9, changeFrequency: "daily" as const },
    { url: `${SITE_URL}/new`, priority: 0.9, changeFrequency: "daily" as const },
    { url: `${SITE_URL}/looks`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${SITE_URL}/search`, priority: 0.5, changeFrequency: "monthly" as const },
  ].map((p) => ({ ...p, lastModified: now }));

  const productPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${SITE_URL}/product/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...pages, ...productPages];
}
