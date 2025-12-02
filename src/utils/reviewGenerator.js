export const generateDetailedReview = (content, analysis) => {
    if (!content) return null;

    const lowerContent = content.toLowerCase();
    const words = content.trim().split(/\s+/);
    const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const avgSentenceLength = words.length / (sentences.length || 1);

    // 1. Voice & Tone
    let voice = "Reflective and observational.";
    if (content.includes('I ') || content.includes(' my ')) voice = "Personal and introspective.";
    if (content.includes('you ') || content.includes('your ')) voice = "Conversational, addressing a specific subject.";
    if (avgSentenceLength < 5) voice += " The tone feels urgent and punchy.";
    else if (avgSentenceLength > 15) voice += " The tone is lyrical and flowing.";

    // 2. Imagery & Symbolism
    let imagery = "The poem relies on direct statement.";
    const devices = analysis.map(a => a.name);
    if (devices.includes('Simile') || devices.includes('Metaphor')) {
        imagery = "Strong use of figurative language creates vivid mental pictures.";
    } else if (devices.includes('Imagery')) {
        imagery = "Sensory details ground the poem in physical reality.";
    }

    // 3. Structure & Rhythm
    let structure = "Free verse structure.";
    if (analysis.some(a => a.id === 'alliteration' || a.id === 'assonance')) {
        structure += " Sound devices like alliteration add a musical quality.";
    }
    if (avgSentenceLength < 6) {
        structure += " Short lines create a staccato rhythm.";
    } else {
        structure += " Longer lines allow for a more breathless, sweeping rhythm.";
    }

    // 4. Themes
    const themes = [];
    if (lowerContent.includes('love') || lowerContent.includes('heart')) themes.push('Love & Longing');
    if (lowerContent.includes('death') || lowerContent.includes('dark')) themes.push('Mortality');
    if (lowerContent.includes('time') || lowerContent.includes('year')) themes.push('Passage of Time');
    if (lowerContent.includes('nature') || lowerContent.includes('tree') || lowerContent.includes('sky')) themes.push('Nature');
    if (themes.length === 0) themes.push('Identity and Self-Expression');

    // 5. Emotional Impact
    let impact = "The poem leaves a lingering sense of contemplation.";
    if (themes.includes('Mortality')) impact = "It carries a heavy, somber weight.";
    if (themes.includes('Love & Longing')) impact = "It evokes a bittersweet longing.";

    // 6. Rating & Strengths
    const score = Math.min(10, Math.max(4, Math.floor(words.length / 10) + analysis.length * 2));

    // Helper to find a quote
    const findQuote = (keyword) => {
        const sentence = sentences.find(s => s.toLowerCase().includes(keyword));
        return sentence ? sentence.trim() : (words.slice(0, 5).join(' ') + '...');
    };

    const strengths = [];
    if (analysis.length > 0) {
        strengths.push({
            point: "Effective use of poetic devices",
            quote: analysis[0].text
        });
    } else {
        strengths.push({
            point: "Direct, accessible language",
            quote: sentences[0] || content.substring(0, 20)
        });
    }

    if (themes.length > 0) {
        strengths.push({
            point: `Clear exploration of ${themes[0]}`,
            quote: findQuote(themes[0].split(' ')[0].toLowerCase()) || sentences[Math.floor(sentences.length / 2)]
        });
    } else {
        strengths.push({
            point: "Authentic voice",
            quote: sentences[0] || "..."
        });
    }

    if (avgSentenceLength > 10) {
        strengths.push({
            point: "Lyrical flow",
            quote: sentences.find(s => s.split(' ').length > 10) || sentences[0]
        });
    } else {
        strengths.push({
            point: "Punchy, rhythmic delivery",
            quote: sentences.find(s => s.split(' ').length < 6) || sentences[0]
        });
    }

    // Ensure we have 3 strengths
    while (strengths.length < 3) {
        strengths.push({ point: "Consistent tone", quote: sentences[0] || "..." });
    }


    const improvements = [];
    if (analysis.length < 2) {
        improvements.push({
            point: "Could use more figurative language",
            quote: sentences[0] || "..."
        });
    }

    if (words.length < 20) {
        improvements.push({
            point: "Idea could be expanded further",
            quote: content
        });
    } else {
        improvements.push({
            point: "Consider varying sentence length",
            quote: sentences.find(s => s.length > 50) || sentences[0]
        });
    }

    improvements.push({
        point: "Sharpen imagery with specific nouns",
        quote: findQuote('thing') || findQuote('stuff') || sentences[sentences.length - 1]
    });

    // Ensure we have 3 weaknesses
    while (improvements.length < 3) {
        improvements.push({ point: "Refine the ending impact", quote: sentences[sentences.length - 1] || "..." });
    }

    return {
        voice,
        imagery,
        structure,
        themes: themes.join(', '),
        impact,
        rating: score,
        strengths: strengths.slice(0, 3),
        improvements: improvements.slice(0, 3)
    };
};
