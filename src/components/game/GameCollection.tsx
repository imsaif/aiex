'use client';

/**
 * Every game on /game (2026-12-19): the homepage's quick game, then a course's
 * Practice rounds split into short games of three or four, each with its own
 * title, so each plays like the homepage one. A course with rounds but no
 * split below appears as one game under its own name, with no other change.
 * Rounds hold JSX, so they are looked up here in the browser rather than
 * passed from the server page.
 */

import { ShipRound } from '@/components/home/ShipRound';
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

type Game = { key: string; label: string; title: string; rounds: ShipRoundData[]; surface: string };

function courseGames(): Game[] {
  return Object.entries(LESSON_ROUNDS).flatMap(([slug, byLesson]) => {
    const course = COURSES[slug];
    const label = `From the course ${course?.name ?? slug}`;
    if (!course) {
      const rounds = Object.values(byLesson);
      return rounds.length ? [{ key: slug, label, title: slug, rounds, surface: `game:${slug}` }] : [];
    }
    return course.games
      .map((g, i) => ({
        key: `${slug}-${i}`,
        label,
        title: g.title,
        rounds: g.lessons.map((l) => byLesson[l]).filter(Boolean),
        surface: `game:${slug}:${i + 1}`,
      }))
      .filter((g) => g.rounds.length > 0);
  });
}

export function GameCollection() {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <ShipRound surface="game" label="The quick game" showCopyLink={false} />
      {courseGames().map((g) => (
        <ShipRound key={g.key} rounds={g.rounds} label={g.label} title={g.title} surface={g.surface} learnFrom="lesson" showCopyLink={false} />
      ))}
    </div>
  );
}
