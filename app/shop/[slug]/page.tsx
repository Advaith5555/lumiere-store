import { notFound } from "next/navigation";
import Link from "next/link";
import { Star, ChevronRight } from "lucide-react";
import { products, getProductBySlug, getRelatedProducts } from "@/data/products";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ProductGallery } from "@/components/product/ProductGallery";
import { AddToCart } from "@/components/product/AddToCart";
import { ProductCard } from "@/components/product/ProductCard";
import { formatPrice } from "@/lib/utils";
import { SectionLabel } from "@/components/ui/SectionLabel";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const p = getProductBySlug(params.slug);
  if (!p) return { title: "Not found — Lumière" };
  return {
    title: `${p.name} — Lumière`,
    description: p.tagline,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();
  const related = getRelatedProducts(params.slug);

  return (
    <div className="pt-10 pb-24">
      <Container>
        <nav className="mb-10 flex max-w-full flex-nowrap items-center gap-2 overflow-x-auto pb-1 text-[11px] uppercase tracking-widest-2 text-ink-500 no-scrollbar">
          <Link href="/" className="shrink-0 hover:text-ink-900">Home</Link>
          <ChevronRight size={12} className="shrink-0" />
          <Link href="/shop" className="shrink-0 hover:text-ink-900">Shop</Link>
          <ChevronRight size={12} className="shrink-0" />
          <Link
            href={`/shop?category=${product.category}`}
            className="shrink-0 hover:text-ink-900"
          >
            {product.category}
          </Link>
          <ChevronRight size={12} className="shrink-0" />
          <span className="min-w-0 truncate text-ink-900">{product.name}</span>
        </nav>

        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <ProductGallery images={product.images} name={product.name} />
          </div>

          <div className="md:sticky md:top-28 md:self-start">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                {product.badge && <Badge variant="accent">{product.badge}</Badge>}
                <span className="text-[11px] uppercase tracking-widest-2 text-ink-500">
                  {product.category} · {product.collection ?? "Core"}
                </span>
              </div>

              <div>
                <h1 className="font-display text-[clamp(2rem,6.5vw,3.75rem)] leading-[1.02] tracking-tightest md:text-6xl">
                  {product.name}
                </h1>
                <p className="mt-4 max-w-md text-base text-ink-600">
                  {product.tagline}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-4">
                <div className="flex flex-wrap items-end gap-3 sm:gap-4">
                  <span className="font-display text-2xl text-ink-900 sm:text-3xl">
                    {formatPrice(product.price)}
                  </span>
                  {product.compareAtPrice && (
                    <span className="pb-0.5 text-sm text-ink-400 line-through">
                      {formatPrice(product.compareAtPrice)}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-xs text-ink-500 sm:ml-auto">
                  <Star size={14} className="fill-current text-accent" />
                  <span className="text-ink-700">{product.rating}</span>
                  <span>({product.reviewCount})</span>
                </div>
              </div>
            </div>

            <div className="my-10 h-px w-full bg-ink-100" />

            <AddToCart product={product} />

            <div className="mt-12 space-y-6 border-t border-ink-100 pt-10">
              <p className="text-sm leading-relaxed text-ink-600">
                {product.description}
              </p>
              <div>
                <p className="text-[11px] uppercase tracking-widest-2 text-ink-500">
                  Features
                </p>
                <ul className="mt-4 space-y-3">
                  {product.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-ink-700"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 rounded-3xl bg-sand-100 p-6">
              <p className="text-[11px] uppercase tracking-widest-2 text-ink-500">
                Specifications
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4">
                {product.specs.map((s) => (
                  <div key={s.label}>
                    <dt className="text-[11px] uppercase tracking-widest text-ink-400">
                      {s.label}
                    </dt>
                    <dd className="mt-1 text-sm text-ink-800">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20 md:mt-32">
            <div className="mb-8 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionLabel>You may also like</SectionLabel>
                <h2 className="mt-4 font-display text-[clamp(1.75rem,5vw,3rem)] leading-[1.05] tracking-tightest md:text-5xl">
                  Pieces in the same spirit.
                </h2>
              </div>
              <Link
                href="/shop"
                className="text-[11px] uppercase tracking-widest-2 text-ink-700 hover:text-ink-900 sm:shrink-0"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
