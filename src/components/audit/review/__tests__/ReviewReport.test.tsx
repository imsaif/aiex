import { render, screen, fireEvent } from '@testing-library/react';
import { ReviewReport } from '../ReviewReport';
import type { TopGap } from '@/types/audit';

jest.mock('@/lib/audit/analytics', () => ({ trackAuditEvent: jest.fn() }));
import { trackAuditEvent } from '@/lib/audit/analytics';

const gap = (over: Partial<TopGap>): TopGap => ({
  pattern: 'Intent Preview',
  status: 'missing',
  finding: 'It books the new flight straight away.',
  recommendation: 'Show flight, seat and price before booking.',
  resource: null,
  headline: 'It books the flight before showing what changes',
  effort: 'medium',
  ...over,
});

const pack = (over = {}) => ({
  available: true,
  building: false,
  done: false,
  error: null,
  onDownload: jest.fn(),
  ...over,
});

const gaps: TopGap[] = [
  gap({
    uiPreview: {
      before: 'Done! You are booked on Friday.',
      after: 'Move to Friday for 40 euros? Keep Wednesday',
      added: 'Keep Wednesday',
    },
  }),
  gap({
    pattern: 'Explainable AI',
    headline: 'The answer has no source',
    effort: 'quick',
    impact: 'People cannot check the fee.',
    uiPreview: { before: 'One change for 40 euros.', after: 'One change for 40 euros. Fare rules', added: 'Fare rules' },
  }),
  gap({ pattern: 'Graceful Handoff', headline: 'No way to a person', effort: 'medium' }),
];

describe('ReviewReport', () => {
  beforeEach(() => jest.clearAllMocks());

  it('names the review, counts findings and offers the download up top and at the end', () => {
    render(<ReviewReport gaps={gaps} ratable pack={pack()} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('aiux review of your screenshot');
    expect(screen.getByText('3 findings')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /download skill pack/i })).toHaveLength(2);
  });

  it('hides both downloads when there is no pack (demo mode)', () => {
    render(<ReviewReport gaps={gaps} ratable={false} pack={pack({ available: false })} />);
    expect(screen.queryByRole('button', { name: /download skill pack/i })).not.toBeInTheDocument();
    expect(screen.queryByText('Was this useful?')).not.toBeInTheDocument();
  });

  it('says the order, and mentions quick fixes only when one sits further down', () => {
    const { rerender } = render(<ReviewReport gaps={gaps} ratable pack={pack()} />);
    expect(screen.getByText(/Ranked by how much each one affects people\. Start at 1; the quick fixes/)).toBeInTheDocument();
    rerender(<ReviewReport gaps={[gaps[0], gaps[2]]} ratable pack={pack()} />);
    expect(screen.getByText('Ranked by how much each one affects people. Start at 1.')).toBeInTheDocument();
  });

  it('shows finding 1 open with its before/after and the new words marked', () => {
    render(<ReviewReport gaps={gaps} ratable pack={pack()} />);
    expect(screen.getByText('Done! You are booked on Friday.')).toBeInTheDocument();
    const marks = document.querySelectorAll('mark');
    expect(Array.from(marks).map((m) => m.textContent)).toContain('Keep Wednesday');
  });

  it('opens a later finding in place and points the toggle at its panel', () => {
    render(<ReviewReport gaps={gaps} ratable pack={pack()} />);
    const toggle = screen.getByRole('button', { name: /The answer has no source/ });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    const panel = document.getElementById(toggle.getAttribute('aria-controls')!);
    expect(panel).toHaveAttribute('aria-hidden', 'true');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(panel).toHaveAttribute('aria-hidden', 'false');
    expect(screen.getByText('People cannot check the fee.')).toBeInTheDocument();
  });

  it('records a usefulness rating with the finding position', () => {
    render(<ReviewReport gaps={gaps} ratable pack={pack()} />);
    fireEvent.click(screen.getAllByRole('button', { name: 'Yes' })[0]);
    expect(trackAuditEvent).toHaveBeenCalledWith('audit_gap_rated', { pattern: 'Intent Preview', position: 1, useful: true });
  });

  it('calls the download handler', () => {
    const p = pack();
    render(<ReviewReport gaps={gaps} ratable pack={p} />);
    fireEvent.click(screen.getAllByRole('button', { name: /download skill pack/i })[0]);
    expect(p.onDownload).toHaveBeenCalled();
  });

  it('reads as one finding when there is only one', () => {
    render(<ReviewReport gaps={[gaps[0]]} ratable pack={pack()} />);
    expect(screen.getByText('1 finding')).toBeInTheDocument();
    expect(screen.getByText('One finding from your screenshot.')).toBeInTheDocument();
  });
});

describe('FindingRow with nothing to reveal', () => {
  it('shows no expand toggle, just the finding and the rating', () => {
    const bare = gap({ pattern: 'Graceful Handoff', headline: undefined, finding: 'No way to a person', impact: undefined });
    render(<ReviewReport gaps={[gaps[0], bare]} ratable pack={pack()} />);
    expect(screen.queryByRole('button', { name: /No way to a person/ })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /No way to a person/ })).toBeInTheDocument();
    expect(screen.getAllByText('Was this useful?')).toHaveLength(2);
  });
});
