import React from 'react';
import { render, screen } from '@testing-library/react';
import LessonRenderer from '../LessonRenderer';
import type { LessonSection } from '@/types/lesson';

describe('LessonRenderer table row icons', () => {
  it('shows a decorative icon beside a row label when the row names one', () => {
    const { container } = render(
      <LessonRenderer
        sections={[
          {
            type: 'table',
            rows: [
              { label: 'One click', content: 'A.', icon: 'click' },
              { label: 'Plain', content: 'B.' },
            ],
          } as LessonSection,
        ]}
      />,
    );
    const rows = container.querySelectorAll('dt');
    expect(rows[0].querySelector('svg')).not.toBeNull();
    expect(rows[0].querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(rows[1].querySelector('svg')).toBeNull();
    expect(screen.getByText('One click')).toBeInTheDocument();
  });

  it('has icons for the question rows too', () => {
    const { container } = render(
      <LessonRenderer
        sections={[
          {
            type: 'table',
            rows: [
              { label: 'Q1', content: 'A.', icon: 'see' },
              { label: 'Q2', content: 'B.', icon: 'repeat' },
              { label: 'Q3', content: 'C.', icon: 'risk' },
            ],
          } as LessonSection,
        ]}
      />,
    );
    container.querySelectorAll('dt').forEach((dt) => expect(dt.querySelector('svg')).not.toBeNull());
  });
});
