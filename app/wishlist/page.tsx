"use client";

import { useMemo } from "react";
import { useWishlist } from "@/lib/store/wishlist";
import { products } from "@/data/products";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { useMounted } from "@/hooks/useMounted";
import { motion } from "framer-motion";

export default function WishlistPage() {
  const mounted = useMounted();
  const ids = useWishlist((s) => s.ids);

  const items = useMemo(
    () => products.filter((p) => ids.includes(p.id)),
    [ids]
  );

  return (
    <div className="pt-10 pb-24">
      <Container>
        <SectionLabel>Saved pieces</SectionLabel>
        <h1 className="mt-6 font-display text-[clamp(2.25rem,10vw,4rem)] leading-[0.98] tracking-tightest md:text-[6rem]">
          Your wishlist.
        </h1>

        {!mounted ? null : items.length === 0 ? (
          <div className="mt-20 rounded-[32px] border border-dashed border-ink-200 py-20 text-center">
            <p className="font-display text-3xl">Nothing saved yet.</p>
            <p className="mt-3 max-w-md mx-auto text-sm text-ink-500">
              Tap the heart on any piece to save it here for later.
            </p>
            <Button href="/shop" className="mt-8">
              Browse the shop
            </Button>
          </div>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: (i % 3) * 0.06,
                  ease: [0.19, 1, 0.22, 1],
                }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
