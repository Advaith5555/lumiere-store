"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, X, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/store/cart";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { formatPrice } from "@/lib/utils";
import { useMounted } from "@/hooks/useMounted";

export default function CartPage() {
  const mounted = useMounted();
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.removeItem);
  const update = useCart((s) => s.updateQuantity);
  const subtotal = useCart((s) =>
    s.items.reduce((a, b) => a + b.price * b.quantity, 0)
  );
  const shipping = subtotal > 16900 ? 0 : 999;
  const total = subtotal + shipping;

  return (
    <div className="pt-10 pb-24">
      <Container>
        <SectionLabel>Your bag</SectionLabel>
        <h1 className="mt-6 font-display text-[clamp(2.25rem,10vw,4rem)] leading-[0.98] tracking-tightest md:text-[6rem]">
          The bag.
        </h1>

        {!mounted ? null : items.length === 0 ? (
          <div className="mt-24 flex flex-col items-center rounded-[32px] border border-dashed border-ink-200 py-24 text-center">
            <p className="font-display text-4xl">Your bag is empty.</p>
            <p className="mt-3 max-w-md text-sm text-ink-500">
              Begin with a quiet piece — something considered and built to last
              through many seasons.
            </p>
            <Button href="/shop" className="mt-10" size="lg">
              Explore the shop
            </Button>
          </div>
        ) : (
          <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-20">
            <div className="order-2 md:order-1 md:col-span-7">
              <ul className="divide-y divide-ink-100 border-y border-ink-100">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.li
                      key={`${item.productId}-${item.color}-${item.size}`}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
                      className="flex flex-col gap-4 py-8 sm:flex-row sm:gap-6"
                    >
                      <Link
                        href={`/shop/${item.slug}`}
                        className="relative aspect-[5/6] w-full max-w-[7rem] shrink-0 overflow-hidden rounded-2xl bg-ink-100 sm:aspect-auto sm:h-36 sm:w-28"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="112px"
                          className="object-cover"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <Link
                              href={`/shop/${item.slug}`}
                              className="font-display text-xl hover:text-accent-dark sm:text-2xl"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-1 text-[11px] uppercase tracking-widest text-ink-400">
                              {[item.color, item.size].filter(Boolean).join(" · ")}
                            </p>
                          </div>
                          <button
                            onClick={() =>
                              remove(item.productId, item.color, item.size)
                            }
                            className="grid h-9 w-9 place-items-center rounded-full border border-ink-200 transition-colors hover:border-ink-900"
                            aria-label="Remove"
                          >
                            <X size={14} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-ink-200">
                            <button
                              onClick={() =>
                                update(
                                  item.productId,
                                  item.quantity - 1,
                                  item.color,
                                  item.size
                                )
                              }
                              className="grid h-10 w-10 place-items-center"
                              aria-label="Decrease"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-10 text-center text-sm">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                update(
                                  item.productId,
                                  item.quantity + 1,
                                  item.color,
                                  item.size
                                )
                              }
                              className="grid h-10 w-10 place-items-center"
                              aria-label="Increase"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="font-display text-xl">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              <div className="mt-8">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest-2 text-ink-500 hover:text-ink-900"
                >
                  ← Continue shopping
                </Link>
              </div>
            </div>

            <aside className="order-1 md:order-2 md:col-span-5">
              <div className="rounded-[32px] border border-ink-100 bg-sand-100/50 p-6 backdrop-blur-md sm:p-8 md:sticky md:top-28">
                <p className="text-[11px] uppercase tracking-widest-2 text-ink-500">
                  Order summary
                </p>
                <div className="mt-6 space-y-4 border-b border-ink-100 pb-6 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-ink-500">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-ink-500">Shipping</span>
                    <span>
                      {shipping === 0 ? "Complimentary" : formatPrice(shipping)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-ink-500">Taxes</span>
                    <span className="text-ink-400">Calculated at checkout</span>
                  </div>
                </div>

                <div className="flex items-baseline justify-between py-6">
                  <span className="text-[11px] uppercase tracking-widest-2 text-ink-500">
                    Total
                  </span>
                  <span className="font-display text-3xl text-ink-900">
                    {formatPrice(total)}
                  </span>
                </div>

                <Button href="/checkout" size="lg" className="w-full">
                  Checkout <ArrowRight size={16} />
                </Button>

                <p className="mt-4 text-xs text-ink-500">
                  Free returns within 30 days. All leather goods covered by our
                  lifetime repair program.
                </p>
              </div>
            </aside>
          </div>
        )}
      </Container>
    </div>
  );
}
