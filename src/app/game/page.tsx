import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ShipRound } from '@/components/home/ShipRound';

// The game on its own address (2026-12-19), so a shared link gets the
// game's own preview card instead of the homepage's. Same game as the
// homepage section.
const TITLE = 'The AIUX game: which screen would you ship?';
const DESCRIPTION = 'Four quick rounds. Pick the AI screen you would ship, then see your score and what to learn next.';
const URL = 'https://www.aiuxdesign.guide/game';
const IMAGE = '/api/og/game';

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
        <ShipRound />
      </div>
      <Footer />
    </main>
  );
}
