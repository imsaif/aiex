'use client';

/**
 * "Which screen would you ship?" (2026-12-08). The reader is shown two screens
 * from a made-up AI product that differ in one visible detail, and picks one.
 * Both verdicts and the pattern behind the better screen then appear, with a
 * link to that pattern.
 *
 * Hovering a screen outlines it. Once a pick is made each screen is ringed
 * (it ships, or it does not), short notes pin onto the details that decide
 * it, and the homepage cursors fly in to point at them: ShipRound fires
 * `cursors:point` after a pick and `cursors:release` when the round moves on,
 * and CanvasCursors listens for the notes marked `data-cursor-point`.
 *
 * The score screen suggests where to start: the patterns behind the rounds
 * missed or skipped, first one as the main button, or the courses when
 * every round was right (the Courses page, so people pick their own tool).
 *
 * Rounds live in ./ship-rounds.tsx. Every verdict row is always rendered and
 * hidden with opacity, so the cards keep their height when the answer
 * appears. Plain CSS transitions only: this sits on the homepage (see
 * performance.md on animation libraries).
 */

import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { SHIP_ROUNDS, type ShipNote, type ShipRoundData } from './ship-rounds';
import { trackAuditEvent } from '@/lib/audit/analytics';

const FADE_MS = 160;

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
}) {
  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={onPick}
        disabled={revealed}
        aria-pressed={picked}
        aria-label={`Option ${letter}: ${label}`}
        className={`group relative flex h-full flex-col rounded-card border border-border-primary bg-demo-surface text-left transition-[transform,box-shadow] duration-200 ease-out motion-reduce:transition-none ${
          revealed
            ? isGood
              ? 'shadow-card ring-2 ring-status-success'
              : 'shadow-card ring-2 ring-status-error'
            : 'cursor-pointer hover:-translate-y-0.5 hover:shadow-card-hover hover:ring-2 hover:ring-text-primary hover:ring-offset-4 focus-visible:ring-2 focus-visible:ring-text-primary focus-visible:ring-offset-4 active:translate-y-0 active:scale-[0.99] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100'
        }`}
      >
        <span aria-hidden className="relative flex flex-1 flex-col overflow-hidden rounded-card">
          {screen}
          {/* The details that decide it, pinned on once a pick is made. */}
          {notes.map((n, k) => (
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
        {/* Sits in the window's title bar, top right. */}
        <span className="absolute right-snug top-1.5 flex items-center gap-tight">
          {revealed && (
            <span
              className={`rounded-pill px-snug py-0.5 text-sm font-medium text-text-primary ${
                isGood ? 'bg-status-success/20' : 'bg-status-error/20'
              }`}
            >
              {isGood ? 'Ships' : 'Doesn’t ship'}
              {picked ? ' · your pick' : ''}
            </span>
          )}
          <span className="flex h-6 w-6 items-center justify-center rounded-pill bg-text-primary text-sm font-bold text-background-primary">
            {letter}
          </span>
        </span>
      </button>

      {/* Verdict, for screen readers: on screen the pinned notes say it. */}
      {revealed && <p className="sr-only">{verdict}</p>}
    </div>
  );
}

export function ShipRound({ rounds = SHIP_ROUNDS }: { rounds?: ShipRoundData[] }) {
  const [index, setIndex] = useState(0);
  // Each round's pick, kept so a player can step back and recheck an answer
  // (2026-12-09). Rounds answered badly or skipped are what the score screen
  // suggests learning first.
  const [answers, setAnswers] = useState<Record<string, 0 | 1>>({});
  // Picks per round on this page view, so "right first time" can count only
  // the first one (Change answer allows more).
  const attempts = useRef<Record<string, number>>({});
  // The furthest round reached: the progress dots up to here are clickable.
  const [furthest, setFurthest] = useState(0);
  const [finished, setFinished] = useState(false);
  const [fading, setFading] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  // Hold the game at its round height on the score screen, so the page
  // below does not jump up when it appears.
  const body = useRef<HTMLDivElement>(null);
  const [holdHeight, setHoldHeight] = useState<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const round = rounds[index];
  const pick: 0 | 1 | null = round ? (answers[round.id] ?? null) : null;
  const revealed = pick !== null;

  // The option buttons disable once a pick is made, which would drop keyboard
  // focus to the page. Hand it to the next step instead.
  useEffect(() => {
    if (pick !== null) nextRef.current?.focus({ preventScroll: true });
  }, [pick]);


  // Call the homepage cursors over to the notes once a pick is made, and let
  // them go when the round moves on (CanvasCursors listens).
  useEffect(() => {
    window.dispatchEvent(new Event(revealed ? 'cursors:point' : 'cursors:release'));
  }, [revealed, index]);
  useEffect(() => () => void window.dispatchEvent(new Event('cursors:release')), []);
  const isLast = index === rounds.length - 1;

  // Fade out, swap the content, fade back in.
  const transition = (apply: () => void) => {
    setFading(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      apply();
      setFading(false);
    }, FADE_MS);
  };

  const choose = (i: 0 | 1) => {
    if (revealed) return;
    setAnswers((a) => ({ ...a, [round.id]: i }));
    const attempt = (attempts.current[round.id] ?? 0) + 1;
    attempts.current[round.id] = attempt;
    trackAuditEvent('ship_round_picked', { surface: 'home', round: round.id, correct: i === round.good, attempt });
  };

  const goTo = (i: number) => {
    if (i === index || i < 0 || i > furthest) return;
    transition(() => setIndex(i));
  };

  const changeAnswer = () =>
    setAnswers((a) => {
      const rest = { ...a };
      delete rest[round.id];
      return rest;
    });

  const next = () => {
    if (!revealed) trackAuditEvent('ship_round_skipped', { surface: 'home', round: round.id });
    if (isLast) setHoldHeight(body.current?.offsetHeight);
    transition(() => {
      if (isLast) setFinished(true);
      else {
        setIndex(index + 1);
        setFurthest((f) => Math.max(f, index + 1));
      }
    });
  };

  const restart = () =>
    transition(() => {
      setIndex(0);
      setAnswers({});
      setFurthest(0);
      setFinished(false);
      setHoldHeight(undefined);
    });

  const missed = rounds.filter((r) => answers[r.id] !== r.good);
  const score = rounds.length - missed.length;

  const result = !revealed ? '' : pick === round.good ? 'Good call.' : 'That one has a problem.';

  return (
    <div data-cursor-stop className="rounded-modal border border-border-primary bg-surface-primary p-loose shadow-card sm:p-roomy lg:px-roomy lg:py-12">
      <h2 className="type-h2 mb-tight text-center text-balance" style={{ color: 'var(--text-hero)' }}>
        Which screen would you ship?
      </h2>

      <div
        ref={body}
        className={`flex flex-col transition-opacity ease-out motion-reduce:transition-none ${fading ? 'opacity-0' : 'opacity-100'}`}
        style={{ transitionDuration: `${FADE_MS}ms`, minHeight: holdHeight }}
      >
        {finished ? (
          <div
            className="flex min-h-[20rem] flex-1 flex-col items-start justify-center gap-loose rounded-card bg-text-primary p-roomy text-background-primary sm:p-12"
            aria-live="polite"
          >
            <p className="type-display font-black leading-none" data-testid="ship-score">
              <span className="sr-only">You picked the pattern </span>
              {score} of {rounds.length}
              <span className="sr-only"> times.</span>
            </p>
            {missed.length === 0 ? (
              <p className="type-body max-w-xl text-background-primary/80">
                You spot them already. Now add the patterns as skills to Claude Code, Cursor, Copilot or Codex, so your
                tool picks the better screen without you checking. A free course for your tool walks you through it.
              </p>
            ) : (
              <div className="flex max-w-xl flex-col gap-snug">
                <p className="type-body text-background-primary/80">
                  {score === 0 ? 'A good place to start.' : 'Nearly there.'} Start with the{' '}
                  {missed.length === 1 ? 'pattern' : 'patterns'} you missed. Each one has a working demo.
                </p>
                <ul className="flex flex-wrap gap-tight">
                  {missed.map((r) => (
                    <li key={r.id}>
                      <Link
                        href={`/patterns/${r.pattern.slug}`}
                        className="inline-flex rounded-pill border border-background-primary/30 px-snug py-1 text-sm font-medium text-background-primary transition-colors duration-200 hover:border-background-primary"
                      >
                        {r.pattern.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-loose">
              <Link
                href={missed.length === 0 ? '/guides' : `/patterns/${missed[0].pattern.slug}`}
                className="group inline-flex items-center gap-tight rounded-pill bg-background-primary px-loose py-snug text-base font-semibold text-text-primary transition-transform duration-200 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {missed.length === 0 ? 'Pick a free course' : `Start with ${missed[0].pattern.name}`}
                <span aria-hidden>→</span>
              </Link>
              <button
                type="button"
                onClick={restart}
                className="text-base font-semibold text-background-primary underline decoration-background-primary/40 underline-offset-4 transition-colors duration-200 hover:decoration-background-primary"
              >
                Play again
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="type-body mb-roomy text-center text-balance text-text-secondary">{round.setup}</p>
            <div className="grid gap-loose md:grid-cols-2 lg:gap-roomy">
              {round.screens.map((screen, i) => (
                <Option
                  key={`${round.id}-${i}`}
                  letter={i === 0 ? 'A' : 'B'}
                  screen={screen}
                  label={round.labels[i]}
                  verdict={round.verdicts[i]}
                  notes={round.notes[i]}
                  picked={pick === i}
                  revealed={revealed}
                  isGood={i === round.good}
                  onPick={() => choose(i as 0 | 1)}
                />
              ))}
            </div>

            <div className="mt-roomy flex min-h-[2.75rem] flex-wrap items-center justify-between gap-snug">
              <div className="flex items-center gap-snug text-sm text-text-secondary">
                {/* Rounds already reached are buttons, so any answer can be
                    rechecked; the hit area is padded beyond the small dot. */}
                <span className="flex items-center">
                  {rounds.map((r, i) => {
                    const dot = `block h-1.5 rounded-pill transition-all duration-200 ease-out motion-reduce:transition-none ${
                      i === index ? 'w-6 bg-text-primary' : i <= furthest ? 'w-1.5 bg-text-primary' : 'w-1.5 bg-border-primary'
                    }`;
                    return i <= furthest && i !== index ? (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => goTo(i)}
                        aria-label={`Go to question ${i + 1}`}
                        className="group/dot rounded-pill px-1 py-tight"
                      >
                        <span className={`${dot} group-hover/dot:w-3`} />
                      </button>
                    ) : (
                      <span key={r.id} aria-hidden className="px-1 py-tight">
                        <span className={dot} />
                      </span>
                    );
                  })}
                </span>
                <span>
                  Question {index + 1} of {rounds.length} · {round.topic}
                </span>
              </div>

              {/* The way on is always visible: before a pick it is a quiet
                  Skip, so the row never looks empty and nobody is forced to
                  answer; after a pick it becomes the solid Next button. */}
              <div aria-live="polite" className="flex flex-wrap items-center gap-snug">
                {revealed ? (
                  <>
                    <span className="text-sm font-semibold text-text-primary">{result}</span>
                    <Link
                      href={`/patterns/${round.pattern.slug}`}
                      className="text-sm font-semibold text-text-primary underline decoration-border-primary underline-offset-4 transition-colors hover:decoration-text-primary"
                    >
                      The pattern: {round.pattern.name}
                    </Link>
                    <button
                      type="button"
                      onClick={changeAnswer}
                      className="text-sm text-text-secondary underline decoration-border-primary underline-offset-4 transition-colors hover:text-text-primary"
                    >
                      Change answer
                    </button>
                  </>
                ) : (
                  <span className="text-sm text-text-secondary">Pick A or B</span>
                )}
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => goTo(index - 1)}
                    className="rounded-pill border border-border-primary px-default py-tight text-sm font-semibold text-text-secondary transition-colors duration-200 ease-out hover:border-text-primary hover:text-text-primary motion-reduce:transition-none"
                  >
                    Back
                  </button>
                )}
                <button
                  ref={nextRef}
                  type="button"
                  onClick={next}
                  className={`rounded-pill border px-default py-tight text-sm font-semibold transition-colors duration-200 ease-out motion-reduce:transition-none ${
                    revealed
                      ? 'border-text-primary bg-text-primary text-background-primary hover:opacity-90'
                      : 'border-border-primary text-text-secondary hover:border-text-primary hover:text-text-primary'
                  }`}
                >
                  {revealed ? (isLast ? 'See your score' : 'Next question') : 'Skip'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
