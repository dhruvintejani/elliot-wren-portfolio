"use client";

import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        opacity: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
        y: { duration: 0.68, ease: [0.22, 1, 0.36, 1] }
      }}
      style={{ minHeight: "1px", willChange: "opacity, transform" }}
    >
      {children}
    </motion.div>
  );
}
