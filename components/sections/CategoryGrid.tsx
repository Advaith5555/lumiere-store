"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { categories } from "@/data/categories";
import { ArrowUpRight } from "lucide-react";

export function CategoryGrid() {
  return (
    <section className="bg-sand-100 py-24 md:py-32">
      <Container>
        <div className="flex items-end justify-between">
          <div>
            <SectionLabel>Categories</SectionLabel>
            <h2 className="mt-6 font-display text-[clamp(2rem,6vw,3.75rem)] leading-[1.02] tracking-tightest md:text-6xl">
              Six quiet worlds.
            </h2>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.9,
                ease: [0.19, 1, 0.22, 1],
                delay: (i % 3) * 0.08,
              }}
            >
              <Link
                href={`/shop?category=${c.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[28px] bg-ink-200"
              >
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/10 to-transparent" />

                <div className="absolute inset-0 flex flex-col justify-between p-5 text-sand-50 sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="text-[11px] uppercase tracking-widest-2">
                      0{i + 1}
                    </span>
                    <ArrowUpRight
                      size={20}
                      className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-sand-100/80">{c.tagline}</p>
                    <h3 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">
                      {c.name}
                    </h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
