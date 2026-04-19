"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Check } from "lucide-react";
import type { Product } from "@/types";
import { useCart } from "@/lib/store/cart";
import { useWishlist } from "@/lib/store/wishlist";
import { Button } from "@/components/ui/Button";
import { cn, formatPrice } from "@/lib/utils";
import { useMounted } from "@/hooks/useMounted";
import { playUiClick } from "@/lib/sound/playUiClick";

export function AddToCart({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0]?.name);
  const [size, setSize] = useState(product.sizes?.[0]);
  const [justAdded, setJustAdded] = useState(false);
  const add = useCart((s) => s.addItem);
  const toggleWishlist = useWishlist((s) => s.toggle);
  const mounted = useMounted();
  const inWishlist = useWishlist((s) => s.ids.includes(product.id));

  function handleAdd() {
    playUiClick();
    add(product, { color, size });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  }

  return (
    <div className="space-y-8">
      {/* Colors */}
      <div>
        <div className="flex items-center justify-between">
          <p className="text-[11px] uppercase tracking-widest-2 text-ink-500">
            Color
          </p>
          <p className="text-sm text-ink-700">{color}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          {product.colors.map((c) => (
            <button
              key={c.name}
              onClick={() => setColor(c.name)}
              aria-label={c.name}
              className={cn(
                "h-9 w-9 rounded-full border transition-all duration-500",
                color === c.name
                  ? "border-ink-900 ring-2 ring-ink-900 ring-offset-2 ring-offset-sand-50"
                  : "border-ink-200"
              )}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      {/* Sizes */}
      {product.sizes && product.sizes.length > 0 && (
        <div>
          <div className="flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-widest-2 text-ink-500">
              Size
            </p>
            <button className="text-xs uppercase tracking-widest text-ink-500 hover:text-ink-900">
              Size guide
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={cn(
                  "min-w-[52px] rounded-full border px-4 py-2.5 text-xs font-medium uppercase tracking-widest transition-all duration-500",
                  size === s
                    ? "border-ink-900 bg-ink-900 text-sand-50"
                    : "border-ink-200 text-ink-700 hover:border-ink-900"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-stretch gap-2 sm:gap-3">
        <motion.button
          onClick={handleAdd}
          whileTap={{ scale: 0.98 }}
          className={cn(
            "group relative inline-flex min-h-[3.5rem] flex-1 items-center justify-center gap-2 overflow-hidden rounded-full px-4 text-xs font-medium uppercase tracking-widest-2 transition-all duration-500 sm:min-h-0 sm:px-8 sm:text-sm",
            justAdded
              ? "bg-accent text-sand-50"
              : "bg-ink-900 text-sand-50 hover:bg-ink-700"
          )}
        >
          <motion.span
            key={justAdded ? "added" : "add"}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex items-center gap-2"
          >
            {justAdded ? (
              <>
                <Check size={16} /> Added to bag
              </>
            ) : (
              <>Add to bag · {formatPrice(product.price)}</>
            )}
          </motion.span>
        </motion.button>

        <button
          onClick={() => {
            playUiClick();
            toggleWishlist(product.id);
          }}
          aria-label="Wishlist"
          className={cn(
            "grid h-14 w-14 shrink-0 place-items-center rounded-full border transition-all duration-500",
            mounted && inWishlist
              ? "border-ink-900 bg-ink-900 text-sand-50"
              : "border-ink-200 text-ink-700 hover:border-ink-900"
          )}
        >
          <Heart size={18} className={cn(mounted && inWishlist && "fill-current")} />
        </button>
      </div>

      <div className="flex items-center gap-2 text-xs text-ink-500">
        <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
        In stock — ships within 2 business days.
      </div>
    </div>
  );
}
