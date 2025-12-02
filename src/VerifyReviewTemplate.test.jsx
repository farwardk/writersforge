import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';

// Mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = vi.fn();

test('Analyzer: Renders Compact Review Template', async () => {
    render(<App />);

    // Navigate to Write tab
    const writeTab = screen.getByText('write');
    fireEvent.click(writeTab);

    // 1. Write some text
    const textarea = screen.getByPlaceholderText(/Start writing/i);
    fireEvent.change(textarea, { target: { value: 'The rose is red. The violet is blue. Sugar is sweet.' } });

    // 2. Open Analyzer
    const analyzeBtn = screen.getByText(/Analyze/i);
    fireEvent.click(analyzeBtn);

    // 3. Switch to Review mode
    const reviewTab = screen.getByText(/review/i);
    fireEvent.click(reviewTab);

    // 4. Check for Compact Review Template headers
    expect(await screen.findByText('Poetry Review (Compact Template)')).toBeInTheDocument();
    expect(screen.getByText('Strengths (with examples)')).toBeInTheDocument();
    expect(screen.getByText('Weaknesses (with examples)')).toBeInTheDocument();

    // 5. Check for quotes (should be present in the DOM)
    // We look for the "Supported by" text
    const supports = await screen.findAllByText(/Supported by:/i);
    expect(supports.length).toBeGreaterThan(0);

    const evidents = await screen.findAllByText(/Evident in:/i);
    expect(evidents.length).toBeGreaterThan(0);
});
