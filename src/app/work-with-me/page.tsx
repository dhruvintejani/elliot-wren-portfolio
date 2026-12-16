import type { Metadata } from "next";
import { ArrowUpRight, Check, Compass, MessageCircle, Mic2, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "Work with me" };

const offers = [
  { n: "01", icon: Compass, name: "The Clarity Session", time: "A focused conversation", desc: "For when you have a lot on your mind and need a little space to hear what matters. We’ll slow things down, untangle the threads and find a useful next step.", items: ["A thoughtful one-to-one conversation", "Space to explore what’s changing", "A clear next step to carry forward"], ideal: "When you need perspective, not another opinion." },
  { n: "02", icon: Sparkles, name: "The Next Chapter", time: "A deeper guided journey", desc: "For a season of change that deserves more than a quick answer. A series of conversations to help you move with intention, courage and a little more trust.", items: ["Ongoing private sessions", "Reflection prompts between meetings", "A pace shaped around your life"], ideal: "When you’re ready to make a meaningful shift." },
  { n: "03", icon: Mic2, name: "Speaking & gatherings", time: "For teams, rooms & communities", desc: "Honest, human conversations about change, purpose and the stories we tell ourselves. Designed to open up a room, not simply fill a stage.", items: ["Keynotes and intimate talks", "Workshops and facilitated sessions", "A conversation shaped for your audience"], ideal: "When a room could use a fresh perspective." }
];

const steps = [
  { n: "01", title: "Say hello", copy: "Share a little about what brings you here. It doesn’t need to be perfectly formed." },
  { n: "02", title: "Find the thread", copy: "We’ll have an honest first conversation and see what kind of support would be useful." },
  { n: "03", title: "Take the next step", copy: "If it feels right, we’ll agree on a way forward that makes sense for you." }
];

export default function Work() {
  return <>
    <section className="page-hero work-page-hero section-pad">
      <p className="eyebrow">A little help along the way</p>
      <h1>You don’t have<br/>to do the <em>middle</em><br/>on your own.</h1>
      <div className="work-hero-bottom">
        <p className="page-lede">Sometimes a thoughtful conversation is enough to change the shape of what comes next. Here are a few ways we could begin.</p>
        <span className="scroll-cue"><span>01 — 03</span><span>WAYS TO WORK TOGETHER</span></span>
      </div>
    </section>

    <section className="work-intro-band section-pad">
      <Reveal><p className="eyebrow">A space to think out loud</p><h2>Not a formula.<br/><em>A starting point.</em></h2></Reveal>
      <Reveal delay={.12}><p>There’s no one-size-fits-all way through a turning point. The work begins by paying attention to what’s happening for you — then finding a way to move that feels honest, grounded and possible.</p><a href="#ways-to-work" className="text-link">Explore the ways to begin <ArrowUpRight size={16}/></a></Reveal>
    </section>

    <section className="offer-list section-pad" id="ways-to-work">
      <Reveal><div className="offers-heading"><p className="eyebrow">Ways we can work together</p><span>THOUGHTFUL SUPPORT, AT YOUR PACE</span></div></Reveal>
      {offers.map((o, index) => { const Icon = o.icon; return <Reveal key={o.n} delay={index * 0.12}><article className="offer-card offer-card-premium">
        <div className="offer-number">{o.n}</div>
        <div className="offer-main"><div className="offer-icon"><Icon size={19}/></div><p className="eyebrow">{o.time}</p><h2>{o.name}</h2><p>{o.desc}</p><span className="offer-ideal">{o.ideal}</span></div>
        <div className="offer-points">{o.items.map(item => <span key={item}><Check size={15}/>{item}</span>)}<a href={`mailto:hello@elliotwren.com?subject=${encodeURIComponent("Let's talk — " + o.name)}`} className="text-link">Enquire about this <ArrowUpRight size={16}/></a></div>
      </article></Reveal>; })}
    </section>

    <section className="work-process section-pad">
      <Reveal><div className="work-process-heading"><p className="eyebrow">A simple way to begin</p><h2>One step.<br/><em>Then the next.</em></h2><p>There’s no need to have all the answers before we talk.</p></div></Reveal>
      <div className="work-steps">{steps.map((step, index) => <Reveal key={step.n} delay={index * 0.14}><article className="work-step"><span>{step.n}</span><h3>{step.title}</h3><p>{step.copy}</p></article></Reveal>)}</div>
    </section>

    <section className="process-section work-final section-pad">
      <Reveal><MessageCircle size={22} strokeWidth={1.3}/><p className="eyebrow">No pressure. No perfect pitch.</p><h2>Start with a<br/><em>conversation.</em></h2><p className="process-copy">Tell me a little about where you are and what’s on your mind. We’ll take it from there, one honest conversation at a time.</p><a href="mailto:hello@elliotwren.com?subject=Let%E2%80%99s%20start%20a%20conversation" className="pill-link">Write me a note <ArrowUpRight size={17}/></a></Reveal>
    </section>
  </>;
}