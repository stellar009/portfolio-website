"use client";

import { useEffect, useRef } from "react";
import { clsx } from "clsx";
import { ParticleField } from "./ParticleField";
import { D } from "./DecodeText";
import { heroReadouts, operative } from "./data";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const activate = () => el.classList.add("hero-go");

    let skipped = false;
    try {
      skipped = sessionStorage.getItem("dv-boot") === "1";
    } catch {
      skipped = false;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (skipped || reduced) {
      activate();
      return;
    }

    window.addEventListener("dv:boot-done", activate, { once: true });
    // safety net: never leave the hero hidden
    const fallback = window.setTimeout(activate, 8000);
    return () => {
      window.removeEventListener("dv:boot-done", activate);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col overflow-hidden"
    >
      {/* backdrop layers */}
      <ParticleField />
      <div aria-hidden className="fx-grid fx-grid-fade absolute inset-0" />
      <div
        aria-hidden
        className="anim-sweep absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-cryo/[0.05] to-transparent"
      />
      {/* vertical edge text */}
      <div
        aria-hidden
        className="absolute right-4 top-1/2 hidden -translate-y-1/2 xl:block"
      >
        <span
          className="font-mono text-[9px] tracking-[0.45em] text-fog-faint"
          style={{ writingMode: "vertical-rl" }}
        >
          <D text="PORTFOLIO // BUILD 2.1 — CRYO TERMINAL ONLINE" />
        </span>
      </div>

      {/* main content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-16 pt-32 md:px-8 md:pt-36">
        {/* kicker */}
        <p
          className="hero-el flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-fog-dim"
          style={{ ["--d" as string]: "60ms" }}
        >
          <span className="text-cryo">
            <D text="// OPERATIVE PROFILE" gate="boot" delay={60} />
          </span>
          <span className="h-px w-8 bg-line-strong" />
          <D text="GAME DEVELOPMENT DIVISION" gate="boot" delay={140} />
        </p>

        {/* name — full width wordmark */}
        <h1 className="mt-6 font-display font-black uppercase leading-[0.9] tracking-tight">
          <span
            className="hero-el type-display block whitespace-nowrap text-[min(9rem,calc((100vw-3.5rem)/6.7))] text-fog"
            style={{ ["--d" as string]: "140ms" }}
          >
            <D text={operative.first} gate="boot" delay={120} />
          </span>
          <span
            className="hero-el type-display text-outline block whitespace-nowrap text-[min(6.6rem,calc((100vw-3.5rem)/10.2))]"
            style={{ ["--d" as string]: "260ms" }}
          >
            <D text={operative.last} gate="boot" delay={260} />
          </span>
        </h1>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.35fr,1fr]">
          <div>
            {/* role chips */}
            <div
              className="hero-el flex flex-wrap items-center gap-3"
              style={{ ["--d" as string]: "380ms" }}
            >
              <span className="border border-cryo/70 bg-cryo/10 px-3 py-1.5 font-mono text-[11px] font-bold tracking-[0.22em] text-cryo">
                <D text={`[ ${operative.role} ]`} gate="boot" delay={380} />
              </span>
              <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-fog-dim">
                <span className="anim-pulse-dot block h-1.5 w-1.5 rounded-full bg-cryo" />
                <D text={operative.status} gate="boot" delay={460} />
              </span>
            </div>

            {/* summary */}
            <p
              className="hero-el mt-6 max-w-xl text-sm leading-relaxed text-fog-dim md:text-[15px]"
              style={{ ["--d" as string]: "480ms" }}
            >
              <D
                text="Specializing in performance optimization, technical art, and rendering pipelines (URP/HDRP). Three shipped Unity titles spanning 3D puzzle, 2D platformer, and WebGL — built on a record of cutting VRAM footprints and stabilizing low-end hardware. Unity Junior Programmer certified."
                gate="boot"
                delay={520}
              />
            </p>
            <div
              className="hero-el mt-9 flex flex-wrap items-center gap-4"
              style={{ ["--d" as string]: "580ms" }}
            >
              <a
                href="#missions"
                data-cursor-label="SCROLL"
                className="group relative bg-cryo px-6 py-3.5 font-mono text-xs font-bold tracking-[0.2em] text-ink transition-colors hover:bg-cryo-bright"
              >
                <span className="absolute -left-[4px] -top-[4px] h-2 w-2 border-l-2 border-t-2 border-cryo transition-all group-hover:-left-[6px] group-hover:-top-[6px]" />
                <span className="absolute -bottom-[4px] -right-[4px] h-2 w-2 border-b-2 border-r-2 border-cryo transition-all group-hover:-bottom-[6px] group-hover:-right-[6px]" />
                ▶ <D text="VIEW MISSION LOG" gate="boot" delay={620} />
              </a>
              <a
                href={operative.resumePdf}
                download="Dheeraj_Vishwakarma_Resume_GameDeveloper.pdf"
                data-cursor-label="SAVE"
                className="border border-line-strong px-6 py-3.5 font-mono text-xs font-bold tracking-[0.2em] text-fog-dim transition-colors hover:border-cryo hover:text-cryo"
              >
                <D text="[ DOWNLOAD RESUME.PDF ]" gate="boot" delay={700} />
              </a>
            </div>
          </div>

          {/* targeting reticle — desktop */}
          <div
            className="hero-el relative mx-auto hidden aspect-square w-full max-w-[330px] lg:block"
            style={{ ["--d" as string]: "420ms" }}
            aria-hidden
          >
            {/* outer dashed ring */}
            <div className="anim-spin-slow absolute inset-0 rounded-full border border-dashed border-line-strong" />
            {/* tick ring */}
            <div className="anim-spin-slower absolute inset-[7%]">
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <circle
                  cx="50"
                  cy="50"
                  r="48.6"
                  fill="none"
                  stroke="#1a2634"
                  strokeWidth="0.5"
                />
                {Array.from({ length: 12 }).map((_, i) => {
                  const a = (i * 30 * Math.PI) / 180;
                  const r2 = (n: number) => Math.round(n * 100) / 100;
                  const x1 = r2(50 + 44.5 * Math.cos(a));
                  const y1 = r2(50 + 44.5 * Math.sin(a));
                  const x2 = r2(50 + 48.6 * Math.cos(a));
                  const y2 = r2(50 + 48.6 * Math.sin(a));
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={i % 3 === 0 ? "#35d5f2" : "#5b6d7c"}
                      strokeWidth="0.8"
                    />
                  );
                })}
              </svg>
            </div>
            {/* inner ring */}
            <div className="absolute inset-[19%] rounded-full border border-line-strong" />
            {/* crosshair lines */}
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-fog/[0.06]" />
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-fog/[0.06]" />
            {/* center monogram */}
            <div className="anim-float absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-cryo/80 bg-ink/80">
              <span className="absolute -left-[4px] -top-[4px] h-2.5 w-2.5 border-l-2 border-t-2 border-cryo" />
              <span className="absolute -right-[4px] -top-[4px] h-2.5 w-2.5 border-r-2 border-t-2 border-cryo" />
              <span className="absolute -bottom-[4px] -left-[4px] h-2.5 w-2.5 border-b-2 border-l-2 border-cryo" />
              <span className="absolute -bottom-[4px] -right-[4px] h-2.5 w-2.5 border-b-2 border-r-2 border-cryo" />
              <span className="type-display font-display text-3xl font-black text-fog">
                DV
              </span>
            </div>
            {/* orbit labels */}
            <span className="absolute -top-2 left-6 border border-line bg-ink px-2 py-1 font-mono text-[9px] tracking-[0.25em] text-fog">
              <span className="anim-blink mr-1 inline-block h-1.5 w-1.5 bg-cryo align-middle" />
              <D text="REC" delay={900} />
            </span>
            <span className="absolute -right-3 top-1/3 border border-line bg-ink px-2 py-1 font-mono text-[9px] tracking-[0.25em] text-fog">
              <D text="URP / HDRP" delay={980} />
            </span>
            <span className="absolute -bottom-2 right-8 border border-cryo/60 bg-ink px-2 py-1 font-mono text-[9px] tracking-[0.25em] text-cryo">
              <D text="VRAM −58%" delay={1060} />
            </span>
            <span className="absolute bottom-1/4 -left-3 border border-line bg-ink px-2 py-1 font-mono text-[9px] tracking-[0.25em] text-fog">
              <D text="3 TITLES" delay={1140} />
            </span>
          </div>
        </div>
      </div>

      {/* bottom readout strip */}
      <div className="relative z-10 border-t border-line bg-ink/70 backdrop-blur-sm">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-2 md:grid-cols-4">
          {heroReadouts.map((r, i) => (
            <div
              key={r.k}
              className={clsx(
                "hero-el flex flex-col gap-1 px-4 py-4 md:px-6",
                i === 0 && "border-r border-b border-line md:border-b-0",
                i === 1 && "border-b border-line md:border-b-0 md:border-r",
                i === 2 && "border-r border-line"
              )}
              style={{ ["--d" as string]: `${640 + i * 90}ms` }}
            >
              <span className="font-mono text-[9px] tracking-[0.28em] text-fog-faint">
                <D text={r.k} gate="boot" delay={640 + i * 90} />
              </span>
              <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-fog">
                <D text={r.v} gate="boot" delay={700 + i * 90} />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* scroll cue */}
      <div
        aria-hidden
        className="hero-el absolute bottom-28 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        style={{ ["--d" as string]: "900ms" }}
      >
        <span className="font-mono text-[9px] tracking-[0.4em] text-fog-faint">
          <D text="SCROLL" gate="boot" delay={1000} />
        </span>
        <span className="anim-float block h-8 w-px bg-gradient-to-b from-cryo to-transparent" />
      </div>
    </section>
  );
}
