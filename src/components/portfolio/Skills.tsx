"use client";

import { Corners, Section, SectionHeader, Tag } from "./hud";
import { Reveal } from "./Reveal";
import { D } from "./DecodeText";
import { skillGroups } from "./data";

export function Skills() {
  return (
    <Section id="arsenal">
      <SectionHeader
        index="// 03"
        code="LOADOUT"
        title="Technical Arsenal"
        bracket="CAPABILITY MANIFEST"
        note="5 CATEGORIES"
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map((g, i) => (
          <Reveal
            key={g.id}
            delay={i * 70}
            className={`relative border border-line bg-panel transition-colors hover:border-line-strong ${
              i < 3 ? "lg:col-span-2" : "lg:col-span-3"
            }`}
          >
            <Corners />
            <div className="flex items-center justify-between border-b border-line p-4 md:p-5">
              <span className="type-wide font-display text-sm font-bold uppercase tracking-[0.14em] text-fog">
                <D text={g.title} delay={i * 60} />
              </span>
              <Tag>{g.id}</Tag>
            </div>
            <ul>
              {g.items.map((item, j) => (
                <li
                  key={item}
                  className={`group/row flex items-center gap-3 px-4 py-3 transition-colors hover:bg-panel-2 md:px-5 ${
                    j < g.items.length - 1 ? "border-b border-line/60" : ""
                  }`}
                >
                  <span
                    aria-hidden
                    className="font-mono text-[10px] text-fog-faint transition-colors group-hover/row:text-cryo"
                  >
                    +
                  </span>
                  <span className="text-[13px] text-fog-dim transition-colors group-hover/row:text-fog">
                    <D text={item} delay={i * 60 + 80 + j * 40} />
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal delay={140} className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border border-line bg-panel px-5 py-4">
          <span className="font-mono text-[10px] tracking-[0.24em] text-fog-faint">
            <D text="*ARSENAL MAINTAINED VIA DAILY PRODUCTION USE — SEE MISSION LOG FOR FIELD RECORDS" />
          </span>
          <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-cryo">
            <span className="anim-pulse-dot block h-1.5 w-1.5 rounded-full bg-cryo" />
            <D text="LOADOUT ACTIVE" delay={140} />
          </span>
        </div>
      </Reveal>
    </Section>
  );
}
