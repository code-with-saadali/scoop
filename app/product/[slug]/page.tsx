import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToBag from "../../_components/AddToBag";
import { bgFor, colorFor, getProduct, products } from "../../_components/catalog";
import ProductCard from "../../_components/ProductCard";
import ProductImage, { type Slot } from "../../_components/ProductImage";
import RecentlyViewed from "../../_components/RecentlyViewed";
import Reveal from "../../_components/Reveal";

const IMG_H: Record<Slot, string> = { top: "76%", bottom: "86%", shoe: "42%" };

const perks = [
  "Free delivery over €200, two to four days",
  "Thirty days to change your mind",
  "Free alterations in our Milan store",
];

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://scoop.store";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    return { title: "Not found", robots: { index: false, follow: false } };
  }

  const url = `/product/${product.slug}`;
  const description = `${product.name} in ${product.color} — €${product.price}. Part of the ${product.category} edit at Scoop, cut clean and scooped in gelato colours.`;

  return {
    title: product.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: `${product.name} · Scoop`,
      description,
      url,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} · Scoop`,
      description,
      images: ["/og.png"],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: `${product.name} in ${product.color}. Part of the ${product.category} edit at Scoop.`,
    color: product.color,
    category: product.category,
    image: `${SITE_URL}/og.png`,
    brand: { "@type": "Brand", name: "Scoop" },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/product/${product.slug}`,
    },
  };

  return (
    <main className="min-h-screen px-5 pb-24 pt-28 sm:px-10 sm:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <div className="mx-auto max-w-[1550px]">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-base text-[#1a1410]/50 sm:mb-8">
          <Link
            href="/shop"
            className="transition-colors duration-200 hover:text-[#1a1410]"
          >
            Shop
          </Link>
          <span>/</span>
          <span className="text-[#1a1410]">{product.category}</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-12">
          {/* Image (sticky on desktop) */}
          <div className="lg:sticky lg:top-28">
            <div
              className="relative flex aspect-5/4 items-center justify-center overflow-hidden rounded-[2.5rem] p-6 lg:aspect-square"
              style={{ backgroundColor: bgFor(product) }}
            >
              <ProductImage
                slot={product.slot}
                col={product.col}
                style={{ height: IMG_H[product.slot] }}
              />
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col lg:py-4">
            <span className="self-start rounded-full bg-[#1a1410]/5 px-4 py-2 text-sm font-semibold capitalize text-[#1a1410]/70 sm:text-base">
              {product.category}
            </span>

            <h1 className="mt-5 text-4xl font-black leading-none tracking-tighter text-[#1a1410] sm:text-5xl">
              {product.name}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <p className="rounded-full bg-[#1a1410] px-5 py-2.5 text-xl font-semibold text-white sm:text-2xl">
                €{product.price}
              </p>
              <span className="flex items-center gap-2 rounded-full bg-white/70 px-4 py-3 text-base text-[#1a1410]/70">
                <span
                  className="rounded-full border border-black/10 p-2"
                  style={{ backgroundColor: colorFor(product) }}
                />
                {product.color}
              </span>
            </div>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#1a1410]/65 sm:text-xl">
              A {product.color.toLowerCase()} {product.name.toLowerCase()} from
              our {product.category} edit. Cut clean, finished soft, and
              scooped in one of five gelato colours. Easy to wear, easier to
              mix.
            </p>

            <div className="mt-8">
              <AddToBag product={product} />
            </div>

            <ul className="mt-10 space-y-3">
              {perks.map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-4 rounded-3xl bg-white/55 p-3 text-base text-[#1a1410]/75 backdrop-blur-sm sm:text-lg"
                >
                  <span className="flex shrink-0 items-center justify-center rounded-full bg-[#1a1410] p-2.5 text-white">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-24 sm:mt-32">
            <h2 className="mb-8 text-3xl font-black leading-none tracking-tighter text-[#1a1410] sm:mb-12 sm:text-5xl">
              Another scoop?
            </h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 4) * 60}>
                  <ProductCard product={p} bg={bgFor(p)} />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* Recently viewed — records this product and lists earlier views */}
        <RecentlyViewed currentSlug={product.slug} />
      </div>
    </main>
  );
}