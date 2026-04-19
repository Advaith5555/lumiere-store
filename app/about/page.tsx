import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { Testimonials } from "@/components/sections/Testimonials";
import { Newsletter } from "@/components/sections/Newsletter";
import { AboutManifesto } from "@/components/about/AboutManifesto";
import { AboutValues } from "@/components/about/AboutValues";
import { AboutTimeline } from "@/components/about/AboutTimeline";

export const metadata = {
  title: "About — Lumière",
  description:
    "Maison Lumière designs garments, fragrance, and home goods with material honesty and a long-term view.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative -mt-20 flex min-h-[100dvh] w-full flex-col overflow-hidden bg-ink-900 text-sand-50 md:min-h-[600px] md:h-[90vh]">
        <Image
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=2400&q=80"
          alt="The atelier"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/60 via-ink-900/30 to-ink-900/80" />
        <Container className="relative z-10 flex flex-1 flex-col justify-end pb-14 pt-28 sm:pb-20 sm:pt-32">
          <p className="text-[11px] uppercase tracking-widest-2 text-sand-200">
            — Journal · Maison Lumière
          </p>
          <h1 className="mt-6 font-display text-[14vw] leading-[0.94] tracking-tightest md:text-[8vw]">
            A quiet <span className="italic text-sand-300">maison.</span>
          </h1>
          <p className="mt-8 max-w-xl text-sand-200">
            We are a small studio designing objects to be lived with — carefully
            considered, made by people we know, and built to last long past the
            season they arrived in.
          </p>
        </Container>
      </section>

      <AboutManifesto />

      <MarqueeStrip />

      <AboutValues />

      <section id="craft" className="py-24 md:py-32">
        <Container>
          <div className="grid gap-10 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-6">
              <SectionLabel>Craft</SectionLabel>
              <h2 className="mt-6 font-display text-5xl leading-[1.02] tracking-tightest md:text-6xl">
                Slow by design.
              </h2>
              <p className="mt-8 max-w-md text-ink-600">
                Each piece moves through small ateliers in Europe and Japan —
                mills that have specialized, sometimes for generations, in a
                single material. We visit often. We ask questions. We are
                patient.
              </p>
              <div className="mt-10 space-y-6 border-t border-ink-100 pt-8">
                {[
                  {
                    k: "Wool",
                    v: "Biella, Italy — woven on vintage looms at a family mill since 1892.",
                  },
                  {
                    k: "Cashmere",
                    v: "Hawick, Scotland — knit in small runs on twelve-gauge machines.",
                  },
                  {
                    k: "Leather",
                    v: "Tuscany, Italy — vegetable-tanned over 45 days in traditional pits.",
                  },
                  {
                    k: "Ceramics",
                    v: "Kyoto, Japan — thrown by a single ceramicist, ash-glazed.",
                  },
                ].map((row) => (
                  <div key={row.k} className="flex gap-6">
                    <span className="w-28 shrink-0 text-[11px] uppercase tracking-widest-2 text-ink-500">
                      {row.k}
                    </span>
                    <p className="text-sm text-ink-700">{row.v}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 md:col-span-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink-100">
                <Image
                  src="https://images.unsplash.com/photo-1529720317453-c8da503f2051?auto=format&fit=crop&w=1200&q=80"
                  alt="Atelier hands"
                  fill
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-square overflow-hidden rounded-[24px] bg-ink-100">
                  <Image
                    src="https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&w=800&q=80"
                    alt=""
                    fill
                    sizes="(min-width: 768px) 20vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden rounded-[24px] bg-ink-100">
                  <Image
                    src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80"
                    alt=""
                    fill
                    sizes="(min-width: 768px) 20vw, 45vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <AboutTimeline />

      <section id="sustainability" className="bg-sand-100 py-24 md:py-32">
        <Container>
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-5">
              <SectionLabel>Sustainability</SectionLabel>
              <h2 className="mt-6 font-display text-5xl leading-[1.02] tracking-tightest md:text-6xl">
                Less, better.
              </h2>
            </div>
            <div className="md:col-span-7">
              <p className="text-lg text-ink-700">
                We will always be a small company. Our runs are limited by
                design, our materials chosen because they biodegrade or endure,
                and our repair program keeps pieces out of landfills for as long
                as we exist.
              </p>
              <div className="mt-12 grid grid-cols-2 gap-10 md:grid-cols-4">
                {[
                  { v: "100%", k: "Carbon-neutral shipping" },
                  { v: "0", k: "Pieces to landfill" },
                  { v: "200", k: "Max run per piece" },
                  { v: "4.2k", k: "Repairs per year" },
                ].map((s) => (
                  <div key={s.k}>
                    <p className="font-display text-4xl text-ink-900">{s.v}</p>
                    <p className="mt-2 text-xs uppercase tracking-widest text-ink-500">
                      {s.k}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Testimonials />
      <Newsletter />
    </>
  );
}
