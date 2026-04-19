"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ArrowUpRight } from "lucide-react";
import { UiSoundToggle } from "@/components/ui/UiSoundToggle";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All pieces" },
      { href: "/shop?category=outerwear", label: "Outerwear" },
      { href: "/shop?category=knitwear", label: "Knitwear" },
      { href: "/shop?category=leather", label: "Leather" },
      { href: "/shop?category=fragrance", label: "Fragrance" },
    ],
  },
  {
    title: "Maison",
    links: [
      { href: "/about", label: "Our story" },
      { href: "/about#craft", label: "Craft" },
      { href: "/about#sustainability", label: "Sustainability" },
      { href: "/about#journal", label: "Journal" },
    ],
  },
  {
    title: "Care",
    links: [
      { href: "#", label: "Contact" },
      { href: "#", label: "Shipping" },
      { href: "#", label: "Returns" },
      { href: "#", label: "Repair program" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-ink-900 text-sand-50">
      <Container>
        <div className="grid gap-16 py-24 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[11px] uppercase tracking-widest-2 text-sand-200">
              — Maison Lumière
            </p>
            <h2 className="mt-6 font-display text-[clamp(1.75rem,5vw,3rem)] leading-[1.05] md:text-5xl">
              Objects made to <br />
              <span className="italic text-sand-300">slow your day.</span>
            </h2>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-sand-200">
              A small studio designing garments, fragrance, and home goods with
              material honesty and a long-term view.
            </p>

            <form
              className="mt-10 flex max-w-md flex-col gap-3 rounded-full border border-sand-200/30 bg-sand-50/5 p-2 backdrop-blur sm:flex-row sm:items-center sm:gap-2 sm:px-5 sm:py-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Your email"
                className="min-h-[44px] flex-1 rounded-full bg-transparent px-4 py-2 text-sm text-sand-50 placeholder:text-sand-200/60 focus:outline-none sm:min-h-0 sm:px-0"
              />
              <button
                type="submit"
                className="grid h-11 w-11 shrink-0 place-items-center self-end rounded-full bg-sand-50 text-ink-900 transition-transform hover:-rotate-45 sm:h-10 sm:w-10 sm:self-auto"
                aria-label="Subscribe"
              >
                <ArrowUpRight size={18} />
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-10 md:col-span-7 md:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-[11px] uppercase tracking-widest-2 text-sand-200">
                  {col.title}
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sand-100 transition-colors hover:text-sand-50"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-sand-200/10 py-8 text-[11px] uppercase tracking-widest-2 text-sand-200 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-y-4">
          <p>© {new Date().getFullYear()} Lumière Maison. All rights reserved.</p>
          <UiSoundToggle />
          <p>Developed by Advaith Dhavan.</p>
        </div>
      </Container>
    </footer>
  );
}
