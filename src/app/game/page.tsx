import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { GameCollection } from '@/components/game/GameCollection';
import { CopyGameLink } from '@/components/game/CopyGameLink';
import { SHIP_ROUNDS } from '@/components/home/ship-rounds';
import { LESSON_ROUNDS } from '@/components/learn/lesson-rounds';

// The game on its own address (2026-12-19), so a shared link gets the
// game's own preview card instead of the homepage's. The homepage game
// first, then a longer game for each course with Practice rounds.
const TITLE = 'The AIUX game: how good is your eye for AI design?';
const DESCRIPTION = 'Two AI screens, and only one gets it right. Pick the one you would ship, round by round, and see how many patterns you can spot.';
const URL = 'https://www.aiuxdesign.guide/game';
const IMAGE = '/api/og/game';
// Rounds across every game: the homepage four plus each course's.
const ROUNDS = SHIP_ROUNDS.length + Object.values(LESSON_ROUNDS).reduce((n, c) => n + Object.keys(c).length, 0);

export const metadata: Metadata = {
  title: `${TITLE} | aiuxdesign.guide`,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'AI UX Design Guide',
    type: 'website',
    images: [{ url: IMAGE, width: 1200, height: 630, alt: 'Which screen would you ship? Two AI answers, A and B.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
  alternates: { canonical: URL },
};

export default function GamePage() {
  return (
    <main className="min-h-screen bg-background-console bg-dot-pattern text-text-primary">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <header className="mb-12 flex flex-col items-center gap-default text-center md:mb-16">
          <p className="rounded-pill bg-text-primary px-snug py-1.5 text-sm font-bold text-background-primary">
            The AIUX game
          </p>
          <h1 className="type-h1 max-w-3xl text-balance" style={{ color: 'var(--text-hero)' }}>
            How good is your eye for AI design?
          </h1>
          <p className="type-body max-w-xl text-balance text-text-secondary">
            {ROUNDS} rounds. Each shows two AI screens, and only one gets it right. Pick the one you&apos;d ship and see
            how many patterns you can spot.
          </p>
          <CopyGameLink />
        </header>
        <GameCollection />
      </div>
      <Footer />
    </main>
  );
}
