import { Children, type ReactNode } from 'react';

/**
 * The end-of-lesson activities ("Which screen would you ship?" and, where a
 * lesson has one, "Check one of yours") on one tinted block under a single
 * Practice label (2026-12-15). The tint marks "here is what you do" apart
 * from the lesson text above, so the activities no longer carry labels of
 * their own. Renders nothing when a lesson has no activity.
 */
export function LessonPractice({ children }: { children: ReactNode }) {
  const items = Children.toArray(children);
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="practice-label"
      className="mb-12 flex flex-col gap-loose rounded-modal bg-surface-secondary bg-dot-pattern p-default sm:p-loose"
    >
      <p id="practice-label" className="type-eyebrow text-text-secondary">
        Practice
      </p>
      {items}
    </section>
  );
}
