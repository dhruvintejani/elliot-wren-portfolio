import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
export const metadata: Metadata = { title: "The story" };

const principles = [
  { n:"01", t:"Stay curious", d:"Keep asking better questions. Curiosity makes room for possibilities certainty can miss." },
  { n:"02", t:"Choose the honest thing", d:"The useful answer is not always the comfortable one. Start by telling yourself the truth." },
  { n:"03", t:"Make space", d:"A meaningful life needs room: for rest, for wonder, for people, and for the unexpected." }
];

export default function About(){return <>
  <section className="page-hero section-pad about-page-hero">
    <p className="eyebrow">A PERSON, NOT A PERSONAL BRAND</p>
    <h1>A life in<br/><em>progress.</em></h1>
    <div className="about-hero-bottom"><p className="page-lede">I’m Elliot. A writer, listener and curious observer of what makes a life feel like your own. This is a little about the person behind the words.</p><a href="#story" className="scroll-cue">A LITTLE MORE <ArrowDown size={15}/></a></div>
    <div className="page-hero-image about-hero-image"><span className="image-caption"><span>NOTES FROM THE IN-BETWEEN</span><span>ELLIOT WREN</span></span></div>
  </section>

  <section className="story-section section-pad" id="story">
    <Reveal><p className="eyebrow">THE STORY SO FAR</p><h2>I used to think the answers were somewhere <em>out there.</em></h2></Reveal>
    <div className="story-columns"><Reveal><p>In books, in plans, in the next milestone. I followed the familiar markers of a life well lived — and for a while, they fit. Until they didn’t.</p></Reveal><Reveal delay={.12}><p>What changed wasn’t one dramatic moment. It was a collection of quieter ones: a question I couldn’t shake, a conversation that stayed with me, the realisation that being busy and being alive are not always the same thing.</p><p>That became the beginning of a different kind of work. Less about having the right answers. More about making enough space to ask better questions.</p></Reveal></div>
  </section>

  <section className="about-quote"><Reveal><span>“</span><blockquote>Maybe the point isn’t to become someone else. Maybe it’s to come back to the parts of yourself you left behind.</blockquote><p>A THOUGHT I KEEP RETURNING TO</p></Reveal></section>

  <section className="values-section section-pad">
    <div className="section-heading"><div><p className="eyebrow">A FEW THINGS I COME BACK TO</p><h2>Small things.<br/><em>Deep roots.</em></h2></div><p className="heading-note">Not rules. Just reminders I try to live by, especially when I forget.</p></div>
    <div className="values-list">{principles.map(v=><Reveal key={v.n}><div className="value-row"><span>{v.n}</span><h3>{v.t}</h3><p>{v.d}</p><ArrowUpRight/></div></Reveal>)}</div>
  </section>

  <section className="about-end section-pad"><div className="about-end-image"></div><Reveal><p className="eyebrow">STILL BECOMING</p><h2>There’s no final<br/><em>version.</em></h2><p>And I think that’s a rather beautiful thing.</p><a href="mailto:hello@elliotwren.com" className="text-link">Say hello <ArrowUpRight size={16}/></a></Reveal></section>
  <section className="about-next section-pad"><Reveal><p className="eyebrow">IF SOMETHING HERE RESONATES</p><h2>Let’s start with<br/><em>a conversation.</em></h2><a href="/work-with-me" className="pill-link">Ways to work together <MoveUpRight size={17}/></a></Reveal></section>
</>}