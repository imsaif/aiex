import { render, screen, fireEvent, within } from '@testing-library/react';
import { LessonExplainer } from '..';
import { getGuideBySlug } from '@/data/guides';
import type { ExplainerSection } from '@/types/lesson';

// Real lesson data, so the tests also catch a lesson that loses its explainer.
const course = getGuideBySlug('conversational-ui-guide');
const explainers = (course?.lessons ?? []).flatMap((l) =>
  (l.sections ?? []).filter((s): s is ExplainerSection => s.type === 'explainer'),
);
const byId = (id: ExplainerSection['explainer']) => {
  const s = explainers.find((e) => e.explainer === id);
  if (!s) throw new Error(`No ${id} explainer in the course`);
  return s;
};

describe('Lesson explainers', () => {
  it('lessons 1 and 2 carry the three explainers', () => {
    expect(explainers.map((e) => e.explainer).sort()).toEqual(['four-ways-in', 'six-parts', 'three-jobs']);
  });

  it('four ways in: each way tried is counted, and Reset starts over', () => {
    const section = byId('four-ways-in');
    render(<LessonExplainer section={section} />);
    expect(screen.getByText(`1 of ${section.modes.length} tried`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: section.modes[3].label }));
    expect(screen.getByRole('button', { name: section.modes[3].label })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(section.modes[3].fit)).toBeInTheDocument();
    expect(screen.getByText(`2 of ${section.modes.length} tried`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByText(`1 of ${section.modes.length} tried`)).toBeInTheDocument();
  });

  it('six parts: a wrong tap gives a hint, the right one is found, and Reset clears it', () => {
    const section = byId('six-parts');
    render(<LessonExplainer section={section} />);
    expect(screen.getByText(section.parts[0].ask)).toBeInTheDocument();
    expect(screen.getByText(`0 of ${section.parts.length} found`)).toBeInTheDocument();

    const screenButtons = () =>
      within(screen.getByRole('figure')).getAllByRole('button').filter((b) => !/Reset|Next question|Finish|Start again/.test(b.textContent ?? ''));

    // Tap every part on the screen: all but one are wrong for the first question.
    let wrongTaps = 0;
    for (const b of screenButtons()) {
      fireEvent.click(b);
      if (screen.queryByText('Found it')) break;
      expect(screen.getByText('Not quite.')).toBeInTheDocument();
      expect(screen.getByText(section.parts[0].hint)).toBeInTheDocument();
      wrongTaps += 1;
    }
    // The first question's answer is not the first part on the screen.
    expect(wrongTaps).toBeGreaterThan(0);
    expect(screen.getByText('Found it')).toBeInTheDocument();
    expect(screen.getByText(section.parts[0].name)).toBeInTheDocument();
    expect(screen.getByText(`1 of ${section.parts.length} found`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByText(`0 of ${section.parts.length} found`)).toBeInTheDocument();
  });

  it('three jobs: tapping words shows their job, Show all three shows every job, Reset empties it', () => {
    const section = byId('three-jobs');
    render(<LessonExplainer section={section} />);
    expect(screen.getByText(section.emptyNote)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: section.jobs[1].words }));
    expect(screen.getByText(`${section.jobs[1].job}.`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Show all three' }));
    for (const j of section.jobs) expect(screen.getByText(`${j.job}.`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByText(section.emptyNote)).toBeInTheDocument();
  });
});
