"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const slides = [
  { image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2200&q=90", label: "THE SPACE BETWEEN", alt: "Quiet mountain lake surrounded by mountains" },
  { image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=2200&q=90", label: "ROOM TO BREATHE", alt: "Open ocean waves beneath a soft sky" },
  { image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=2200&q=90", label: "INTO THE UNKNOWN", alt: "Sunlight falling through a quiet forest" },
  { image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2200&q=90", label: "A DIFFERENT LIGHT", alt: "Golden sunrise over a peaceful landscape" },
  { image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2200&q=90", label: "THE WAY BACK", alt: "A path leading through a green forest" }
];

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive(current => (current + 1) % slides.length), 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const previous = () => setActive(current => (current - 1 + slides.length) % slides.length);
  const next = () => setActive(current => (current + 1) % slides.length);

  return (
    <div className="hero-slider" aria-roledescription="carousel" aria-label="A visual journey" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}>
      <AnimatePresence mode="wait">
        <motion.div key={active} className="hero-slide" role="img" aria-label={slides[active].alt} style={{ backgroundImage: `linear-gradient(180deg,rgba(0,0,0,.02),rgba(0,0,0,.24)),url("${slides[active].image}")` }} initial={{ opacity: 0, scale: 1.035 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .85, ease: [0.22, 1, 0.36, 1] }} />
      </AnimatePresence>
      <div className="image-caption"><span>{slides[active].label}</span><span>{String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span></div>
      <div className="hero-slider-controls">
        <div className="hero-slider-dots" role="group" aria-label="Choose slide">
          {slides.map((slide, index) => <button key={slide.label} className={index === active ? "active" : ""} aria-label={`Show slide ${index + 1}: ${slide.label}`} aria-pressed={index === active} onClick={() => setActive(index)}><span /></button>)}
        </div>
        <div className="hero-slider-arrows">
          <button onClick={previous} aria-label="Previous image"><ArrowLeft size={17} /></button>
          <button onClick={next} aria-label="Next image"><ArrowRight size={17} /></button>
        </div>
      </div>
    </div>
  );
}
