"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="relative py-24 md:py-32">
      <Container>
        <div className="relative overflow-hidden rounded-[40px] bg-ink-900 text-sand-50">
          <div className="absolute inset-0 opacity-40">
            <Image
              src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2000&q=80"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/80 to-ink-900/60" />
          </div>

          <div className="relative z-10 grid gap-10 p-6 sm:p-10 md:grid-cols-12 md:gap-16 md:p-20">
            <div className="md:col-span-7">
              <SectionLabel className="text-sand-200">
                The Dispatch
              </SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2rem,6vw,3.75rem)] leading-[1.02] tracking-tightest md:text-6xl">
                A slow letter,
                <br />
                <span className="italic text-sand-300">
                  once a month.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-sand-200">
                New pieces, studio notes, and thoughtful reading — sent the
                first Sunday of each month. No noise.
              </p>
            </div>
            <div className="flex items-center md:col-span-5">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="w-full"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (email.includes("@")) setSubmitted(true);
                    }}
                  >
                    <label className="text-[11px] uppercase tracking-widest-2 text-sand-200">
                      Email
                    </label>
                    <div className="mt-3 flex flex-col gap-4 border-b border-sand-200/40 pb-3 sm:flex-row sm:items-end sm:gap-2">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="min-h-[44px] w-full flex-1 bg-transparent py-2 font-display text-xl text-sand-50 placeholder:text-sand-200/50 focus:outline-none sm:min-h-0 sm:text-2xl md:text-3xl"
                      />
                      <button
                        type="submit"
                        className="shrink-0 text-[11px] uppercase tracking-widest-2 text-sand-50 transition-opacity hover:opacity-70 sm:ml-4"
                      >
                        Subscribe
                      </button>
                    </div>
                    <p className="mt-4 text-xs text-sand-200/70">
                      By subscribing you agree to our quiet data policy.
                    </p>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full"
                  >
                    <p className="font-display text-3xl text-sand-50">
                      Thank you — welcome.
                    </p>
                    <p className="mt-3 text-sand-200">
                      Look for our first letter in your inbox soon.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
