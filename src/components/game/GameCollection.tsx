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

import { useState } from 'react';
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

type CourseGames = { name: string; games: { title: string; icon: IconName; lessons: string[] }[] };

// How each course's rounds are grouped, by lesson slug, in lesson order.
const COURSES: Record<string, CourseGames> = {
  'conversational-ui-guide': {
    name: 'Build a Conversational UI',
    games: [
      {
        title: 'First impressions',
        icon: 'chat',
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
        lessons: [
          'accessibility-in-conversational-ui',
          'putting-it-all-together-architecture-checklist',
          'agentic-conversational-ui-when-ai-takes-actions',
        ],
      },
    ],
  },
};

type Game = { key: string; label: string; title: string; rounds: ShipRoundData[]; surface: string; course: boolean; icon: IconName };

function allGames(): Game[] {
  const quick: Game = {
    key: 'quick',
    label: 'Start here',
    title: 'Warm-up',
    rounds: SHIP_ROUNDS,
    surface: 'game',
    course: false,
    icon: 'quick',
  };
  const fromCourses = Object.entries(LESSON_ROUNDS).flatMap(([slug, byLesson]) => {
    const course = COURSES[slug];
    const label = `From the course ${course?.name ?? slug}`;
    if (!course) {
      const rounds = Object.values(byLesson);
      return rounds.length ? [{ key: slug, label, title: slug, rounds, surface: `game:${slug}`, course: true, icon: 'chat' as IconName }] : [];
    }
    return course.games
      .map((g, i) => ({
        key: `${slug}-${i}`,
        label,
        title: g.title,
        rounds: g.lessons.map((l) => byLesson[l]).filter(Boolean),
        surface: `game:${slug}:${i + 1}`,
        course: true,
        icon: g.icon,
      }))
      .filter((g) => g.rounds.length > 0);
  });
  return [quick, ...fromCourses];
}

/** The game's icon on a soft tile. */
function CardIcon({ name }: { name: IconName }) {
  return (
    <span aria-hidden className="flex h-12 w-12 items-center justify-center rounded-card bg-background-tertiary text-text-primary">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[name].map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  );
}

export function GameCollection() {
  const games = allGames();
  // The game being played, in a dialog over the deck; null when none is open.
  const [open, setOpen] = useState<string | null>(null);
  const game = games.find((g) => g.key === open) ?? null;

  return (
    <>
      {/* The deck: one card per game, in a row. Picking one opens it in a
          dialog, so the deck stays put underneath (2026-12-19). */}
      <ul aria-label="Games" className="grid grid-cols-2 gap-default lg:grid-cols-4">
        {games.map((g) => (
          <li key={g.key}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpen(g.key)}
              className="flex h-full min-h-[14rem] w-full flex-col justify-between gap-loose rounded-card border border-border-primary bg-surface-primary p-loose text-left shadow-card transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-text-primary hover:shadow-elevated motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <CardIcon name={g.icon} />
              <span className="flex flex-col gap-tight">
                <span className="text-sm font-medium text-text-secondary">{g.course ? 'Conversational UI course' : 'Start here'}</span>
                <span className="text-xl font-bold leading-tight text-text-primary">{g.title}</span>
                <span className="text-sm text-text-secondary">{g.rounds.length} rounds</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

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
              label={game.label}
              title={game.title}
              surface={game.surface}
              learnFrom={game.course ? 'lesson' : 'pattern'}
              showCopyLink={false}
            />
          </div>
        )}
      </Dialog>
    </>
  );
}
