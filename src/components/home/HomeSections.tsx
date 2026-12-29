'use client';

/**
 * Everything on the homepage below the hero and the airline showcase
 * (2026-12-08). Replaced SocialProof, which still sold the screenshot audit
 * under a skills hero and promised an "AI mentor" whose routes were removed
 * in PR #179.
 *
 * Order: the "which screen would you ship?" game, large tiles onward, and a
 * closing button that opens the same skills dialog as the hero. The audit
 * explainer moved into the airline showcase above (2026-12-18), which told
 * the same airline story.
 */

import { ShipRound } from './ShipRound';
import { ClosingCta } from './ClosingCta';
import { CanvasCursors } from './CanvasCursors';
import { ExploreTiles } from './ExploreTiles';
import type { NewsHeadline } from '@/lib/newsletter/headlines';

export function HomeSections({ onStart, headlines = [] }: { onStart: () => void; headlines?: NewsHeadline[] }) {
  return (
    <div className="relative overflow-x-clip border-t border-border-primary bg-background-console bg-dot-pattern">
      <CanvasCursors />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-16 px-4 py-16 sm:px-6 md:gap-32 md:py-24">
        {/* #game: an in-page anchor to the game; shared links use /game. */}
        <div id="game" className="scroll-mt-24">
          <ShipRound compact />
        </div>

        <ExploreTiles headlines={headlines} />

        <ClosingCta onStart={onStart} />
      </div>
    </div>
  );
}
