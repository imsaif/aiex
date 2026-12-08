import fs from 'fs';
import path from 'path';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ShipRound } from '../ShipRound';
import { SHIP_ROUNDS } from '@/data/home/ship-rounds';

describe('ship rounds data', () => {
  it('links every round to a real pattern', () => {
    for (const r of SHIP_ROUNDS) {
      const dir = path.join(process.cwd(), 'src/data/patterns/patterns', r.pattern.slug);
      expect(fs.existsSync(dir)).toBe(true);
    }
  });

  it('does not always put the good reply on the same side', () => {
    expect(new Set(SHIP_ROUNDS.map((r) => r.good)).size).toBe(2);
  });

  it('has no em-dashes in copy', () => {
    expect(JSON.stringify(SHIP_ROUNDS)).not.toMatch(/—/);
  });
});

describe('ShipRound', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const advance = () => act(() => { jest.advanceTimersByTime(500); });

  it('reveals verdicts and the pattern after a pick, and locks the round', () => {
    render(<ShipRound />);
    const first = SHIP_ROUNDS[0];
    const good = screen.getByRole('button', { name: new RegExp(`^Reply ${first.good === 0 ? 'A' : 'B'}`) });
    fireEvent.click(good);
    expect(good).toHaveAttribute('aria-pressed', 'true');
    expect(good).toBeDisabled();
    expect(screen.getByText('Good call.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: `The pattern: ${first.pattern.name}` })).toHaveAttribute(
      'href',
      `/patterns/${first.pattern.slug}`,
    );
    expect(screen.getByRole('button', { name: 'Next round' })).toHaveFocus();
  });

  it('scores across all rounds and restarts', () => {
    render(<ShipRound />);
    SHIP_ROUNDS.forEach((r, i) => {
      // Pick the good reply in every round except the last.
      const want = i === SHIP_ROUNDS.length - 1 ? (1 - r.good) : r.good;
      fireEvent.click(screen.getByRole('button', { name: new RegExp(`^Reply ${want === 0 ? 'A' : 'B'}`) }));
      fireEvent.click(screen.getByRole('button', { name: i === SHIP_ROUNDS.length - 1 ? 'See your score' : 'Next round' }));
      advance();
    });
    expect(screen.getByText(`You picked the pattern ${SHIP_ROUNDS.length - 1} of ${SHIP_ROUNDS.length} times.`)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Play again' }));
    advance();
    expect(screen.getByText('Round 1 of 3')).toBeInTheDocument();
  });
});
