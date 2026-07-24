"use client";

import Image from "next/image";
import { useState, type CSSProperties, type PointerEvent } from "react";
import { useReducedMotion } from "motion/react";

export function HeroPhotoMotion() {
  const reduceMotion = useReducedMotion();
  const [light, setLight] = useState({ x: 58, y: 34 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setLight({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div
      className="hero-photo-motion"
      onPointerMove={handlePointerMove}
      style={{
        "--hero-light-x": `${light.x}%`,
        "--hero-light-y": `${light.y}%`,
      } as CSSProperties}
    >
      <Image
        className="hero-portrait-card"
        src="/img/profile .jpg"
        alt="Portrait of Chawket Odeh"
        width={1228}
        height={2400}
        sizes="(max-width: 960px) 100vw, 42vw"
        priority
        unoptimized
      />
      {!reduceMotion ? <span className="hero-photo-light" aria-hidden="true" /> : null}
    </div>
  );
}