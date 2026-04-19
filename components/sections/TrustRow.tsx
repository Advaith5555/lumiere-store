"use client";

import { Container } from "@/components/ui/Container";
import {
  Leaf,
  Package,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

const items = [
  {
    icon: ShieldCheck,
    title: "Lifetime repair",
    copy: "On every leather piece we make, for as long as it exists.",
  },
  {
    icon: Leaf,
    title: "Natural fibers",
    copy: "Responsibly sourced, traceable, and aging gracefully.",
  },
  {
    icon: Package,
    title: "Worldwide shipping",
    copy: "Complimentary on orders above ₹16,900, delivered carbon-neutral.",
  },
  {
    icon: Sparkles,
    title: "Small batches",
    copy: "Runs of 200 or fewer — each piece individually numbered.",
  },
];

export function TrustRow() {
  return (
    <section className="border-y border-ink-100 bg-sand-50 py-16 md:py-20">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.08 }}
                className="flex items-start gap-4"
              >
                <span className="mt-1 grid h-10 w-10 place-items-center rounded-full bg-ink-900 text-sand-50">
                  <Icon size={16} />
                </span>
                <div>
                  <p className="font-display text-lg text-ink-900">
                    {it.title}
                  </p>
                  <p className="mt-1 text-sm text-ink-500">{it.copy}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
