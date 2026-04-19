"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

const values = [
  {
    n: "01",
    title: "Material honesty",
    copy:
      "We use what materials do well, and only what they do well. A wool that wants to drape drapes. A leather that wants to age ages.",
  },
  {
    n: "02",
    title: "Slow production",
    copy:
      "Small batches. Long relationships with ateliers. Our calendar is decided by how long a thing takes to make well, not by the seasons.",
  },
  {
    n: "03",
    title: "Quiet design",
    copy:
      "Objects should recede, not compete. The logo is where you can't find it. The silhouette does the work of being recognized.",
  },
  {
    n: "04",
    title: "A long-term view",
    copy:
      "We repair everything we've made for as long as we exist. Buying a piece is the beginning of a relationship with it, not the end.",
  },
];

export function AboutValues() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="flex items-end justify-between">
          <div>
            <SectionLabel>Our values</SectionLabel>
            <h2 className="mt-6 max-w-xl font-display text-[clamp(2rem,6vw,3.75rem)] leading-[1.02] tracking-tightest md:text-6xl">
              Four quiet commitments.
            </h2>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {values.map((v, i) => (
            <motion.div
              key={v.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.9,
                ease: [0.19, 1, 0.22, 1],
                delay: i * 0.06,
              }}
              className="group relative flex flex-col rounded-[28px] border border-ink-100 bg-sand-50 p-6 transition-colors hover:bg-sand-100/80 sm:p-10"
            >
              <span className="text-[11px] uppercase tracking-widest-2 text-ink-400">
                {v.n}
              </span>
              <h3 className="mt-6 font-display text-3xl tracking-tight text-ink-900">
                {v.title}
              </h3>
              <p className="mt-4 max-w-md text-base leading-relaxed text-ink-600">
                {v.copy}
              </p>
              <div className="mt-8 h-px w-16 bg-accent transition-[width] duration-700 group-hover:w-32" />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
