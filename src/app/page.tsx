import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { Reveal } from "@/components/reveal";

const chapters = [
  { n:"01", title:"The Plateau", text:"When the life you built no longer feels like the life you want.", image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=88", tone:"landscape" },
  { n:"02", title:"The Rupture", text:"The quiet courage to let an old version of you fall away.", image:"https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=88", tone:"sea" },
  { n:"03", title:"The Wilderness", text:"Finding your own direction when the map runs out.", image:"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1400&q=88", tone:"forest" }
];
export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-meta"><span>WRITER · SPEAKER · HUMAN BEING</span><span>BASED BETWEEN HERE & THERE</span></div>
      <div className="hero-title-wrap"><p className="eyebrow">A little less noise. A little more meaning.</p><h1>Make room<br/>for what <em>matters.</em></h1></div>
      <div className="hero-bottom"><p>I’m Elliot Wren. I write, speak and work with people who know there’s another way to live — and are ready to find it.</p><a href="#the-work" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></a></div>
      <div className="hero-image" role="img" aria-label="Quiet mountain landscape at sunrise"><div className="image-caption"><span>THE SPACE BETWEEN</span><span>01 / 05</span></div></div>
      <div className="hero-stamp"><span>LIVE</span><span>WITH</span><span>INTENTION</span><i>✳</i></div>
    </section>
    <section className="intro section-pad" id="the-work"><Reveal><p className="eyebrow">A different kind of beginning</p><h2>You don’t need<br/>a new <em>you.</em><br/>You need room to<br/><em>hear yourself.</em></h2></Reveal><Reveal delay={.12}><div className="intro-aside"><p>Somewhere along the way, the noise gets louder than the knowing. The expectations, the shoulds, the endless next thing. I’m here to help you find your way back to what feels true.</p><Link href="/about" className="text-link">A little about me <ArrowUpRight size={16}/></Link></div></Reveal></section>
    <section className="chapter-section section-pad">
      <div className="section-heading"><div><p className="eyebrow">A journey, not a formula</p><h2>Every ending<br/>holds a <em>beginning.</em></h2></div><p className="heading-note">Five chapters. Countless ways to begin again. A field guide for the moments that ask us to change.</p></div>
      <div className="chapter-grid">{chapters.map((c,i)=><Reveal key={c.n} delay={i*.1}><Link href="/books" className="chapter-card"><div className="chapter-image" style={{backgroundImage:`url(${c.image})`}}><span className="chapter-number">{c.n}</span><span className="chapter-arrow"><ArrowUpRight/></span></div><div className="chapter-copy"><h3>{c.title}</h3><p>{c.text}</p></div></Link></Reveal>)}</div>
      <div className="center-link"><Link href="/books" className="text-link">Explore the book <ArrowRight size={16}/></Link></div>
    </section>
    <section className="quote-band"><div className="quote-mark">“</div><Reveal><blockquote>The life you’re looking for is often on the other side of the question you’ve been avoiding.</blockquote><p>ELLIOT WREN · NOTES FROM THE IN-BETWEEN</p></Reveal></section>
    <section className="portrait-section section-pad"><div className="portrait-image" role="img" aria-label="Portrait in a warm, quiet studio"></div><div className="portrait-copy"><Reveal><p className="eyebrow">A person before a platform</p><h2>Hi, I’m<br/><em>Elliot.</em></h2><p>I’m a writer, speaker and curious observer of what makes a life feel like your own. My work lives at the intersection of personal change, honest conversation and the small brave acts that move us forward.</p><Link href="/about" className="text-link">Get to know me <ArrowUpRight size={16}/></Link></Reveal></div></section>
    <section className="work-band section-pad"><Reveal><p className="eyebrow">The next chapter is yours</p><h2>What if you<br/>didn’t have to<br/><em>figure it out alone?</em></h2><Link href="/work-with-me" className="pill-link">Find your way forward <ArrowUpRight size={17}/></Link></Reveal></section>
  </>;
}