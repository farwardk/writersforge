import { useMemo } from 'react';

export const usePoeticAnalysis = (content) => {
    return useMemo(() => {
        if (!content) return [];

        const results = [];
        const lowerContent = content.toLowerCase();

        // Helper to add result
        const addResult = (id, name, description, match, confidence = 'High') => {
            results.push({
                id,
                instanceId: `${id}-${match.index}`,
                name,
                description,
                confidence,
                match: match.index, // Start index
                length: match[0].length,
                text: match[0]
            });
        };

        // 1. Simile (like/as)
        // Regex for ' like ' or ' as ' surrounded by spaces or punctuation
        const simileRegex = /\b(like|as)\b/gi;
        let match;
        while ((match = simileRegex.exec(content)) !== null) {
            // Basic heuristic: check if it's a comparison (hard to do perfectly with regex, but good for MVP)
            // We'll just highlight the word "like" or "as" for now
            addResult('simile', 'Simile', 'Using "like" or "as" to compare.', match);
        }

        // 2. Alliteration (consecutive words starting with same letter)
        const words = content.split(/\s+/);
        let currentIndex = 0;

        // Let's improve the alliteration detection to be index-aware.
        const wordRegex = /\b[a-z]+\b/gi;
        const wordMatches = [...content.matchAll(wordRegex)];

        for (let i = 0; i < wordMatches.length - 2; i++) {
            const w1 = wordMatches[i];
            const w2 = wordMatches[i + 1];
            const w3 = wordMatches[i + 2];

            const c1 = w1[0][0].toLowerCase();
            const c2 = w2[0][0].toLowerCase();
            const c3 = w3[0][0].toLowerCase();

            if (c1 === c2 && c2 === c3) {
                // Found alliteration sequence
                // We highlight the first characters or the whole words? Let's highlight the whole words.
                // We add a result for the whole sequence.
                const start = w1.index;
                const end = w3.index + w3[0].length;
                const text = content.slice(start, end);

                results.push({
                    id: 'alliteration',
                    name: 'Alliteration',
                    description: 'Repetition of initial consonant sounds.',
                    confidence: 'Medium',
                    match: start,
                    length: end - start,
                    text: text
                });

                // Skip ahead to avoid overlapping matches for the same sequence
                i += 2;
            }
        }

        // 3. Metaphor (is/was/were a) - Very heuristic
        const metaphorRegex = /\b(is|was|were|are) (a|an|the) \b/gi;
        while ((match = metaphorRegex.exec(content)) !== null) {
            addResult('metaphor', 'Metaphor', 'Potential metaphor detected.', match, 'Low');
        }

        // 4. Personification (heuristic: object + human verb?) -> Hard for regex.
        // Let's skip complex ones for highlighting MVP and stick to the ones we can reliably point to.

        // 5. Hyperbole (heuristic words)
        const hyperboleRegex = /\b(always|never|million|forever|everyone|everything)\b/gi;
        while ((match = hyperboleRegex.exec(content)) !== null) {
            addResult('hyperbole', 'Hyperbole', 'Potential exaggeration detected.', match, 'Medium');
        }

        // 6. Onomatopoeia (common sound words)
        const onomatopoeiaRegex = /\b(boom|crash|whack|thump|bang|hiss|buzz|chirp|meow|woof|cluck|beep|splash|drip|whoosh)\b/gi;
        while ((match = onomatopoeiaRegex.exec(content)) !== null) {
            addResult('onomatopoeia', 'Onomatopoeia', 'Word imitating a sound.', match, 'High');
        }

        // 7. Oxymoron (common pairs)
        const oxymorons = ['deafening silence', 'bittersweet', 'living dead', 'open secret', 'original copy', 'virtual reality'];
        oxymorons.forEach(oxy => {
            const regex = new RegExp(`\\b${oxy}\\b`, 'gi');
            while ((match = regex.exec(content)) !== null) {
                addResult('oxymoron', 'Oxymoron', 'Contradictory terms used together.', match, 'High');
            }
        });

        // 8. Repetition (Words appearing 3+ times, length > 3)
        const wordCounts = {};
        const ignoredWords = new Set(['that', 'this', 'with', 'from', 'have', 'what', 'when', 'where', 'your', 'they']);

        // First pass: count frequencies
        for (const m of wordMatches) {
            const word = m[0].toLowerCase();
            if (word.length > 3 && !ignoredWords.has(word)) {
                wordCounts[word] = (wordCounts[word] || 0) + 1;
            }
        }

        // Second pass: add results for frequent words
        for (const word in wordCounts) {
            if (wordCounts[word] >= 3) {
                // Find all instances
                const regex = new RegExp(`\\b${word}\\b`, 'gi');
                while ((match = regex.exec(content)) !== null) {
                    // Avoid duplicates if already caught by other devices (simple check)
                    if (!results.some(r => r.match === match.index)) {
                        addResult('repetition', 'Repetition', `The word "${word}" is repeated for emphasis.`, match, 'Medium');
                    }
                }
            }
        }

        // 9. Anaphora (Same word at start of consecutive lines)
        const lines = content.split('\n');
        let lineIndex = 0;

        for (let i = 0; i < lines.length - 1; i++) {
            const line1 = lines[i].trim();
            const line2 = lines[i + 1].trim();

            if (!line1 || !line2) {
                lineIndex += lines[i].length + 1; // +1 for newline
                continue;
            }

            const firstWord1 = line1.split(/\s+/)[0].toLowerCase();
            const firstWord2 = line2.split(/\s+/)[0].toLowerCase();

            if (firstWord1 && firstWord1.length > 2 && firstWord1 === firstWord2) {
                // Found Anaphora pair
                // Find exact index in original content
                // We need to be careful with global index tracking

                // Heuristic: Find the line start in the original content relative to current position
                // This is tricky with regex. Let's use the known line structure.

                // Calculate start index of line 2
                const line2Start = content.indexOf(lines[i + 1], lineIndex + lines[i].length);

                // We want to highlight the first word of the SECOND line (and maybe the first).
                // Let's highlight the first word of the second line as the "Anaphora" instance
                // Use \b to find the word, allowing for leading whitespace
                const wordMatch = lines[i + 1].match(new RegExp(`\\b${firstWord2}\\b`, 'i'));

                if (wordMatch && line2Start !== -1) {
                    const absoluteIndex = line2Start + wordMatch.index;
                    // Mock a regex match object
                    const mockMatch = [wordMatch[0]];
                    mockMatch.index = absoluteIndex;

                    addResult('anaphora', 'Anaphora', `Repetition of "${firstWord2}" at the start of lines.`, mockMatch, 'High');
                }
            }

            lineIndex += lines[i].length + 1;
        }

        return results.sort((a, b) => a.match - b.match);
    }, [content]);
};
