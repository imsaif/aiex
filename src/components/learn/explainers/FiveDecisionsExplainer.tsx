'use client';

/**
 * Lesson 3, "Five decisions": a recipe help chat that gets every decision
 * wrong; the reader fixes them one at a time and watches the same words get
 * easier to read (2026-12-15). Replaces the table. Tapping a fixed decision
 * breaks it again, so the reader can compare.
 *
 * The wording lives in guides.ts; only the made-up chat is drawn here.
 */

import { useState } from 'react';
import { CheckIcon } from '@heroicons/react/24/outline';

import type { FiveDecisionsExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, ProductWindow } from './ExplainerShell';

type DecisionId = FiveDecisionsExplainerSection['decisions'][number]['id'];

const MESSAGES: { me: boolean; text: string; rich?: boolean }[] = [
  { me: true, text: 'Can I use olive oil instead of butter?' },
  { me: false, text: 'Yes. Use about three-quarters as much oil as butter.' },
  { me: false, text: 'It works best in quick breads and muffins.' },
  { me: true, text: 'And for the chocolate chip cookies?' },
  {
    me: false,
    rich: true,
    text: 'For the cookies: butter 1 cup becomes olive oil ¾ cup, white sugar becomes brown sugar, and bake 10 minutes instead of 12. Want me to add these to your shopping list?',
  },
];

const SWAPS = [
  ['Butter, 1 cup', 'Olive oil, ¾ cup'],
  ['White sugar', 'Brown sugar'],
  ['Bake 12 min', 'Bake 10 min'],
];

function RichReply() {
  return (
    <div className="flex flex-col gap-tight">
      <span className="font-medium">Swaps for the cookies</span>
      <div className="overflow-hidden rounded-input border border-demo-border bg-demo-surface text-sm">
        {SWAPS.map(([from, to]) => (
          <div key={from} className="flex justify-between gap-snug border-b border-demo-border px-snug py-1.5 last:border-b-0">
            <span className="text-demo-muted">{from}</span>
            <span className="font-bold">{to}</span>
          </div>
        ))}
      </div>
      <span className="self-start rounded-pill border border-demo-brand-border bg-demo-surface px-snug py-1 text-sm font-medium text-demo-brand-strong">
        Add to shopping list
      </span>
    </div>
  );
}

export function FiveDecisionsExplainer({ section }: { section: FiveDecisionsExplainerSection }) {
  const DECISIONS = section.decisions;
  const [fixed, setFixed] = useState<DecisionId[]>([]);
  const ok = (id: DecisionId) => fixed.includes(id);
  const toggle = (id: DecisionId) => setFixed((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  const firstOpen = DECISIONS.find((d) => !ok(d.id));

  return (
    <ExplainerShell
      instruction={section.instruction}
      title={section.title}
      status={fixed.length === DECISIONS.length ? section.doneStatus : `${fixed.length} of ${DECISIONS.length} fixed`}
      actions={
        <button
          type="button"
          onClick={() => setFixed(DECISIONS.map((d) => d.id))}
          className={`${PILL_BUTTON} ${PILL_OFF} text-sm`}
        >
          Fix all
        </button>
      }
      onReset={() => setFixed([])}
    >
      <div className="flex flex-col gap-loose md:flex-row md:items-start">
        {/* The made-up chat: it only shows the result, so nothing in it is tappable. */}
        <div className="pointer-events-none md:w-[24rem] md:flex-none">
          <ProductWindow product="Recipe help">
            <div className="flex min-h-[22rem] flex-col p-snug">
              {MESSAGES.map((m, i) => {
                const prev = MESSAGES[i - 1];
                const gap = !prev ? '' : !ok('spacing') ? 'mt-1' : prev.me === m.me ? 'mt-tight' : 'mt-default';
                const right = m.me && ok('side');
                const filled = m.me && ok('colour');
                return (
                  <div key={m.text} className={`flex ${right ? 'justify-end' : 'justify-start'} ${gap}`}>
                    <div
                      className={`rounded-card px-snug py-tight text-sm leading-relaxed transition-colors duration-200 ease-out motion-reduce:transition-none ${
                        ok('width') ? 'max-w-[75%]' : 'max-w-full'
                      } ${filled ? 'bg-demo-brand text-demo-on-brand' : 'bg-demo-bubble text-demo-text'}`}
                    >
                      {m.rich && ok('rich') ? <RichReply /> : m.text}
                    </div>
                  </div>
                );
              })}
            </div>
          </ProductWindow>
        </div>

        <div role="group" aria-label="The five decisions" className="flex min-w-0 flex-1 flex-col gap-tight">
          {DECISIONS.map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={ok(d.id)}
              onClick={() => toggle(d.id)}
              className={`flex w-full cursor-pointer items-start gap-snug rounded-card border px-default py-snug text-left transition-colors duration-150 ease-out motion-reduce:transition-none ${
                ok(d.id) ? 'border-accent-primary bg-surface-secondary' : 'border-border-secondary bg-surface-primary hover:border-demo-brand-border'
              } ${fixed.length === 0 && firstOpen?.id === d.id ? 'explainer-nudge' : ''}`}
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-pill border-2 ${
                  ok(d.id) ? 'border-accent-primary bg-accent-primary text-text-on-accent' : 'border-border-secondary'
                }`}
              >
                {ok(d.id) && <CheckIcon className="h-4 w-4" />}
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="font-bold text-text-primary">{d.name}</span>
                <span className="text-sm leading-relaxed text-text-secondary">{ok(d.id) ? d.right : d.wrong}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </ExplainerShell>
  );
}
