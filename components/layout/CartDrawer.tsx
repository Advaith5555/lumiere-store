"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/store/cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useMounted } from "@/hooks/useMounted";

export function CartDrawer() {
  const mounted = useMounted();
  const isOpen = useCart((s) => s.isOpen);
  const close = useCart((s) => s.closeCart);
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.removeItem);
  const update = useCart((s) => s.updateQuantity);
  const subtotal = useCart((s) => s.items.reduce((a, b) => a + b.price * b.quantity, 0));

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[80] bg-ink-900/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col bg-sand-50 pt-[env(safe-area-inset-top,0px)]"
          >
            <div className="flex items-center justify-between border-b border-ink-100 px-5 py-5 sm:px-8 sm:py-6">
              <div>
                <p className="text-[11px] uppercase tracking-widest-2 text-ink-500">
                  Your bag
                </p>
                <p className="font-display text-xl text-ink-900">
                  {items.length} {items.length === 1 ? "piece" : "pieces"}
                </p>
              </div>
              <button onClick={close} aria-label="Close cart">
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-8 sm:py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="font-display text-3xl text-ink-900">
                    Your bag is empty
                  </div>
                  <p className="mt-3 max-w-xs text-sm text-ink-500">
                    Begin with an heirloom piece — something considered and
                    built to last.
                  </p>
                  <Button href="/shop" onClick={close} className="mt-8">
                    Explore the shop
                  </Button>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => (
                    <li
                      key={`${item.productId}-${item.color}-${item.size}`}
                      className="flex gap-4"
                    >
                      <Link
                        href={`/shop/${item.slug}`}
                        onClick={close}
                        className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-ink-100"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-display text-base text-ink-900">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-[11px] uppercase tracking-widest text-ink-400">
                              {[item.color, item.size].filter(Boolean).join(" · ")}
                            </p>
                          </div>
                          <button
                            onClick={() =>
                              remove(item.productId, item.color, item.size)
                            }
                            className="text-[11px] uppercase tracking-widest text-ink-400 transition-colors hover:text-ink-900"
                          >
                            Remove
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
                              className="grid h-8 w-8 place-items-center"
                              aria-label="Decrease"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-6 text-center text-sm">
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
                              className="grid h-8 w-8 place-items-center"
                              aria-label="Increase"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="font-display text-base">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-ink-100 bg-sand-100/60 px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] pt-5 sm:px-8 sm:pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] sm:pt-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="uppercase tracking-widest text-ink-500">
                    Subtotal
                  </span>
                  <span className="font-display text-xl">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-ink-400">
                  Shipping and taxes calculated at checkout.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <Button href="/checkout" onClick={close} size="lg">
                    Checkout
                  </Button>
                  <Button
                    href="/cart"
                    variant="secondary"
                    size="md"
                    onClick={close}
                  >
                    View full bag
                  </Button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
