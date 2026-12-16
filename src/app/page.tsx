import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { Reveal } from "@/components/reveal";

const chapters = [
  { n:"01", title:"The Plateau", text:"The moment you realise the life you built no longer feels like the life you want.", image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=88", tone:"landscape" },
  { n:"02", title:"The Rupture", text:"Letting the old story break open so something honest can begin.", image:"https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=88", tone:"sea" },
  { n:"03", title:"The Wilderness", text:"Finding your own direction when the familiar map runs out.", image:"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1400&q=88", tone:"forest" },
  { n:"04", title:"The Shift", text:"A new perspective. A different way of seeing what has always been there.", image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1400&q=88", tone:"sunrise" },
  { n:"05", title:"The Return", text:"Coming back to yourself, with a little more clarity and a lot more room.", image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=88", tone:"forest" }
];
export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-meta"><span>WRITER · SPEAKER · HUMAN BEING</span><span>BASED BETWEEN HERE & THERE</span></div>
      <div className="hero-title-wrap"><p className="eyebrow">For the moments when something has to change.</p><h1>Find your way<br/>back to <em>you.</em></h1></div>
      <div className="hero-bottom"><p>I’m Elliot Wren. I write, speak and work with people standing at the edge of change — helping them make space for a life that feels like their own.</p><a href="#crossroads" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></a></div>
      <div className="hero-image" role="img" aria-label="Quiet mountain landscape at sunrise"><div className="image-caption"><span>THE SPACE BETWEEN</span><span>01 / 05</span></div></div>
      <div className="hero-stamp"><span>LIVE</span><span>WITH</span><span>INTENTION</span><i>✳</i></div>
    </section>
    <section className="intro section-pad" id="crossroads"><Reveal><p className="eyebrow">THE CROSSROADS · A PLACE TO BEGIN</p><h2>At some point,<br/>the old way<br/>stops <em>working.</em></h2></Reveal><Reveal delay={.12}><div className="intro-aside"><p>You can feel it. The quiet nudge that something needs to change. Maybe nothing is obviously wrong — but the life you’re living doesn’t quite feel like yours anymore. This is where the next chapter begins.</p><Link href="/about" className="text-link">A little about me <ArrowUpRight size={16}/></Link></div></Reveal></section>
    <section className="chapter-section section-pad">
      <div className="section-heading"><div><p className="eyebrow">FIVE CHAPTERS · ONE HUMAN JOURNEY</p><h2>Change is not<br/>a straight <em>line.</em></h2></div><p className="heading-note">A field guide for the in-between moments — when the old story has ended and the next one has yet to take shape.</p></div>
      <div className="chapter-grid">{chapters.map((c,i)=><Reveal key={c.n} delay={i*.1}><Link href="/books" className="chapter-card"><div className="chapter-image" style={{backgroundImage:`url(${c.image})`}}><span className="chapter-number">{c.n}</span><span className="chapter-arrow"><ArrowUpRight/></span></div><div className="chapter-copy"><h3>{c.title}</h3><p>{c.text}</p></div></Link></Reveal>)}</div>
      <div className="center-link"><Link href="/books" className="text-link">Explore the book <ArrowRight size={16}/></Link></div>
    </section>
    <section className="quote-band"><div className="quote-mark">“</div><Reveal><blockquote>You don’t have to have the whole map. You just have to be willing to take the next honest step.</blockquote><p>ELLIOT WREN · NOTES FROM THE IN-BETWEEN</p></Reveal></section>
    <section className="portrait-section section-pad"><div className="portrait-image" role="img" aria-label="Portrait in a warm, quiet studio"></div><div className="portrait-copy"><Reveal><p className="eyebrow">THE PERSON BEHIND THE WORDS</p><h2>Hi, I’m<br/><em>Elliot.</em></h2><p>I’m a writer, speaker and curious observer of what makes a life feel like your own. My work lives at the intersection of personal change, honest conversation and the small brave acts that move us forward.</p><Link href="/about" className="text-link">Get to know me <ArrowUpRight size={16}/></Link></Reveal></div></section>
    <section className="work-band section-pad"><Reveal><p className="eyebrow">YOUR NEXT CHAPTER</p><h2>There is no<br/>perfect time to<br/><em>begin again.</em></h2><Link href="/work-with-me" className="pill-link">Find your way forward <ArrowUpRight size={17}/></Link></Reveal></section>
  </>;
}