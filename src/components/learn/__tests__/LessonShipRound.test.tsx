import { render, screen, fireEvent } from '@testing-library/react';
import { LessonShipRound } from '../LessonShipRound';
import { trackAuditEvent } from '@/lib/audit/analytics';
import type { ShipRoundData } from '@/components/ship/types';

jest.mock('@/lib/audit/analytics', () => ({ trackAuditEvent: jest.fn() }));
const track = trackAuditEvent as jest.Mock;

const ROUND: ShipRoundData = {
  id: 'c/l',
  topic: 'Test',
  setup: 'Someone asks a question.',
  scene: { icon: [], place: 'An app', moment: 'Someone asks a question.' },
  screens: [<span key="a">Screen A</span>, <span key="b">Screen B</span>],
  labels: ['First screen', 'Second screen'],
  verdicts: ['A is worse.', 'B is better.'],
  notes: [[], []],
  good: 1,
  pattern: { slug: 'conversational-ui', name: 'Conversational UI' },
};

jest.mock('../lesson-rounds', () => ({
  getLessonRound: (course: string, lesson: string) => (course === 'c' && lesson === 'l' ? ROUND : null),
}));

describe('LessonShipRound', () => {
  beforeEach(() => track.mockClear());

  it('renders nothing for a lesson without a round', () => {
    const { container } = render(<LessonShipRound course="c" lesson="none" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('records a lesson pick with course, lesson and attempt', () => {
    render(<LessonShipRound course="c" lesson="l" />);
    fireEvent.click(screen.getByRole('button', { name: 'Ship option A' }));
    expect(track).toHaveBeenCalledWith('ship_round_picked', {
      surface: 'lesson',
      round: 'c/l',
      course: 'c',
      lesson: 'l',
      correct: false,
      attempt: 1,
    });
    expect(screen.getByText('That one has a problem.')).toBeInTheDocument();
  });

  it('Try again resets the reveal and counts the next pick as attempt 2', () => {
    render(<LessonShipRound course="c" lesson="l" />);
    fireEvent.click(screen.getByRole('button', { name: 'Ship option A' }));
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(screen.queryByText('That one has a problem.')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ship option B' }));
    expect(track).toHaveBeenLastCalledWith('ship_round_picked', expect.objectContaining({ correct: true, attempt: 2 }));
    expect(screen.getByText('Good call.')).toBeInTheDocument();
  });

  it('links the pattern after a pick', () => {
    render(<LessonShipRound course="c" lesson="l" />);
    fireEvent.click(screen.getByRole('button', { name: 'Ship option B' }));
    expect(screen.getByRole('link', { name: 'The pattern: Conversational UI' })).toHaveAttribute('href', '/patterns/conversational-ui');
  });

  it('has no skip button', () => {
    render(<LessonShipRound course="c" lesson="l" />);
    expect(screen.queryByRole('button', { name: /skip/i })).toBeNull();
  });
});

describe('LessonShipRound focus', () => {
  it('moves focus to Try again after a pick', () => {
    render(<LessonShipRound course="c" lesson="l" />);
    fireEvent.click(screen.getByRole('button', { name: 'Ship option A' }));
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Try again' }));
  });

  // The Practice block carries the label now (2026-12-15).
  it('has no Try it label of its own', () => {
    render(<LessonShipRound course="c" lesson="l" />);
    expect(screen.queryByText('Try it')).toBeNull();
  });
});
