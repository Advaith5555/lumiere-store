"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { categories } from "@/data/categories";
import { LogoMark } from "@/components/ui/LogoMark";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop all" },
  { href: "/about", label: "Journal" },
  { href: "/wishlist", label: "Wishlist" },
];

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink-900/30 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-y-0 left-0 z-[70] flex w-[88%] max-w-md flex-col bg-sand-50 p-6 pt-[max(2rem,env(safe-area-inset-top,1.5rem))] pb-[max(2rem,env(safe-area-inset-bottom))] lg:hidden sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2.5">
                <LogoMark className="h-7 w-7" />
                <span className="font-display text-2xl">Lumière</span>
              </span>
              <button onClick={onClose} aria-label="Close menu">
                <X size={22} />
              </button>
            </div>

            <nav className="mt-16 flex flex-col gap-6">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                >
                  <Link
                    href={l.href}
                    onClick={onClose}
                    className="font-display text-4xl text-ink-900 hover:text-accent-dark"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto space-y-4">
              <p className="text-[11px] font-medium uppercase tracking-widest-2 text-ink-500">
                Categories
              </p>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/shop?category=${c.slug}`}
                    onClick={onClose}
                    className="rounded-2xl border border-ink-100 bg-sand-100 px-4 py-3 text-sm"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
