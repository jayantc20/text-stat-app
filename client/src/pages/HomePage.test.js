import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HomePage from './HomePage';
import axios from 'axios';

// Mock axios globally
jest.mock('axios');

describe('HomePage Component (Axios Mocked)', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('renders the initial UI correctly', () => {
        render(<HomePage />);
        expect(
            screen.getByRole('heading', { name: /advanced text file statistics/i })
        ).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /analyze file/i })).toBeDisabled();
    });

    test('enables the Analyze button after file selection', async () => {
        render(<HomePage />);
        const file = new File(['hello world'], 'test.txt', { type: 'text/plain' });
        const input = screen.getByLabelText(/choose file/i);

        await userEvent.upload(input, file);
        expect(screen.getByRole('button', { name: /analyze file/i })).toBeEnabled();
    });

    test('shows stats on successful upload', async () => {
        const mockStats = {
            wordCount: 2,
            letterCount: 10,
            symbolCount: 1,
            topWords: [{ item: 'world', count: 1 }],
            topLetters: [{ item: 'l', count: 3 }],
        };

        // Mock Axios post to return the stats
        axios.post.mockResolvedValue({ data: { data: mockStats } });

        render(<HomePage />);
        const file = new File(['hello world!'], 'test.txt', { type: 'text/plain' });
        const input = screen.getByLabelText(/choose file/i);

        await userEvent.upload(input, file);
        fireEvent.click(screen.getByRole('button', { name: /analyze file/i }));

        // Check uploading state
        expect(await screen.findByText(/uploading/i)).toBeInTheDocument();

        // Wait for results section
        await waitFor(() =>
            expect(
                screen.getByText((content) => content.includes('📊 Results'))
            ).toBeInTheDocument()
        );

        // Check a specific stat
        expect(screen.getByText(mockStats.wordCount.toLocaleString())).toBeInTheDocument();
    });

    test('shows error if upload fails', async () => {
        // Mock Axios post to reject with an error
        axios.post.mockRejectedValue({
            response: { data: { message: 'File type not supported' } },
        });

        render(<HomePage />);
        const file = new File(['bad'], 'bad.png', { type: 'image/png' });
        const input = screen.getByLabelText(/choose file/i);

        await userEvent.upload(input, file);
        fireEvent.click(screen.getByRole('button', { name: /analyze file/i }));

        expect(await screen.findByText(/file type not supported/i)).toBeInTheDocument();
    });
});
