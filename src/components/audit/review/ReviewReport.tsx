'use client';

import { HeartIcon } from '@heroicons/react/24/solid';
import { ArrowDownTrayIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import type { TopGap } from '@/types/audit';
import { LeadFinding, FindingRow } from './ReviewFinding';

interface PackState {
  /** False hides both download buttons (demo mode, or nothing to pack). */
  available: boolean;
  building: boolean;
  done: boolean;
  error?: string | null;
  onDownload: () => void;
}

interface ReviewReportProps {
  gaps: TopGap[];
  ratable: boolean;
  pack: PackState;
}

function DownloadPackButton({ pack, size }: { pack: PackState; size: 'md' | 'lg' }) {
  return (
    <button
      type="button"
      onClick={pack.onDownload}
      disabled={pack.building}
      className={`flex-shrink-0 inline-flex items-center justify-center gap-tight rounded-pill bg-accent-primary text-text-on-accent font-semibold hover:bg-accent-hover transition-colors active:scale-95 motion-reduce:active:scale-100 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 ${
        size === 'lg' ? 'min-h-12 px-loose type-body' : 'min-h-11 px-default text-sm'
      }`}
    >
      {pack.done ? (
        <>
          <CheckCircleIcon className="w-5 h-5" aria-hidden />
          Downloaded
        </>
      ) : (
        <>
          <ArrowDownTrayIcon className="w-5 h-5" aria-hidden />
          {pack.building ? 'Building your pack…' : 'Download skill pack'}
        </>
      )}
    </button>
  );
}

/**
 * The review report (2026-12-28, canvas direction G, approved by Imran).
 *
 * Reads like a review from aiux: a header bar that names it and carries the
 * download, a line saying the findings are ranked, finding #1 open with its
 * before/after, and #2 onward as cards that open in place. The download sits
 * in the header so people who never scroll still see it, and repeats at the
 * end for those who read to the bottom.
 */
export function ReviewReport({ gaps, ratable, pack }: ReviewReportProps) {
  if (gaps.length === 0) return null;
  const [lead, ...rest] = gaps;
  const quickLater = rest.some((g) => g.effort === 'quick');
  const count = gaps.length;

  return (
    <section aria-labelledby="review-title" className="flex flex-col gap-default">
      <header className="flex flex-wrap items-center gap-snug rounded-card border border-border-primary bg-background-primary py-snug pl-default pr-snug">
        <span className="w-8 h-8 flex-shrink-0 rounded-pill bg-accent-primary text-text-on-accent inline-flex items-center justify-center" aria-hidden>
          <HeartIcon className="w-4 h-4" />
        </span>
        <h1 id="review-title" className="type-body text-text-secondary">
          <span className="font-semibold text-text-primary">aiux review</span> of your screenshot
        </h1>
        <span className="ml-auto text-sm text-text-secondary tabular-nums">
          {count} {count === 1 ? 'finding' : 'findings'}
        </span>
        {pack.available && <DownloadPackButton pack={pack} size="md" />}
      </header>

      <p className="type-body text-text-secondary">
        {count === 1
          ? 'One finding from your screenshot.'
          : `Ranked by how much each one affects people. Start at 1${quickLater ? '; the quick fixes further down are worth doing today too.' : '.'}`}
      </p>

      <LeadFinding gap={lead} ratable={ratable} />
      {rest.map((gap, i) => (
        <FindingRow key={`${gap.pattern}-${i}`} gap={gap} position={i + 2} ratable={ratable} />
      ))}

      <div className="mt-tight flex flex-wrap items-center gap-x-loose gap-y-snug">
        {pack.available && <DownloadPackButton pack={pack} size="lg" />}
        <p className="type-body text-text-secondary max-w-prose">
          {pack.available
            ? 'One Claude skill per finding, so Claude Code can make each fix in your product. '
            : ''}
          Read from one screenshot, so some of this may already exist elsewhere in your product.
        </p>
      </div>
      {pack.error && (
        <p role="alert" className="text-sm text-text-secondary">
          {pack.error}
        </p>
      )}
    </section>
  );
}
