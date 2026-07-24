"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const firstLine = "Junior Full-Stack";
const secondLine = "Software Engineer";
const title = `${firstLine} ${secondLine}`;

export function TypingHeroTitle() {
  const reduceMotion = useReducedMotion();
  const [characterCount, setCharacterCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;

    const complete = characterCount === title.length;
    const delay = complete && !deleting ? 1800 : deleting ? 38 : 68;
    const timeout = window.setTimeout(() => {
      if (!deleting && characterCount < title.length) {
        setCharacterCount((count) => count + 1);
      } else if (!deleting) {
        setDeleting(true);
      } else if (characterCount > 0) {
        setCharacterCount((count) => count - 1);
      } else {
        setDeleting(false);
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [characterCount, deleting, reduceMotion]);

  const visibleCount = reduceMotion ? title.length : characterCount;
  const visibleFirstLine = firstLine.slice(0, visibleCount);
  const secondLineCount = Math.max(0, visibleCount - firstLine.length - 1);
  const visibleSecondLine = secondLine.slice(0, secondLineCount);
  const cursorOnSecondLine = visibleCount > firstLine.length;

  return (
    <h1 id="hero-title" aria-label={title}>
      <span className="hero-title-line hero-title-line--primary">
        {visibleFirstLine}
        {!cursorOnSecondLine ? <i className="hero-title-cursor" aria-hidden="true" /> : null}
      </span>
      <span className="hero-title-line">
        {visibleSecondLine}
        {cursorOnSecondLine ? <i className="hero-title-cursor" aria-hidden="true" /> : null}
      </span>
    </h1>
  );
}