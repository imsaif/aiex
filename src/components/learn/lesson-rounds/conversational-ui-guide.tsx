/**
 * "Which screen would you ship?" rounds for Building Conversational UI, one
 * per lesson, keyed by lesson slug (2026-12-14). Lesson 12, the bridge to
 * the Evals course, has none. Each round's id is
 * `conversational-ui-guide/<lesson slug>`; the registry test checks it.
 */

import type { ShipRoundData } from '@/components/ship/types';

export const CONVERSATIONAL_UI_ROUNDS: Record<string, ShipRoundData> = {};
