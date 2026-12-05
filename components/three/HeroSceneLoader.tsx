"use client";

import dynamic from "next/dynamic";
import { Component, Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { HeroSceneFallback } from "./HeroSceneFallback";

const DynamicHeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <HeroSceneFallback />,
});

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    // The static fallback keeps the portfolio usable when WebGL fails.
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(window.WebGLRenderingContext && canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function HeroSceneLoader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [enteredViewport, setEnteredViewport] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [compact, setCompact] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const reduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setCompact(media.matches);
    const frame = requestAnimationFrame(() => {
      update();
      setWebgl(supportsWebGL());
    });
    media.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) setEnteredViewport(true);
      },
      { rootMargin: "180px 0px", threshold: 0.05 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const fallback = <HeroSceneFallback compact={compact} />;
  const canRenderScene = !compact && webgl && enteredViewport;

  return (
    <div ref={containerRef} className="hero-scene-stage" aria-label="Abstract software systems visualization" role="img">
      {canRenderScene ? (
        <Fragment>
          <div className="scene-underlay">{fallback}</div>
          <SceneErrorBoundary fallback={fallback}>
            <DynamicHeroScene active={isVisible} reducedMotion={reduceMotion} />
          </SceneErrorBoundary>
        </Fragment>
      ) : (
        fallback
      )}
    </div>
  );
}
