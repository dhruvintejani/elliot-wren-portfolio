"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [{ href: "/", label: "Home" }, { href: "/about", label: "The story" }, { href: "/books", label: "Books" }, { href: "/work-with-me", label: "Work with me" }];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { setMenuOpen(false); }, [pathname]);
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    import("lenis").then(({ default: Lenis }) => {
      const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
      let frame = 0;
      const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
      frame = requestAnimationFrame(raf);
      cleanup = () => { cancelAnimationFrame(frame); lenis.destroy(); };
    });
    return () => cleanup?.();
  }, []);
  return <>
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="Elliot Wren home">EW<span>®</span></Link>
      <nav className="desktop-nav">{links.map(l => <Link key={l.href} href={l.href} className={pathname === l.href ? "active" : ""}>{l.label}</Link>)}</nav>
      <Link className="header-cta" href="/work-with-me">Let’s talk <ArrowUpRight size={14}/></Link>
      <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <AnimatePresence>{menuOpen && <motion.nav className="mobile-menu" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}>{links.map(l=><Link key={l.href} href={l.href}>{l.label}<ArrowUpRight size={18}/></Link>)}</motion.nav>}</AnimatePresence>
    <AnimatePresence mode="wait"><motion.main key={pathname} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.48,ease:[.22,1,.36,1]}}>{children}</motion.main></AnimatePresence>
    <footer className="site-footer">
      <div className="footer-top"><p className="eyebrow">A note to your future self</p><h2>There’s more<br/><em>waiting for you.</em></h2><Link href="/work-with-me" className="circle-link">Start a conversation <ArrowUpRight size={20}/></Link></div>
      <div className="footer-bottom"><Link href="/" className="wordmark">EW<span>®</span></Link><span>© {new Date().getFullYear()} Elliot Wren</span><div><a href="mailto:hello@elliotwren.com">Email</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div>
    </footer>
  </>;
}