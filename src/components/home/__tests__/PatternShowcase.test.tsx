import { render, screen, fireEvent, act } from '@testing-library/react';
import { PatternShowcase } from '../PatternShowcase';

// Report the panel as on screen at once.
beforeAll(() => {
  (window as unknown as { IntersectionObserver: unknown }).IntersectionObserver = class {
    cb: (e: { isIntersecting: boolean }[]) => void;
    constructor(cb: (e: { isIntersecting: boolean }[]) => void) { this.cb = cb; }
    observe() { this.cb([{ isIntersecting: true }]); }
    disconnect() {}
  };
  window.matchMedia = window.matchMedia || ((() => ({ matches: false })) as unknown as typeof window.matchMedia);
});

const pressed = () => screen.getAllByRole('button').find((b) => b.getAttribute('aria-pressed') === 'true')?.textContent;

describe('PatternShowcase', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('goes round the six patterns once, then rests on the first', () => {
    render(<PatternShowcase />);
    expect(pressed()).toBe('Explainable AI');
    act(() => { jest.advanceTimersByTime(2500); });
    expect(pressed()).toBe('Confidence Visualization');
    for (let i = 0; i < 5; i++) act(() => { jest.advanceTimersByTime(2500); });
    expect(pressed()).toBe('Explainable AI');
    act(() => { jest.advanceTimersByTime(10000); });
    expect(pressed()).toBe('Explainable AI');
  });

  it('keeps going while the mouse rests over the card', () => {
    const { container } = render(<PatternShowcase />);
    fireEvent.mouseEnter(container.firstChild as Element);
    act(() => { jest.advanceTimersByTime(2500); });
    expect(pressed()).toBe('Confidence Visualization');
  });

  it('stops on the pattern a reader picks', () => {
    render(<PatternShowcase />);
    fireEvent.click(screen.getByRole('button', { name: 'Selective Memory' }));
    act(() => { jest.advanceTimersByTime(10000); });
    expect(pressed()).toBe('Selective Memory');
    expect(screen.getByText('Remembers, but lets you say no')).toBeInTheDocument();
  });
});
