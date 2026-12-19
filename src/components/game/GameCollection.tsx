'use client';

/**
 * Every game on /game (2026-12-19): the homepage's quick game, then a course's
 * Practice rounds split into short games of three or four, each with its own
 * title, so each plays like the homepage one. A course with rounds but no
 * split below appears as one game under its own name, with no other change.
 * Rounds hold JSX, so they are looked up here in the browser rather than
 * passed from the server page.
 */

import { useRef, useState } from 'react';
import { ShipRound } from '@/components/home/ShipRound';
import { SHIP_ROUNDS } from '@/components/home/ship-rounds';
import { LESSON_ROUNDS } from '@/components/learn/lesson-rounds';
import type { ShipRoundData } from '@/components/ship/types';

type CourseGames = { name: string; games: { title: string; lessons: string[] }[] };

// How each course's rounds are grouped, by lesson slug, in lesson order.
const COURSES: Record<string, CourseGames> = {
  'conversational-ui-guide': {
    name: 'Build a Conversational UI',
    games: [
      {
        title: 'Chat basics',
        lessons: [
          'what-is-conversational-ui-and-what-it-isnt',
          'anatomy-of-a-chat-interface',
          'building-message-bubbles-in-react',
          'typing-indicators-and-streaming-responses',
        ],
      },
      {
        title: 'Keeping the conversation going',
        lessons: [
          'suggested-prompts-and-conversation-starters',
          'managing-conversation-context',
          'error-handling-and-fallback-design',
          'voice-interface-design-patterns',
        ],
      },
      {
        title: 'When the stakes go up',
        lessons: [
          'accessibility-in-conversational-ui',
          'putting-it-all-together-architecture-checklist',
          'agentic-conversational-ui-when-ai-takes-actions',
        ],
      },
    ],
  },
};

type Game = { key: string; label: string; title: string; rounds: ShipRoundData[]; surface: string; course: boolean };

function allGames(): Game[] {
  const quick: Game = {
    key: 'quick',
    label: 'The quick game',
    title: 'Which screen would you ship?',
    rounds: SHIP_ROUNDS,
    surface: 'game',
    course: false,
  };
  const fromCourses = Object.entries(LESSON_ROUNDS).flatMap(([slug, byLesson]) => {
    const course = COURSES[slug];
    const label = `From the course ${course?.name ?? slug}`;
    if (!course) {
      const rounds = Object.values(byLesson);
      return rounds.length ? [{ key: slug, label, title: slug, rounds, surface: `game:${slug}`, course: true }] : [];
    }
    return course.games
      .map((g, i) => ({
        key: `${slug}-${i}`,
        label,
        title: g.title,
        rounds: g.lessons.map((l) => byLesson[l]).filter(Boolean),
        surface: `game:${slug}:${i + 1}`,
        course: true,
      }))
      .filter((g) => g.rounds.length > 0);
  });
  return [quick, ...fromCourses];
}

/** Two small screens, A and B, so each card reads as this game at a glance. */
function CardMark() {
  return (
    <span aria-hidden className="flex gap-tight">
      {['A', 'B'].map((l) => (
        <span
          key={l}
          className="flex h-12 w-10 items-start justify-end rounded-input border border-border-primary bg-surface-primary p-1"
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-pill bg-text-primary text-xs font-bold leading-none text-background-primary">
            {l}
          </span>
        </span>
      ))}
    </span>
  );
}

export function GameCollection() {
  const games = allGames();
  const [open, setOpen] = useState(games[0].key);
  const game = games.find((g) => g.key === open) ?? games[0];
  const gameRef = useRef<HTMLDivElement>(null);

  const choose = (key: string) => {
    setOpen(key);
    // Bring the opened game into view, under the deck.
    window.requestAnimationFrame(() => gameRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  return (
    <div className="flex flex-col gap-roomy md:gap-12">
      {/* The deck: one card per game, in a row; the open one is raised. */}
      <ul aria-label="Games" className="grid grid-cols-2 gap-default lg:grid-cols-4">
        {games.map((g) => {
          const isOpen = g.key === game.key;
          return (
            <li key={g.key}>
              <button
                type="button"
                aria-pressed={isOpen}
                onClick={() => choose(g.key)}
                className={`flex h-full min-h-[14rem] w-full flex-col justify-between gap-loose rounded-card border p-loose text-left transition-[transform,box-shadow,border-color] duration-200 ease-out motion-reduce:transition-none ${
                  isOpen
                    ? 'border-text-primary bg-surface-primary shadow-elevated -translate-y-1 motion-reduce:translate-y-0'
                    : 'border-border-primary bg-surface-primary shadow-card hover:-translate-y-1 hover:border-text-primary motion-reduce:hover:translate-y-0'
                }`}
              >
                <CardMark />
                <span className="flex flex-col gap-tight">
                  <span className="text-sm font-medium text-text-secondary">{g.course ? 'Conversational UI course' : 'Start here'}</span>
                  <span className="text-xl font-bold leading-tight text-text-primary">{g.course ? g.title : 'The quick game'}</span>
                  <span className="text-sm text-text-secondary">
                    {g.rounds.length} rounds{isOpen ? ', playing below' : ''}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div ref={gameRef} className="scroll-mt-24">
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
    </div>
  );
}
