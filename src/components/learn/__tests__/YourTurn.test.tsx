import { render, screen, fireEvent } from '@testing-library/react';
import { YourTurn } from '../YourTurn';
import { trackAuditEvent } from '@/lib/audit/analytics';
import type { YourTurnData } from '../your-turn/types';

jest.mock('@/lib/audit/analytics', () => ({ trackAuditEvent: jest.fn() }));
const track = trackAuditEvent as jest.Mock;

const DATA: YourTurnData = {
  id: 'c/l',
  prompt: 'Think of one moment in your product where people might chat.',
  questions: ['Can we tell what they want without asking?', 'Will they do this again and again?'],
  outcomes: [
    { id: 'button', title: 'Use a button.', body: 'One tap.', pattern: { slug: 'conversational-ui', name: 'Conversational UI' } },
    { id: 'chat', title: 'Chat earns its place here.', body: 'Let them say it.', pattern: { slug: 'conversational-ui', name: 'Conversational UI' } },
  ],
  decide: ([clear]) => (clear ? 'button' : 'chat'),
};

jest.mock('../your-turn', () => ({
  getYourTurn: (course: string, lesson: string) => (course === 'c' && lesson === 'l' ? DATA : null),
}));

const answer = (q: number, yes: boolean) =>
  fireEvent.click(screen.getAllByRole('button', { name: yes ? /^Yes/ : /^No/ })[q]);

describe('YourTurn', () => {
  beforeEach(() => track.mockClear());

  it('renders nothing for a lesson without one', () => {
    const { container } = render(<YourTurn course="c" lesson="none" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('asks the reader to think of a case, with no text box', () => {
    render(<YourTurn course="c" lesson="l" />);
    expect(screen.getByText('Think of one moment in your product where people might chat.')).toBeInTheDocument();
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('shows no outcome until every question is answered', () => {
    render(<YourTurn course="c" lesson="l" />);
    answer(0, true);
    expect(screen.queryByText('Use a button.')).toBeNull();
  });

  it('shows the outcome and records it once', () => {
    render(<YourTurn course="c" lesson="l" />);
    answer(0, true);
    answer(1, false);
    expect(screen.getAllByText('Use a button.').length).toBeGreaterThan(0);
    expect(track).toHaveBeenCalledTimes(1);
    expect(track).toHaveBeenCalledWith('lesson_your_turn_completed', { course: 'c', lesson: 'l', outcome: 'button' });
    answer(0, false);
    expect(screen.getAllByText('Chat earns its place here.').length).toBeGreaterThan(0);
    expect(track).toHaveBeenCalledTimes(1);
  });

  it('Check another clears the answers and keeps focus in the check', () => {
    render(<YourTurn course="c" lesson="l" />);
    answer(0, true);
    answer(1, true);
    fireEvent.click(screen.getByRole('button', { name: 'Check another' }));
    expect(screen.queryByText('Use a button.')).toBeNull();
    screen.getAllByRole('button', { name: /^(Yes|No)/ }).forEach((b) => expect(b).toHaveAttribute('aria-pressed', 'false'));
    expect(document.activeElement).toBe(screen.getByRole('region', { name: 'Check one of yours' }));
  });

  it('announces the advice in a polite live region', () => {
    const { container } = render(<YourTurn course="c" lesson="l" />);
    answer(0, true);
    answer(1, true);
    expect(container.querySelector('[aria-live="polite"]')?.textContent).toContain('Use a button.');
  });

  it('marks yes/no as pressed buttons', () => {
    render(<YourTurn course="c" lesson="l" />);
    answer(0, true);
    expect(screen.getAllByRole('button', { name: /^Yes/ })[0]).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('button', { name: /^No/ })[0]).toHaveAttribute('aria-pressed', 'false');
  });

  // The Practice block carries the label now (2026-12-15).
  it('has no Your turn label of its own', () => {
    render(<YourTurn course="c" lesson="l" />);
    expect(screen.queryByText('Your turn')).toBeNull();
  });
});
