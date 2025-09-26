"use client";

import { useEffect, useMemo, useState } from "react";
import type { Variants } from "framer-motion";

export const slideInUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 220, damping: 24 }
  }
};

export function useTypewriter(text: string, speed = 18) {
  const [display, setDisplay] = useState("");
  const safe = useMemo(() => text ?? "", [text]);

  useEffect(() => {
    setDisplay("");
    if (!safe) return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setDisplay(safe.slice(0, i));
      if (i >= safe.length) clearInterval(id);
    }, Math.max(8, speed));
    return () => clearInterval(id);
  }, [safe, speed]);

  return display;
}