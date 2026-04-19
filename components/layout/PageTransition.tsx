"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/ui/LogoMark";

const EASE = [0.83, 0, 0.17, 1] as const;

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [curtainKey, setCurtainKey] = useState<string | null>(null);
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    setCurtainKey(pathname);
    const t = setTimeout(() => setCurtainKey(null), 1400);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1], delay: 0.35 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {curtainKey && (
          <motion.div
            key={curtainKey}
            aria-hidden
            initial={{ y: "100%" }}
            animate={{ y: "-101%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: EASE }}
            className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-ink-900 text-sand-50"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0.9, 1, 1, 0.97] }}
              transition={{
                duration: 1.2,
                times: [0, 0.35, 0.7, 1],
                ease: "easeInOut",
              }}
              className="flex flex-col items-center gap-4"
            >
              <LogoMark className="h-12 w-12" />
              <span className="font-display text-2xl italic tracking-tight">
                Lumière
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
