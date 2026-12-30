import React from 'react';
import { render, screen } from '@testing-library/react';
import Carousel from '../Carousel';

jest.mock('../OptimizedMedia', () => ({
  __esModule: true,
  default: ({ alt }: { alt: string }) => <span>{alt}</span>,
}));

const example = (description: string) => [{ title: 'Demo', image: '/demo.png', description }];

describe('Carousel descriptions', () => {
  it('renders **phrases** as bold text without the asterisks', () => {
    const { container } = render(
      <Carousel examples={example('A product. **Why it works:** It is clear.')} />
    );
    expect(screen.getByText('Why it works:').tagName).toBe('STRONG');
    expect(container).toHaveTextContent('A product. Why it works: It is clear.');
    expect(container.textContent).not.toContain('**');
  });

  it('leaves plain text and unpaired asterisks as written', () => {
    const { container } = render(<Carousel examples={example('Rated 5** by users')} />);
    expect(container).toHaveTextContent('Rated 5** by users');
    expect(container.querySelector('strong')).toBeNull();
  });
});
