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
    const tabs = screen.getAllByRole('tab');
    expect(tabs[round.good]).toHaveAccessibleName(/ships$/);
    expect(tabs[1 - round.good]).toHaveAccessibleName(/doesn.t ship$/);
  });
});
