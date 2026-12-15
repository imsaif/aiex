import { render, screen, fireEvent } from '@testing-library/react';
import { ShipPair } from '../ShipPair';
import { SHIP_ROUNDS } from '@/components/home/ship-rounds';

const round = SHIP_ROUNDS[0];

describe('ShipPair', () => {
  it('picks only from a ship button or a card, never from the slider row', () => {
    const onPick = jest.fn();
    render(<ShipPair round={round} pick={null} onPick={onPick} />);
    fireEvent.click(screen.getByTestId('ship-slider'));
    expect(onPick).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Ship option B' }));
    expect(onPick).toHaveBeenCalledWith(1);
  });

  it('shows verdicts on both screens after a pick', () => {
    render(<ShipPair round={round} pick={0} onPick={() => {}} />);
    expect(screen.getByText(round.verdicts[0])).toBeInTheDocument();
    expect(screen.getByText(round.verdicts[1])).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ship option A' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Ship option B' })).toBeDisabled();
  });

  it('labels the tabs with the outcome after a pick', () => {
    render(<ShipPair round={round} pick={round.good} onPick={() => {}} />);
    expect(screen.queryAllByRole('tab')).toHaveLength(0);
    const tabs = screen.getAllByRole('button', { name: /^[AB]: / });
    expect(tabs[round.good]).toHaveAccessibleName(/ships$/);
    expect(tabs[1 - round.good]).toHaveAccessibleName(/doesn.t ship$/);
  });

  it('says the verdict under each screen, outside the app window', () => {
    render(<ShipPair round={round} pick={round.good} onPick={() => {}} />);
    const mine = screen.getByText('Your pick');
    expect(mine.closest('button')).toBeNull();
    expect(screen.getByText('Ships').closest('button')).toBeNull();
    expect(screen.getByText('Doesn’t ship').closest('button')).toBeNull();
  });

  it('celebrates a right pick with a small burst', () => {
    render(<ShipPair round={round} pick={round.good} onPick={() => {}} />);
    expect(screen.getByTestId('ship-burst')).toBeInTheDocument();
  });

  it('does not celebrate a wrong pick', () => {
    render(<ShipPair round={round} pick={(1 - round.good) as 0 | 1} onPick={() => {}} />);
    expect(screen.queryByTestId('ship-burst')).toBeNull();
  });

  it('can put the notes under the screens instead of on them', () => {
    const { container } = render(<ShipPair round={round} pick={round.good} onPick={() => {}} notesBelow />);
    expect(container.querySelector('[data-cursor-point]')).toBeNull();
    const note = screen.getByText(new RegExp(round.notes[round.good][0].text));
    expect(note.closest('button')).toBeNull();
  });

  it('puts the lesson note on the same line as the verdict', () => {
    render(<ShipPair round={round} pick={round.good} onPick={() => {}} notesBelow />);
    const note = screen.getByText(new RegExp(round.notes[round.good][0].text));
    expect(note.closest('p')!.textContent).toMatch(/^Ships/);
  });
});

describe('ShipPair phone screen buttons', () => {
  it('marks the screen in view with aria-current, not a fake tab', () => {
    render(<ShipPair round={round} pick={null} onPick={() => {}} />);
    expect(screen.queryByRole('tablist')).toBeNull();
    expect(screen.getByRole('button', { name: 'Show screen A' })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('button', { name: 'Show screen B' })).not.toHaveAttribute('aria-current');
  });
});
