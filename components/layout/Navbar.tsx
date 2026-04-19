"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/store/cart";
import { useWishlist } from "@/lib/store/wishlist";
import { useMounted } from "@/hooks/useMounted";
import { products } from "@/data/products";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { LogoMark } from "@/components/ui/LogoMark";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=outerwear", label: "Outerwear" },
  { href: "/shop?category=knitwear", label: "Knitwear" },
  { href: "/shop?category=fragrance", label: "Fragrance" },
  { href: "/about", label: "Journal" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const openCart = useCart((s) => s.openCart);
  const mounted = useMounted();
  const itemCount = useCart((s) => s.items.reduce((a, b) => a + b.quantity, 0));
  const wishlistCount = useWishlist((s) => s.ids.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setSearchOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled && !searchOpen;

  const results = query.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.tagline.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 6)
    : [];

  return (
    <>
      {/* announcement bar */}
      <div className="bg-ink-900 text-sand-50">
        <Container>
          <div className="flex h-9 items-center justify-center overflow-hidden text-[10px] uppercase tracking-widest-2">
            <div className="flex animate-marquee gap-16 whitespace-nowrap">
              <span>Complimentary shipping on orders above ₹16,900</span>
              <span>·</span>
              <span>30-day returns, worldwide</span>
              <span>·</span>
              <span>Lifetime repair on leather goods</span>
              <span>·</span>
              <span>Complimentary shipping on orders above ₹16,900</span>
              <span>·</span>
              <span>30-day returns, worldwide</span>
              <span>·</span>
              <span>Lifetime repair on leather goods</span>
            </div>
          </div>
        </Container>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-500",
          transparent
            ? "bg-transparent text-sand-50"
            : "border-b border-ink-100 bg-sand-50/80 text-ink-900 backdrop-blur-xl"
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between gap-2 sm:h-20 sm:gap-4">
            <div className="flex min-w-0 items-center gap-4 sm:gap-8">
              <button
                className="lg:hidden"
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
              >
                <Menu size={22} />
              </button>

              <nav className="hidden items-center gap-8 lg:flex">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group relative text-xs font-medium uppercase tracking-widest-2"
                  >
                    {link.label}
                    <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                  </Link>
                ))}
              </nav>
            </div>

            <Link
              href="/"
              className="group flex items-center gap-2.5"
              aria-label="Lumière — home"
            >
              <LogoMark className="h-7 w-7 transition-transform duration-500 ease-out-expo group-hover:scale-105 md:h-8 md:w-8" />
              <span className="font-display text-[clamp(1.125rem,4.5vw,1.875rem)] tracking-tight md:text-3xl">
                Lumière
              </span>
            </Link>

            <div className="flex shrink-0 items-center gap-2 sm:gap-5">
              <button
                aria-label="Search"
                className="inline-flex"
                onClick={() => setSearchOpen((v) => !v)}
              >
                {searchOpen ? <X size={20} /> : <Search size={20} />}
              </button>
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative inline-flex"
              >
                <Heart size={20} />
                {mounted && wishlistCount > 0 && (
                  <span className="absolute -right-2 -top-1 grid h-4 min-w-[16px] place-items-center rounded-full bg-accent px-1 text-[9px] text-sand-50">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <button
                onClick={openCart}
                aria-label="Open cart"
                className="relative inline-flex"
              >
                <ShoppingBag size={20} />
                {mounted && itemCount > 0 && (
                  <span className="absolute -right-2 -top-1 grid h-4 min-w-[16px] place-items-center rounded-full bg-accent px-1 text-[9px] text-sand-50">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </Container>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
              className="overflow-hidden border-t border-ink-100 bg-sand-50 text-ink-900"
            >
              <Container>
                <div className="py-8">
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for pieces, categories, or collections…"
                    className="w-full min-h-[48px] bg-transparent font-display text-xl placeholder:text-ink-300 focus:outline-none sm:min-h-0 sm:text-2xl md:text-4xl"
                  />
                  {results.length > 0 && (
                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                      {results.map((p) => (
                        <Link
                          key={p.id}
                          href={`/shop/${p.slug}`}
                          className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-sand-100"
                        >
                          <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-ink-100">
                            <Image
                              src={p.images[0]}
                              alt={p.name}
                              fill
                              sizes="64px"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                          <div className="flex-1">
                            <p className="font-display text-base">{p.name}</p>
                            <p className="text-xs uppercase tracking-widest text-ink-400">
                              {p.category}
                            </p>
                          </div>
                          <span className="text-sm">{formatPrice(p.price)}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                  {query && results.length === 0 && (
                    <p className="mt-8 text-sm text-ink-400">
                      No pieces found. Try a different phrase.
                    </p>
                  )}
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
