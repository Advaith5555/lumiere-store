"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-4 sm:gap-6 md:grid-cols-[88px_1fr]">
      <div className="order-2 flex max-w-full flex-row gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch] snap-x snap-mandatory sm:gap-3 md:order-1 md:max-w-none md:flex-col md:overflow-visible md:pb-0 md:snap-none">
        {images.map((img, i) => (
          <button
            key={img + i}
            onClick={() => setActive(i)}
            className={cn(
              "relative aspect-square w-16 shrink-0 snap-start overflow-hidden rounded-2xl bg-ink-100 transition-all duration-500 sm:w-20",
              active === i
                ? "ring-2 ring-ink-900 ring-offset-2 ring-offset-sand-50"
                : "opacity-60 hover:opacity-100"
            )}
          >
            <Image
              src={img}
              alt={`${name} view ${i + 1}`}
              fill
              sizes="80px"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      <div className="order-1 md:order-2">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] bg-ink-100">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={images[active]}
                alt={name}
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-6">
          {images.slice(0, 2).map((img, i) => (
            <div
              key={`secondary-${i}`}
              className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-ink-100"
            >
              <Image
                src={images[(active + i + 1) % images.length]}
                alt={`${name} alt view`}
                fill
                sizes="(min-width: 768px) 25vw, 45vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
