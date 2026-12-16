import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

const reflections = {
  "between-maps": {
    topic: "ON CHANGE",
    title: "Maybe you’re not lost. Maybe you’re between maps.",
    intro: "There is a difference between having no direction and being invited to find a new one.",
    paragraphs: [
      "There are seasons when the map that once made sense stops matching the ground beneath your feet. The milestones are still there. The familiar routes are still open. But something in you knows that following them by habit is no longer the same as choosing them.",
      "It is tempting to call that feeling being lost. Sometimes it is simply the honest discomfort of outgrowing an old direction before a new one has become clear. You do not need to turn uncertainty into a problem to solve immediately.",
      "Try making the next decision smaller. Notice what gives you energy, what asks for your attention and what you keep returning to when the noise settles. A new map is rarely revealed all at once. More often, it appears one considered step at a time."
    ],
    prompt: "Where might you be holding on to an old map simply because it is familiar?"
  },
  "attention": {
    topic: "ON ATTENTION",
    title: "What you give your attention to becomes your life.",
    intro: "A small reminder to notice where your days are going — and whether that is where you want to go.",
    paragraphs: [
      "A day can disappear into a hundred small things that all feel urgent in the moment. Messages, plans, requests and the steady pull of whatever is loudest. By evening, you may have been busy from the first hour to the last without feeling close to what matters.",
      "Attention is not an unlimited resource, and it is not just something that happens to you. It is also something you can gently direct. That does not mean controlling every minute. It means noticing the patterns that are quietly shaping your days.",
      "Choose one thing to give your full attention today: a conversation, a walk, a piece of work or a few minutes without reaching for another distraction. Small acts of attention can bring you back into your own life."
    ],
    prompt: "What deserves a little more of your attention — and what could receive a little less?"
  },
  "begin-before-ready": {
    topic: "ON BEGINNINGS",
    title: "You’re allowed to begin before you feel ready.",
    intro: "Readiness is sometimes what arrives after the first small step, not before it.",
    paragraphs: [
      "We often imagine that confidence comes first. That one day the doubt will disappear, the timing will feel perfect and the next step will become obvious. Then, finally, we will begin.",
      "But many meaningful beginnings are quieter than that. They start with an imperfect email, an honest conversation, a first page or a decision to try for a little while. The certainty we hoped would arrive beforehand often grows because we have started.",
      "You do not have to make a promise about the whole journey. Give yourself permission to take one small, reversible step. Let it teach you something. You can decide what comes next with more information than you had before."
    ],
    prompt: "What is one small beginning you could make without needing to know the whole ending?"
  }
} as const;

type ReflectionSlug = keyof typeof reflections;

export async function generateStaticParams() {
  return Object.keys(reflections).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const reflection = reflections[slug as ReflectionSlug];
  return { title: reflection ? reflection.title : "From the notebook" };
}

export default async function ReflectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const reflection = reflections[slug as ReflectionSlug];

  if (!reflection) {
    return <section className="reflection-page section-pad"><p className="eyebrow">THE READING ROOM</p><h1>This page is<br/><em>still unwritten.</em></h1><Link className="text-link" href="/books#notebook"><ArrowLeft size={16}/> Back to books</Link></section>;
  }

  return (
    <article className="reflection-page section-pad">
      <Link className="reflection-back" href="/books#notebook"><ArrowLeft size={15}/> BACK TO THE READING ROOM</Link>
      <Reveal><header className="reflection-header">
        <p className="eyebrow">{reflection.topic} · NOTES FROM THE NOTEBOOK</p>
        <h1>{reflection.title}</h1>
        <p className="reflection-intro">{reflection.intro}</p>
      </header></Reveal>
      <div className="reflection-body">
        {reflection.paragraphs.map((paragraph, index) => <Reveal key={paragraph} delay={index * 0.1}><p>{paragraph}</p></Reveal>)}
        <Reveal delay={0.15}><aside className="reflection-prompt"><span>A QUESTION TO CARRY</span><p>{reflection.prompt}</p></aside></Reveal>
      </div>
      <Reveal><div className="reflection-footer"><span>ELLIOT WREN · THE SPACE BETWEEN</span><Link className="text-link" href="/books#notebook">More from the notebook <ArrowUpRight size={16}/></Link></div></Reveal>
    </article>
  );
}
