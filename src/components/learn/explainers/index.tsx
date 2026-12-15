/**
 * Lesson explainers by id (2026-12-15). A lesson places one with
 * `{ type: 'explainer', explainer: '<id>', ...text }` in guides.ts, where the
 * table it replaces used to be. The text stays in guides.ts so the guide
 * search reads it; the component only draws the made-up product screen.
 */

import type { ExplainerSection } from '@/types/lesson';
import { FiveDecisionsExplainer } from './FiveDecisionsExplainer';
import { FourWaysExplainer } from './FourWaysExplainer';
import { SixPartsExplainer } from './SixPartsExplainer';
import { ThreeJobsExplainer } from './ThreeJobsExplainer';

export function LessonExplainer({ section }: { section: ExplainerSection }) {
  switch (section.explainer) {
    case 'four-ways-in':
      return <FourWaysExplainer section={section} />;
    case 'six-parts':
      return <SixPartsExplainer section={section} />;
    case 'three-jobs':
      return <ThreeJobsExplainer section={section} />;
    case 'five-decisions':
      return <FiveDecisionsExplainer section={section} />;
    default:
      return null;
  }
}
