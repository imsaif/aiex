/**
 * "Your turn" checks for Building Conversational UI, one per lesson 1 to 11,
 * keyed by lesson slug (2026-12-14). Questions come from each lesson's main
 * rule; outcomes give advice, never a score.
 */

import type { YourTurnData } from './types';

export const CONVERSATIONAL_UI_YOUR_TURNS: Record<string, YourTurnData> = {};
