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

  it('gives icon tables a narrower label column and matching line spacing', () => {
    const { container } = render(
      <LessonRenderer
        sections={[
          { type: 'table', rows: [{ label: 'One click', content: 'A.', icon: 'click' }] } as LessonSection,
          { type: 'table', rows: [{ label: 'Plain', content: 'B.' }] } as LessonSection,
        ]}
      />,
    );
    const [iconDl, plainDl] = [...container.querySelectorAll('dl')];
    // One shared label column sized to the longest label, so short labels sit close
    // and long ones get room, with every row's divider in the same place.
    expect(iconDl.className).toContain('md:grid-cols-[fit-content(26rem)_minmax(0,1fr)]');
    expect(iconDl.querySelector('div')!.className).toContain('md:grid-cols-subgrid');
    const [withIcons, plain] = [iconDl, plainDl].map((dl) => dl.querySelector('div')!);
    expect(withIcons.className).not.toContain('2fr');
    expect(plain.className).toContain('md:grid-cols-[minmax(180px,2fr)_minmax(0,3fr)]');
    expect(container.querySelector('dt')!.className).toContain('leading-relaxed');
    const [iconDt, plainDt] = [...container.querySelectorAll('dt')];
    expect(iconDt.className).toContain('items-center');
    expect(plainDt.className).not.toContain('items-center');
  });
});
