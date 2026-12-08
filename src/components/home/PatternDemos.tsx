/**
 * "Each pattern has a working demo" (2026-12-08). Brought back from the old
 * SocialProof block at Imran's request: three pattern cards with a looping
 * example from a real product, each linking to that pattern's page and its
 * live demo. Restyled onto the token contract; the "Interactive" tag is
 * sentence case, no longer an all-caps label.
 *
 * Media go through OptimizedMedia, which waits until the card is near the
 * screen and plays the video version where one exists.
 */

import Link from 'next/link';
import OptimizedMedia from '@/components/ui/OptimizedMedia';
import { PATTERN_COUNT } from '@/data/pattern-count';

const PATTERN_DEMOS = [
  {
    slug: 'contextual-assistance',
    title: 'Contextual Assistance',
    blurb: 'Gmail Smart Compose finishes the sentence you were writing.',
    media: '/images/examples/Smart-compose_Taco_Tuesday.gif',
  },
  {
    slug: 'trust-calibration',
    title: 'Trust Calibration',
    blurb: 'Reject suggestions and watch AI confidence pull back.',
    media: '/images/examples/notion-ai.gif',
  },
  {
    slug: 'mixed-initiative-control',
    title: 'Mixed-Initiative Control',
    blurb: 'Click any field. AI yields and keeps writing the others.',
    media: '/images/examples/figma-ai-design.gif',
  },
];

function Arrow() {
  return (
    <svg
      aria-hidden
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function PatternDemos() {
  return (
    <section data-cursor-stop aria-labelledby="demos-heading" className="flex flex-col gap-loose">
      <div className="flex max-w-2xl flex-col gap-snug">
        <h2 id="demos-heading" className="type-h2" style={{ color: 'var(--text-hero)' }}>
          Learn to design AI by trying it
        </h2>
        <p className="type-body text-text-secondary">Try real AI features, then design yours the same way.</p>
      </div>
      <ul className="grid gap-loose md:grid-cols-3">
        {PATTERN_DEMOS.map((d) => (
          <li key={d.slug}>
            <Link
              href={`/patterns/${d.slug}`}
              prefetch={false}
              className="group flex h-full flex-col overflow-hidden rounded-card border border-border-primary bg-surface-primary transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-text-primary hover:shadow-card-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span className="relative block aspect-video overflow-hidden bg-background-tertiary">
                <OptimizedMedia
                  src={d.media}
                  alt={`${d.title} demo`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-full w-full"
                />
                <span className="absolute left-snug top-snug z-dropdown inline-flex items-center gap-1 rounded-pill bg-background-primary px-tight py-0.5 text-sm font-medium text-text-primary shadow-card">
                  <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Interactive
                </span>
              </span>
              <span className="flex flex-1 flex-col gap-tight p-loose">
                <span className="text-lg font-bold text-text-primary">{d.title}</span>
                <span className="text-sm leading-snug text-text-secondary">{d.blurb}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-snug text-sm font-semibold text-text-primary">
                  Try the demo
                  <Arrow />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/patterns"
        prefetch={false}
        className="group inline-flex items-center gap-1.5 self-start text-base font-semibold text-text-primary"
      >
        See all {PATTERN_COUNT} patterns
        <Arrow />
      </Link>
    </section>
  );
}
