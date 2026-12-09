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

import Image from 'next/image';
import Link from 'next/link';
import { ClaudeMark } from '@/components/icons/ClaudeMark';
import type { ReactNode } from 'react';
import { PATTERN_COUNT } from '@/data/pattern-count';
import type { NewsHeadline } from '@/lib/newsletter/headlines';

type Tone = 'dark' | 'light';

const EXAMPLE_PRODUCTS = [
  { name: 'ChatGPT', file: 'openai.svg', tilt: '-rotate-3' },
  { name: 'Notion', file: 'notion.svg', tilt: 'rotate-2' },
  { name: 'Figma', file: 'figma.svg', tilt: '-rotate-2' },
  { name: 'Perplexity', file: 'perplexity.svg', tilt: 'rotate-3' },
];

const COURSE_TOOLS = [
  // One per course at /guides.
  { name: 'Claude Code', logo: null, tilt: '-rotate-6' },
  { name: 'Claude Design', logo: '/images/logos/simple-icons/claude-design.svg', tilt: 'rotate-2' },
  { name: 'Cursor', logo: '/images/logos/simple-icons/cursor.svg', tilt: '-rotate-3' },
  { name: 'GitHub Copilot', logo: '/images/logos/simple-icons/githubcopilot.svg', tilt: 'rotate-3' },
  { name: 'GitHub', logo: '/images/logos/simple-icons/github.svg', tilt: '-rotate-2' },
];


function Tile({
  href,
  tone,
  tag,
  title,
  body,
  action,
  sketch,
  footer,
  centered = false,
  wide = false,
}: {
  href: string;
  tone: Tone;
  tag?: string;
  title: string;
  body: string;
  action: string;
  sketch?: ReactNode;
  /** In-flow content under the button, bleeding to the tile's edges. */
  footer?: ReactNode;
  /** Centred, display-size heading (the news tile). */
  centered?: boolean;
  wide?: boolean;
}) {
  const dark = tone === 'dark';
  return (
    <li className={wide ? 'md:col-span-2' : undefined}>
      <Link
        href={href}
        prefetch={false}
        className={`group relative flex h-full ${wide ? 'min-h-[30rem]' : 'min-h-[26rem]'} flex-col overflow-hidden rounded-modal border p-roomy transition-shadow duration-200 ease-out hover:shadow-card-hover motion-reduce:transition-none md:p-12 ${
          dark ? 'border-text-primary bg-text-primary' : 'border-border-primary bg-surface-primary'
        }`}
      >
        <span
          className={`relative z-10 flex flex-col gap-snug pb-loose ${
            centered ? 'mx-auto max-w-2xl items-center pt-loose text-center md:pt-roomy' : wide ? 'md:max-w-md' : 'md:max-w-xs'
          }`}
        >
          {tag && (
            <span
              className={`self-start rounded-pill border px-snug py-1 text-sm font-medium ${
                dark ? 'border-background-primary/30 text-background-primary' : 'border-border-primary text-text-secondary'
              }`}
            >
              {tag}
            </span>
          )}
          <span className={`${centered ? 'type-display text-balance' : 'type-h2'} ${dark ? 'text-background-primary' : 'text-text-primary'}`}>{title}</span>
          <span className={`type-body ${dark ? 'text-background-primary/80' : 'text-text-secondary'}`}>{body}</span>
        </span>
        <span
          className={`relative z-10 mt-auto inline-flex items-center gap-tight rounded-pill ${centered ? 'self-center' : 'self-start'} px-loose py-snug pt-snug text-base font-semibold transition-transform duration-200 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 ${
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
        {footer}
      </Link>
    </li>
  );
}

/**
 * Two crossed news tapes (2026-12-09, after newsroom27.framer.website): a
 * navy tape scrolling real story headlines from the latest issues, crossed by
 * a grey tape scrolling the other way. Each tape holds two copies of its
 * list so the loop is seamless; hovering the card pauses both, reduced motion
 * holds them still. Decorative: the whole tile is one link named by its title.
 */
function Tape({
  items,
  dark,
  className,
  reverse = false,
  label,
}: {
  items: string[];
  dark: boolean;
  className: string;
  reverse?: boolean;
  /** A fixed label at the tape's left end, with a live dot (after the reference's "Breaking"). */
  label?: string;
}) {
  const row = (
    <span className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className="inline-flex shrink-0 items-center gap-default pr-default">
          <span>{t}</span>
          {/* The aiux heart as the separator, the site's own mark. */}
          <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={`h-3.5 w-3.5 shrink-0 ${dark ? 'text-background-primary/50' : 'text-text-primary/40'}`}>
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
          </svg>
        </span>
      ))}
    </span>
  );
  return (
    <span
      className={`absolute -left-8 -right-8 flex overflow-hidden py-snug text-lg font-bold tracking-tight shadow-card ${
        dark ? 'bg-text-primary text-background-primary' : 'border-y-2 border-text-primary bg-background-tertiary text-text-primary'
      } ${className}`}
    >
      {label && (
        <span
          className={`absolute inset-y-0 left-0 z-dropdown flex items-center gap-tight border-r pl-14 pr-default md:pl-20 ${
            dark ? 'border-background-primary/20 bg-text-primary' : 'border-text-primary/20 bg-background-tertiary'
          }`}
        >
          <span className="news-live-dot h-2 w-2 shrink-0 rounded-pill bg-status-error" />
          {label}
        </span>
      )}
      <span
        className={`news-ticker-track flex w-max whitespace-nowrap ${reverse ? 'news-ticker-reverse' : ''}`}
        style={{ animationDuration: `${Math.max(36, items.length * 8)}s` }}
      >
        {row}
        {row}
      </span>
    </span>
  );
}

function NewsTapes({ headlines }: { headlines: NewsHeadline[] }) {
  const stories = headlines.map((h) => h.title);
  const labels = ['AI product design news', 'Daily', 'Free', 'What shipped this week', 'aiux'];
  return (
    <span aria-hidden className="relative -mx-roomy -mb-roomy mt-12 block h-48 md:-mx-12 md:-mb-12 md:h-60">
      <Tape items={labels} dark={false} reverse className="top-1/2 -translate-y-1/2 rotate-[4deg]" />
      <Tape items={stories} dark label="Latest" className="top-1/2 -translate-y-1/2 rotate-[-4deg]" />
    </span>
  );
}

export function ExploreTiles({ headlines = [] }: { headlines?: NewsHeadline[] }) {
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
              {/* Products the pattern examples come from (exampleProducts counts 40+ names). */}
              <span className="absolute bottom-12 right-10 flex flex-col items-end gap-tight">
                <span className="text-sm text-background-primary/70">Examples from 30+ AI products</span>
                <span className="flex items-center">
                  {EXAMPLE_PRODUCTS.map((t, i) => (
                    <span
                      key={t.name}
                      className={`tool-shake pointer-events-auto -ml-tight flex h-14 w-14 items-center justify-center rounded-input border border-border-primary bg-background-secondary ${t.tilt}`}
                      style={{ zIndex: i, animationDelay: `${i * 60}ms` }}
                    >
                      <Image src={`/images/logos/simple-icons/${t.file}`} alt="" width={28} height={28} className="h-7 w-7 opacity-70 brightness-0 dark:invert" />
                    </span>
                  ))}
                </span>
              </span>
            </>
          }
        />
        <Tile
          href="/guides"
          tone="light"
          tag="Free · no signup"
          title="Free courses for designers."
          body="Hands-on paths for Claude Code, Claude Design, Cursor, GitHub Copilot and GitHub."
          action="Browse courses"
          sketch={
            <>
              {/* The tools the courses cover, as app icons. */}
              <span className="absolute bottom-12 right-10 flex items-center">
                {COURSE_TOOLS.map((t, i) => (
                  <span
                    key={t.name}
                    className={`tool-shake pointer-events-auto -ml-tight flex h-14 w-14 items-center justify-center rounded-input border border-border-primary bg-background-secondary ${t.tilt}`}
                    style={{ zIndex: i, animationDelay: `${i * 60}ms` }}
                  >
                    {t.logo ? (
                      <Image src={t.logo} alt="" width={28} height={28} className="h-7 w-7 opacity-70 brightness-0 dark:invert" />
                    ) : (
                      <ClaudeMark className="h-7 w-7 text-text-secondary" />
                    )}
                  </span>
                ))}
              </span>
            </>
          }
        />
        <Tile
          wide
          href="/news"
          tone="light"
          title="AI product design news."
          body="What shipped in AI products, what matters to designers, and why. Every day, free."
          action="Read the latest"
          centered
          footer={headlines.length > 0 ? <NewsTapes headlines={headlines} /> : undefined}
        />
      </ul>
    </nav>
  );
}
