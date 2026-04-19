"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { testimonials } from "@/data/testimonials";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="flex items-end justify-between">
          <div>
            <SectionLabel>In their words</SectionLabel>
            <h2 className="mt-6 max-w-xl font-display text-[clamp(2rem,6vw,3.75rem)] leading-[1.02] tracking-tightest md:text-6xl">
              Small notes from
              <br />
              <span className="italic text-ink-500">long-time readers.</span>
            </h2>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.9,
                ease: [0.19, 1, 0.22, 1],
                delay: (i % 2) * 0.1,
              }}
              className="relative flex flex-col justify-between rounded-[28px] border border-ink-100 bg-sand-50/60 p-6 backdrop-blur-md sm:p-10"
            >
              <Quote size={24} className="text-accent" />
              <blockquote className="mt-6 font-display text-xl leading-snug tracking-tight text-ink-900 sm:text-2xl md:text-3xl">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 flex flex-col gap-4 border-t border-ink-100 pt-6 text-sm sm:mt-10 sm:flex-row sm:items-end sm:justify-between sm:gap-0">
                <div>
                  <p className="font-medium text-ink-900">{t.name}</p>
                  <p className="text-ink-500">{t.role}</p>
                </div>
                <p className="text-[11px] uppercase tracking-widest-2 text-ink-400">
                  {t.location}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
