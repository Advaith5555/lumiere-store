"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn, clamp } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  /** Max translation in px (default 8) */
  maxDistance?: number;
};

/**
 * Subtle pull toward cursor on hover — desktop only, respects reduced motion.
 */
export function Magnetic({
  children,
  className,
  maxDistance = 8,
}: Props) {
  const areaRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 22, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 280, damping: 22, mass: 0.35 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(mq.matches && !reduced.matches);
    sync();
    mq.addEventListener?.("change", sync);
    reduced.addEventListener?.("change", sync);
    return () => {
      mq.removeEventListener?.("change", sync);
      reduced.removeEventListener?.("change", sync);
    };
  }, []);

  function handleMove(e: React.MouseEvent) {
    if (!enabled || !areaRef.current) return;
    const rect = areaRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(clamp(relX * 2 * maxDistance, -maxDistance, maxDistance));
    y.set(clamp(relY * 2 * maxDistance, -maxDistance, maxDistance));
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  if (!enabled) {
    return <span className={cn("inline-block", className)}>{children}</span>;
  }

  return (
    <span
      ref={areaRef}
      className={cn("inline-block", className)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.span
        style={{ x: springX, y: springY }}
        className="inline-block will-change-transform"
      >
        {children}
      </motion.span>
    </span>
  );
}
