/**
 * The round shown at the end of a lesson, by course and lesson slug
 * (2026-12-14). A lesson without one simply shows nothing extra.
 */

import type { ShipRoundData } from '@/components/ship/types';
import { CONVERSATIONAL_UI_ROUNDS } from './conversational-ui-guide';

export const LESSON_ROUNDS: Record<string, Record<string, ShipRoundData>> = {
  'conversational-ui-guide': CONVERSATIONAL_UI_ROUNDS,
};

export function getLessonRound(courseSlug: string, lessonSlug: string): ShipRoundData | null {
  return LESSON_ROUNDS[courseSlug]?.[lessonSlug] ?? null;
}
