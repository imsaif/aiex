/** The "Your turn" check for a lesson, by course and lesson slug (2026-12-14). */

import type { YourTurnData } from './types';
import { CONVERSATIONAL_UI_YOUR_TURNS } from './conversational-ui-guide';

export const YOUR_TURNS: Record<string, Record<string, YourTurnData>> = {
  'conversational-ui-guide': CONVERSATIONAL_UI_YOUR_TURNS,
};

export function getYourTurn(course: string, lesson: string): YourTurnData | null {
  return YOUR_TURNS[course]?.[lesson] ?? null;
}
