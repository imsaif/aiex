'use client';

/**
 * "Try it first: which screen would you ship? ↓", under a lesson's opening paragraph
 * (2026-12-14). The round stays at the end of the lesson; this lets readers
 * who would rather guess first jump to it. The tap is recorded so we can see
 * whether people want the round first: if many do, it moves up.
 */

import { trackAuditEvent } from '@/lib/audit/analytics';

export function LessonRoundJump({
  course,
  lesson,
  variant = 'intro',
}: {
  course: string;
  lesson: string;
  /** `intro`: a line under the opening paragraph. `rail`: a card under On this page (wide screens). */
  variant?: 'intro' | 'rail';
}) {
  const record = () => trackAuditEvent('ship_round_jump_clicked', { course, lesson, from: variant });

  if (variant === 'rail') {
    return (
      <a
        href="#try-it"
        onClick={record}
        className="group mt-loose block rounded-card border border-border-primary bg-surface-primary p-default transition-colors duration-150 ease-out hover:border-text-primary motion-reduce:transition-none"
      >
        <span className="type-eyebrow block text-text-secondary">Try it</span>
        <span className="mt-1 block text-sm font-semibold text-text-primary">Which screen would you ship?</span>
        <span className="mt-1 block text-sm text-text-secondary">
          Two screens, one lesson idea. Pick one{' '}
          <span aria-hidden="true" className="inline-block transition-transform duration-150 ease-out group-hover:translate-y-0.5 motion-reduce:transition-none">
            ↓
          </span>
        </span>
      </a>
    );
  }

  return (
    <p className="mb-loose">
      <a
        href="#try-it"
        onClick={record}
        className="group inline-flex items-center gap-tight text-base font-medium text-text-secondary underline decoration-border-primary underline-offset-4 transition-colors duration-150 ease-out hover:text-text-primary hover:decoration-text-primary motion-reduce:transition-none"
      >
        Try it first: which screen would you ship?
        <span aria-hidden="true" className="transition-transform duration-150 ease-out group-hover:translate-y-0.5 motion-reduce:transition-none">
          ↓
        </span>
      </a>
    </p>
  );
}
