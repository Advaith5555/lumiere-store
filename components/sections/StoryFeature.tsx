"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function StoryFeature() {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.2 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative py-24 md:py-32">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-ink-200 md:col-span-7">
            <div ref={imgRef} className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1600&q=80"
                alt="A single hand-stitched wallet"
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-4 rounded-2xl bg-sand-50/80 px-4 py-4 backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div>
                <p className="text-[10px] uppercase tracking-widest-2 text-ink-500">
                  Film · 03:48
                </p>
                <p className="font-display text-base text-ink-900 sm:text-lg">
                  Inside the Tuscan tannery
                </p>
              </div>
              <span className="grid h-11 w-11 shrink-0 place-items-center self-end rounded-full bg-ink-900 text-sand-50 sm:h-12 sm:w-12 sm:self-auto">
                ▶
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center md:col-span-5">
            <SectionLabel>The process</SectionLabel>
            <h2 className="mt-6 font-display text-5xl leading-[1.02] tracking-tightest md:text-6xl">
              One object.
              <br />
              <span className="italic text-ink-500">One maker.</span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-ink-600">
              Our leather goods pass through the hands of a single artisan from
              the first cut to the final stitch. It makes for a slower calendar
              and, we think, a kinder object.
            </p>
            <div className="mt-10 space-y-6">
              {[
                {
                  k: "Cutting",
                  v: "Panels hand-selected from the hide’s strongest sections.",
                },
                {
                  k: "Saddle stitching",
                  v: "Waxed thread, two needles, one bench — never machine-sewn.",
                },
                {
                  k: "Finishing",
                  v: "Edges burnished with beeswax for a quiet, durable shine.",
                },
              ].map((row, i) => (
                <div key={row.k} className="flex gap-6 border-t border-ink-100 pt-6">
                  <span className="w-8 text-[11px] uppercase tracking-widest-2 text-ink-400">
                    0{i + 1}
                  </span>
                  <div>
                    <p className="font-display text-lg">{row.k}</p>
                    <p className="mt-1 text-sm text-ink-500">{row.v}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button href="/about" variant="outline">
                Read the journal
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
