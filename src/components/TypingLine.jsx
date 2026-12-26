"use client";

import { useEffect, useState } from "react";

export default function TypingLine({ phrases }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const onChange = () => setReducedMotion(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || !phrases?.length) return;

    const phrase = phrases[index % phrases.length];
    const doneTyping = !deleting && text === phrase;
    const doneDeleting = deleting && text === "";
    const delay = doneTyping ? 1600 : deleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (doneTyping) {
        setDeleting(true);
        return;
      }
      if (doneDeleting) {
        setDeleting(false);
        setIndex((current) => (current + 1) % phrases.length);
        return;
      }
      setText(phrase.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, phrases, reducedMotion]);

  const shown = reducedMotion ? phrases?.[0] ?? "" : text;

  return (
    <p className="mt-3 min-h-[1.75rem] text-lg text-accent" aria-live="polite">
      {shown}
      {!reducedMotion && (
        <span className="ml-0.5 inline-block h-[1.05em] w-px translate-y-[0.15em] bg-accent align-baseline animate-pulse" />
      )}
    </p>
  );
}
