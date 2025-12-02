import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';

// Mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = vi.fn();

test('Bi-directional Highlighting: Editor <-> Analyzer', async () => {
    render(<App />);

    // Navigate to Write tab
    const writeTab = screen.getByText('write');
    fireEvent.click(writeTab);

    // 1. Write text with two similes to test instance specificity
    const textarea = screen.getByPlaceholderText(/Start writing/i);
    fireEvent.change(textarea, { target: { value: 'My love is like a rose. Life is like a box.' } });

    // 2. Open Analyzer
    const analyzeBtn = screen.getByText(/Analyze/i);
    fireEvent.click(analyzeBtn);

    // 3. Find highlights in Editor
    const highlights = await screen.findAllByText('like');
    expect(highlights).toHaveLength(2);

    // 4. Click first highlight (Editor -> Analyzer)
    fireEvent.click(highlights[0]);

    // Find all Simile cards
    const cards = screen.getAllByTestId(/card-simile-/);
    expect(cards).toHaveLength(2);

    // The first card should be active
    await waitFor(() => {
        expect(cards[0]).toHaveStyle({ backgroundColor: 'rgba(212, 175, 55, 0.1)' });
    });
    expect(cards[1]).not.toHaveStyle({ backgroundColor: 'rgba(212, 175, 55, 0.1)' });

    // 5. Click second card (Analyzer -> Editor)
    fireEvent.click(cards[1]);

    // The second highlight in editor should now be active (bold font weight)
    expect(highlights[1]).toHaveStyle({ fontWeight: 'bold' });
    expect(highlights[0]).not.toHaveStyle({ fontWeight: 'bold' });
});
