"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const labels: Record<string, string> = {
  about: "The story",
  books: "Books & notes",
  "work-with-me": "Work with me",
  "between-maps": "Between maps",
  attention: "Attention",
  "begin-before-ready": "Beginning before ready",
};

function Breadcrumbs({ pathname }: { pathname: string }) {
  if (pathname === "/") return null;
  const parts = pathname.split("/").filter(Boolean);
  const crumbs = [{ label: "Home", href: "/" }];
  let href = "";
  for (const part of parts) {
    href += `/${part}`;
    crumbs.push({ label: labels[part] ?? part.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()), href });
  }
  return (
    <nav className="site-breadcrumbs" aria-label="Breadcrumb">
      {crumbs.map((crumb, index) => (
        <span className="breadcrumb-part" key={crumb.href}>
          {index > 0 && <ChevronRight size={12} aria-hidden="true" />}
          {index === crumbs.length - 1
            ? <span aria-current="page">{crumb.label}</span>
            : <Link href={crumb.href}>{crumb.label}</Link>}
        </span>
      ))}
    </nav>
  );
}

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
      <Breadcrumbs pathname={pathname} />
      {children}
    </motion.div>
  );
}
