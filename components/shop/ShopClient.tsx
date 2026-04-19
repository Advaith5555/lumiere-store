"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn, formatPrice } from "@/lib/utils";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";

type SortKey = "featured" | "price-asc" | "price-desc" | "newest";

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "newest", label: "Newest" },
  { key: "price-asc", label: "Price: Low to high" },
  { key: "price-desc", label: "Price: High to low" },
];

export function ShopClient() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initialCategory = params.get("category") ?? "all";
  const [category, setCategory] = useState<string>(initialCategory);
  const [sort, setSort] = useState<SortKey>("featured");
  const [price, setPrice] = useState<number>(100000);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    setCategory(params.get("category") ?? "all");
  }, [params]);

  useEffect(() => {
    const sp = new URLSearchParams(Array.from(params.entries()));
    if (category === "all") sp.delete("category");
    else sp.set("category", category);
    const qs = sp.toString();
    router.replace(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== "all") list = list.filter((p) => p.category === category);
    list = list.filter((p) => p.price <= price);

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort((a, b) => (a.badge === "New" ? -1 : 1));
        break;
      default:
        list.sort((a, b) => (a.badge ? -1 : 1));
    }
    return list;
  }, [category, sort, price]);

  return (
    <div className="pt-12 md:pt-20">
      <Container>
        <div className="grid gap-10 md:grid-cols-12">
          <header className="md:col-span-12">
            <SectionLabel>The Shop</SectionLabel>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <h1 className="max-w-3xl font-display text-[clamp(2.25rem,10vw,4rem)] leading-[0.98] tracking-tightest sm:text-5xl md:text-6xl lg:text-[6rem]">
                {category === "all"
                  ? "All pieces."
                  : categories.find((c) => c.slug === category)?.name ?? "Shop"}
              </h1>
              <p className="text-sm text-ink-500">
                {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
              </p>
            </div>
          </header>
        </div>

        {/* Category row */}
        <div className="no-scrollbar mt-14 flex items-center gap-3 overflow-x-auto pb-2">
          {[{ slug: "all", name: "All" }, ...categories].map((c) => (
            <button
              key={c.slug}
              onClick={() => setCategory(c.slug)}
              className={cn(
                "shrink-0 rounded-full border px-5 py-2.5 text-xs font-medium uppercase tracking-widest-2 transition-all duration-500",
                category === c.slug
                  ? "border-ink-900 bg-ink-900 text-sand-50"
                  : "border-ink-200 text-ink-700 hover:border-ink-900"
              )}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="mt-10 flex items-center justify-between border-y border-ink-100 py-4">
          <button
            className="flex items-center gap-2 text-[11px] uppercase tracking-widest-2 text-ink-700"
            onClick={() => setFiltersOpen((v) => !v)}
          >
            <SlidersHorizontal size={14} />
            Filters
          </button>

          <div className="relative">
            <button
              onClick={() => setSortOpen((v) => !v)}
              className="flex items-center gap-2 text-[11px] uppercase tracking-widest-2 text-ink-700"
            >
              Sort: {sortOptions.find((s) => s.key === sort)?.label}
              <ChevronDown size={14} />
            </button>
            <AnimatePresence>
              {sortOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 top-full z-30 mt-3 w-64 rounded-2xl border border-ink-100 bg-sand-50 p-2 shadow-elevated"
                >
                  {sortOptions.map((o) => (
                    <button
                      key={o.key}
                      onClick={() => {
                        setSort(o.key);
                        setSortOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                        sort === o.key
                          ? "bg-sand-100 text-ink-900"
                          : "text-ink-600 hover:bg-sand-100/60"
                      )}
                    >
                      {o.label}
                      {sort === o.key && <span>•</span>}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Filters panel */}
        <AnimatePresence>
          {filtersOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="grid gap-10 border-b border-ink-100 py-10 md:grid-cols-3">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-[11px] uppercase tracking-widest-2 text-ink-500">
                      Price
                    </p>
                    <p className="text-xs text-ink-500">
                      Up to {formatPrice(price)}
                    </p>
                  </div>
                  <input
                    type="range"
                    min={5000}
                    max={100000}
                    step={1000}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full accent-ink-900"
                  />
                </div>
                <div>
                  <p className="mb-4 text-[11px] uppercase tracking-widest-2 text-ink-500">
                    Availability
                  </p>
                  <label className="flex items-center gap-3 text-sm">
                    <input type="checkbox" defaultChecked className="accent-ink-900" />
                    In stock only
                  </label>
                </div>
                <div className="flex items-end justify-end">
                  <button
                    onClick={() => {
                      setPrice(100000);
                      setCategory("all");
                    }}
                    className="flex items-center gap-2 text-[11px] uppercase tracking-widest-2 text-ink-600 hover:text-ink-900"
                  >
                    <X size={12} /> Reset filters
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-[4/5] w-full" />
                  <Skeleton className="h-4 w-3/5 rounded-full" />
                  <Skeleton className="h-4 w-1/4 rounded-full" />
                </div>
              ))
            : filtered.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: (i % 3) * 0.06,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                >
                  <ProductCard product={p} priority={i < 3} />
                </motion.div>
              ))}
        </div>

        {!loading && filtered.length === 0 && (
          <div className="mt-24 text-center">
            <p className="font-display text-4xl text-ink-900">
              Nothing here — yet.
            </p>
            <p className="mt-3 text-sm text-ink-500">
              Try adjusting your filters or view all pieces.
            </p>
          </div>
        )}
      </Container>
    </div>
  );
}
