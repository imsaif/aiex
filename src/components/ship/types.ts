import type { ReactNode } from 'react';
import type { SketchPath } from './scene-icons';

/** A short mark pinned on a screen once the reader has picked, at x/y as a share of the screen. */
export type ShipNote = { text: string; x: string; y: string };

/** One "Which screen would you ship?" round, on the homepage or at the end of a lesson. */
export type ShipRoundData = {
  id: string;
  /** Short name for what the round is about, shown as "Round 1 of 4 · Topic". */
  topic: string;
  /** One line saying what is happening in the screens; shown in the lessons. */
  setup: string;
  /** The same moment as a picture and a few words; shown in the game. */
  scene: { icon: SketchPath[]; place: string; moment: string };
  screens: [ReactNode, ReactNode];
  labels: [string, string];
  verdicts: [string, string];
  notes: [ShipNote[], ShipNote[]];
  /** Index of the screen that uses the pattern. */
  good: 0 | 1;
  pattern: { slug: string; name: string };
};
