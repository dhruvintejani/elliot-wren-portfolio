"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [{ href: "/", label: "Home" }, { href: "/about", label: "The story" }, { href: "/books", label: "Books" }, { href: "/work-with-me", label: "Work with me" }];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [siteLoading, setSiteLoading] = useState(true);
  const lenisRef = useRef<{ scrollTo: (target: number, options?: { immediate?: boolean; force?: boolean }) => void } | null>(null);
  useEffect(() => {
    setMenuOpen(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const hash = window.location.hash;
        if (hash) {
          const target = document.getElementById(decodeURIComponent(hash.slice(1)));
          if (target) {
            if (lenisRef.current) lenisRef.current.scrollTo(target as unknown as number, { immediate: true, force: true });
            else target.scrollIntoView();
            return;
          }
        }
        if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
      });
    });
  }, [pathname]);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const finish = () => { timer = setTimeout(() => setSiteLoading(false), 720); };
    if (document.readyState === "complete") finish();
    else { window.addEventListener("load", finish, { once: true }); timer = setTimeout(() => setSiteLoading(false), 4200); }
    return () => { window.removeEventListener("load", finish); clearTimeout(timer); };
  }, []);
  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
      lenisRef.current = lenis;
      let frame = 0;
      const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
      frame = requestAnimationFrame(raf);
      cleanup = () => { cancelAnimationFrame(frame); lenis.destroy(); lenisRef.current = null; };
    });
    return () => { cancelled = true; cleanup?.(); };
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);
  return <>
    <AnimatePresence>{siteLoading && <motion.div className="site-loader" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: .75, ease: [.76, 0, .24, 1] } }}><motion.div className="site-loader-mark" initial={{ y: 18, opacity: 0, scale: .92 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ duration: .8, ease: [.22, 1, .36, 1] }}><span>EW</span><i>®</i></motion.div><div className="site-loader-rule"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.25, ease: [.76, 0, .24, 1] }}/></div><p>MAKING SPACE FOR WHAT’S NEXT</p></motion.div>}</AnimatePresence>
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <Link href="/" className="wordmark" aria-label="Elliot Wren home"><span className="wordmark-monogram">EW</span><span className="wordmark-mark">®</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(l => <Link key={l.href} href={l.href} className={pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href + "/")) ? "active" : ""}>{l.label}</Link>)}</nav>
      <Link className="header-cta" href="/work-with-me">Let’s talk <ArrowUpRight size={14}/></Link>
      <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <AnimatePresence>{menuOpen && <motion.nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-menu" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:.28,ease:[.22,1,.36,1]}}>{links.map((l,i)=><motion.div key={l.href} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:i*.045}}><Link href={l.href} aria-current={pathname === l.href ? "page" : undefined}>{l.label}<ArrowUpRight size={18}/></Link></motion.div>)}</motion.nav>}</AnimatePresence>
    <main id="top">{children}</main>
    <footer className="site-footer">
      <div className="footer-top"><p className="eyebrow">A note to your future self</p><h2>There’s more<br/><em>waiting for you.</em></h2><Link href="/work-with-me" className="circle-link">Start a conversation <ArrowUpRight size={20}/></Link></div>
      <div className="footer-bottom"><Link href="/" className="wordmark" aria-label="Elliot Wren home"><span className="wordmark-monogram">EW</span><span className="wordmark-mark">®</span></Link><span>© {new Date().getFullYear()} Elliot Wren</span><div><a href="mailto:hello@elliotwren.com">Email <ArrowUpRight size={12}/></a><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({top:0,behavior:"smooth"}); }}>Back to top <ArrowUpRight size={12}/></a></div></div>
    </footer>
  </>;
}