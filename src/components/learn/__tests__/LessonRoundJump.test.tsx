import { render, screen, fireEvent } from '@testing-library/react';
import { LessonRoundJump } from '../LessonRoundJump';
import { trackAuditEvent } from '@/lib/audit/analytics';

jest.mock('@/lib/audit/analytics', () => ({ trackAuditEvent: jest.fn() }));

describe('LessonRoundJump', () => {
  it('jumps to the round and records the tap', () => {
    render(<LessonRoundJump course="c" lesson="l" />);
    const link = screen.getByRole('link', { name: /Try it first: which screen would you ship?/ });
    expect(link).toHaveAttribute('href', '#try-it');
    fireEvent.click(link);
    expect(trackAuditEvent).toHaveBeenCalledWith('ship_round_jump_clicked', { course: 'c', lesson: 'l', from: 'intro' });
  });

  it('has a card version for the On this page column', () => {
    render(<LessonRoundJump course="c" lesson="l" variant="rail" />);
    const link = screen.getByRole('link', { name: /which screen would you ship/i });
    expect(link).toHaveAttribute('href', '#try-it');
    fireEvent.click(link);
    expect(trackAuditEvent).toHaveBeenLastCalledWith('ship_round_jump_clicked', { course: 'c', lesson: 'l', from: 'rail' });
  });
});
