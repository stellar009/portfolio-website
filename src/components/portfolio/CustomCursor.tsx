"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Orbital diamond cursor — cryo theme.
 * - center dot + outlined diamond, lerp-smoothed, with a lagging ghost dot
 * - two counter-rotating orbital arcs (SVG)
 * - corner brackets snap in and the diamond expands over interactive
 *   elements; contracts on press
 * - optional mono label via data-cursor-label on hovered elements
 * - desktop (pointer:fine) only; native cursor restored elsewhere
 */
export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = rootRef.current;
    if (!fine || reduced || !root) return;

    root.style.display = "block";
    document.documentElement.classList.add("has-cursor");

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let x = tx;
    let y = ty;
    let gx = tx;
    let gy = ty;
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let hot = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        root.classList.add("is-on");
      }
    };

    const onLeave = () => {
      visible = false;
      root.classList.remove("is-on");
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const hit = target?.closest("a, button, [data-cursor]") ?? null;
      const nextHot = !!hit;
      if (nextHot !== hot) {
        hot = nextHot;
        root.classList.toggle("is-hot", hot);
      }
      targetScale = hot ? 1.55 : 1;
      const nextLabel = hit?.getAttribute("data-cursor-label") ?? null;
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onDown = () => root.classList.add("is-down");
    const onUp = () => root.classList.remove("is-down");

    const tick = () => {
      x += (tx - x) * 0.24;
      y += (ty - y) * 0.24;
      gx += (tx - gx) * 0.11;
      gy += (ty - gy) * 0.11;
      scale += (targetScale - scale) * 0.16;
      const t = `translate3d(${x}px, ${y}px, 0)`;
      if (reticleRef.current) {
        reticleRef.current.style.transform = `${t} scale(${scale.toFixed(3)})`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${x + 24}px, ${y + 20}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div
      aria-hidden
      ref={rootRef}
      style={{ display: "none" }}
      className="cursor-root pointer-events-none fixed inset-0 z-[9999] opacity-0 transition-opacity duration-200"
    >
      {/* ghost trail */}
      <div
        ref={trailRef}
        className="absolute left-0 top-0 will-change-transform"
      >
        <div className="-ml-[2px] -mt-[2px] h-[4px] w-[4px] bg-cryo/60" />
      </div>

      {/* orbital reticle */}
      <div
        ref={reticleRef}
        className="absolute left-0 top-0 will-change-transform"
      >
        <div className="relative -ml-[19px] -mt-[19px] h-[38px] w-[38px]">
          {/* outer orbital arc */}
          <svg
            className="anim-orbit cur-orbit absolute inset-0 h-full w-full"
            viewBox="0 0 38 38"
          >
            <circle
              cx="19"
              cy="19"
              r="16.5"
              fill="none"
              stroke="var(--color-cryo)"
              strokeWidth="1.1"
              strokeDasharray="50 16 10 28"
              strokeLinecap="round"
            />
          </svg>
          {/* inner counter-rotating arc */}
          <svg
            className="anim-orbit-rev cur-orbit absolute left-[6px] top-[6px] h-[26px] w-[26px]"
            viewBox="0 0 26 26"
          >
            <circle
              cx="13"
              cy="13"
              r="11.5"
              fill="none"
              stroke="var(--color-cryo)"
              strokeWidth="0.9"
              strokeDasharray="7 29"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
          {/* diamond core */}
          <div className="cur-diamond absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-cryo" />
          {/* center dot */}
          <div className="absolute left-1/2 top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 bg-cryo-bright" />
          {/* corner brackets — hover state */}
          <span className="cur-bracket absolute -left-[3px] -top-[3px] h-[6px] w-[6px] border-l border-t border-cryo" />
          <span className="cur-bracket absolute -right-[3px] -top-[3px] h-[6px] w-[6px] border-r border-t border-cryo" />
          <span className="cur-bracket absolute -bottom-[3px] -left-[3px] h-[6px] w-[6px] border-b border-l border-cryo" />
          <span className="cur-bracket absolute -bottom-[3px] -right-[3px] h-[6px] w-[6px] border-b border-r border-cryo" />
        </div>
      </div>

      {/* contextual label */}
      {label && (
        <div
          ref={labelRef}
          className="absolute left-0 top-0 will-change-transform"
        >
          <span className="border border-cryo/50 bg-ink/90 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.2em] text-cryo">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
