"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const paragraph =
  "Lumière began in 2018, in a two-room studio overlooking a courtyard in the 3rd arrondissement of Paris. We set out to make a small handful of objects — a coat, a knit, a wallet — chosen because they felt necessary, and made because they didn't yet exist the way we wanted them to. Seven years on, the ambition has not changed.";

export function AboutManifesto() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLSpanElement>(".about-word");
      gsap.fromTo(
        words,
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.02,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 80%",
            end: "bottom 60%",
            scrub: 0.5,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-24 md:py-32">
      <Container>
        <SectionLabel>Our beginning</SectionLabel>
        <p className="mt-10 font-display text-[clamp(1.375rem,4vw,2.25rem)] leading-[1.25] tracking-tight text-ink-900 md:text-5xl md:leading-[1.18]">
          {paragraph.split(" ").map((w, i) => (
            <span key={i} className="about-word">
              {w}{" "}
            </span>
          ))}
        </p>
      </Container>
    </section>
  );
}
