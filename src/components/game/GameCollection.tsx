'use client';

/**
 * Every game on /game (2026-12-19), as a deck of cards; a card opens its game
 * in a dialog. The homepage's quick game first, then a course's
 * Practice rounds split into short games of three or four, each with its own
 * title, so each plays like the homepage one. A course with rounds but no
 * split below appears as one game under its own name, with no other change.
 * Rounds hold JSX, so they are looked up here in the browser rather than
 * passed from the server page.
 */

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Dialog } from '@/components/ui/Dialog';
import { ShipRound } from '@/components/home/ShipRound';
import { SHIP_ROUNDS } from '@/components/home/ship-rounds';
import { LESSON_ROUNDS } from '@/components/learn/lesson-rounds';
import type { ShipRoundData } from '@/components/ship/types';

// Card icons, Lucide-style strokes on a 24x24 grid.
const ICONS = {
  quick: ['M13 2 3 14h9l-1 8 10-12h-9l1-8z'],
  chat: ['M7.9 20A9 9 0 1 0 4 16.1L2 22z'],
  conversation: ['M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z', 'M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1'],
  stakes: ['M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z', 'M12 8v4', 'M12 16h.01'],
} as const;
type IconName = keyof typeof ICONS;

/** level: 1 to 3, shown as difficulty dots on the card. */
/** scene: one line saying who the player is and what app the screens belong to. */
type CourseGames = { name: string; scene: string; games: { title: string; icon: IconName; level: number; lessons: string[] }[] };

// How each course's rounds are grouped, by lesson slug, in lesson order.
const COURSES: Record<string, CourseGames> = {
  'conversational-ui-guide': {
    name: 'Build a Conversational UI',
    scene: 'You’re a gym member using its app’s help chat. Each round shows two versions of the same moment.',
    games: [
      {
        title: 'First impressions',
        icon: 'chat',
        level: 1,
        lessons: [
          'what-is-conversational-ui-and-what-it-isnt',
          'anatomy-of-a-chat-interface',
          'building-message-bubbles-in-react',
          'typing-indicators-and-streaming-responses',
        ],
      },
      {
        title: 'Keep them talking',
        icon: 'conversation',
        level: 2,
        lessons: [
          'suggested-prompts-and-conversation-starters',
          'managing-conversation-context',
          'error-handling-and-fallback-design',
          'voice-interface-design-patterns',
        ],
      },
      {
        title: 'High stakes',
        icon: 'stakes',
        level: 3,
        lessons: [
          'accessibility-in-conversational-ui',
          'putting-it-all-together-architecture-checklist',
          'agentic-conversational-ui-when-ai-takes-actions',
        ],
      },
    ],
  },
};

type Game = { key: string; label: string; title: string; rounds: ShipRoundData[]; surface: string; course: boolean; icon: IconName; level: number; scene?: string };

function allGames(): Game[] {
  const quick: Game = {
    key: 'quick',
    label: 'Start here',
    title: 'Warm-up',
    rounds: SHIP_ROUNDS,
    surface: 'game',
    course: false,
    scene: 'Each round puts you in a different AI app and shows two versions of the same moment.',
    icon: 'quick',
    level: 1,
  };
  const fromCourses = Object.entries(LESSON_ROUNDS).flatMap(([slug, byLesson]) => {
    const course = COURSES[slug];
    const label = `From the course ${course?.name ?? slug}`;
    if (!course) {
      const rounds = Object.values(byLesson);
      return rounds.length ? [{ key: slug, label, title: slug, rounds, surface: `game:${slug}`, course: true, icon: 'chat' as IconName, level: 2 }] : [];
    }
    return course.games
      .map((g, i) => ({
        key: `${slug}-${i}`,
        label,
        title: g.title,
        rounds: g.lessons.map((l) => byLesson[l]).filter(Boolean),
        surface: `game:${slug}:${i + 1}`,
        course: true,
        scene: course.scene,
        icon: g.icon,
        level: g.level,
      }))
      .filter((g) => g.rounds.length > 0);
  });
  return [quick, ...fromCourses];
}

// Each card's look, in deck order: the first is the dark "start here" card,
// the rest white with a tinted icon tile; each sits at a slight tilt.
const CARD_LOOKS = [
  { card: 'bg-text-primary text-background-primary border-text-primary', tile: 'bg-background-primary/15', rule: 'border-background-primary/25', tilt: '-rotate-2' },
  { card: 'bg-surface-primary text-text-primary border-text-primary', tile: 'bg-demo-brand-subtle', rule: 'border-border-primary', tilt: 'rotate-1' },
  { card: 'bg-surface-primary text-text-primary border-text-primary', tile: 'bg-background-tertiary', rule: 'border-border-primary', tilt: '-rotate-1' },
  { card: 'bg-surface-primary text-text-primary border-text-primary', tile: 'bg-accent-subtle', rule: 'border-border-primary', tilt: 'rotate-2' },
];

// What this browser remembers: each game's best score and the patterns
// collected (a pattern is collected by picking its round right). Kept in
// localStorage only; nothing is sent to us.
const STORE_KEY = 'aiux-game';
type Progress = { best: Record<string, number>; collected: string[] };
const EMPTY: Progress = { best: {}, collected: [] };

function readProgress(): Progress {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORE_KEY) ?? 'null');
    return saved && typeof saved === 'object' ? { best: saved.best ?? {}, collected: saved.collected ?? [] } : EMPTY;
  } catch {
    return EMPTY;
  }
}

/** The game's icon on a soft tile. */
function CardIcon({ name, tile }: { name: IconName; tile: string }) {
  return (
    <span aria-hidden className={`flex h-24 w-24 items-center justify-center rounded-modal ${tile}`}>
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[name].map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  );
}

export function GameCollection() {
  const games = allGames();
  // Every pattern the games cover, once each, in the order they first appear.
  const patterns = Array.from(new Map(games.flatMap((g) => g.rounds).map((r) => [r.pattern.slug, r.pattern])).values());

  // The game being played, in a dialog over the deck; null when none is open.
  const [open, setOpen] = useState<string | null>(null);
  const game = games.find((g) => g.key === open) ?? null;

  // Read after the first render, so the server and the browser agree.
  const [progress, setProgress] = useState<Progress>(EMPTY);
  useEffect(() => setProgress(readProgress()), []);

  const finished = (key: string) => (right: ShipRoundData[]) => {
    setProgress((p) => {
      const next: Progress = {
        best: { ...p.best, [key]: Math.max(p.best[key] ?? 0, right.length) },
        collected: Array.from(new Set(p.collected.concat(right.map((r) => r.pattern.slug)))),
      };
      try {
        window.localStorage.setItem(STORE_KEY, JSON.stringify(next));
      } catch {
        // Private mode or storage full: the progress lasts this visit only.
      }
      return next;
    });
  };

  const collected = patterns.filter((p) => progress.collected.includes(p.slug));
  const notYet = patterns.length - collected.length;

  return (
    <div className="flex flex-col gap-12">
      {/* The deck: one card per game, each at a slight tilt like a hand of
          cards; a card opens its game in a dialog (2026-12-19). */}
      <ul aria-label="Games" className="grid grid-cols-1 gap-loose sm:grid-cols-2 lg:grid-cols-4">
        {games.map((g, i) => {
          const look = CARD_LOOKS[i % CARD_LOOKS.length];
          const best = progress.best[g.key];
          return (
            <li key={g.key}>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setOpen(g.key)}
                className={`flex h-full min-h-[22rem] w-full flex-col rounded-modal border-2 p-loose text-left shadow-elevated transition-transform duration-200 ease-out hover:-translate-y-1 hover:rotate-0 motion-reduce:transition-none motion-reduce:rotate-0 ${look.card} ${look.tilt}`}
              >
                <span className="flex items-center justify-between text-sm font-bold">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex gap-1" aria-hidden>
                    {[1, 2, 3].map((d) => (
                      <span
                        key={d}
                        className={`h-2.5 w-2.5 rounded-pill border-2 border-current ${d <= g.level ? 'bg-current' : ''}`}
                      />
                    ))}
                  </span>
                  <span className="sr-only">Difficulty {g.level} of 3</span>
                </span>
                <span className="flex flex-1 items-center justify-center py-loose">
                  <CardIcon name={g.icon} tile={look.tile} />
                </span>
                <span className="flex flex-col gap-1.5">
                  <span className="text-sm font-bold opacity-80">{g.course ? 'Conversational UI' : 'Start here'}</span>
                  <span className="text-2xl font-extrabold leading-tight">{g.title}</span>
                  <span className={`mt-tight flex justify-between border-t pt-tight text-sm font-medium ${look.rule}`}>
                    <span>{g.rounds.length} rounds</span>
                    <span>{best === undefined ? 'Not played' : `Best ${best}/${g.rounds.length}`}</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Patterns collected so far; the rest show as blanks to find. */}
      <section aria-labelledby="collection-heading" className="flex flex-col gap-default rounded-modal border border-border-primary bg-surface-primary p-loose">
        <div className="flex flex-wrap items-baseline justify-between gap-tight">
          <h2 id="collection-heading" className="text-xl font-extrabold text-text-primary">
            Your collection
          </h2>
          <p className="text-base text-text-secondary">
            {collected.length} of {patterns.length} patterns collected
          </p>
        </div>
        {collected.length === 0 && (
          <p className="text-base text-text-secondary">Ship the better screen in a round to collect its pattern.</p>
        )}
        <ul className="flex flex-wrap gap-tight">
          {collected.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/patterns/${p.slug}`}
                className="inline-flex rounded-pill border-2 border-text-primary bg-text-primary px-snug py-tight text-sm font-bold text-background-primary transition-opacity duration-200 hover:opacity-90"
              >
                {p.name}
              </Link>
            </li>
          ))}
          {Array.from({ length: notYet }, (_, i) => (
            <li key={`blank-${i}`}>
              <span className="inline-flex rounded-pill border-2 border-dashed border-border-secondary px-snug py-tight text-sm font-bold text-text-secondary">
                ? Not yet
              </span>
            </li>
          ))}
        </ul>
      </section>

      <Dialog open={game !== null} onClose={() => setOpen(null)} size="xl" bare ariaLabel={game?.title ?? 'Game'}>
        {game && (
          // On phones the game starts below the close button, so they never overlap.
          <div className="relative pt-12 sm:pt-0">
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close the game"
              className="absolute right-default top-default z-dropdown flex h-10 w-10 items-center justify-center rounded-pill text-text-secondary transition-colors duration-200 ease-out hover:bg-background-tertiary hover:text-text-primary motion-reduce:transition-none"
            >
              <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
            {/* key: a fresh game each time a card is picked. */}
            <ShipRound
              key={game.key}
              rounds={game.rounds}
              label=""
              title={game.title}
              surface={game.surface}
              learnFrom={game.course ? 'lesson' : 'pattern'}
              showCopyLink={false}
              scene={game.scene}
              onFinish={finished(game.key)}
            />
          </div>
        )}
      </Dialog>
    </div>
  );
}
