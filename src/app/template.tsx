"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22, filter: "blur(5px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{
        opacity: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        y: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
        filter: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
      }}
      style={{ minHeight: "1px", willChange: "opacity, transform, filter" }}
    >
      {children}
    </motion.div>
  );
}
