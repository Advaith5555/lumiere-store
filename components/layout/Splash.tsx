"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const EASE = [0.83, 0, 0.17, 1] as const;
const REVEAL_EASE = [0.19, 1, 0.22, 1] as const;

const FRAME_PATH =
  "M 15 2 H 33 A 13 13 0 0 1 46 15 V 33 A 13 13 0 0 1 33 46 H 15 A 13 13 0 0 1 2 33 V 15 A 13 13 0 0 1 15 2 Z";

const L_PATH = "M17 15v14.5q0 2.5 2.5 2.5H31";

export function Splash() {
  const [show, setShow] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("lumiere-splash-seen");

    if (seen || reduced) {
      setShow(false);
      return;
    }

    setShow(true);
    const t = setTimeout(() => {
      sessionStorage.setItem("lumiere-splash-seen", "1");
      setShow(false);
    }, 2400);

    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          initial={{ y: 0 }}
          exit={{ y: "-101%" }}
          transition={{ duration: 1.0, ease: EASE }}
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden bg-ink-900 text-sand-50"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,245,235,0.08),transparent_60%)]" />

          <motion.svg
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-20 w-20 md:h-24 md:w-24"
          >
            <motion.path
              d={FRAME_PATH}
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.25, ease: REVEAL_EASE, delay: 0.1 }}
            />
            <motion.path
              d={L_PATH}
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.85, ease: REVEAL_EASE, delay: 0.85 }}
            />
            <motion.circle
              cx="31"
              cy="15"
              r="2.25"
              fill="currentColor"
              stroke="none"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 1.45, ease: REVEAL_EASE }}
            />
          </motion.svg>

          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: REVEAL_EASE, delay: 1.2 }}
            className="mt-8 flex flex-col items-center"
          >
            <span className="font-display text-4xl italic tracking-tight md:text-5xl">
              Lumière
            </span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.65 }}
              className="mt-3 text-[10px] uppercase tracking-widest-2 text-sand-200/80"
            >
              — Maison, since 2018
            </motion.span>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.0, ease: "linear" }}
            className="absolute bottom-0 left-0 h-px w-full origin-left bg-sand-50/80"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
