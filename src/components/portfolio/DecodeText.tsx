"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import {
  createDecodeItem,
  destroyDecodeItem,
  updateDecodeItem,
  type DecodeItem,
  type DecodeSeg,
  type GlyphSet,
} from "./decode-manager";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Universal decode/scramble text. Every string on the site loads the way
 * the headers do: a band of noise sweeps across and locks into the real
 * characters. When the element leaves the viewport the same animation
 * plays backwards (the text re-encodes), and it decodes again on return.
 *
 * - `gate="boot"`   — stay encoded until the boot intro finishes
 * - `force`         — control decode state directly instead of the viewport
 * - `segs`          — multiple styled segments animated as one stream
 * - `glyph`         — "display" (blocky, headings) | "text" (narrow, body)
 */
export function D({
  text,
  segs,
  className,
  delay = 0,
  gate,
  force,
  glyph,
}: {
  text?: string;
  segs?: DecodeSeg[];
  className?: string;
  delay?: number;
  gate?: "boot";
  force?: boolean;
  glyph?: GlyphSet;
}) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const itemRef = useRef<DecodeItem | null>(null);
  const segments: DecodeSeg[] =
    segs ?? (text !== undefined ? [{ text }] : []);
  const segKey = segments.map((s) => s.text).join(" ");

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return; // keep the SSR text as-is
    }
    const spans = Array.from(
      root.querySelectorAll<HTMLSpanElement>("[data-seg]")
    );
    if (spans.length === 0) return;
    itemRef.current = createDecodeItem(root, spans, segments, {
      delay,
      gateBoot: gate === "boot",
      force: typeof force === "boolean" ? force : null,
      glyph,
    });
    return () => {
      if (itemRef.current) destroyDecodeItem(itemRef.current);
      itemRef.current = null;
    };
  }, []);

  useIsoLayoutEffect(() => {
    if (!itemRef.current) return;
    updateDecodeItem(itemRef.current, {
      segs: segments,
      delay,
      force: typeof force === "boolean" ? force : null,
    });
  }, [segKey, delay, force]);

  const full = segments.map((s) => s.text).join("");
  return (
    <span ref={rootRef} className={className} aria-label={full}>
      {segments.map((s, i) => (
        <span key={i} data-seg aria-hidden="true" className={s.className}>
          {s.text}
        </span>
      ))}
    </span>
  );
}
