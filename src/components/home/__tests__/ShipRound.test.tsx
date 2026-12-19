import fs from 'fs';
import path from 'path';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ShipRound } from '../ShipRound';
import { SHIP_ROUNDS } from '../ship-rounds';
import { trackAuditEvent } from '@/lib/audit/analytics';

jest.mock('@/lib/audit/analytics', () => ({ trackAuditEvent: jest.fn() }));
const track = trackAuditEvent as jest.Mock;

const letter = (i: number) => (i === 0 ? 'A' : 'B');
const option = (i: number) => screen.getByRole('button', { name: new RegExp(`^Option ${letter(i)}:`) });

describe('ship rounds data', () => {
  it('links every round to a real pattern', () => {
    for (const r of SHIP_ROUNDS) {
      const dir = path.join(process.cwd(), 'src/data/patterns/patterns', r.pattern.slug);
      expect(fs.existsSync(dir)).toBe(true);
    }
  });

  it('does not always put the good screen on the same side', () => {
    expect(new Set(SHIP_ROUNDS.map((r) => r.good)).size).toBe(2);
  });

  it('has no em-dashes in copy', () => {
    const copy = SHIP_ROUNDS.flatMap((r) => [r.topic, r.setup, r.scene.place, r.scene.moment, ...r.notes.flat().map((n) => n.text), ...r.labels, ...r.verdicts, r.pattern.name]).join(' ');
    expect(copy).not.toMatch(/—/);
  });
});

describe('ShipRound', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const advance = () => act(() => { jest.advanceTimersByTime(500); });

  it('reveals verdicts and the pattern after a pick, and locks the round', () => {
    render(<ShipRound />);
    const first = SHIP_ROUNDS[0];
    const good = option(first.good);
    fireEvent.click(good);
    expect(good).toHaveAttribute('aria-pressed', 'true');
    expect(good).toBeDisabled();
    expect(screen.getByText('Good call.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: `The pattern: ${first.pattern.name}` })).toHaveAttribute(
      'href',
      `/patterns/${first.pattern.slug}`,
    );
    expect(screen.getByRole('button', { name: 'Next question' })).toHaveFocus();
  });

  it('scores across all rounds and restarts', () => {
    render(<ShipRound />);
    const n = SHIP_ROUNDS.length;
    SHIP_ROUNDS.forEach((r, i) => {
      // Pick the good screen in every round except the last.
      fireEvent.click(option(i === n - 1 ? 1 - r.good : r.good));
      fireEvent.click(screen.getByRole('button', { name: i === n - 1 ? 'See your score' : 'Next question' }));
      advance();
    });
    expect(screen.getByTestId('ship-score')).toHaveTextContent(`You picked the pattern ${n - 1} of ${n} times.`);
    expect(screen.queryByTestId('ship-confetti')).toBeNull();
    // The one missed round is suggested as the place to start.
    expect(screen.getByRole('link', { name: new RegExp(`Start with ${SHIP_ROUNDS[n - 1].pattern.name}`) })).toHaveAttribute(
      'href',
      `/patterns/${SHIP_ROUNDS[n - 1].pattern.slug}`,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Play again' }));
    advance();
    expect(screen.getByText(`Question 1 of ${n}: ${SHIP_ROUNDS[0].topic}`)).toBeInTheDocument();
  });

  it('points a perfect score at the courses', () => {
    render(<ShipRound />);
    const n = SHIP_ROUNDS.length;
    SHIP_ROUNDS.forEach((r, i) => {
      fireEvent.click(option(r.good));
      fireEvent.click(screen.getByRole('button', { name: i === n - 1 ? 'See your score' : 'Next question' }));
      advance();
    });
    expect(screen.getByRole('link', { name: /Pick a free course/ })).toHaveAttribute('href', '/guides');
    expect(screen.getByTestId('ship-confetti')).toBeInTheDocument();
  });

  it('lets a player go back, see the earlier answer and change it', () => {
    render(<ShipRound />);
    const [first] = SHIP_ROUNDS;
    fireEvent.click(option(1 - first.good));
    fireEvent.click(screen.getByRole('button', { name: 'Next question' }));
    advance();
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    advance();
    expect(screen.getByText('That one has a problem.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Change answer' }));
    fireEvent.click(option(first.good));
    expect(screen.getByText('Good call.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Go to question 2' }));
    advance();
    expect(screen.getByText(new RegExp(`Question 2 of ${SHIP_ROUNDS.length}`))).toBeInTheDocument();
  });

  describe('recording', () => {
    beforeEach(() => track.mockClear());

    it('records a pick with surface home, round id, correct and attempt 1', () => {
      render(<ShipRound />);
      const first = SHIP_ROUNDS[0];
      fireEvent.click(option(first.good));
      expect(track).toHaveBeenCalledWith('ship_round_picked', { surface: 'home', round: first.id, correct: true, attempt: 1 });
    });

    it('counts attempts after Change answer', () => {
      render(<ShipRound />);
      const first = SHIP_ROUNDS[0];
      fireEvent.click(option(first.good));
      fireEvent.click(screen.getByRole('button', { name: 'Change answer' }));
      fireEvent.click(option(1 - first.good));
      expect(track).toHaveBeenLastCalledWith('ship_round_picked', { surface: 'home', round: first.id, correct: false, attempt: 2 });
    });

    it('records a skip', () => {
      render(<ShipRound />);
      fireEvent.click(screen.getByRole('button', { name: 'Skip' }));
      expect(track).toHaveBeenCalledWith('ship_round_skipped', { surface: 'home', round: SHIP_ROUNDS[0].id });
    });
  });
});
