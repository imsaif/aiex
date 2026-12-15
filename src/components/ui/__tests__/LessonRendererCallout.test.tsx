import React from 'react';
import { render } from '@testing-library/react';
import LessonRenderer from '../LessonRenderer';
import type { LessonSection } from '@/types/lesson';

describe('LessonRenderer callout icon', () => {
  it('centres a larger icon against the whole callout', () => {
    const { container } = render(
      <LessonRenderer
        sections={[{ type: 'callout', calloutType: 'warning', title: 'Signs', content: 'Body.' } as LessonSection]}
      />,
    );
    const row = container.querySelector('svg')!.closest('.flex.items-center.gap-snug');
    expect(row).not.toBeNull();
    expect(container.querySelector('[data-callout-icon]')!.className).toContain('[&>svg]:h-8');
  });
});
