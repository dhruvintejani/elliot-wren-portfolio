"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={prefersReducedMotion ? false : { y: 12, scale: 0.997 }}
      animate={{ y: 0, scale: 1 }}
      transition={{
        y: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        scale: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      }}
      style={{ minHeight: "1px", transformOrigin: "top center" }}
    >
      {children}
    </motion.div>
  );
}
