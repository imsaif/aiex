'use client';

/**
 * Closing ask at the bottom of the homepage (2026-12-08). It calls the same
 * handler as the hero button (AuditClient's handleStartRealAudit), so both go
 * through the one paywall check and skills dialog. The click is tracked with
 * the hero's event plus `placement: 'closing'` so the two stay separable.
 */

import { trackAuditEvent } from '@/lib/audit/analytics';
import { PATTERN_COUNT } from '@/data/pattern-count';

const POINTS = ['Free, no signup', 'Claude, Cursor, Copilot and Codex', `${PATTERN_COUNT} AI design patterns`];

export function ClosingCta({ onStart }: { onStart: () => void }) {
  return (
    <div data-cursor-stop className="flex flex-col items-center gap-loose text-center">
      <div className="flex flex-col items-center gap-snug">
        <h2 className="type-h1 text-balance" style={{ color: 'var(--text-hero)' }}>
          Give your AI tool UX skills
        </h2>
        <p className="type-h3 max-w-xl text-balance font-medium text-text-secondary">
          Build products people trust.
        </p>
      </div>
      <ul className="hidden flex-wrap justify-center gap-tight sm:flex" aria-label="What you get">
        {POINTS.map((p) => (
          <li key={p} className="rounded-pill border border-border-primary bg-surface-primary px-snug py-1 text-sm text-text-secondary">
            {p}
          </li>
        ))}
      </ul>
      <button
        type="button"
        data-cursor-gather
        onClick={() => {
          trackAuditEvent('audit_get_skills_clicked', { placement: 'closing' });
          onStart();
        }}
        className="group relative inline-flex items-center gap-snug rounded-pill bg-text-primary px-roomy py-default text-lg font-semibold text-background-primary shadow-card outline-2 outline-offset-4 outline-dashed outline-transparent transition-[transform,box-shadow,outline-color] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-card-hover hover:outline-text-primary focus-visible:outline-text-primary active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:text-xl"
      >
        Get your skills
        <svg
          aria-hidden
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}
