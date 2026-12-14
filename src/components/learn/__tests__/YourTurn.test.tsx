import { render, screen, fireEvent } from '@testing-library/react';
import { YourTurn } from '../YourTurn';
import { trackAuditEvent } from '@/lib/audit/analytics';
import type { YourTurnData } from '../your-turn/types';

jest.mock('@/lib/audit/analytics', () => ({ trackAuditEvent: jest.fn() }));
const track = trackAuditEvent as jest.Mock;

const DATA: YourTurnData = {
  id: 'c/l',
  prompt: 'What’s the moment?',
  placeholder: 'Customer asks where their order is',
  questions: ['Can we tell what they want without asking?', 'Will they do this again and again?'],
  outcomes: [
    { id: 'button', title: (m) => (m ? `Use a button for “${m}”.` : 'Use a button.'), body: 'One tap.', pattern: { slug: 'conversational-ui', name: 'Conversational UI' } },
    { id: 'chat', title: () => 'Chat earns its place here.', body: 'Let them say it.', pattern: { slug: 'conversational-ui', name: 'Conversational UI' } },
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

  it('shows no outcome until every question is answered', () => {
    render(<YourTurn course="c" lesson="l" />);
    answer(0, true);
    expect(screen.queryByText('Use a button.')).toBeNull();
  });

  it('shows the outcome and records it once', () => {
    render(<YourTurn course="c" lesson="l" />);
    answer(0, true);
    answer(1, false);
    expect(screen.getByText('Use a button.')).toBeInTheDocument();
    expect(track).toHaveBeenCalledTimes(1);
    expect(track).toHaveBeenCalledWith('lesson_your_turn_completed', { course: 'c', lesson: 'l', outcome: 'button' });
    answer(0, false);
    expect(screen.getByText('Chat earns its place here.')).toBeInTheDocument();
    expect(track).toHaveBeenCalledTimes(1);
  });

  it('never sends the typed moment', () => {
    render(<YourTurn course="c" lesson="l" />);
    fireEvent.change(screen.getByLabelText('What’s the moment?'), { target: { value: 'secret thing' } });
    answer(0, true);
    answer(1, true);
    expect(JSON.stringify(track.mock.calls)).not.toContain('secret thing');
    expect(screen.getByText('Use a button for “secret thing”.')).toBeInTheDocument();
  });

  it('reads well with the moment left blank', () => {
    render(<YourTurn course="c" lesson="l" />);
    answer(0, true);
    answer(1, true);
    const title = screen.getByText('Use a button.').textContent ?? '';
    expect(title).not.toMatch(/“”|''|\s{2}/);
  });

  it('Check another clears answers and text', () => {
    render(<YourTurn course="c" lesson="l" />);
    fireEvent.change(screen.getByLabelText('What’s the moment?'), { target: { value: 'x' } });
    answer(0, true);
    answer(1, true);
    fireEvent.click(screen.getByRole('button', { name: 'Check another' }));
    expect(screen.getByLabelText('What’s the moment?')).toHaveValue('');
    expect(screen.queryByText(/Use a button/)).toBeNull();
    screen.getAllByRole('button', { name: /^(Yes|No)/ }).forEach((b) => expect(b).toHaveAttribute('aria-pressed', 'false'));
  });

  it('marks yes/no as pressed buttons', () => {
    render(<YourTurn course="c" lesson="l" />);
    answer(0, true);
    expect(screen.getAllByRole('button', { name: /^Yes/ })[0]).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('button', { name: /^No/ })[0]).toHaveAttribute('aria-pressed', 'false');
  });

  it('puts focus back in the moment field after Check another', () => {
    render(<YourTurn course="c" lesson="l" />);
    answer(0, true);
    answer(1, true);
    fireEvent.click(screen.getByRole('button', { name: 'Check another' }));
    expect(document.activeElement).toBe(screen.getByLabelText('What’s the moment?'));
  });

  it('keeps the typed moment out of what screen readers re-announce', () => {
    const { container } = render(<YourTurn course="c" lesson="l" />);
    answer(0, true);
    answer(1, true);
    fireEvent.change(screen.getByLabelText('What’s the moment?'), { target: { value: 'typing now' } });
    const live = container.querySelector('[aria-live]') as HTMLElement;
    expect(live.textContent).not.toContain('typing now');
    expect(live.textContent).toContain('Use a button.');
    expect(screen.getByText('Use a button for “typing now”.')).toBeInTheDocument();
  });
});
