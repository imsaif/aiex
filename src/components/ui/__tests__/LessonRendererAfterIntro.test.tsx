import React from 'react';
import { render, screen } from '@testing-library/react';
import LessonRenderer from '../LessonRenderer';

jest.mock('@/components/guides/DynamicPreview', () => ({ DynamicPreview: () => null }));

describe('LessonRenderer afterIntro', () => {
  it('places the extra node straight after the opening intro', () => {
    const { container } = render(
      <LessonRenderer
        sections={[
          { type: 'intro', content: 'Opening line.', icon: 'info' },
          { type: 'text', content: 'Body text.' },
        ]}
        afterIntro={<a href="#try-it">Jump</a>}
      />
    );
    const text = container.textContent ?? '';
    expect(text.indexOf('Opening line.')).toBeLessThan(text.indexOf('Jump'));
    expect(text.indexOf('Jump')).toBeLessThan(text.indexOf('Body text.'));
  });

  it('leaves it out when the lesson does not open with an intro', () => {
    render(<LessonRenderer sections={[{ type: 'text', content: 'Body text.' }]} afterIntro={<a href="#try-it">Jump</a>} />);
    expect(screen.queryByText('Jump')).toBeNull();
  });
});
