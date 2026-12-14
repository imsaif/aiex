'use client';

/**
 * The two screens of a "Which screen would you ship?" round, and the way a
 * reader picks one (2026-12-14). Shared by the homepage game and the round at
 * the end of each lesson.
 *
 * From `md` up the screens sit side by side and each whole card is the
 * button. Below `md` (Imran's call: side by side is too small on a phone)
 * they become a slider: one full-width screen at a time, swiped or chosen
 * with the A/B tabs above, and a "Ship this one" button under each. On a
 * phone the card is not a button, so a swipe can never count as a pick.
 *
 * Every verdict row is always rendered, so revealing the answer never moves
 * anything. Plain CSS transitions only: this sits on the homepage (see
 * performance.md on animation libraries).
 */

import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { ShipNote, ShipRoundData } from './types';

const LETTERS = ['A', 'B'] as const;

// Eight dots thrown out from the tick on a right pick.
const BURST = Array.from({ length: 8 }, (_, k) => {
  const a = (k / 8) * Math.PI * 2;
  return { dx: `${Math.round(Math.cos(a) * 22)}px`, dy: `${Math.round(Math.sin(a) * 22)}px` };
});
const BURST_COLOURS = ['bg-status-success', 'bg-status-warning', 'bg-demo-brand', 'bg-status-success'];

/** The tick under a right pick: it pops in and throws a few dots. */
function Burst() {
  return (
    <span data-testid="ship-burst" aria-hidden className="relative flex">
      <span className="ship-pop flex">
        <Mark good />
      </span>
      {BURST.map((d, k) => (
        <span
          key={k}
          className={`ship-burst-dot pointer-events-none absolute left-1/2 top-1/2 -ml-1 -mt-1 h-2 w-2 rounded-pill ${BURST_COLOURS[k % BURST_COLOURS.length]}`}
          style={{ ['--dx' as string]: d.dx, ['--dy' as string]: d.dy }}
        />
      ))}
    </span>
  );
}

function Mark({ good, small = false }: { good: boolean; small?: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex flex-shrink-0 items-center justify-center rounded-pill text-text-primary ${small ? 'h-4 w-4' : 'mt-0.5 h-5 w-5'} ${
        good ? 'bg-status-success/15' : 'bg-status-error/15'
      }`}
    >
      <svg width={small ? 10 : 12} height={small ? 10 : 12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {good ? <path d="M20 6 9 17l-5-5" /> : <path d="M18 6 6 18M6 6l12 12" />}
      </svg>
    </span>
  );
}

function Option({
  letter,
  screen,
  label,
  verdict,
  notes,
  picked,
  revealed,
  isGood,
  onPick,
  notesBelow,
}: {
  letter: string;
  screen: ReactNode;
  label: string;
  verdict: string;
  notes: ShipNote[];
  picked: boolean;
  revealed: boolean;
  isGood: boolean;
  onPick: () => void;
  notesBelow: boolean;
}) {
  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={onPick}
        disabled={revealed}
        aria-pressed={picked}
        aria-label={`Option ${letter}: ${label}`}
        className={`group relative flex h-full flex-col rounded-card border border-border-primary bg-demo-surface text-left transition-[transform,box-shadow] duration-200 ease-out pointer-events-none md:pointer-events-auto motion-reduce:transition-none ${
          revealed
            ? isGood
              ? 'shadow-card ring-2 ring-status-success'
              : 'shadow-card ring-2 ring-status-error'
            : 'md:cursor-pointer md:hover:-translate-y-0.5 md:hover:shadow-card-hover md:hover:ring-2 md:hover:ring-text-primary md:hover:ring-offset-4 focus-visible:ring-2 focus-visible:ring-text-primary focus-visible:ring-offset-4 md:active:translate-y-0 md:active:scale-[0.99] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100'
        }`}
      >
        <span aria-hidden className="relative flex flex-1 flex-col overflow-hidden rounded-card">
          {screen}
          {/* The details that decide it, pinned on once a pick is made. */}
          {!notesBelow && notes.map((n, k) => (
            <span
              key={n.text}
              data-cursor-point={revealed ? '' : undefined}
              className={`absolute flex items-center gap-1.5 whitespace-nowrap rounded-pill border border-border-primary bg-surface-primary py-0.5 pl-1 pr-snug text-sm font-medium text-text-primary shadow-card transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
                revealed ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-1 opacity-0'
              }`}
              style={{ left: n.x, top: n.y, transitionDelay: revealed ? `${150 + k * 200}ms` : '0ms' }}
            >
              <Mark good={isGood} small />
              {n.text}
            </span>
          ))}
        </span>
        {/* The screen's letter, in the window's title bar, top right. */}
        <span className="absolute right-snug top-1.5 flex items-center gap-tight">
          <span className="flex h-6 w-6 items-center justify-center rounded-pill bg-text-primary text-sm font-bold text-background-primary">
            {letter}
          </span>
        </span>
      </button>

      {/* The verdict, outside the app window so it reads as ours, not the
          product's (2026-12-14: in the title bar it looked like app UI).
          The row always takes its height, so the reveal moves nothing. */}
      <p className="mt-tight flex min-h-[1.75rem] flex-wrap items-center gap-x-tight text-sm text-text-secondary">
        {revealed && (
          <>
            {isGood && picked ? <Burst /> : <Mark good={isGood} />}
            <span className="font-semibold text-text-primary">{isGood ? 'Ships' : 'Doesn’t ship'}</span>
            {picked && (
              <>
                <span aria-hidden>·</span>
                <span>Your pick</span>
              </>
            )}
            {/* Lessons: the deciding details on the same line as the verdict
                (2026-12-14: on a second line it looked detached), since their
                screens are too full of text to pin notes on at every width. */}
            {notesBelow && notes.length > 0 && (
              <>
                <span aria-hidden>·</span>
                <span>{notes.map((n) => n.text).join(' · ')}</span>
              </>
            )}
          </>
        )}
      </p>

      {/* Verdict, for screen readers: on screen the pinned notes say it. */}
      {revealed && <p className="sr-only">{verdict}</p>}

      {/* Phones only: the card is not a button there, this is. */}
      <button
        type="button"
        onClick={onPick}
        disabled={revealed}
        aria-label={`Ship option ${letter}`}
        className="mt-snug rounded-pill border border-text-primary px-default py-tight text-sm font-semibold text-text-primary transition-colors duration-150 ease-out enabled:active:bg-text-primary enabled:active:text-background-primary disabled:border-border-primary disabled:text-text-secondary motion-reduce:transition-none md:hidden"
      >
        Ship this one
      </button>
    </div>
  );
}

export function ShipPair({
  round,
  pick,
  onPick,
  notesBelow = false,
}: {
  round: ShipRoundData;
  pick: 0 | 1 | null;
  onPick: (i: 0 | 1) => void;
  /** Show the notes as text under each screen instead of pinned on it. */
  notesBelow?: boolean;
}) {
  const revealed = pick !== null;
  const slider = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  // Which screen the slider shows, for the tabs. On md and up both show.
  const [inView, setInView] = useState<0 | 1>(0);

  useEffect(() => {
    const root = slider.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setInView(slides.current.indexOf(e.target as HTMLDivElement) === 1 ? 1 : 0);
        }
      },
      { root, threshold: 0.6 },
    );
    slides.current.forEach((s) => s && io.observe(s));
    return () => io.disconnect();
  }, [round.id]);

  // A new round starts on screen A.
  useEffect(() => {
    setInView(0);
    if (slider.current) slider.current.scrollLeft = 0;
  }, [round.id]);

  const show = (i: 0 | 1) => {
    setInView(i);
    slides.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
  };

  return (
    <div>
      <div role="group" aria-label="Screens" className="mb-snug flex justify-center gap-tight md:hidden">
        {LETTERS.map((letter, i) => (
          <button
            key={letter}
            type="button"
            aria-current={inView === i ? 'true' : undefined}
            aria-label={revealed ? undefined : `Show screen ${letter}`}
            onClick={() => show(i as 0 | 1)}
            className={`rounded-pill border px-default py-tight text-sm font-semibold transition-colors duration-150 ease-out motion-reduce:transition-none ${
              inView === i
                ? 'border-text-primary bg-text-primary text-background-primary'
                : 'border-border-primary text-text-secondary'
            }`}
          >
            {revealed ? `${letter}: ${i === round.good ? 'ships' : 'doesn’t ship'}` : letter}
          </button>
        ))}
      </div>

      <div
        ref={slider}
        data-testid="ship-slider"
        className="flex snap-x snap-mandatory gap-snug overflow-x-auto scroll-smooth pb-tight motion-reduce:scroll-auto md:grid md:grid-cols-2 md:gap-loose md:overflow-visible md:pb-0 lg:gap-roomy"
      >
        {round.screens.map((screen, i) => (
          <div
            key={`${round.id}-${i}`}
            ref={(el) => {
              slides.current[i] = el;
            }}
            className="w-11/12 flex-none snap-start md:w-auto"
          >
            <Option
              letter={LETTERS[i]}
              screen={screen}
              label={round.labels[i]}
              verdict={round.verdicts[i]}
              notes={round.notes[i]}
              picked={pick === i}
              revealed={revealed}
              isGood={i === round.good}
              onPick={() => onPick(i as 0 | 1)}
              notesBelow={notesBelow}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
