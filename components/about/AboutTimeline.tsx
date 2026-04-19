"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

const events = [
  { year: "2018", title: "The studio opens", copy: "Two rooms, one courtyard, one coat." },
  { year: "2019", title: "The Tuscan tannery", copy: "First leather goods introduced, made in partnership with a family tannery outside Florence." },
  { year: "2021", title: "Knit in Scotland", copy: "A long-term partnership with a Hawick knitter brings the Heirloom Crew into the world." },
  { year: "2022", title: "Perfumery", copy: "Meridian, our first fragrance, is composed in Grasse." },
  { year: "2024", title: "Repair program", copy: "The lifetime repair program launches, keeping pieces in use for generations." },
  { year: "2026", title: "Studio House", copy: "A small storefront opens in Kyoto — a quiet room for our objects." },
];

export function AboutTimeline() {
  return (
    <section id="journal" className="py-24 md:py-32">
      <Container>
        <SectionLabel>Maison Journal</SectionLabel>
        <h2 className="mt-6 max-w-3xl font-display text-5xl leading-[1.02] tracking-tightest md:text-6xl">
          A brief <span className="italic text-ink-500">history.</span>
        </h2>

        <ol className="mt-16 border-t border-ink-100">
          {events.map((e, i) => (
            <motion.li
              key={e.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.9,
                ease: [0.19, 1, 0.22, 1],
                delay: i * 0.05,
              }}
              className="group grid gap-6 border-b border-ink-100 py-10 md:grid-cols-12 md:gap-10 md:py-12"
            >
              <span className="font-display text-3xl text-ink-900 md:col-span-2 md:text-4xl">
                {e.year}
              </span>
              <h3 className="font-display text-2xl text-ink-900 md:col-span-4 md:text-3xl">
                {e.title}
              </h3>
              <p className="text-base text-ink-600 md:col-span-6">{e.copy}</p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
