"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { useWishlist } from "@/lib/store/wishlist";
import { useMounted } from "@/hooks/useMounted";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const mounted = useMounted();
  const inWishlist = useWishlist((s) => s.ids.includes(product.id));
  const toggleWishlist = useWishlist((s) => s.toggle);

  const hasAltImage = Boolean(product.images[1]);

  return (
    <motion.div
      whileHover="hover"
      initial="rest"
      animate="rest"
      className="group relative flex flex-col"
    >
      <Link
        href={`/shop/${product.slug}`}
        className={cn(
          "relative block overflow-hidden rounded-[28px] bg-sand-100",
          "ring-1 ring-ink-900/[0.06] transition-[transform,box-shadow,ring-color] duration-500 ease-out-expo",
          "group-hover:-translate-y-1.5 group-hover:shadow-elevated group-hover:ring-ink-900/12",
          "motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:shadow-none motion-reduce:group-hover:ring-ink-900/[0.06]"
        )}
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          {hasAltImage && (
            <motion.div
              variants={{
                rest: { opacity: 0, scale: 1.02 },
                hover: { opacity: 1, scale: 1 },
              }}
              transition={{ duration: 0.75, ease: [0.19, 1, 0.22, 1] }}
              className="absolute inset-0 z-0"
            >
              <Image
                src={product.images[1]}
                alt={product.name}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          )}
          <motion.div
            variants={{
              rest: { scale: 1 },
              hover: { scale: hasAltImage ? 1 : 1.06 },
            }}
            transition={{ duration: 1.05, ease: [0.19, 1, 0.22, 1] }}
            className="absolute inset-0 z-[1]"
          >
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className={cn(
                "object-cover transition-[opacity,filter] duration-700 ease-out-expo",
                hasAltImage && "group-hover:opacity-0"
              )}
            />
          </motion.div>

          {/* Hover scrim for depth */}
          <div
            className={cn(
              "pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-ink-900/35 via-ink-900/5 to-transparent opacity-0 transition-opacity duration-500 ease-out-expo",
              "group-hover:opacity-100"
            )}
            aria-hidden
          />

          {/* Light grain shimmer on hover */}
          <div
            className="pointer-events-none absolute inset-0 z-[2] opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-[0.07]"
            aria-hidden
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.5'/></svg>\")",
            }}
          />
        </div>

        {product.badge && (
          <div className="absolute left-4 top-4 z-20 transition-transform duration-500 ease-out-expo group-hover:scale-[1.02]">
            <Badge variant={product.badge === "Limited" ? "accent" : "default"}>
              {product.badge}
            </Badge>
          </div>
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-label="Add to wishlist"
          className={cn(
            "absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full backdrop-blur-md transition-all duration-500 ease-out-expo",
            "bg-sand-50/85 text-ink-700 hover:scale-110 hover:bg-sand-50 active:scale-95",
            mounted && inWishlist && "bg-ink-900 text-sand-50 hover:bg-ink-700"
          )}
        >
          <Heart
            size={16}
            className={cn(mounted && inWishlist && "fill-current")}
          />
        </button>

        <motion.div
          variants={{
            rest: { y: "120%", opacity: 0 },
            hover: { y: 0, opacity: 1 },
          }}
          transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
          className="pointer-events-none absolute inset-x-4 bottom-4 z-20"
        >
          <div className="flex items-center justify-between rounded-full border border-white/10 bg-ink-900/90 px-5 py-3 text-sand-50 shadow-soft backdrop-blur-md transition-colors duration-500 group-hover:bg-ink-900">
            <span className="text-[11px] font-medium uppercase tracking-widest-2">
              View piece
            </span>
            <span className="text-[11px] tracking-widest-2 transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
              →
            </span>
          </div>
        </motion.div>
      </Link>

      <div className="mt-5 flex items-start justify-between gap-4 transition-[transform] duration-500 ease-out-expo group-hover:translate-x-0.5">
        <div>
          <Link href={`/shop/${product.slug}`} className="inline-block">
            <h3 className="font-display text-lg text-ink-900 underline-sweep group-hover:text-ink-800">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-xs uppercase tracking-widest text-ink-400">
            {product.colors.length} {product.colors.length === 1 ? "color" : "colors"}
          </p>
        </div>
        <div className="text-right">
          <p className="font-display text-lg text-ink-900 transition-colors duration-500 group-hover:text-accent-dark">
            {formatPrice(product.price)}
          </p>
          {product.compareAtPrice && (
            <p className="text-xs text-ink-400 line-through">
              {formatPrice(product.compareAtPrice)}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
