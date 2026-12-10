import { clsx } from "clsx";
import type { ReactNode } from "react";
import { D } from "./DecodeText";
import { Reveal } from "./Reveal";

/** L-shaped corner brackets pinned to the parent (parent must be relative). */
export function Corners({
  color = "border-cryo",
  offset = true,
}: {
  color?: string;
  offset?: boolean;
}) {
  const base = clsx(
    "pointer-events-none absolute h-2.5 w-2.5 transition-all duration-300",
    color,
    offset &&
      "-left-px -top-px -right-px -bottom-px"
  );
  return (
    <>
      <span aria-hidden className={clsx(base, "left-0 top-0 border-l-2 border-t-2")} />
      <span aria-hidden className={clsx(base, "right-0 top-0 border-r-2 border-t-2")} />
      <span aria-hidden className={clsx(base, "bottom-0 left-0 border-b-2 border-l-2")} />
      <span aria-hidden className={clsx(base, "bottom-0 right-0 border-b-2 border-r-2")} />
    </>
  );
}

/** Tiny CMYK print registration marks — an Endfield signature detail. */
export function RegMarks({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={clsx("inline-flex items-center gap-[3px]", className)}
    >
      {["#3ee6ff", "#ff3bd4", "#fff000", "#8a8b86"].map((c) => (
        <span
          key={c}
          className="block h-[5px] w-[5px]"
          style={{ backgroundColor: c }}
        />
      ))}
    </span>
  );
}

/** Small filled data tag, e.g. 001 / M-01. */
export function Tag({
  children,
  variant = "cryo",
}: {
  children: ReactNode;
  variant?: "cryo" | "fog" | "outline";
}) {
  return (
    <span
      className={clsx(
        "inline-block px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none tracking-widest",
        variant === "cryo" && "bg-cryo text-ink",
        variant === "fog" && "bg-fog text-ink",
        variant === "outline" && "border border-line-strong text-fog-dim"
      )}
    >
      {typeof children === "string" ? <D text={children} /> : children}
    </span>
  );
}

/** Cryo ▶ marker used across bullet rows. */
export function Chevron() {
  return (
    <span aria-hidden className="mt-[3px] shrink-0 font-mono text-[10px] leading-snug text-cryo">
      ▶
    </span>
  );
}

/** Crosshair "+" mark placed at layout intersections. */
export function CrossMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={clsx(
        "pointer-events-none absolute font-mono text-sm leading-none text-fog-faint select-none",
        className
      )}
    >
      +
    </span>
  );
}

/** Segmented divider strip: amber / fog / faint segments + registration marks. */
export function Divider({ marks = true }: { marks?: boolean }) {
  return (
    <div className="relative flex items-center gap-3 py-2" aria-hidden>
      <span className="h-px w-14 bg-cryo" />
      <span className="h-px w-6 bg-fog/40" />
      <span className="h-px flex-1 bg-line" />
      {marks && <RegMarks />}
    </div>
  );
}

/** Bracketed section header in the Endfield style. */
export function SectionHeader({
  index,
  code,
  title,
  bracket,
  note,
}: {
  index: string;
  code: string;
  title: string;
  bracket: string;
  note?: string;
}) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-cryo">
        <D text={index} />
        <span className="h-px w-10 bg-cryo/70" />
        <D text={code} className="text-fog-dim" />
      </div>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 className="type-display font-display text-4xl font-black uppercase leading-none tracking-tight text-fog md:text-6xl">
          <D text={title} />
        </h2>
        <div className="flex items-center gap-3 pb-1">
          <D
            text={`[ ${bracket} ]`}
            className="font-mono text-[11px] tracking-widest text-fog-dim"
          />
          {note && (
            <D
              text={`▶ ${note}`}
              className="font-mono text-[10px] tracking-widest text-cryo"
            />
          )}
        </div>
      </div>
    </Reveal>
  );
}

/** Standard section shell with consistent rhythm. */
export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-label={id}
      className={clsx(
        "relative mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 md:px-8 md:py-28",
        className
      )}
    >
      {children}
    </section>
  );
}
