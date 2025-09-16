import { render, screen } from '@testing-library/react';
import { StatsDisplay } from './StatsDisplay';

describe('StatsDisplay Component', () => {
    test('renders nothing if no stats provided', () => {
        const { container } = render(<StatsDisplay stats={null} />);
        expect(container).toBeEmptyDOMElement();
    });

    test('renders stats correctly', () => {
        const stats = {
            wordCount: 5,
            letterCount: 20,
            symbolCount: 3,
            topWords: [{ item: 'hello', count: 2 }],
            topLetters: [{ item: 'l', count: 3 }],
        };
        render(<StatsDisplay stats={stats} />);

        expect(screen.getByText(/📊 Results/)).toBeInTheDocument();
        expect(screen.getByText('5')).toBeInTheDocument();
        expect(screen.getByText(/"hello" \(appeared 2 times\)/)).toBeInTheDocument();
    });
});
