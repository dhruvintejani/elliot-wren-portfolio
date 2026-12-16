"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight, Bookmark } from "lucide-react";

type Props = {
  href: string;
  number: string;
  topic: string;
  title: string;
  copy: string;
  note: string;
};

export function NotebookCardLink({ href, number, topic, title, copy, note }: Props) {
  const router = useRouter();

  function navigate(event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    router.push(href);
  }

  return (
    <a href={href} onClick={navigate} className="note-card-link" aria-label={`Read: ${title}`}>
      <article className="note-card">
        <div className="note-card-top"><span>{number} / {topic}</span><Bookmark size={16}/></div>
        <h3>{title}</h3>
        <p>{copy}</p>
        <div className="note-card-bottom"><span>{note}</span><span className="note-arrow"><ArrowUpRight size={17}/></span></div>
      </article>
    </a>
  );
}
