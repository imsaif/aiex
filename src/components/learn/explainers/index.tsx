/**
 * Lesson explainers by id (2026-12-15). A lesson places one with
 * `{ type: 'explainer', explainer: '<id>', ...text }` in guides.ts, where the
 * table it replaces used to be. The text stays in guides.ts so the guide
 * search reads it; the component only draws the made-up product screen.
 */

import type { ExplainerSection } from '@/types/lesson';
import { FiveDecisionsExplainer } from './FiveDecisionsExplainer';
import { FollowsAlongExplainer } from './FollowsAlongExplainer';
import { FourWaysExplainer } from './FourWaysExplainer';
import { SixPartsExplainer } from './SixPartsExplainer';
import { SuggestionsInUseExplainer } from './SuggestionsInUseExplainer';
import { ThreeJobsExplainer } from './ThreeJobsExplainer';
import { WatchTheWaitExplainer } from './WatchTheWaitExplainer';
import { WhenItFailsExplainer } from './WhenItFailsExplainer';
import { WhoDecidesExplainer } from './WhoDecidesExplainer';
import { VoiceLoopExplainer } from './VoiceLoopExplainer';
import { FourMomentsExplainer } from './FourMomentsExplainer';
import { ReadAloudExplainer } from './ReadAloudExplainer';
import { OtherWaysExplainer } from './OtherWaysExplainer';
import { LaunchCheckExplainer } from './LaunchCheckExplainer';
import { MarkAnswersExplainer } from './MarkAnswersExplainer';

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
    case 'watch-the-wait':
      return <WatchTheWaitExplainer section={section} />;
    case 'follows-along':
      return <FollowsAlongExplainer section={section} />;
    case 'suggestions-in-use':
      return <SuggestionsInUseExplainer section={section} />;
    case 'when-it-fails':
      return <WhenItFailsExplainer section={section} />;
    case 'who-decides':
      return <WhoDecidesExplainer section={section} />;
    case 'voice-loop':
      return <VoiceLoopExplainer section={section} />;
    case 'four-moments':
      return <FourMomentsExplainer section={section} />;
    case 'read-aloud':
      return <ReadAloudExplainer section={section} />;
    case 'other-ways':
      return <OtherWaysExplainer section={section} />;
    case 'launch-check':
      return <LaunchCheckExplainer section={section} />;
    case 'mark-answers':
      return <MarkAnswersExplainer section={section} />;
    default:
      return null;
  }
}
