"use client";

export function MarqueeStrip() {
  const items = [
    "Slow-made",
    "Heirloom",
    "Natural fibers",
    "Ethically sourced",
    "Lifetime repair",
    "Small batches",
  ];
  const row = [...items, ...items, ...items];
  return (
    <section className="border-y border-ink-100 bg-sand-50 py-5 md:py-8">
      <div className="overflow-hidden">
        <div className="flex min-w-max animate-marquee gap-6 whitespace-nowrap font-display text-2xl text-ink-700 sm:gap-10 md:gap-12 md:text-5xl">
          {row.map((w, i) => (
            <span key={i} className="flex items-center gap-6 sm:gap-10 md:gap-12">
              <span className="italic">{w}</span>
              <span className="text-accent">✺</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
