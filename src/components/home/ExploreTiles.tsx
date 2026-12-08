/**
 * "Keep exploring" as large tiles (2026-12-08), modelled on the feature tiles
 * on uxuiopen.com but kept to the site's own navy and white: a heading, one
 * line, a button, and a small sketch of the product peeking out of the
 * bottom-right corner. No cursors of their own: the four homepage cursors
 * (CanvasCursors) already gather around this section.
 *
 * Each tile is one link, so the "button" is a styled span. Sketches are
 * aria-hidden and only shown from md up, where the tile has room for them;
 * they lift a little on hover. CSS transitions only (homepage performance
 * rule).
 */

import Link from 'next/link';
import type { ReactNode } from 'react';
import { PATTERN_COUNT } from '@/data/pattern-count';

type Tone = 'dark' | 'light';

/** A small white card, the building block of every sketch. */
function Card({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span
      className={`absolute flex flex-col gap-tight rounded-card border border-border-primary bg-surface-primary p-default text-left text-sm text-text-primary shadow-card ${className}`}
    >
      {children}
    </span>
  );
}

const Bar = ({ w }: { w: string }) => <span className={`block h-2 rounded-pill bg-border-primary ${w}`} />;

function Tile({
  href,
  tone,
  tag,
  title,
  body,
  action,
  sketch,
  wide = false,
}: {
  href: string;
  tone: Tone;
  tag: string;
  title: string;
  body: string;
  action: string;
  sketch: ReactNode;
  wide?: boolean;
}) {
  const dark = tone === 'dark';
  return (
    <li className={wide ? 'md:col-span-2' : undefined}>
      <Link
        href={href}
        prefetch={false}
        className={`group relative flex h-full min-h-[26rem] flex-col overflow-hidden rounded-modal border p-roomy transition-shadow duration-200 ease-out hover:shadow-card-hover motion-reduce:transition-none md:p-12 ${
          dark ? 'border-text-primary bg-text-primary' : 'border-border-primary bg-surface-primary'
        }`}
      >
        <span className={`relative z-10 flex flex-col gap-snug ${wide ? 'md:max-w-md' : 'md:max-w-xs'}`}>
          <span
            className={`self-start rounded-pill border px-snug py-1 text-sm font-medium ${
              dark ? 'border-background-primary/30 text-background-primary' : 'border-border-primary text-text-secondary'
            }`}
          >
            {tag}
          </span>
          <span className={`type-h2 ${dark ? 'text-background-primary' : 'text-text-primary'}`}>{title}</span>
          <span className={`type-body ${dark ? 'text-background-primary/80' : 'text-text-secondary'}`}>{body}</span>
        </span>
        <span
          className={`relative z-10 mt-auto inline-flex items-center gap-tight self-start rounded-pill px-loose py-snug pt-snug text-base font-semibold transition-transform duration-200 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 ${
            dark ? 'bg-background-primary text-text-primary' : 'bg-text-primary text-background-primary'
          }`}
        >
          {action}
          <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden transition-transform duration-300 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 md:block"
        >
          {sketch}
        </span>
      </Link>
    </li>
  );
}

export function ExploreTiles() {
  return (
    <nav data-cursor-stop aria-labelledby="explore-heading" className="flex flex-col gap-loose">
      <h2 id="explore-heading" className="type-h2" style={{ color: 'var(--text-hero)' }}>
        Keep exploring
      </h2>
      <ul className="grid gap-loose md:grid-cols-2">
        <Tile
          href="/patterns"
          tone="dark"
          tag={`${PATTERN_COUNT} patterns`}
          title="Browse the pattern library."
          body="Real examples from ChatGPT, Claude, Copilot and more, each with a working demo."
          action="Explore patterns"
          sketch={
            <>
              <Card className="-bottom-8 right-24 w-44 rotate-[-5deg]">
                <span className="font-semibold">87% sure</span>
                <span className="block h-2 rounded-pill bg-border-primary">
                  <span className="block h-2 w-4/5 rounded-pill bg-text-primary" />
                </span>
                <span className="text-text-secondary">Confidence Visualization</span>
              </Card>
              <Card className="-bottom-12 -right-6 w-48 rotate-[4deg]">
                <span className="font-semibold">Archive 214 emails?</span>
                <span className="flex gap-tight">
                  <span className="rounded-pill bg-text-primary px-snug py-0.5 text-background-primary">Archive</span>
                  <span className="rounded-pill border border-border-primary px-snug py-0.5">See list</span>
                </span>
                <span className="text-text-secondary">Intent Preview</span>
              </Card>
            </>
          }
        />
        <Tile
          href="/guides"
          tone="light"
          tag="Free · no signup"
          title="Free courses for designers."
          body="Hands-on paths for Claude Code, Cursor and GitHub Copilot."
          action="Browse courses"
          sketch={
            <>
              <Card className="-bottom-8 right-8 w-56 rotate-[3deg]">
                <span className="text-text-secondary">Step 2 of 8</span>
                <span className="font-semibold">Add a Stop button</span>
                <span className="font-medium text-text-primary">✓ Nice, that works</span>
              </Card>
              <span className="absolute bottom-36 right-8 rotate-[-6deg] rounded-pill border border-text-primary bg-background-primary px-default py-1 text-sm font-semibold text-text-primary shadow-card">
                Claude Code
              </span>
            </>
          }
        />
        <Tile
          wide
          href="/news"
          tone="light"
          tag="Newsletter"
          title="AI product design news."
          body="What shipped in AI products this week, and the newsletter that sends it to you."
          action="Read the latest"
          sketch={
            <>
              <Card className="-bottom-6 right-72 w-72 rotate-[-3deg]">
                <span className="text-text-secondary">This week</span>
                <span className="font-semibold">A new way to show sources</span>
                <Bar w="w-full" />
                <Bar w="w-3/4" />
              </Card>
              <Card className="bottom-10 right-10 w-64 rotate-[4deg]">
                <span className="text-text-secondary">Pattern of the week</span>
                <span className="font-semibold">Graceful Handoff</span>
                <Bar w="w-2/3" />
              </Card>
            </>
          }
        />
      </ul>
    </nav>
  );
}
