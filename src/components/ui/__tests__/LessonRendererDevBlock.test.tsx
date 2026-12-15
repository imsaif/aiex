import React from 'react';
import { render, screen } from '@testing-library/react';
import LessonRenderer from '../LessonRenderer';
import type { LessonSection } from '@/types/lesson';

jest.mock('@/components/guides/DynamicPreview', () => ({ DynamicPreview: () => <div>Live preview</div> }));

const SECTIONS = [
  { type: 'intro', content: 'Opening.', icon: 'info' },
  { type: 'code', language: 'tsx', title: 'Bubble.tsx', code: 'const a = 1;' },
  { type: 'text', content: 'Middle text.' },
  { type: 'code', language: 'tsx', title: 'Second.tsx', code: 'const b = 2;' },
] as unknown as LessonSection[];

describe('LessonRenderer collapseCode', () => {
  it('gathers code into one closed For your developer block after the text', () => {
    const { container } = render(<LessonRenderer sections={SECTIONS} collapseCode />);
    const details = container.querySelectorAll('details');
    expect(details).toHaveLength(1);
    expect(details[0]).not.toHaveAttribute('open');
    expect(screen.getByText('For your developer')).toBeInTheDocument();
    expect(details[0].textContent).toContain('const a = 1;');
    expect(details[0].textContent).toContain('const b = 2;');
    const text = container.textContent ?? '';
    expect(text.indexOf('Middle text.')).toBeLessThan(text.indexOf('For your developer'));
  });

  it('leaves lessons alone without the option', () => {
    const { container } = render(<LessonRenderer sections={SECTIONS} />);
    expect(container.querySelector('details')).toBeNull();
  });

  it('adds no block when there is no code', () => {
    const { container } = render(
      <LessonRenderer sections={[{ type: 'text', content: 'Only text.' }] as unknown as LessonSection[]} collapseCode />,
    );
    expect(container.querySelector('details')).toBeNull();
  });
});
