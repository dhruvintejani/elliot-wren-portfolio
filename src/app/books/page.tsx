import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Bookmark, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "Books & notes" };

const notes = [
  { number: "01", topic: "ON CHANGE", title: "Maybe you’re not lost. Maybe you’re between maps.", copy: "There is a difference between having no direction and being invited to find a new one.", note: "A different way to see the in-between." },
  { number: "02", topic: "ON ATTENTION", title: "What you give your attention to becomes your life.", copy: "A small reminder to notice where your days are going — and whether that is where you want to go.", note: "A practice in noticing." },
  { number: "03", topic: "ON BEGINNINGS", title: "You’re allowed to begin before you feel ready.", copy: "Readiness is sometimes what arrives after the first small step, not before it.", note: "Permission to take the first step." }
];

export default function Books() {
  return <>
    <section className="page-hero books-page-hero section-pad">
      <p className="eyebrow">Words for the in-between</p>
      <h1>Stories to<br/><em>sit with.</em></h1>
      <div className="books-hero-bottom">
        <p className="page-lede">A collection of thoughts, questions and gentle invitations for the moments when life asks something new of us.</p>
        <span className="scroll-cue"><span>01 — 03</span><span>THE READING ROOM</span></span>
      </div>
    </section>

    <section className="featured-book section-pad">
      <Reveal>
        <div className="book-art">
          <div className="book-art-caption"><span>FIELD NOTES / VOL. 01</span><span>AN INVITATION TO BEGIN AGAIN</span></div>
          <div className="book-cover">
            <span>ELLIOT WREN</span>
            <div className="book-cover-title">THE<br/><em>SPACE</em><br/>BETWEEN</div>
            <span>NOTES ON BEGINNING AGAIN</span>
            <div className="book-sun">✳</div>
          </div>
          <span className="book-art-index">A BOOK IN THE MAKING <span>↗</span></span>
        </div>
      </Reveal>
      <Reveal delay={.12}>
        <div className="book-details">
          <p className="eyebrow">The first book · A work in progress</p>
          <h2>The Space<br/><em>Between</em></h2>
          <p className="book-subtitle">Notes on beginning again</p>
          <p>For anyone standing at the edge of a change they can feel but cannot yet name. A thoughtful companion for the uncertain middle — where the old story has loosened its grip and the new one has not quite arrived.</p>
          <div className="book-meta"><span><BookOpen size={16}/> REFLECTIONS & ESSAYS</span><span>COMING SOON</span></div>
          <a href="mailto:hello@elliotwren.com?subject=The%20Space%20Between" className="pill-link">Be the first to know <ArrowUpRight size={17}/></a>
        </div>
      </Reveal>
    </section>

    <section id="notebook" className="notes-section section-pad">
      <Reveal><div className="notes-heading">
        <div><p className="eyebrow">From the notebook</p><h2>Small thoughts.<br/><em>Long echoes.</em></h2></div>
        <p className="notes-intro">A few things worth carrying with you. Take what you need; leave the rest for another day.</p>
      </div></Reveal>
      <div className="notes-grid">
        {notes.map((note, index) => <Reveal key={note.number} delay={index * 0.12}>
          <Link href={`/books/${note.number === "01" ? "between-maps" : note.number === "02" ? "attention" : "begin-before-ready"}`} className="note-card-link" aria-label={`Read: ${note.title}`}><article className="note-card">
            <div className="note-card-top"><span>{note.number} / {note.topic}</span><Bookmark size={16}/></div>
            <h3>{note.title}</h3>
            <p>{note.copy}</p>
            <div className="note-card-bottom"><span>{note.note}</span><span className="note-arrow"><ArrowUpRight size={17}/></span></div>
          </article></Link>
        </Reveal>)}
      </div>
      <Reveal><div className="notes-signoff"><Sparkles size={16}/><span>More pages are being written.</span></div></Reveal>
    </section>
  </>;
}