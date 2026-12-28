'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import type { TopGap, UiPreview } from '@/types/audit';
import { resolvePatternSlug } from '@/lib/audit/pattern-link';
import { trackAuditEvent } from '@/lib/audit/analytics';
import { PATTERN_GLYPHS } from '@/data/pattern-glyphs';

/**
 * One finding in the review report (2026-12-28 redesign, canvas direction G).
 *
 * Every finding is its own card so it reads as one unit: number, pattern and
 * effort in a margin column, the problem and the fix beside it. The first
 * finding is open and larger; the rest open in place to show "what we saw",
 * why it matters and, when the audit could quote the screen, a before/after of
 * the smallest fix. Opened content stays inside its card (Imran's review: an
 * earlier draft let it float free of its row).
 */

const EFFORT_LABEL: Record<NonNullable<TopGap['effort']>, string> = {
  quick: 'Quick fix',
  medium: 'Medium fix',
  involved: 'Bigger fix',
};

function PatternGlyph({ slug }: { slug: string | null }) {
  const glyph = slug ? PATTERN_GLYPHS[slug] : undefined;
  return (
    <span className="w-8 h-8 flex-shrink-0 rounded-input bg-background-tertiary text-text-primary inline-flex items-center justify-center" aria-hidden>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        // Static first-party markup from src/data/pattern-glyphs.ts.
        dangerouslySetInnerHTML={{ __html: glyph ?? '<circle cx="12" cy="12" r="3"/>' }}
      />
    </span>
  );
}

/** The pattern's icon and name; the name links to the pattern page when we have one. */
function PatternMark({ gap }: { gap: TopGap }) {
  const slug = resolvePatternSlug(gap.pattern, gap.resource);
  const content = (
    <>
      <PatternGlyph slug={slug} />
      <span>{gap.pattern}</span>
    </>
  );
  const className =
    'inline-flex items-center gap-snug text-sm font-semibold text-text-primary underline decoration-border-secondary underline-offset-4 hover:decoration-text-primary transition-colors rounded-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary';
  if (slug) {
    return (
      <Link
        href={`/patterns/${slug}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackAuditEvent('audit_resource_clicked', { pattern: gap.pattern, slug })}
        className={className}
      >
        {content}
        <span className="sr-only">(opens in a new tab)</span>
      </Link>
    );
  }
  return <span className="inline-flex items-center gap-snug text-sm font-semibold text-text-primary">{content}</span>;
}

function EffortTag({ effort }: { effort?: TopGap['effort'] }) {
  if (!effort) return null;
  return (
    <span className="self-start inline-flex items-center px-2.5 py-0.5 rounded-pill border border-border-secondary type-caption text-text-secondary">
      {EFFORT_LABEL[effort]}
    </span>
  );
}

/** `after` with the new words (`added`) marked, so the fix is visible at a glance. */
function AfterText({ preview }: { preview: UiPreview }) {
  const added = preview.added?.trim();
  const at = added ? preview.after.indexOf(added) : -1;
  if (!added || at < 0) return <>{preview.after}</>;
  return (
    <>
      {preview.after.slice(0, at)}
      <mark className="bg-transparent font-semibold text-accent-primary underline underline-offset-4">{added}</mark>
      {preview.after.slice(at + added.length)}
    </>
  );
}

/** "Now" and "The smallest fix" in one shared frame, split down the middle. */
export function BeforeAfter({ preview }: { preview: UiPreview }) {
  return (
    <div className="grid sm:grid-cols-2 rounded-card border border-border-primary overflow-hidden">
      <figure className="m-0 bg-background-primary flex flex-col">
        <figcaption className="px-default py-snug border-b border-border-primary text-sm font-semibold text-text-secondary">
          Now
        </figcaption>
        <div className="flex-1 bg-background-secondary p-default min-h-24 flex items-center">
          <p className="rounded-input bg-background-primary border border-border-primary px-snug py-tight type-body text-text-secondary">
            {preview.before}
          </p>
        </div>
      </figure>
      <figure className="m-0 bg-background-primary flex flex-col border-t sm:border-t-0 sm:border-l border-border-primary">
        <figcaption className="px-default py-snug border-b border-border-primary text-sm font-semibold text-text-primary">
          The smallest fix
        </figcaption>
        <div className="flex-1 bg-background-secondary p-default min-h-24 flex items-center">
          <p className="rounded-input bg-background-primary border border-border-primary px-snug py-tight type-body text-text-secondary">
            <AfterText preview={preview} />
          </p>
        </div>
      </figure>
    </div>
  );
}

function UsefulRating({ gap, position }: { gap: TopGap; position: number }) {
  const [useful, setUseful] = useState<boolean | null>(null);
  const rate = (answer: boolean) => {
    if (answer === useful) return;
    setUseful(answer);
    trackAuditEvent('audit_gap_rated', { pattern: gap.pattern, position, useful: answer });
  };
  return (
    <div className="flex items-center gap-tight flex-wrap">
      <span className="text-sm text-text-secondary">Was this useful?</span>
      {([['Yes', true], ['No', false]] as const).map(([label, answer]) => (
        <button
          key={label}
          type="button"
          aria-pressed={useful === answer}
          onClick={() => rate(answer)}
          className={`min-h-11 min-w-11 px-3 rounded-pill border text-sm font-medium transition-colors duration-150 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
            useful === answer
              ? 'border-accent-primary bg-accent-subtle text-text-primary'
              : 'border-border-primary text-text-secondary hover:text-text-primary'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function WhatWeSaw({ gap }: { gap: TopGap }) {
  const saw = gap.headline?.trim() ? gap.finding : null;
  if (!saw && !gap.impact) return null;
  return (
    <dl className="grid gap-snug sm:grid-cols-2 text-sm leading-relaxed">
      {saw && (
        <div>
          <dt className="font-semibold text-text-primary">What we saw</dt>
          <dd className="text-text-secondary">{saw}</dd>
        </div>
      )}
      {gap.impact && (
        <div>
          <dt className="font-semibold text-text-primary">Why it matters</dt>
          <dd className="text-text-secondary">{gap.impact}</dd>
        </div>
      )}
    </dl>
  );
}

const CARD = 'rounded-card border border-border-primary bg-background-primary shadow-card';

/** Finding #1: always open, larger number, before/after in view. */
export function LeadFinding({ gap, ratable }: { gap: TopGap; ratable: boolean }) {
  const headline = gap.headline?.trim() || gap.finding;
  return (
    <article className={`${CARD} p-loose sm:p-roomy grid gap-loose md:grid-cols-[12rem_minmax(0,1fr)] md:gap-roomy`} aria-labelledby="finding-1-title">
      <div className="flex flex-col gap-snug">
        <p className="type-display font-black text-text-primary leading-none tabular-nums" aria-hidden>
          1
        </p>
        <PatternMark gap={gap} />
        <EffortTag effort={gap.effort} />
      </div>
      <div className="flex flex-col gap-default min-w-0">
        <h2 id="finding-1-title" className="type-h2 text-text-primary text-balance">
          <span className="sr-only">Finding 1: </span>
          {headline}
        </h2>
        {gap.headline?.trim() && gap.finding && <p className="type-lead text-text-secondary">{gap.finding}</p>}
        {gap.uiPreview ? (
          <BeforeAfter preview={gap.uiPreview} />
        ) : null}
        {gap.recommendation && (
          <p className="rounded-input bg-accent-subtle px-default py-snug type-body text-text-primary">
            <span className="font-semibold">{gap.uiPreview ? 'What to change: ' : 'The smallest fix: '}</span>
            {gap.recommendation}
          </p>
        )}
        {gap.impact && (
          <p className="text-sm text-text-secondary leading-relaxed">
            <span className="font-semibold text-text-primary">Why it matters: </span>
            {gap.impact}
          </p>
        )}
        {ratable && <UsefulRating gap={gap} position={1} />}
      </div>
    </article>
  );
}

/** Findings #2 onward: a card that opens in place. */
export function FindingRow({ gap, position, ratable }: { gap: TopGap; position: number; ratable: boolean }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const headline = gap.headline?.trim() || gap.finding;
  const added = gap.uiPreview?.added?.trim();
  // A row with nothing behind it gets no toggle: an expand that reveals only
  // the rating reads as broken.
  const hasPanel = Boolean(gap.uiPreview || (gap.headline?.trim() && gap.finding) || gap.impact);
  if (!hasPanel) {
    return (
      <article className={`${CARD} grid gap-default md:grid-cols-[12rem_minmax(0,1fr)] md:gap-roomy p-loose sm:p-roomy`}>
        <div className="flex flex-col gap-tight">
          <p className="type-h1 font-black text-text-primary leading-none tabular-nums" aria-hidden>
            {position}
          </p>
          <PatternMark gap={gap} />
          <EffortTag effort={gap.effort} />
        </div>
        <div className="flex flex-col gap-default min-w-0">
          <div className="flex flex-col gap-1">
            <h3 className="type-h3 text-text-primary text-balance">
              <span className="sr-only">Finding {position}: </span>
              {headline}
            </h3>
            {gap.recommendation && <p className="type-body text-text-secondary">{gap.recommendation}</p>}
          </div>
          {ratable && <UsefulRating gap={gap} position={position} />}
        </div>
      </article>
    );
  }
  return (
    <article className={`${CARD} overflow-hidden`}>
      <div className="grid gap-default md:grid-cols-[12rem_minmax(0,1fr)] md:gap-roomy p-loose sm:p-roomy">
        <div className="flex flex-col gap-tight">
          <p className="type-h1 font-black text-text-primary leading-none tabular-nums" aria-hidden>
            {position}
          </p>
          <PatternMark gap={gap} />
          <EffortTag effort={gap.effort} />
        </div>
        {/* The pattern name above is a link, so the toggle covers only the
            problem and fix: a link can't sit inside a button. */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="group text-left grid gap-default sm:grid-cols-[minmax(0,1fr)_auto] items-center rounded-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
        >
          <span className="flex flex-col gap-1 min-w-0">
            <span className="type-h3 text-text-primary text-balance">
              <span className="sr-only">Finding {position}: </span>
              {headline}
            </span>
            {gap.recommendation && <span className="type-body text-text-secondary">{gap.recommendation}</span>}
          </span>
          <span className="flex items-center gap-snug justify-self-start sm:justify-self-end">
            {added && (
              <span
                className={`hidden lg:inline-flex max-w-56 truncate rounded-input bg-background-secondary px-snug py-tight text-sm font-semibold text-accent-primary underline underline-offset-4 transition-opacity duration-150 motion-reduce:transition-none ${open ? 'opacity-40' : ''}`}
                aria-hidden
              >
                {added}
              </span>
            )}
            <span className="w-11 h-11 flex-shrink-0 rounded-pill border border-border-secondary inline-flex items-center justify-center text-text-primary group-hover:bg-background-secondary transition-colors">
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform duration-150 ease-out motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
                aria-hidden
              />
              <span className="sr-only">{open ? 'Hide details' : 'Show details'}</span>
            </span>
          </span>
        </button>
      </div>
      <div
        id={panelId}
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="overflow-hidden">
          <div className="border-t border-border-primary bg-background-secondary/40 p-loose sm:p-roomy md:pl-[calc(12rem+4rem)] flex flex-col gap-default">
            {gap.uiPreview && <BeforeAfter preview={gap.uiPreview} />}
            <WhatWeSaw gap={gap} />
            {ratable && <UsefulRating gap={gap} position={position} />}
          </div>
        </div>
      </div>
    </article>
  );
}
