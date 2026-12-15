import { render, screen } from '@testing-library/react';
import { LessonPractice } from '../LessonPractice';

describe('LessonPractice', () => {
  it('groups the activities under one Practice label', () => {
    render(
      <LessonPractice>
        <p>Round</p>
        <p>Check</p>
      </LessonPractice>,
    );
    const block = screen.getByRole('region', { name: 'Practice' });
    expect(block).toHaveTextContent('Practice');
    expect(block).toHaveTextContent('Round');
    expect(block).toHaveTextContent('Check');
  });

  it('renders nothing when a lesson has no activities', () => {
    const { container } = render(
      <LessonPractice>
        {null}
        {false}
      </LessonPractice>,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
