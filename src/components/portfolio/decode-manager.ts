"use client";

/**
 * Global decode/scramble manager.
 *
 * A single IntersectionObserver + a single rAF loop drive every <D/> text
 * element on the page:
 *
 * - text DECODES  (progress 0 -> 1) when it enters the viewport
 * - text RE-ENCODES (progress -> 0, the reveal plays backwards) when it
 *   leaves the viewport, so scrolling back replays the animation
 * - items marked `gateBoot` stay encoded until the BootIntro handshake
 *   (`dv:boot-done` window event, once per session)
 * - items with `force` follow a boolean prop instead of the viewport
 *   (used by the mobile menu overlay)
 *
 * Rendering model: a horizontal band of noise sweeps across the string.
 * Characters ahead of the band are blank, characters inside the band are
 * random glyphs, characters behind the band are the real text. Progress
 * drives the band position, so running progress backwards un-reveals the
 * text — the exact inverse of the entrance animation.
 */

export interface DecodeSeg {
  text: string;
  className?: string;
}

export type GlyphSet = "display" | "text";

const GLYPHS: Record<GlyphSet, string> = {
  display: "█▓▒░<>/\\#[]*+=·:;01",
  text: "<>/\\#[]*+=~^?:;01",
};

export interface DecodeItem {
  root: HTMLElement;
  spans: HTMLSpanElement[];
  segs: DecodeSeg[];
  /** per segment, per char: reveal-threshold in [0, 1), -1 for spaces */
  positions: number[][];
  charTotal: number;
  band: number;
  duration: number;
  delay: number;
  glyph: GlyphSet;
  gateBoot: boolean;
  armed: boolean;
  inView: boolean;
  force: boolean | null;
  active: boolean;
  progress: number;
  playing: boolean;
  startAt: number;
}

const items = new Set<DecodeItem>();
const elMap = new WeakMap<HTMLElement, DecodeItem>();

let io: IntersectionObserver | null = null;
let rafId = 0;
let lastTime = 0;

/* ------------------------------------------------------------------ */
/* boot handshake — gated items wait for the intro overlay            */
/* ------------------------------------------------------------------ */
let bootDone = false;
if (typeof window !== "undefined") {
  try {
    bootDone = sessionStorage.getItem("dv-boot") === "1";
  } catch {
    bootDone = false;
  }
  if (!bootDone) {
    window.addEventListener(
      "dv:boot-done",
      () => {
        bootDone = true;
        for (const it of items) {
          if (it.gateBoot && !it.armed) {
            it.armed = true;
            sync(it);
          }
        }
      },
      { once: true }
    );
  }
}

/* ------------------------------------------------------------------ */
/* item computation                                                    */
/* ------------------------------------------------------------------ */
function computeItem(it: DecodeItem) {
  let count = 0;
  for (const s of it.segs) {
    for (const ch of s.text) if (ch !== " ") count++;
  }
  it.charTotal = count;
  it.band = Math.min(0.3, Math.max(0.1, 26 / Math.max(1, count)));
  it.duration = Math.min(1500, Math.max(520, 340 + count * 7));
  const k = Math.max(1, count - 1);
  let idx = 0;
  it.positions = it.segs.map((s) =>
    Array.from(s.text, (ch) => {
      if (ch === " ") return -1;
      const pos = idx / k;
      idx++;
      return pos * (1 - it.band);
    })
  );
}

function render(it: DecodeItem) {
  const p = it.progress;
  if (p <= 0) {
    for (let s = 0; s < it.segs.length; s++) {
      it.spans[s].textContent = " ".repeat(it.segs[s].text.length);
    }
    return;
  }
  if (p >= 1) {
    for (let s = 0; s < it.segs.length; s++) {
      it.spans[s].textContent = it.segs[s].text;
    }
    return;
  }
  const glyphs = GLYPHS[it.glyph];
  const band = it.band;
  for (let s = 0; s < it.segs.length; s++) {
    const text = it.segs[s].text;
    const pos = it.positions[s];
    let out = "";
    for (let i = 0; i < text.length; i++) {
      const t = pos[i];
      if (t < 0) {
        out += " ";
      } else if (p >= t + band) {
        out += text[i];
      } else if (p >= t) {
        out += glyphs[(Math.random() * glyphs.length) | 0];
      } else {
        out += " ";
      }
    }
    it.spans[s].textContent = out;
  }
}

/* ------------------------------------------------------------------ */
/* viewport observation (with hysteresis to avoid boundary flicker)    */
/* ------------------------------------------------------------------ */
function ensureIO() {
  if (io) return;
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const it = elMap.get(e.target as HTMLElement);
        if (!it || it.force !== null) continue;
        const r = e.intersectionRatio;
        if (!it.inView && r >= 0.32) {
          it.inView = true;
          sync(it);
        } else if (it.inView && r < 0.18) {
          it.inView = false;
          sync(it);
        }
      }
    },
    { threshold: [0, 0.18, 0.32] }
  );
}

/* ------------------------------------------------------------------ */
/* animation loop                                                      */
/* ------------------------------------------------------------------ */
function sync(it: DecodeItem) {
  const target =
    (it.force !== null ? it.force : it.inView) &&
    (!it.gateBoot || it.armed);
  if (target === it.active) return;
  it.active = target;
  if (target) it.startAt = performance.now() + it.delay;
  if (!it.playing) {
    it.playing = true;
    ensureRaf();
  }
}

function ensureRaf() {
  if (rafId) return;
  lastTime = performance.now();
  rafId = requestAnimationFrame(tick);
}

function tick(now: number) {
  const dt = Math.min(64, now - lastTime);
  lastTime = now;
  for (const it of items) {
    if (!it.playing) continue;
    if (it.active && now < it.startAt) continue; // still waiting on delay
    const dur = it.active ? it.duration : it.duration * 0.72;
    it.progress += ((it.active ? 1 : -1) * dt) / dur;
    if (it.progress <= 0) {
      it.progress = 0;
      it.playing = false;
    } else if (it.progress >= 1) {
      it.progress = 1;
      it.playing = false;
    }
    render(it);
  }
  let anyPlaying = false;
  for (const it of items) {
    if (it.playing) {
      anyPlaying = true;
      break;
    }
  }
  rafId = anyPlaying ? requestAnimationFrame(tick) : 0;
}

/* ------------------------------------------------------------------ */
/* public API — used by the <D/> component                             */
/* ------------------------------------------------------------------ */
function segsKey(segs: DecodeSeg[]) {
  return segs.map((s) => s.text).join(" ");
}

export function createDecodeItem(
  root: HTMLElement,
  spans: HTMLSpanElement[],
  segs: DecodeSeg[],
  opts: {
    delay?: number;
    gateBoot?: boolean;
    force?: boolean | null;
    glyph?: GlyphSet;
  }
): DecodeItem {
  const it: DecodeItem = {
    root,
    spans,
    segs,
    positions: [],
    charTotal: 0,
    band: 0.3,
    duration: 800,
    delay: opts.delay ?? 0,
    glyph: opts.glyph ?? "display",
    gateBoot: opts.gateBoot ?? false,
    armed: !(opts.gateBoot ?? false) || bootDone,
    inView: false,
    force: opts.force ?? null,
    active: false,
    progress: 0,
    playing: false,
    startAt: 0,
  };
  computeItem(it);
  if (!opts.glyph) it.glyph = it.charTotal > 70 ? "text" : "display";
  items.add(it);
  elMap.set(root, it);
  render(it); // start fully encoded

  if (it.force !== null) {
    sync(it); // controlled item: apply initial force state
  } else {
    ensureIO();
    io!.observe(root);
  }
  return it;
}

export function updateDecodeItem(
  it: DecodeItem,
  next: {
    segs?: DecodeSeg[];
    delay?: number;
    force?: boolean | null;
  }
) {
  if (next.delay !== undefined && next.delay !== it.delay) {
    it.delay = next.delay;
  }
  if (next.force !== undefined && next.force !== it.force) {
    if (next.force === null) {
      if (io) io.observe(it.root);
      it.force = null;
      it.inView = false;
    } else {
      if (it.force === null && io) io.unobserve(it.root);
      it.force = next.force;
    }
    sync(it);
  }
  if (next.segs && segsKey(next.segs) !== segsKey(it.segs)) {
    it.segs = next.segs;
    computeItem(it);
    render(it); // keep the current progress state, just swap content
  }
}

export function destroyDecodeItem(it: DecodeItem) {
  items.delete(it);
  elMap.delete(it.root);
  if (io) io.unobserve(it.root);
}
