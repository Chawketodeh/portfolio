"use client";

import { memo, useEffect, useRef, type CSSProperties } from "react";

const TWO_PI = Math.PI * 2;
const FRAME_INTERVAL = 1000 / 30;

type Dot = {
  anchorX: number;
  anchorY: number;
  x: number;
  y: number;
};

type DotFieldProps = {
  dotRadius?: number;
  dotSpacing?: number;
  cursorRadius?: number;
  bulgeStrength?: number;
  glowRadius?: number;
  sparkle?: boolean;
  waveAmplitude?: number;
  gradientFrom?: string;
  gradientTo?: string;
  glowColor?: string;
  className?: string;
  style?: CSSProperties;
};

type PointerState = {
  x: number;
  y: number;
  lastX: number;
  lastY: number;
  lastTime: number;
  speed: number;
  hasMoved: boolean;
};

function supportsDotField() {
  return (
    window.matchMedia("(any-hover: hover) and (any-pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export const DotField = memo(function DotField({
  dotRadius = 3.2,
  dotSpacing = 23,
  cursorRadius = 220,
  bulgeStrength = 36,
  glowRadius = 180,
  sparkle = false,
  waveAmplitude = 0,
  gradientFrom = "rgba(43, 109, 150, 0.92)",
  gradientTo = "rgba(103, 232, 249, 0.62)",
  glowColor = "#0b3149",
  className = "",
  style,
}: DotFieldProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef<SVGCircleElement | null>(null);
  const dotsRef = useRef<Dot[]>([]);
  const pointerRef = useRef<PointerState>({
    x: -9999,
    y: -9999,
    lastX: -9999,
    lastY: -9999,
    lastTime: 0,
    speed: 0,
    hasMoved: false,
  });

  useEffect(() => {
    if (!supportsDotField()) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const glow = glowRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!container || !canvas || !context) return;

    let frame: number | null = null;
    let lastFrameTime = 0;
    let activeUntil = 0;
    let frameCount = 0;
    let glowOpacity = 0;
    let engagement = 0;
    let resizeTimer: number | undefined;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = { width: 0, height: 0 };

    const buildDots = () => {
      const step = dotRadius + dotSpacing;
      const columns = Math.floor(size.width / step);
      const rows = Math.floor(size.height / step);
      const paddingX = (size.width % step) / 2;
      const paddingY = (size.height % step) / 2;

      dotsRef.current = Array.from({ length: rows * columns }, (_, index) => {
        const column = index % columns;
        const row = Math.floor(index / columns);
        const anchorX = paddingX + column * step + step / 2;
        const anchorY = paddingY + row * step + step / 2;
        return { anchorX, anchorY, x: anchorX, y: anchorY };
      });
    };

    const paint = () => {
      context.clearRect(0, 0, size.width, size.height);
      const gradient = context.createLinearGradient(0, 0, size.width, size.height);
      gradient.addColorStop(0, gradientFrom);
      gradient.addColorStop(1, gradientTo);
      context.fillStyle = gradient;

      const pointer = pointerRef.current;
      const cursorRadiusSquared = cursorRadius * cursorRadius;
      const radius = dotRadius / 2;
      const time = frameCount * 0.02;
      context.beginPath();

      for (let index = 0; index < dotsRef.current.length; index += 1) {
        const dot = dotsRef.current[index];
        const deltaX = pointer.x - dot.anchorX;
        const deltaY = pointer.y - dot.anchorY;
        const distanceSquared = deltaX * deltaX + deltaY * deltaY;

        if (distanceSquared < cursorRadiusSquared && engagement > 0.01) {
          const distance = Math.sqrt(distanceSquared);
          const strength = (1 - distance / cursorRadius) ** 2 * bulgeStrength * engagement;
          const angle = Math.atan2(deltaY, deltaX);
          dot.x += (dot.anchorX - Math.cos(angle) * strength - dot.x) * 0.15;
          dot.y += (dot.anchorY - Math.sin(angle) * strength - dot.y) * 0.15;
        } else {
          dot.x += (dot.anchorX - dot.x) * 0.1;
          dot.y += (dot.anchorY - dot.y) * 0.1;
        }

        let drawX = dot.x;
        let drawY = dot.y;
        if (waveAmplitude > 0) {
          drawY += Math.sin(dot.anchorX * 0.03 + time) * waveAmplitude;
          drawX += Math.cos(dot.anchorY * 0.03 + time * 0.7) * waveAmplitude * 0.5;
        }

        const sparkleSize = sparkle && ((index * 2654435761) ^ (frameCount >> 3)) % 100 < 3 ? 1.8 : 1;
        context.moveTo(drawX + radius * sparkleSize, drawY);
        context.arc(drawX, drawY, radius * sparkleSize, 0, TWO_PI);
      }

      context.fill();
    };

    const updateVisualState = () => {
      const pointer = pointerRef.current;
      pointer.speed *= 0.86;
      if (pointer.speed < 0.02) pointer.speed = 0;

      const targetEngagement = Math.min(pointer.speed / 5, 1);
      engagement += (targetEngagement - engagement) * 0.1;
      if (engagement < 0.001) engagement = 0;
      glowOpacity += (engagement - glowOpacity) * 0.12;

      if (glow) {
        glow.setAttribute("cx", String(pointer.x));
        glow.setAttribute("cy", String(pointer.y));
        glow.style.opacity = String(glowOpacity);
      }
    };

    const render = (time: number) => {
      if (document.hidden) {
        frame = null;
        return;
      }

      if (time - lastFrameTime < FRAME_INTERVAL) {
        frame = window.requestAnimationFrame(render);
        return;
      }

      lastFrameTime = time;
      frameCount += 1;
      updateVisualState();
      paint();

      if (time < activeUntil || engagement > 0.01) {
        frame = window.requestAnimationFrame(render);
      } else {
        frame = null;
      }
    };

    const requestRender = () => {
      if (frame === null && !document.hidden) {
        frame = window.requestAnimationFrame(render);
      }
    };

    const resize = () => {
      const bounds = container.getBoundingClientRect();
      size.width = bounds.width;
      size.height = bounds.height;
      canvas.width = Math.floor(bounds.width * dpr);
      canvas.height = Math.floor(bounds.height * dpr);
      canvas.style.width = `${bounds.width}px`;
      canvas.style.height = `${bounds.height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDots();
      paint();
    };

    const scheduleResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 100);
    };

    const handlePointerMove = (event: MouseEvent) => {
      const bounds = container.getBoundingClientRect();
      const pointer = pointerRef.current;
      const now = performance.now();
      const nextX = event.clientX - bounds.left;
      const nextY = event.clientY - bounds.top;

      if (pointer.hasMoved) {
        const elapsed = Math.max(now - pointer.lastTime, 16);
        const distance = Math.hypot(nextX - pointer.lastX, nextY - pointer.lastY);
        pointer.speed = Math.min(18, distance / (elapsed / 16));
      } else {
        pointer.hasMoved = true;
      }

      pointer.x = nextX;
      pointer.y = nextY;
      pointer.lastX = nextX;
      pointer.lastY = nextY;
      pointer.lastTime = now;
      activeUntil = now + 850;
      requestRender();
    };

    const handleVisibilityChange = () => {
      if (document.hidden && frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
    };

    resize();
    const observer = new ResizeObserver(scheduleResize);
    observer.observe(container);
    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [bulgeStrength, cursorRadius, dotRadius, dotSpacing, glowRadius, gradientFrom, gradientTo, sparkle, waveAmplitude]);

  return (
    <div ref={containerRef} className={`dot-field ${className}`} style={style} aria-hidden="true">
      <canvas ref={canvasRef} className="dot-field__canvas" />
      <svg className="dot-field__glow" aria-hidden="true">
        <defs>
          <radialGradient id="portfolio-dot-field-glow">
            <stop offset="0%" stopColor={glowColor} stopOpacity="0.8" />
            <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle ref={glowRef} cx="-9999" cy="-9999" r={glowRadius} fill="url(#portfolio-dot-field-glow)" />
      </svg>
    </div>
  );
});