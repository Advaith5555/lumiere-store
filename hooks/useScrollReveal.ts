"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Options = {
  y?: number;
  delay?: number;
  duration?: number;
  stagger?: number;
  selector?: string;
  start?: string;
};

export function useScrollReveal<T extends HTMLElement>(
  {
    y = 40,
    delay = 0,
    duration = 1.1,
    stagger = 0.08,
    selector,
    start = "top 85%",
  }: Options = {}
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = selector ? el.querySelectorAll(selector) : [el];
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          stagger,
          ease: "expo.out",
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: "play none none none",
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [y, delay, duration, stagger, selector, start]);

  return ref;
}
