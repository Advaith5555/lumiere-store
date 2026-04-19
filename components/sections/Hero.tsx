"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/ui/Container";
import { ArrowRight, ArrowDown } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 1 })
        .from(
          ".hero-line",
          { y: 80, opacity: 0, duration: 1.3, stagger: 0.08 },
          "-=0.8"
        )
        .from(
          ".hero-sub",
          { y: 20, opacity: 0, duration: 1 },
          "-=0.8"
        )
        .from(
          ".hero-cta",
          { y: 20, opacity: 0, duration: 1, stagger: 0.1 },
          "-=0.8"
        )
        .from(
          ".hero-meta",
          { opacity: 0, duration: 1, stagger: 0.1 },
          "-=0.6"
        );

      // Parallax on image
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative -mt-20 flex min-h-[100dvh] w-full flex-col overflow-hidden bg-ink-900 text-sand-50 md:h-[110vh] md:min-h-[760px]"
    >
      <div ref={imageRef} className="absolute inset-0 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=2400&q=80"
          alt="Lumière — considered objects"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/50 via-ink-900/20 to-ink-900/70" />
      </div>

      <Container className="relative z-10 flex flex-1 flex-col justify-end pb-14 pt-28 sm:pb-20 sm:pt-32">
        <p className="hero-eyebrow text-[11px] uppercase tracking-widest-2 text-sand-200">
          — The Winter Edit, Vol. 07
        </p>

        <h1 className="mt-6 font-display text-[14vw] leading-[0.94] tracking-tightest md:text-[8.5vw] lg:text-[7.5vw]">
          <span className="hero-line block">Considered</span>
          <span className="hero-line block italic text-sand-300">
            for the long
          </span>
          <span className="hero-line block">view.</span>
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-12">
          <p className="hero-sub max-w-md text-base leading-relaxed text-sand-200 md:col-span-5 md:text-lg">
            Garments, fragrance, and home goods made slowly — in small ateliers,
            from materials that age well.
          </p>

          <div className="md:col-span-7 md:flex md:items-end md:justify-end">
            <div className="flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="hero-cta group inline-flex items-center gap-3 rounded-full bg-sand-50 px-7 py-4 text-[11px] font-medium uppercase tracking-widest-2 text-ink-900 transition-all duration-500 ease-out-expo hover:bg-sand-200"
              >
                Shop the edit
                <ArrowRight
                  size={14}
                  className="transition-transform duration-500 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/about"
                className="hero-cta group inline-flex items-center gap-3 rounded-full border border-sand-50/30 px-7 py-4 text-[11px] font-medium uppercase tracking-widest-2 text-sand-50 backdrop-blur-md transition-all duration-500 hover:border-sand-50 hover:bg-sand-50/5"
              >
                Our craft
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 flex items-end justify-between">
          <div className="hero-meta flex items-center gap-3 text-[11px] uppercase tracking-widest-2 text-sand-200">
            <ArrowDown size={14} />
            <span>Scroll to begin</span>
          </div>
          <div className="hero-meta hidden items-center gap-8 text-[11px] uppercase tracking-widest-2 text-sand-200 md:flex">
            <span>Paris · Milan · Kyoto</span>
            <span>Est. 2018</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
