'use client';

/**
 * "Which reply would you ship?" (2026-12-08). The reader is shown two AI
 * replies to the same question and picks one. Both verdicts and the pattern
 * behind the better reply then appear, with a link to that pattern.
 *
 * Rounds live in src/data/home/ship-rounds.ts. The replies are drawn with the
 * `demo-*` tokens because they belong to made-up products, as in
 * PatternShowcase.
 *
 * Every verdict row is always rendered and hidden with opacity, so the cards
 * keep their height when the answer appears. Plain CSS transitions only: this
 * sits on the homepage (see performance.md on animation libraries).
 */

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { SHIP_ROUNDS, type ShipReply, type ShipRound as Round } from '@/data/home/ship-rounds';

const FADE_MS = 160;

function Mark({ good }: { good: boolean }) {
  return (
    <span
      aria-hidden
      className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-pill ${
        good ? 'bg-status-success/15 text-text-primary' : 'bg-status-error/15 text-text-primary'
      }`}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {good ? <path d="M20 6 9 17l-5-5" /> : <path d="M18 6 6 18M6 6l12 12" />}
      </svg>
    </span>
  );
}

function ReplyCard({
  label,
  reply,
  product,
  picked,
  revealed,
  isGood,
  onPick,
}: {
  label: string;
  reply: ShipReply;
  product: string;
  picked: boolean;
  revealed: boolean;
  isGood: boolean;
  onPick: () => void;
}) {
  return (
    <div className="flex flex-col gap-snug">
      <button
        type="button"
        onClick={onPick}
        disabled={revealed}
        aria-pressed={picked}
        aria-label={`Reply ${label}: ${reply.text}`}
        className={`group relative flex h-full flex-col gap-snug rounded-card border p-default text-left transition-[transform,box-shadow,border-color,opacity] duration-200 ease-out motion-reduce:transition-none sm:p-loose ${
          revealed
            ? picked
              ? 'border-text-primary bg-surface-primary shadow-card'
              : 'border-border-primary bg-surface-primary opacity-70'
            : 'cursor-pointer border-border-primary bg-surface-primary hover:-translate-y-0.5 hover:border-text-primary hover:shadow-card-hover focus-visible:border-text-primary active:translate-y-0 active:scale-[0.99] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100'
        }`}
      >
        <span className="flex items-center justify-between gap-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-pill bg-text-primary text-sm font-bold text-background-primary">
            {label}
          </span>
          <span
            className={`rounded-pill border px-snug py-1 text-sm font-medium transition-colors duration-200 ease-out ${
              picked
                ? 'border-text-primary bg-text-primary text-background-primary'
                : 'border-border-primary text-text-secondary group-hover:border-text-primary group-hover:text-text-primary'
            }`}
          >
            {picked ? 'Your pick' : 'I would ship this'}
          </span>
        </span>

        {/* The reply, drawn as the made-up product would show it. */}
        <span className="flex flex-1 flex-col gap-tight rounded-input border border-demo-border bg-demo-surface p-snug text-demo-text sm:p-default">
          <span className="text-sm font-semibold text-demo-brand-strong">{product}</span>
          <span className="rounded-card rounded-bl-md bg-demo-bubble px-snug py-tight text-base leading-normal">
            {reply.text}
          </span>
          {reply.detail && <span className="text-sm text-demo-muted">{reply.detail}</span>}
          {reply.actions && (
            <span className="flex flex-wrap gap-tight">
              {reply.actions.map((a, i) => (
                <span
                  key={a}
                  className={`rounded-pill px-snug py-1 text-sm font-medium ${
                    i === 0
                      ? 'bg-demo-brand text-demo-on-brand'
                      : 'border border-demo-brand-border text-demo-brand-strong'
                  }`}
                >
                  {a}
                </span>
              ))}
            </span>
          )}
        </span>
      </button>

      {/* Verdict. Always in the layout so revealing it moves nothing. */}
      <p
        aria-hidden={!revealed}
        className={`flex min-h-[3rem] items-start gap-tight text-sm leading-snug text-text-secondary transition-opacity duration-200 ease-out motion-reduce:transition-none ${
          revealed ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Mark good={isGood} />
        <span>{reply.verdict}</span>
      </p>
    </div>
  );
}

export function ShipRound({ rounds = SHIP_ROUNDS }: { rounds?: Round[] }) {
  const [index, setIndex] = useState(0);
  const [pick, setPick] = useState<0 | 1 | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [fading, setFading] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // The reply buttons disable once a pick is made, which would drop keyboard
  // focus to the page. Hand it to the next step instead.
  useEffect(() => {
    if (pick !== null) nextRef.current?.focus({ preventScroll: true });
  }, [pick]);

  const round = rounds[index];
  const revealed = pick !== null;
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
    setPick(i);
    if (i === round.good) setScore((s) => s + 1);
  };

  const next = () =>
    transition(() => {
      setPick(null);
      if (isLast) setFinished(true);
      else setIndex((n) => n + 1);
    });

  const restart = () =>
    transition(() => {
      setIndex(0);
      setPick(null);
      setScore(0);
      setFinished(false);
    });

  const result = !revealed ? '' : pick === round.good ? 'Good call.' : 'That one has a problem.';

  return (
    <div className="rounded-modal border border-border-primary bg-surface-primary p-loose shadow-card sm:p-roomy lg:p-12">
      <div className="mb-roomy text-center">
        <h2 className="type-h2 text-balance" style={{ color: 'var(--text-hero)' }}>
          Which reply would you ship?
        </h2>
        <p className="type-body mx-auto mt-snug max-w-xl text-text-secondary">
          Two AI replies to the same question. One of them uses a pattern.
        </p>
      </div>

      <div
        className={`transition-opacity ease-out motion-reduce:transition-none ${fading ? 'opacity-0' : 'opacity-100'}`}
        style={{ transitionDuration: `${FADE_MS}ms` }}
      >
        {finished ? (
          <div className="flex min-h-[18rem] flex-col items-center justify-center gap-default text-center" aria-live="polite">
            <p className="type-h3 text-text-primary">
              You picked the pattern {score} of {rounds.length} times.
            </p>
            <p className="type-body max-w-md text-text-secondary">
              Each one is a skill your AI tool can use, so it makes the better reply on its own.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-snug">
              <Link
                href="/patterns"
                className="rounded-pill bg-text-primary px-loose py-snug text-base font-semibold text-background-primary transition-opacity duration-200 hover:opacity-90"
              >
                See all the patterns
              </Link>
              <button
                type="button"
                onClick={restart}
                className="rounded-pill border border-border-primary px-loose py-snug text-base font-semibold text-text-primary transition-colors duration-200 hover:border-text-primary"
              >
                Play again
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* The question both replies answer. */}
            <div className="mb-loose flex justify-center">
              <p className="rounded-card rounded-br-md bg-text-primary px-default py-snug text-base text-background-primary">
                {round.question}
              </p>
            </div>

            <div className="grid gap-loose md:grid-cols-2">
              {round.replies.map((reply, i) => (
                <ReplyCard
                  key={`${round.id}-${i}`}
                  label={i === 0 ? 'A' : 'B'}
                  reply={reply}
                  product={round.product}
                  picked={pick === i}
                  revealed={revealed}
                  isGood={i === round.good}
                  onPick={() => choose(i as 0 | 1)}
                />
              ))}
            </div>

            <div className="mt-default flex min-h-[2.75rem] flex-wrap items-center justify-between gap-snug">
              <div className="flex items-center gap-snug text-sm text-text-secondary">
                <span className="flex gap-1.5" aria-hidden>
                  {rounds.map((r, i) => (
                    <span
                      key={r.id}
                      className={`h-1.5 rounded-pill transition-all duration-200 ease-out motion-reduce:transition-none ${
                        i === index ? 'w-6 bg-text-primary' : i < index ? 'w-1.5 bg-text-primary' : 'w-1.5 bg-border-primary'
                      }`}
                    />
                  ))}
                </span>
                <span>
                  Round {index + 1} of {rounds.length}
                </span>
              </div>

              <div
                aria-live="polite"
                className={`flex flex-wrap items-center gap-snug transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                  revealed ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                {revealed && (
                  <>
                    <span className="text-sm font-semibold text-text-primary">{result}</span>
                    <Link
                      href={`/patterns/${round.pattern.slug}`}
                      className="text-sm font-semibold text-text-primary underline decoration-border-primary underline-offset-4 transition-colors hover:decoration-text-primary"
                    >
                      The pattern: {round.pattern.name}
                    </Link>
                  </>
                )}
                <button
                  ref={nextRef}
                  type="button"
                  onClick={next}
                  tabIndex={revealed ? 0 : -1}
                  aria-hidden={!revealed}
                  className="rounded-pill bg-text-primary px-default py-tight text-sm font-semibold text-background-primary transition-opacity duration-200 hover:opacity-90"
                >
                  {isLast ? 'See your score' : 'Next round'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
