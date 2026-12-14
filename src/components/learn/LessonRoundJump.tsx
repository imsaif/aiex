'use client';

/**
 * "Try it first: which screen would you ship? ↓", under a lesson's opening paragraph
 * (2026-12-14). The round stays at the end of the lesson; this lets readers
 * who would rather guess first jump to it. The tap is recorded so we can see
 * whether people want the round first: if many do, it moves up.
 */

import { trackAuditEvent } from '@/lib/audit/analytics';

export function LessonRoundJump({ course, lesson }: { course: string; lesson: string }) {
  return (
    <p className="mb-loose">
      <a
        href="#try-it"
        onClick={() => trackAuditEvent('ship_round_jump_clicked', { course, lesson })}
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
