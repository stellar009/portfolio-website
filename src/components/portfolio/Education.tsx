"use client";

import { Award, GraduationCap } from "lucide-react";
import { Corners, Section, SectionHeader, Tag } from "./hud";
import { Reveal } from "./Reveal";
import { D } from "./DecodeText";
import { certification, education } from "./data";

export function Education() {
  return (
    <Section id="training">
      <SectionHeader
        index="// 04"
        code="TRAINING RECORD"
        title="Education & Credentials"
        bracket="ACADEMIC FILE"
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* education */}
        <Reveal className="relative border border-line bg-panel">
          <Corners />
          <div className="hatch-dark h-2 w-full border-b border-line" aria-hidden />
          <div className="p-6 md:p-8">
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center border border-line-strong text-fog-dim">
                <GraduationCap size={20} strokeWidth={1.5} />
              </span>
              <div className="flex flex-col items-end gap-1.5">
                <Tag variant="outline">T-01</Tag>
                <span className="font-mono text-[10px] tracking-[0.2em] text-fog-faint">
                  <D text={education.period} delay={120} />
                </span>
              </div>
            </div>

            <h3 className="type-display mt-6 font-display text-2xl font-black uppercase leading-tight tracking-tight text-fog md:text-3xl">
              <D text={education.degree} delay={160} />
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-fog-dim">
              <D
                text={`${education.school} — ${education.place}`}
                delay={220}
              />
            </p>

            <div className="mt-7 flex items-end justify-between border-t border-line pt-5">
              <div>
                <span className="font-mono text-[10px] tracking-[0.3em] text-fog-faint">
                  <D text="FINAL SCORE" delay={260} />
                </span>
                <div className="mt-1 font-mono text-3xl font-bold tracking-tight text-cryo">
                  <D text={education.score} delay={320} />
                </div>
              </div>
              <span className="font-mono text-[9px] tracking-[0.24em] text-fog-faint">
                <D text="CGPA SCALE / 10" delay={380} />
              </span>
            </div>
          </div>
        </Reveal>

        {/* certification */}
        <Reveal delay={120} className="relative border border-line bg-panel">
          <Corners />
          <div className="hatch-cryo h-2 w-full border-b border-line" aria-hidden />
          <div className="p-6 md:p-8">
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center border border-cryo/50 text-cryo">
                <Award size={20} strokeWidth={1.5} />
              </span>
              <div className="flex flex-col items-end gap-1.5">
                <Tag>CERT-01</Tag>
                <span className="font-mono text-[10px] tracking-[0.2em] text-fog-faint">
                  <D text={`ISSUED ${certification.issued}`} delay={120} />
                </span>
              </div>
            </div>

            <h3 className="type-display mt-6 font-display text-2xl font-black uppercase leading-tight tracking-tight text-fog md:text-3xl">
              <D text={certification.title} delay={160} />
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-fog-dim">
              <D text={certification.issuer} delay={220} />
            </p>

            <div className="mt-7 border-t border-line pt-5">
              <a
                href={certification.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="VERIFY"
                className="group/verify inline-flex items-center justify-between gap-6 border border-line-strong px-4 py-3 font-mono text-[11px] font-bold tracking-[0.18em] text-fog-dim transition-colors hover:border-cryo hover:text-cryo"
              >
                <span>
                  <D text="▶ VERIFY CREDENTIAL — CREDLY" delay={260} />
                </span>
                <span aria-hidden className="transition-transform group-hover/verify:translate-x-1">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
