"use client";

import { useEffect, useRef } from "react";
import { DotField } from "@/components/effects/DotField";

export function BackgroundEffects() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);
  const cursorDotRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const hasPointerRef = useRef(false);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const supportsFinePointer = window.matchMedia("(any-hover: hover) and (any-pointer: fine)").matches;
    if (!supportsFinePointer) return;

    const setPosition = (node: HTMLDivElement | null, x: number, y: number) => {
      if (!node) return;
      node.style.left = `${x}px`;
      node.style.top = `${y}px`;
    };

    const settleCursor = () => {
      const current = currentRef.current;
      const target = targetRef.current;
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;

      setPosition(spotlightRef.current, current.x, current.y);
      setPosition(cursorRingRef.current, current.x, current.y);

      const isSettled = Math.abs(target.x - current.x) < 0.2 && Math.abs(target.y - current.y) < 0.2;
      if (isSettled) {
        current.x = target.x;
        current.y = target.y;
        setPosition(spotlightRef.current, target.x, target.y);
        setPosition(cursorRingRef.current, target.x, target.y);
        frameRef.current = null;
        return;
      }

      frameRef.current = window.requestAnimationFrame(settleCursor);
    };

    const scheduleSettle = () => {
      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(settleCursor);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const position = { x: event.clientX, y: event.clientY };
      targetRef.current = position;

      if (!hasPointerRef.current) {
        currentRef.current = position;
        hasPointerRef.current = true;
        setPosition(spotlightRef.current, position.x, position.y);
        setPosition(cursorRingRef.current, position.x, position.y);
      }

      const dot = cursorDotRef.current;
      if (dot) {
        setPosition(dot, position.x, position.y);
        dot.classList.add("cursor-visible");
      }

      const ring = cursorRingRef.current;
      if (ring) {
        ring.classList.add("cursor-visible");
        const isInteractive =
          event.target instanceof Element &&
          Boolean(event.target.closest("a, button, input, textarea, select, [role=button]"));
        ring.classList.toggle("cursor-ring--active", isInteractive);
      }

      scheduleSettle();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <>
      <div className="background-effects" aria-hidden="true">
        <div ref={spotlightRef} className="spotlight" />
        <DotField className="dot-field--background" />
        <div className="background-noise" />
      </div>
      <div ref={cursorRingRef} className="cursor-ring" aria-hidden="true" />
      <div ref={cursorDotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
