import { render, screen, fireEvent } from '@testing-library/react';
import { FileUploadForm } from './FileUploadForm';

describe('FileUploadForm Component', () => {
    test('button disabled initially', () => {
        render(<FileUploadForm onSubmit={jest.fn()} isLoading={false} progress={0} />);
        expect(screen.getByRole('button', { name: /analyze file/i })).toBeDisabled();
    });

    test('button enabled after selecting file', () => {
        render(<FileUploadForm onSubmit={jest.fn()} isLoading={false} progress={0} />);
        const file = new File(['content'], 'test.txt', { type: 'text/plain' });

        // Fix: use aria-label instead of textbox role
        const input = screen.getByLabelText(/choose file/i);
        fireEvent.change(input, { target: { files: [file] } });

        expect(screen.getByRole('button', { name: /analyze file/i })).toBeEnabled();
    });

    test('submits file on form submit', () => {
        const handleSubmit = jest.fn();
        render(<FileUploadForm onSubmit={handleSubmit} isLoading={false} progress={0} />);
        const file = new File(['content'], 'test.txt', { type: 'text/plain' });

        const input = screen.getByLabelText(/choose file/i);
        fireEvent.change(input, { target: { files: [file] } });

        fireEvent.submit(screen.getByTestId('upload-form'));
        expect(handleSubmit).toHaveBeenCalledWith(file);
    });
});
