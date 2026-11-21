"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { clsx } from "clsx";
import { Corners, CrossMark, Section, SectionHeader, Tag } from "./hud";
import { Reveal } from "./Reveal";
import { D } from "./DecodeText";
import { projects, type Project } from "./data";

function ProjectPanel({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={index * 90}>
      <article
        className="group relative border border-line bg-panel transition-colors duration-300 hover:border-line-strong"
        aria-label={`${project.name} — project file`}
      >
        <Corners />
        <CrossMark className="-right-[7px] -top-[7px] bg-ink text-cryo" />

        {/* header */}
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line p-5 md:p-7">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Tag>{project.fileId}</Tag>
              <Tag variant={project.status === "SHIPPED" ? "fog" : "outline"}>
                {project.status}
              </Tag>
              <span className="font-mono text-[10px] tracking-[0.2em] text-fog-faint">
                <D text={project.role} delay={120} />
              </span>
            </div>
            <h3 className="type-display mt-3 font-display text-3xl font-black uppercase leading-none tracking-tight text-fog transition-colors group-hover:text-cryo md:text-5xl">
              <D text={project.name} delay={160} />
            </h3>
            <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-fog-dim">
              <D text={project.subtitle} delay={220} />
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5 text-right">
            <span className="border border-line bg-ink px-2.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-fog">
              <D text={project.date} delay={260} />
            </span>
            <span className="font-mono text-[9px] tracking-[0.16em] text-fog-faint">
              <D text={project.event} delay={320} />
            </span>
          </div>
        </header>

        {/* summary */}
        <p className="border-b border-line p-5 text-sm leading-relaxed text-fog-dim md:p-7 md:text-[15px]">
          <D text={project.summary} delay={200} />
        </p>

        {/* stat HUD */}
        <div className="grid grid-cols-2 border-b border-line lg:grid-cols-4">
          {project.stats.map((s, i) => (
            <div
              key={s.label}
              className={clsx(
                "flex flex-col gap-1.5 p-4 md:p-5",
                i === 0 && "border-r border-b border-line lg:border-b-0",
                i === 1 && "border-b border-line lg:border-b-0 lg:border-r",
                i === 2 && "border-r border-line",
                i === 3 && "lg:border-r-0"
              )}
            >
              <span className="font-mono text-xl font-bold tracking-tight text-cryo md:text-2xl">
                <D text={s.value} delay={i * 60} />
              </span>
              <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-fog">
                <D text={s.label} delay={60 + i * 60} />
              </span>
              <span className="font-mono text-[9px] tracking-[0.08em] text-fog-dim">
                <D text={s.note} delay={120 + i * 60} />
              </span>
            </div>
          ))}
        </div>

        {/* debrief toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          data-cursor-label={open ? "CLOSE" : "OPEN"}
          className="flex w-full items-center justify-between px-5 py-3.5 font-mono text-[11px] font-bold tracking-[0.22em] text-fog-dim transition-colors hover:bg-panel-2 hover:text-cryo md:px-7"
        >
          <span>
            <D
              text={`[ ${open ? "CLOSE" : "OPEN"} FULL DEBRIEF ]`}
              delay={80}
            />
          </span>
          <span className="flex items-center gap-3">
            <span className="text-[9px] tracking-[0.2em] text-fog-faint">
              <D
                text={`${open ? "—" : "+"} ${project.debrief.length} ENTRIES`}
                delay={120}
              />
            </span>
            <ChevronDown
              size={15}
              className={clsx(
                "transition-transform duration-300",
                open && "rotate-180"
              )}
            />
          </span>
        </button>

        {/* debrief body — grid-rows accordion */}
        <div
          className={clsx(
            "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          )}
        >
          <div className="overflow-hidden" style={{ visibility: open ? "visible" : "hidden" }}>
            <div className="grid gap-8 border-t border-line bg-panel-2/60 p-5 md:grid-cols-[1.5fr,1fr] md:p-7">
              {/* bullets */}
              <ul className="space-y-4">
                {project.debrief.map((d, j) => (
                  <li key={d.slice(0, 24)} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-[3px] shrink-0 font-mono text-[10px] text-cryo"
                    >
                      ▶
                    </span>
                    <p className="text-[13px] leading-relaxed text-fog-dim md:text-sm">
                      <D text={d} delay={j * 120} />
                    </p>
                  </li>
                ))}
              </ul>

              {/* tech + links */}
              <div>
                <span className="font-mono text-[10px] tracking-[0.3em] text-fog-faint">
                  <D text="TECH STACK" delay={100} />
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t, j) => (
                    <span
                      key={t}
                      className="border border-cryo/40 bg-cryo/[0.07] px-2 py-1 font-mono text-[10px] tracking-[0.1em] text-cryo/90"
                    >
                      <D text={t} delay={160 + j * 50} />
                    </span>
                  ))}
                </div>

                <span className="mt-6 block font-mono text-[10px] tracking-[0.3em] text-fog-faint">
                  <D text="LINKS" delay={260} />
                </span>
                <div className="mt-3 flex flex-col gap-2">
                  <a
                    href={project.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="ITCH"
                    className="group/link flex items-center justify-between border border-line-strong px-3.5 py-2.5 font-mono text-[11px] font-bold tracking-[0.16em] text-fog transition-colors hover:border-cryo hover:bg-cryo hover:text-ink"
                  >
                    <span>
                      <D text={`▶ ${project.playLabel}`} delay={300} />
                    </span>
                    <span aria-hidden>↗</span>
                  </a>
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="CODE"
                    className="group/link flex items-center justify-between border border-line-strong px-3.5 py-2.5 font-mono text-[11px] font-bold tracking-[0.16em] text-fog-dim transition-colors hover:border-cryo hover:text-cryo"
                  >
                    <span>
                      <D text="◆ SOURCE ON GITHUB" delay={360} />
                    </span>
                    <span aria-hidden>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section id="missions">
      <SectionHeader
        index="// 02"
        code="MISSION LOG"
        title="Project Archive"
        bracket="3 OPERATIONS ON RECORD"
        note="SORTED A → Z"
      />

      <div className="relative space-y-10">
        <CrossMark className="left-1/2 -top-5 hidden -translate-x-1/2 bg-ink md:block" />
        {projects.map((p, i) => (
          <ProjectPanel key={p.fileId} project={p} index={i} />
        ))}
      </div>

      <Reveal className="mt-8 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.24em] text-fog-faint">
          <D text="END OF ARCHIVE — 03 FILES INDEXED" />
        </span>
        <span className="font-mono text-[10px] tracking-[0.24em] text-fog-faint">
          <D text="▶ NEXT DEPLOYMENT: TBA" delay={120} />
        </span>
      </Reveal>
    </Section>
  );
}
