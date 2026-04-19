"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const lines = [
  "We design slowly, in small ateliers, across",
  "Paris, Milan, and Kyoto. Every object begins with",
  "a material — wool spun in Biella, leather tanned in",
  "Tuscany, cashmere knit in Scotland — and finds its",
  "final form only when the maker considers it honest.",
];

export function ManifestoSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLSpanElement>(".manifesto-word");
      gsap.fromTo(
        words,
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.025,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative py-32 md:py-48">
      <Container>
        <div className="mb-16 flex items-end justify-between">
          <SectionLabel>Maison Lumière</SectionLabel>
          <span className="hidden text-[11px] uppercase tracking-widest-2 text-ink-400 md:block">
            Vol. 01 — Manifesto
          </span>
        </div>

        <p className="font-display text-[clamp(1.5rem,7.5vw,4rem)] leading-[1.12] tracking-tightest text-ink-900 md:text-[4.2vw] md:leading-[1.08]">
          {lines.map((line, i) => (
            <span key={i} className="block">
              {line.split(" ").map((w, j) => (
                <span key={`${i}-${j}`} className="manifesto-word">
                  {w}{" "}
                </span>
              ))}
            </span>
          ))}
        </p>

        <div className="mt-20 grid gap-8 md:grid-cols-12">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink-100 md:col-span-5">
            <Image
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80"
              alt="Atelier"
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-10 md:col-span-7 md:pl-10">
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              {[
                { k: "Ateliers", v: "12" },
                { k: "Countries", v: "7" },
                { k: "Repairs / yr", v: "4,200" },
                { k: "Carbon offset", v: "100%" },
                { k: "Est.", v: "2018" },
                { k: "Customers", v: "62k+" },
              ].map((s) => (
                <div key={s.k}>
                  <p className="font-display text-4xl tracking-tight text-ink-900">
                    {s.v}
                  </p>
                  <p className="mt-2 text-[11px] uppercase tracking-widest-2 text-ink-400">
                    {s.k}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
