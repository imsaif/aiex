/**
 * Homepage hero (2026-12-08, option B from the hero review canvas): a large
 * two-line headline on white, with four small AI pattern moments sketched in
 * the corners. Each sketch draws itself one stroke at a time while a named
 * collaborator cursor travels across it, as on a shared design canvas; the
 * words inside appear once the outline is done, then the pattern's name.
 *
 * The headline and button are never animated: the H1 is the LCP element (see
 * performance.md on entrance animations). Sketches are decoration, aria-hidden,
 * and shown only at 1280px and wider where the side room holds them. Motion is
 * CSS only (.hero-sketch in globals.css) and stops under reduced motion, where
 * the finished sketches simply show.
 */

import type { CSSProperties, ReactNode } from "react";
import { PATTERN_COUNT } from "@/data/pattern-count";
import { CursorTag } from "./CursorTag";

type Stroke = { el: ReactNode; t: number };

type Sketch = {
  pattern: string;
  person: string;
  /** Where the sketch sits in the hero, and its tilt. */
  box: CSSProperties;
  tilt: number;
  /** Start of this sketch's drawing, in seconds after load. */
  start: number;
  w: number;
  h: number;
  strokes: Stroke[];
  words: ReactNode;
  /** Cursor: where it ends (relative to the sketch) and where it starts and turns. */
  pen: { x: number; y: number; from: [number, number]; via: [number, number] };
  /** Spots the cursor goes back to check once the sketch is drawn: a word, a
   * button, a link. Sketch coordinates of the arrow's tip. */
  checks: [number, number][];
};

const outline = (w: number, h: number) =>
  `M4 6c${w * 0.33} -3 ${w * 0.66} -3 ${w - 8} 0 3 ${h * 0.3} 3 ${h * 0.6} 0 ${h - 12}-${w * 0.33} 3-${w * 0.66} 3-${w - 8} 0-3-${h * 0.3}-3-${h * 0.6} 0-${h - 12}z`;

const SKETCHES: Sketch[] = [
  {
    pattern: "Explainable AI",
    person: "Claude",
    box: { left: "3%", top: "4%" },
    tilt: -3.5,
    start: 0.3,
    w: 222,
    h: 90,
    strokes: [
      { el: <path d={outline(222, 56)} />, t: 0.9 },
      {
        el: (
          <path d="M20 74c0-8 4-12 14-12h112c10 0 14 4 14 12s-4 12-14 12H34c-10 0-14-4-14-12z" />
        ),
        t: 0.55,
      },
      {
        el: <circle data-fill cx="38" cy="74" r="8" fill="currentColor" />,
        t: 0.4,
      },
    ],
    words: (
      <>
        <span className="absolute left-4 top-[17px] font-medium">
          7+ hours a night, for adults.
        </span>
        <span className="absolute left-[34px] top-[66px] w-[9px] text-center text-[11px] leading-4 text-background-primary">
          1
        </span>
        <span className="absolute left-[54px] top-[65px] text-sm font-medium text-text-secondary">
          cdc.gov ↗
        </span>
      </>
    ),
    pen: { x: 200, y: 70, from: [4, 8], via: [218, 8] },
    checks: [[40, 76], [84, 80], [196, 30]],
  },
  {
    pattern: "Confidence Visualization",
    person: "Cursor",
    box: { right: "3%", top: "10%" },
    tilt: 2.5,
    start: 0.7,
    w: 236,
    h: 74,
    strokes: [
      { el: <path d={outline(236, 74)} />, t: 0.75 },
      {
        el: (
          <path
            d="M20 50h196"
            className="text-border-primary"
            strokeWidth="6"
          />
        ),
        t: 0.5,
      },
      { el: <path d="M20 50h168" strokeWidth="6" />, t: 0.65 },
    ],
    words: (
      <>
        <span className="absolute left-5 top-[13px]">87% sure</span>
        <span className="absolute right-[18px] top-[15px] text-sm font-medium text-text-secondary">
          Check the date
        </span>
      </>
    ),
    pen: { x: -58, y: 40, from: [4, 6], via: [232, 60] },
    checks: [[60, 28], [186, 52], [200, 28]],
  },
  {
    pattern: "Mixed-Initiative Control",
    person: "Copilot",
    box: { left: "6%", bottom: "30%" },
    tilt: 2,
    start: 1.1,
    w: 196,
    h: 48,
    strokes: [
      {
        el: (
          <path d="M4 24c0-12 6-18 20-18h148c14 0 20 6 20 18s-6 18-20 18H24C10 42 4 36 4 24z" />
        ),
        t: 0.8,
      },
      {
        el: (
          <rect
            data-fill
            x="22"
            y="17"
            width="14"
            height="14"
            rx="2"
            fill="currentColor"
          />
        ),
        t: 0.4,
      },
      {
        el: (
          <path
            d="M170 12c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z"
            strokeWidth="2"
          />
        ),
        t: 0.55,
      },
    ],
    words: <span className="absolute left-12 top-[12px]">Stop generating</span>,
    pen: { x: 188, y: -26, from: [4, 24], via: [96, 48] },
    checks: [[30, 26], [118, 30], [172, 22]],
  },
  {
    pattern: "Intent Preview",
    person: "Codex",
    box: { right: "5%", bottom: "26%" },
    tilt: -2.5,
    start: 1.5,
    w: 230,
    h: 104,
    strokes: [
      { el: <path d={outline(230, 104)} />, t: 0.9 },
      {
        el: (
          <rect
            data-fill
            x="18"
            y="56"
            width="92"
            height="30"
            rx="15"
            fill="currentColor"
          />
        ),
        t: 0.5,
      },
      { el: <rect x="120" y="56" width="92" height="30" rx="15" />, t: 0.6 },
    ],
    words: (
      <>
        <span className="absolute left-[18px] top-[17px]">
          Archive 214 emails?
        </span>
        <span className="absolute left-[18px] top-[62px] w-[92px] text-center text-sm text-background-primary">
          Archive
        </span>
        <span className="absolute left-[120px] top-[62px] w-[92px] text-center text-sm">
          See the list
        </span>
      </>
    ),
    pen: { x: 236, y: 24, from: [4, 6], via: [226, 100] },
    checks: [[64, 74], [166, 74], [96, 28]],
  },
];

function HeroSketches() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden min-[1280px]:block"
    >
      {SKETCHES.map((s) => {
        let at = s.start;
        const strokes = s.strokes.map((st, i) => {
          const style = {
            "--s": `${at.toFixed(2)}s`,
            "--t": `${st.t}s`,
          } as CSSProperties;
          at += st.t * 0.85;
          return (
            <g key={i} style={style}>
              {st.el}
            </g>
          );
        });
        const done = `${(at + 0.15).toFixed(2)}s`;
        return (
          // The wrapper is upright; only the sketch inside it tilts, so the
          // cursor stays upright and matches the cursors that follow the
          // reader down the page (CanvasCursors).
          <div
            key={s.pattern}
            className="absolute"
            style={{ ...s.box, width: s.w, height: s.h + 28 }}
          >
            <div
              className="hero-sketch absolute inset-0 flex flex-col items-start gap-tight text-text-tertiary"
              style={{ transform: `rotate(${s.tilt}deg)` }}
            >
              <div className="relative" style={{ width: s.w, height: s.h }}>
                <svg
                  width={s.w}
                  height={s.h}
                  viewBox={`0 0 ${s.w} ${s.h}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute inset-0 overflow-visible"
                >
                  {strokes}
                </svg>
                <div
                  className="hero-sketch-text absolute inset-0 text-sm font-medium text-text-secondary"
                  style={{ "--te": done } as CSSProperties}
                >
                  {s.words}
                </div>
              </div>
              <span
                className="hero-sketch-text whitespace-nowrap text-sm text-text-tertiary"
                style={{ "--te": done } as CSSProperties}
              >
                {s.pattern}
              </span>
            </div>

            <span
              className="hero-pen absolute flex items-start"
              data-person={s.person}
              // Spots to check, as offsets from where the cursor rests
              // (read by CanvasCursors).
              data-checks={s.checks
                .map(([x, y]) => `${x - s.pen.x},${y - s.pen.y}`)
                .join(";")}
              style={
                {
                  left: s.pen.x,
                  top: s.pen.y,
                  "--d": `${s.start}s`,
                  "--fx": `${s.pen.from[0] - s.pen.x}px`,
                  "--fy": `${s.pen.from[1] - s.pen.y}px`,
                  "--mx": `${s.pen.via[0] - s.pen.x}px`,
                  "--my": `${s.pen.via[1] - s.pen.y}px`,
                } as CSSProperties
              }
            >
              <span className="cursor-hop flex items-start">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  className="text-text-secondary"
                >
                  <path
                    d="M4 3l16 7-7 2-2 7z"
                    fill="currentColor"
                    stroke="var(--background-primary)"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
                <CursorTag name={s.person} />
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function HomeHero({
  toolMark,
  cta,
  logos,
}: {
  toolMark: ReactNode;
  cta: ReactNode;
  logos: ReactNode;
}) {
  return (
    <div className="relative" data-cursor-hero>
      <HeroSketches />
      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 pb-roomy pt-default text-center sm:px-6 md:pt-12 xl:pb-24 xl:pt-12 short:pb-roomy short:pt-loose">
        <p className="mb-loose inline-flex items-center gap-snug text-base font-medium text-text-secondary before:h-px before:w-8 before:bg-border-primary before:content-[''] after:h-px after:w-8 after:bg-border-primary after:content-['']">
          Stop shipping slop
        </p>
        <h1
          className="text-5xl font-black leading-[0.98] tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl xl:text-[5.25rem] short:text-7xl"
          style={{ color: "var(--text-hero)" }}
        >
          {/* The face leaves a wide gap between I and U at this weight; close it. */}
          AI<span style={{ marginLeft: "-0.06em" }}>UX</span> skills <br className="hidden sm:block" />
          for your AI tool
        </h1>
        <p className="mt-loose max-w-2xl text-lg text-text-secondary text-balance md:mt-roomy md:text-xl xl:mt-10 short:mt-loose">
          {PATTERN_COUNT} AI design patterns that help {toolMark} build features
          people trust.
        </p>
        <div className="mt-roomy flex w-full max-w-xl flex-col items-center xl:mt-12 short:mt-roomy">
          {cta}
        </div>
        {/* A reason to scroll, on every screen size: on a short laptop window
            the hero can fill the view with nothing below it showing. */}
        <a
          href="#which-would-you-ship"
          className="group mt-default inline-flex items-center gap-tight rounded-pill px-snug py-tight text-base text-text-secondary transition-colors duration-150 ease-out hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary motion-reduce:transition-none"
        >
          Or try a 30-second round first
          <span aria-hidden="true" className="transition-transform duration-150 ease-out group-hover:translate-y-0.5 motion-reduce:transition-none">↓</span>
        </a>
      </div>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {logos}
      </div>
    </div>
  );
}
