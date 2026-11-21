"use client";

import { useEffect, useRef } from "react";
import { bootLines, operative } from "./data";

const CRYO = "#35d5f2";
const LINE_OFF = "#1a2634";

/**
 * Endfield-style boot overlay. Shows once per session,
 * skipped for reduced-motion users. Fully imperative —
 * coordinates with the Hero via the `dv:boot-done` event.
 */
export function BootIntro() {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let skipped = false;
    try {
      skipped = sessionStorage.getItem("dv-boot") === "1";
    } catch {
      skipped = false;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (skipped || reduced) {
      root.style.display = "none";
      window.dispatchEvent(new Event("dv:boot-done"));
      return;
    }

    document.body.style.overflow = "hidden";
    const lineEls = Array.from(
      logRef.current?.querySelectorAll<HTMLElement>("[data-line]") ?? []
    );
    const dotEls = Array.from(
      dotsRef.current?.querySelectorAll<HTMLSpanElement>("[data-dot]") ?? []
    );

    let timer = 0;
    let value = 0;

    const finish = () => {
      try {
        sessionStorage.setItem("dv-boot", "1");
      } catch {
        /* private mode — boot will just replay next visit */
      }
      window.dispatchEvent(new Event("dv:boot-done"));
      root.style.transform = "translateY(-100%)";
      window.setTimeout(() => {
        document.body.style.overflow = "";
        root.style.display = "none";
      }, 660);
    };

    const render = (v: number) => {
      const pct = Math.min(100, Math.floor(v));
      if (pctRef.current) {
        pctRef.current.textContent = `${String(pct).padStart(3, "0")}%`;
      }
      if (barRef.current) {
        barRef.current.style.width = `${pct}%`;
      }
      const visible = Math.ceil((pct / 100) * bootLines.length);
      lineEls.forEach((el, i) => {
        const on = i < visible;
        el.style.display = on ? "block" : "none";
        el.style.color = on && i === visible - 1 ? CRYO : "";
      });
      dotEls.forEach((el, i) => {
        el.style.backgroundColor =
          i < Math.round((pct / 100) * dotEls.length) ? CRYO : LINE_OFF;
      });
    };

    const tick = () => {
      value += Math.random() * 7 + 2.4;
      if (value >= 100) {
        render(100);
        timer = window.setTimeout(finish, 340);
        return;
      }
      render(value);
      timer = window.setTimeout(tick, 55 + Math.random() * 70);
    };

    timer = window.setTimeout(tick, 260);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-ink transition-transform duration-[600ms] ease-[cubic-bezier(0.7,0,0.3,1)]"
    >
      {/* corner marks */}
      <span className="absolute left-5 top-5 font-mono text-sm text-fog-faint">+</span>
      <span className="absolute right-5 top-5 font-mono text-sm text-fog-faint">+</span>
      <span className="absolute bottom-5 left-5 font-mono text-sm text-fog-faint">+</span>
      <span className="absolute bottom-5 right-5 font-mono text-sm text-fog-faint">+</span>

      <div className="w-[min(480px,86vw)]">
        {/* logo mark */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center border border-cryo">
            <span className="absolute -left-[3px] -top-[3px] h-2 w-2 border-l-2 border-t-2 border-cryo" />
            <span className="absolute -right-[3px] -top-[3px] h-2 w-2 border-r-2 border-t-2 border-cryo" />
            <span className="absolute -bottom-[3px] -left-[3px] h-2 w-2 border-b-2 border-l-2 border-cryo" />
            <span className="absolute -bottom-[3px] -right-[3px] h-2 w-2 border-b-2 border-r-2 border-cryo" />
            <span className="font-mono text-sm font-bold tracking-tighter text-cryo">
              DV
            </span>
          </div>
          <div>
            <div className="type-wide font-display text-sm font-bold uppercase tracking-widest text-fog">
              {`${operative.handle} // PORTFOLIO TERMINAL`}
            </div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-fog-faint">
              OPERATIVE PROFILE SYSTEM — v2.0.26
            </div>
          </div>
        </div>

        {/* progress */}
        <div className="mt-10">
          <div className="flex items-end justify-between font-mono text-[10px] tracking-[0.25em] text-fog-dim">
            <span>LOADING</span>
            <span className="text-cryo" ref={pctRef}>
              000%
            </span>
          </div>
          <div className="mt-2 h-[5px] w-full border border-line-strong bg-panel">
            <div
              ref={barRef}
              className="h-full bg-cryo"
              style={{ width: "0%" }}
            />
          </div>
          <div ref={dotsRef} className="mt-2 flex justify-between">
            {Array.from({ length: 24 }).map((_, i) => (
              <span
                key={i}
                data-dot
                className="h-[3px] w-[3px]"
                style={{ backgroundColor: LINE_OFF }}
              />
            ))}
          </div>
        </div>

        {/* boot log */}
        <div
          ref={logRef}
          className="mt-8 min-h-[76px] font-mono text-[11px] leading-relaxed text-fog-dim"
        >
          {bootLines.map((line) => (
            <div key={line} data-line style={{ display: "none" }}>
              {line}
            </div>
          ))}
          <span className="anim-blink inline-block h-3 w-[7px] translate-y-[2px] bg-cryo" />
        </div>
      </div>
    </div>
  );
}
