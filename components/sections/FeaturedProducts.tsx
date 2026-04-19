"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";
import { ArrowUpRight } from "lucide-react";

export function FeaturedProducts() {
  const featured = products.filter((p) => p.badge).slice(0, 6);

  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel>Featured</SectionLabel>
            <h2 className="mt-6 max-w-xl font-display text-[clamp(2rem,6vw,3.75rem)] leading-[1.02] tracking-tightest md:text-6xl">
              Pieces the studio is
              <br />
              <span className="italic text-ink-500">loving right now.</span>
            </h2>
          </div>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest-2 text-ink-700"
          >
            <span className="underline-sweep">View all pieces</span>
            <ArrowUpRight
              size={16}
              className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{
                duration: 0.9,
                ease: [0.19, 1, 0.22, 1],
                delay: (i % 3) * 0.08,
              }}
            >
              <ProductCard product={p} priority={i < 3} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
