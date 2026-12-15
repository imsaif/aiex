'use client';

/**
 * Lesson 2, "The first message has three jobs": tap the words of one
 * greeting to see which job each part does (2026-12-15). Replaces the table.
 * Same gym assistant as the six parts, so the lesson tells one story.
 */

import { useState } from 'react';

import type { ThreeJobsExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, PILL_ON, ProductWindow } from './ExplainerShell';

type JobId = string;

export function ThreeJobsExplainer({ section }: { section: ThreeJobsExplainerSection }) {
  const JOBS = section.jobs;
  const [selected, setSelected] = useState<JobId | null>(null);
  const [all, setAll] = useState(false);
  const [seen, setSeen] = useState<JobId[]>([]);
  const on = (id: JobId) => all || selected === id;

  return (
    <ExplainerShell
      instruction={section.instruction}
      title={section.title}
      status={seen.length === JOBS.length ? `All ${JOBS.length} explored` : `${seen.length} of ${JOBS.length} explored`}
      actions={
        <button
          type="button"
          aria-pressed={all}
          onClick={() => {
            setAll(!all);
            setSelected(null);
            if (!all) setSeen(JOBS.map((j) => j.id));
          }}
          className={`${PILL_BUTTON} ${all ? PILL_ON : PILL_OFF} text-sm`}
        >
          Show all three
        </button>
      }
      onReset={() => {
        setSelected(null);
        setAll(false);
        setSeen([]);
      }}
    >
      <ProductWindow product="Gym help">
        <div className="bg-demo-bubble p-loose">
          <p className="m-0 max-w-xl rounded-card border border-demo-border bg-demo-surface px-default py-snug text-lg leading-loose">
            {JOBS.map((j) => (
              <button
                key={j.id}
                type="button"
                aria-pressed={on(j.id)}
                onClick={() => {
                  setSelected(j.id);
                  setAll(false);
                  setSeen((s) => (s.includes(j.id) ? s : [...s, j.id]));
                }}
                className={`mr-1 cursor-pointer rounded-input px-1 text-left underline decoration-demo-brand decoration-dotted underline-offset-[5px] transition-colors duration-150 ease-out motion-reduce:transition-none ${
                  on(j.id) ? 'bg-demo-brand-subtle' : 'hover:bg-demo-bubble'
                } ${seen.length === 0 && j.id === JOBS[0].id ? 'explainer-nudge' : ''}`}
              >
                {j.words}
              </button>
            ))}
          </p>
        </div>
      </ProductWindow>

      <div aria-live="polite" className="flex min-h-[7.5rem] flex-col gap-tight">
        {JOBS.filter((j) => on(j.id)).map((j) => (
          <div key={j.id} className="explainer-fade flex items-baseline gap-snug rounded-input border border-border-primary bg-surface-primary px-default py-snug leading-relaxed">
            <span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-pill bg-accent-primary text-sm font-bold text-text-on-accent">
              {JOBS.indexOf(j) + 1}
            </span>
            <span>
              <span className="font-bold">{j.job}.</span> <span className="text-text-secondary">{j.why}</span>
            </span>
          </div>
        ))}
        {!all && !selected && (
          <p className="m-0 leading-relaxed text-text-secondary">
            {section.emptyNote}
          </p>
        )}
      </div>
    </ExplainerShell>
  );
}
