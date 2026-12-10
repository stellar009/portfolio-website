"use client";

import { Corners, Section, SectionHeader } from "./hud";
import { Reveal } from "./Reveal";
import { D } from "./DecodeText";
import { operative } from "./data";

export function Contact() {
  return (
    <Section id="comms" className="pb-10 md:pb-14">
      <SectionHeader
        index="// 05"
        code="OPEN CHANNEL"
        title="Establish Contact"
        bracket="ALL LINES MONITORED"
        note="SEEKING ENTRY-LEVEL UNITY ROLES"
      />

      <Reveal>
        <p className="type-display max-w-3xl font-display text-2xl font-black uppercase leading-tight tracking-tight md:text-4xl">
          <D
            segs={[
              { text: "GOT A GAME TO BUILD? ", className: "text-fog" },
              { text: "OPEN A CHANNEL.", className: "text-outline-cryo" },
            ]}
          />
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr,1fr]">
        {/* contact rows */}
        <Reveal className="relative border border-line bg-panel">
          <Corners />
          <div>
            <a
              href={`mailto:${operative.email}`}
              data-cursor-label="MAIL"
              className="group/row flex items-center justify-between gap-4 border-b border-line px-5 py-5 transition-colors hover:bg-panel-2 md:px-7 md:py-6"
            >
              <span className="flex min-w-0 flex-col gap-1">
                <span className="font-mono text-[10px] tracking-[0.3em] text-fog-faint">
                  <D text={`001 // EMAIL — PRIMARY CHANNEL`} />
                </span>
                <span className="truncate font-mono text-sm font-bold tracking-wide text-fog transition-colors group-hover/row:text-cryo md:text-base">
                  <D text={operative.email} delay={80} />
                </span>
              </span>
              <span
                aria-hidden
                className="font-mono text-lg text-fog-faint transition-all group-hover/row:translate-x-1 group-hover/row:text-cryo"
              >
                ↗
              </span>
            </a>

            <a
              href={operative.phoneHref}
              data-cursor-label="CALL"
              className="group/row flex items-center justify-between gap-4 border-b border-line px-5 py-5 transition-colors hover:bg-panel-2 md:px-7 md:py-6"
            >
              <span className="flex min-w-0 flex-col gap-1">
                <span className="font-mono text-[10px] tracking-[0.3em] text-fog-faint">
                  <D text={`002 // PHONE — DIRECT LINE`} />
                </span>
                <span className="font-mono text-sm font-bold tracking-wide text-fog transition-colors group-hover/row:text-cryo md:text-base">
                  <D text={operative.phoneDisplay} delay={80} />
                </span>
              </span>
              <span
                aria-hidden
                className="font-mono text-lg text-fog-faint transition-all group-hover/row:translate-x-1 group-hover/row:text-cryo"
              >
                ↗
              </span>
            </a>

            {operative.links
              .filter((l) => l.id !== "v1")
              .map((link, i) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="OPEN"
                  className={`group/row flex items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-panel-2 md:px-7 md:py-6 ${
                    i < operative.links.length - 2 ? "border-b border-line" : ""
                  }`}
                >
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="font-mono text-[10px] tracking-[0.3em] text-fog-faint">
                      <D text={`00${i + 3} // ${link.label}`} delay={i * 60} />
                    </span>
                    <span className="truncate font-mono text-sm font-bold tracking-wide text-fog transition-colors group-hover/row:text-cryo md:text-base">
                      <D text={link.value} delay={80 + i * 60} />
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="font-mono text-lg text-fog-faint transition-all group-hover/row:translate-x-1 group-hover/row:text-cryo"
                  >
                    ↗
                  </span>
                </a>
              ))}
          </div>
        </Reveal>

        {/* status panel */}
        <Reveal delay={120} className="relative border border-line bg-panel">
          <Corners />
          <div className="hatch-cryo h-2 w-full border-b border-line" aria-hidden />
          <div className="flex h-[calc(100%-8px)] flex-col justify-between p-6 md:p-7">
            <div>
              <span className="font-mono text-[10px] tracking-[0.3em] text-fog-faint">
                <D text="CHANNEL STATUS" />
              </span>
              <div className="mt-4 flex items-center gap-3">
                <span className="anim-pulse-dot block h-2 w-2 rounded-full bg-cryo" />
                <span className="font-mono text-sm font-bold tracking-[0.2em] text-fog">
                  <D text="ALL CHANNELS ONLINE" delay={100} />
                </span>
              </div>
              <p className="mt-5 text-[13px] leading-relaxed text-fog-dim">
                <D
                  text="Currently seeking an entry-level Unity developer role. Mission log, arsenal, and full resume are attached above — direct lines are open for inquiries."
                  delay={180}
                />
              </p>
            </div>

            <div className="mt-8 border-t border-line pt-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-fog-faint">
                <D text="OPERATOR" />
                <span className="text-cryo">
                  <D text={operative.handle} delay={80} />
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-fog-faint">
                <D text="ROLE TARGET" delay={120} />
                <D text="UNITY DEVELOPER — ENTRY LEVEL" delay={160} />
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-fog-faint">
                <D text="SIGNAL" delay={200} />
                <span className="text-cryo">
                  <D text="● STRONG" delay={240} />
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-8">
        <p className="font-mono text-[10px] tracking-[0.24em] text-fog-faint">
          <D
            segs={[
              { text: "*", className: "text-cryo" },
              { text: " FASTEST RESPONSE — EMAIL WITH ROLE DETAILS ATTACHED" },
            ]}
          />
        </p>
      </Reveal>
    </Section>
  );
}
