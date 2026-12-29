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
 *
 * `compact` (homepage, 2026-12-29, canvas direction G2): the title, line and
 * copy-link button share one header bar, and the round's scene is one line
 * instead of a centred icon block. Was ~915px tall on desktop.
 */

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { SHIP_ROUNDS } from './ship-rounds';
import type { ShipRoundData } from '@/components/ship/types';
import { ShipPair } from '@/components/ship/ShipPair';
import { trackAuditEvent } from '@/lib/audit/analytics';
import { CopyGameLink } from '@/components/game/CopyGameLink';

const FADE_MS = 160;

// Confetti for a perfect score: fixed spread so server and browser agree.
const CONFETTI = Array.from({ length: 28 }, (_, k) => ({
  left: `${(k * 37) % 100}%`,
  dx: `${((k * 53) % 120) - 60}px`,
  rot: `${((k * 97) % 540) - 270}deg`,
  delay: `${(k * 71) % 400}ms`,
  dur: `${1300 + ((k * 131) % 700)}ms`,
  colour: ['bg-status-success', 'bg-status-warning', 'bg-demo-brand-border', 'bg-background-primary'][k % 4],
  shape: k % 3 === 0 ? 'h-2 w-2 rounded-pill' : 'h-3 w-1.5',
}));

function Confetti() {
  return (
    <span data-testid="ship-confetti" aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {CONFETTI.map((c, k) => (
        <span
          key={k}
          className={`ship-confetti-piece absolute top-0 ${c.shape} ${c.colour}`}
          style={{
            left: c.left,
            ['--dx' as string]: c.dx,
            ['--rot' as string]: c.rot,
            ['--delay' as string]: c.delay,
            ['--dur' as string]: c.dur,
          }}
        />
      ))}
    </span>
  );
}


const COUNT_WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

type ShipRoundProps = {
  rounds?: ShipRoundData[];
  /** Small label above the heading. */
  label?: string;
  /** The heading. */
  title?: string;
  /** Where picks are recorded from: the homepage, or a game on /games. */
  surface?: string;
  /** Missed rounds point to their pattern, or (course games) to their lesson at /guides/<round id>. */
  learnFrom?: 'pattern' | 'lesson';
  /** The copy-link button under the game; off on /games, which has one for all. */
  showCopyLink?: boolean;
  /** For inside a dialog: no card outline of its own, and the round's moment as the headline. */
  bare?: boolean;
  /** Called once when the score screen shows, with the rounds picked right. */
  onFinish?: (right: ShipRoundData[]) => void;
  /** Homepage: header bar with the copy link, one-line scene. */
  compact?: boolean;
};

export function ShipRound({ rounds = SHIP_ROUNDS, label = 'The AIUX game', title = 'Which screen would you ship?', surface = 'home', learnFrom = 'pattern', showCopyLink = true, bare = false, onFinish, compact = false }: ShipRoundProps) {
  const count = rounds.length <= 10 ? COUNT_WORDS[rounds.length] : String(rounds.length);
  // What a missed round links to, and what the link says.
  const learn = (r: ShipRoundData) =>
    learnFrom === 'lesson' ? { href: `/guides/${r.id}`, name: r.topic } : { href: `/patterns/${r.pattern.slug}`, name: r.pattern.name };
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
    trackAuditEvent('ship_round_picked', { surface, round: round.id, correct: i === round.good, attempt });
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
    if (!revealed) trackAuditEvent('ship_round_skipped', { surface, round: round.id });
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

  // Tell the page the result once, when the score screen shows (/games keeps
  // the best score and the patterns collected).
  const reported = useRef(false);
  useEffect(() => {
    if (!finished) {
      reported.current = false;
      return;
    }
    if (reported.current) return;
    reported.current = true;
    onFinish?.(rounds.filter((r) => answers[r.id] === r.good));
  }, [finished, answers, rounds, onFinish]);
  const score = rounds.length - missed.length;

  // Sharing: the phone's share sheet where there is one, else the line and
  // link are copied. Nothing is sent to us. Shareable before playing
  // (2026-12-19) and with the score at the end.
  const [copied, setCopied] = useState(false);
  const challenge = async () => {
    // /games has the game's own preview card when pasted into a chat.
    const url = `${window.location.origin}/games`;
    const text = `I picked the better AI screen ${score} of ${rounds.length} times on the AIUX game. Can you beat that?`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'The AIUX game', text, url });
      } catch {
        // Closing the share sheet is not an error.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // No clipboard access: leave the button as it is.
    }
  };

  const result = !revealed ? '' : pick === round.good ? 'Good call.' : 'That one has a problem.';

  return (
    <div data-cursor-stop className={`rounded-modal bg-surface-primary p-loose sm:p-roomy lg:px-roomy ${compact ? 'lg:py-10' : 'lg:py-12'} ${bare ? '' : 'border border-border-primary shadow-card'}`}>
      {/* Says it is a game and what you get before the first round
          (2026-12-19); each round's scene is below. */}
      {compact ? (
        <div className="mb-loose flex flex-col gap-default sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-1">
            {label && <p className="text-sm font-medium text-text-secondary">{label}</p>}
            <h2 className="type-h2 text-balance" style={{ color: 'var(--text-hero)' }}>
              {title}
            </h2>
            <p className="type-body text-text-secondary">
              {count} quick rounds. Pick the screen you&apos;d ship, then see your score.
            </p>
          </div>
          {/* A way on to the rest of the games (2026-12-29), in place of Copy
              link: /games has its own copy-link button. */}
          <Link
            href="/games"
            prefetch={false}
            className="inline-flex min-h-11 flex-shrink-0 items-center gap-tight self-start rounded-pill border border-border-primary bg-surface-primary px-default py-tight text-base font-semibold text-text-primary transition-colors duration-200 ease-out hover:border-text-primary motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 sm:self-auto"
          >
            More games
            <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
        </div>
      ) : (
        label && <p className="mb-tight text-center text-sm font-medium text-text-secondary">{label}</p>
      )}
      {compact ? null : bare ? (
        // In a dialog the round's moment is the headline, so the name steps back.
        <h2 className="mb-default text-center text-base font-semibold text-text-secondary">{title}</h2>
      ) : (
        <>
          <h2 className="type-h2 mb-tight text-center text-balance" style={{ color: 'var(--text-hero)' }}>
            {title}
          </h2>
          <p className="type-body mb-loose text-center text-balance text-text-secondary">
            {count} quick rounds. Pick the screen you&apos;d ship, then see your score.
          </p>
        </>
      )}

      <div
        ref={body}
        className={`flex flex-col transition-opacity ease-out motion-reduce:transition-none ${fading ? 'opacity-0' : 'opacity-100'}`}
        style={{ transitionDuration: `${FADE_MS}ms`, minHeight: holdHeight }}
      >
        {finished ? (
          <div
            className="relative flex min-h-[20rem] flex-1 flex-col items-start justify-center gap-loose overflow-hidden rounded-card bg-text-primary p-roomy text-background-primary sm:p-12"
            aria-live="polite"
          >
            {score === rounds.length && <Confetti />}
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
                  {learnFrom === 'lesson' ? (missed.length === 1 ? 'lesson' : 'lessons') : missed.length === 1 ? 'pattern' : 'patterns'} you missed.{learnFrom === 'pattern' && ' Each one has a working demo.'}
                </p>
                <ul className="flex flex-wrap gap-tight">
                  {missed.map((r) => (
                    <li key={r.id}>
                      <Link
                        href={learn(r).href}
                        className="inline-flex rounded-pill border border-background-primary/30 px-snug py-1 text-sm font-medium text-background-primary transition-colors duration-200 hover:border-background-primary"
                      >
                        {learn(r).name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-loose">
              <Link
                href={missed.length === 0 ? '/guides' : learn(missed[0]).href}
                className="group inline-flex items-center gap-tight rounded-pill bg-background-primary px-loose py-snug text-base font-semibold text-text-primary transition-transform duration-200 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {missed.length === 0 ? 'Pick a free course' : `Start with ${learn(missed[0]).name}`}
              </Link>
              <button
                type="button"
                onClick={challenge}
                className="rounded-pill border border-background-primary/40 px-loose py-snug text-base font-semibold text-background-primary transition-colors duration-200 ease-out hover:border-background-primary motion-reduce:transition-none"
              >
                {copied ? 'Link copied' : 'Challenge a friend'}
              </button>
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
            {/* The moment as a picture and a few words, not a paragraph (2026-12-19). */}
            <div
              className={compact ? 'mb-default flex items-center gap-snug rounded-card bg-tint-panel px-default py-tight text-left' : 'mb-roomy flex flex-col items-center gap-snug text-center'}
              data-testid="ship-scene"
            >
              <span aria-hidden className={`flex shrink-0 items-center justify-center rounded-card text-text-primary ${compact ? 'h-10 w-10 bg-surface-primary' : 'h-16 w-16 bg-tint-panel'}`}>
                <svg width={compact ? 26 : 44} height={compact ? 26 : 44} viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                  {round.scene.icon.map((p) => (
                    <path key={p.d} d={p.d} strokeWidth={p.w} />
                  ))}
                </svg>
              </span>
              <p className={compact ? 'flex flex-wrap items-baseline gap-x-tight' : 'flex flex-col gap-1'}>
                <span className="text-sm font-medium text-text-secondary">{round.scene.place}</span>
                <span className={`text-balance font-bold leading-snug text-text-primary ${bare ? 'text-2xl sm:text-3xl' : compact ? 'text-lg' : 'text-xl'}`}>{round.scene.moment}</span>
                {bare && <span className="text-base text-text-secondary">Which one would you ship?</span>}
              </p>
            </div>
            <ShipPair round={round} pick={pick} onPick={choose} />

            <div className={`${compact ? 'mt-default' : 'mt-roomy'} flex min-h-[2.75rem] flex-wrap items-center justify-between gap-snug`}>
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
                  Question {index + 1} of {rounds.length}: {round.topic}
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
      {/* Below the game while playing; the score screen has its own
          Challenge a friend. /games shows one copy button for all its games. */}
      {showCopyLink && !finished && !compact && (
        <div className="mt-loose flex justify-center border-t border-border-primary pt-loose">
          <CopyGameLink />
        </div>
      )}
    </div>
  );
}
