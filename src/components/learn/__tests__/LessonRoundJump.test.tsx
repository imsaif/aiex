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
    expect(trackAuditEvent).toHaveBeenCalledWith('ship_round_jump_clicked', { course: 'c', lesson: 'l' });
  });
});
