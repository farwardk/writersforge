import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';

// Mock scrollIntoView since it's not implemented in jsdom
window.HTMLElement.prototype.scrollIntoView = vi.fn();

test('Analyzer: Detects new devices (Onomatopoeia, Oxymoron)', async () => {
    render(<App />);

    // Navigate to Write tab
    const writeTab = screen.getByText('write');
    fireEvent.click(writeTab);

    // 1. Write text with new devices
    const textarea = screen.getByPlaceholderText(/Start writing/i);
    fireEvent.change(textarea, { target: { value: 'The bee buzz and the deafening silence.' } });

    // 2. Open Analyzer
    const analyzeBtn = screen.getByText(/Analyze/i);
    fireEvent.click(analyzeBtn);

    // 3. Check for highlights
    const buzzHighlight = await screen.findByText('buzz');
    expect(buzzHighlight).toBeInTheDocument();

    const oxyHighlight = await screen.findByText('deafening silence');
    expect(oxyHighlight).toBeInTheDocument();
});

test('Learn Tab: Renders new interactive examples', async () => {
    render(<App />);

    // Navigate to Learn tab
    const learnTab = screen.getByText('learn');
    fireEvent.click(learnTab);

    // 1. Find a device with new data (e.g., Metaphor)
    // Note: We need to find the specific element. The text might be split.
    const metaphorCard = screen.getByText('Metaphor').closest('div');
    fireEvent.click(metaphorCard);

    // 2. Check for interactive example text
    // "Hope is the thing with feathers" is in the new JSON for Metaphor
    const poemText = await screen.findByText(/Hope is the thing with feathers/i);
    expect(poemText).toBeInTheDocument();
});
