'use client';

/**
 * The frame every lesson explainer sits in (2026-12-15).
 *
 * An explainer replaces a table in a lesson with a small screen the reader
 * touches, at the point where the idea is taught. The shell only carries what
 * they all share: a title, an optional instruction and live count, Reset, and
 * the bordered card. What happens inside is each explainer's own, because the
 * five kinds (tap the screen, tap the words, switch it, play it out, answer
 * it) do not share a layout.
 *
 * Product screens inside use the demo-* tokens, as the pattern demos and the
 * "Which screen would you ship?" rounds do.
 */

import type { ReactNode } from 'react';
import { CursorArrowRaysIcon } from '@heroicons/react/24/outline';

export const PILL_BUTTON =
  'inline-flex min-h-[2.75rem] cursor-pointer items-center gap-tight rounded-pill border px-default py-tight text-base font-medium transition-colors duration-150 ease-out motion-reduce:transition-none';
export const PILL_ON = 'border-accent-primary bg-accent-primary text-text-on-accent';
export const PILL_OFF = 'border-border-secondary bg-surface-primary text-text-primary hover:border-demo-brand-border';

export function ExplainerShell({
  title,
  instruction,
  status,
  actions,
  onReset,
  quiet = false,
  wide = false,
  children,
}: {
  title: string;
  instruction?: string;
  /** Short progress line, read out when it changes. */
  status?: string;
  /** Extra buttons beside Reset. */
  actions?: ReactNode;
  /** Leave out when the explainer places its own Reset next to where people act. */
  onReset?: () => void;
  /** Hide the title and status visually (screen readers still get them), when the explainer shows progress itself. */
  quiet?: boolean;
  /** Use the wider lesson width. Only for explainers with two things side by side. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <figure
      aria-label={title}
      data-lesson-wide={wide ? '' : undefined}
      className="mb-8 flex flex-col gap-loose rounded-card border border-border-secondary bg-surface-elevated p-loose text-text-primary"
    >
      <div className={`flex flex-wrap justify-between gap-snug ${quiet ? 'items-center' : 'items-start'}`}>
        <div className="flex flex-col gap-1">
          {instruction && (
            <p className="m-0 flex items-center gap-tight text-base font-medium text-explainer-cue">
              <CursorArrowRaysIcon aria-hidden="true" className="h-5 w-5 flex-none text-explainer-cue" />
              {instruction}
            </p>
          )}
          <p className={quiet ? 'sr-only' : 'm-0 text-lg font-bold text-text-primary'}>{title}</p>
          {status !== undefined && (
            <p aria-live="polite" className={quiet ? 'sr-only' : 'm-0 text-sm text-text-secondary'}>
              {status}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-tight">
          {actions}
          {onReset && (
            <button type="button" onClick={onReset} className={`${PILL_BUTTON} ${PILL_OFF} text-sm`}>
              Reset
            </button>
          )}
        </div>
      </div>
      {children}
    </figure>
  );
}

/** A small app window for the made-up product inside an explainer. */
export function ProductWindow({ product, children }: { product: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-card border border-demo-border bg-demo-surface text-demo-text">
      <div className="flex items-center gap-tight border-b border-demo-border px-snug py-tight">
        <span aria-hidden="true" className="flex gap-1">
          <span className="h-2.5 w-2.5 rounded-pill bg-demo-border" />
          <span className="h-2.5 w-2.5 rounded-pill bg-demo-border" />
          <span className="h-2.5 w-2.5 rounded-pill bg-demo-border" />
        </span>
        <span className="text-sm font-bold text-demo-brand">{product}</span>
      </div>
      {children}
    </div>
  );
}
