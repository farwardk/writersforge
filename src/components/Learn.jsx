import { useState, useEffect, useRef } from 'react';
import devices from '../data/poeticDevices.json';

const Learn = ({ initialExpandedId }) => {
    const [expandedId, setExpandedId] = useState(initialExpandedId || null);
    const [activeHighlight, setActiveHighlight] = useState(null);
    const itemRefs = useRef({});

    useEffect(() => {
        if (initialExpandedId) {
            setExpandedId(initialExpandedId);
            // Wait for render and expansion animation
            setTimeout(() => {
                const element = itemRefs.current[initialExpandedId];
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    // Add a temporary highlight effect
                    element.style.transition = 'box-shadow 0.5s ease';
                    element.style.boxShadow = '0 0 0 4px var(--color-accent)';
                    setTimeout(() => {
                        element.style.boxShadow = 'none';
                    }, 1500);
                }
            }, 300); // Increased delay slightly to ensure expansion is done
        }
    }, [initialExpandedId]);

    // Group devices by category
    const categories = devices.reduce((acc, device) => {
        if (!acc[device.category]) acc[device.category] = [];
        acc[device.category].push(device);
        return acc;
    }, {});

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
        setActiveHighlight(null); // Reset highlight when switching devices
    };

    const renderPoemWithHighlights = (poem, highlights) => {
        if (!highlights || highlights.length === 0) return <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'var(--font-serif)' }}>{poem}</pre>;

        // Simple text splitting for MVP to enable highlighting
        // This assumes highlights are unique strings in the text
        const pattern = new RegExp(`(${highlights.map(h => h.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
        const splitPoem = poem.split(pattern);

        return (
            <div style={{ whiteSpace: 'pre-wrap', fontFamily: 'var(--font-serif)', lineHeight: '1.6' }}>
                {splitPoem.map((part, i) => {
                    const highlight = highlights.find(h => h.text === part);
                    if (highlight) {
                        return (
                            <span
                                key={i}
                                onClick={(e) => { e.stopPropagation(); setActiveHighlight(highlight); }}
                                style={{
                                    backgroundColor: activeHighlight === highlight ? 'var(--color-accent)' : 'rgba(212, 175, 55, 0.3)',
                                    color: activeHighlight === highlight ? 'var(--color-bg)' : 'inherit',
                                    cursor: 'pointer',
                                    padding: '0 2px',
                                    borderRadius: '2px',
                                    transition: 'all 0.2s'
                                }}
                                title="Click to learn why"
                            >
                                {part}
                            </span>
                        );
                    }
                    return part;
                })}
            </div>
        );
    };

    return (
        <div className="container" style={{ padding: 'var(--space-6) var(--space-4)', overflowY: 'auto', height: '100%' }}>
            <h2 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                marginBottom: 'var(--space-6)',
                color: 'var(--color-accent)'
            }}>
                Poetry Academy
            </h2>

            {Object.entries(categories).map(([category, items]) => (
                <div key={category} style={{ marginBottom: 'var(--space-8)' }}>
                    <h3 style={{
                        fontSize: '1.25rem',
                        borderBottom: '1px solid var(--color-border)',
                        paddingBottom: 'var(--space-2)',
                        marginBottom: 'var(--space-4)',
                        color: 'var(--color-text-secondary)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                    }}>
                        {category}
                    </h3>

                    <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
                        {items.map(device => (
                            <div
                                key={device.id}
                                ref={el => itemRefs.current[device.id] = el}
                                style={{
                                    background: 'var(--color-surface)',
                                    border: '1px solid var(--color-border)',
                                    borderRadius: 'var(--radius-md)',
                                    overflow: 'hidden'
                                }}
                            >
                                <div
                                    onClick={() => toggleExpand(device.id)}
                                    style={{
                                        padding: 'var(--space-4)',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        background: expandedId === device.id ? 'rgba(255,255,255,0.05)' : 'transparent'
                                    }}
                                >
                                    <div>
                                        <h4 style={{ fontSize: '1.125rem', fontWeight: '600', color: 'var(--color-text-primary)' }}>
                                            {device.name}
                                        </h4>
                                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', marginTop: 'var(--space-1)' }}>
                                            {device.definition}
                                        </p>
                                    </div>
                                    <span style={{ color: 'var(--color-accent)', fontSize: '1.5rem' }}>
                                        {expandedId === device.id ? '−' : '+'}
                                    </span>
                                </div>

                                {expandedId === device.id && (
                                    <div style={{
                                        padding: 'var(--space-4)',
                                        borderTop: '1px solid var(--color-border)',
                                        animation: 'fadeIn 0.3s ease'
                                    }}>
                                        <div style={{ marginBottom: 'var(--space-4)' }}>
                                            <strong style={{ color: 'var(--color-accent)', display: 'block', marginBottom: 'var(--space-1)' }}>How to use:</strong>
                                            <p>{device.how_to_use}</p>
                                        </div>

                                        {device.full_poem ? (
                                            <div style={{
                                                background: 'rgba(0,0,0,0.2)',
                                                padding: 'var(--space-4)',
                                                borderRadius: 'var(--radius-md)',
                                                marginBottom: 'var(--space-4)',
                                                borderLeft: '3px solid var(--color-accent)'
                                            }}>
                                                <strong style={{ color: 'var(--color-accent)', display: 'block', marginBottom: 'var(--space-2)' }}>
                                                    Interactive Example: {device.classic_example}
                                                </strong>
                                                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-3)' }}>
                                                    Click the highlighted text to see the analysis.
                                                </p>
                                                {renderPoemWithHighlights(device.full_poem, device.highlights)}

                                                {activeHighlight && (
                                                    <div style={{
                                                        marginTop: 'var(--space-4)',
                                                        padding: 'var(--space-3)',
                                                        background: 'var(--color-accent)',
                                                        color: 'var(--color-bg)',
                                                        borderRadius: 'var(--radius-sm)',
                                                        fontSize: '0.9rem',
                                                        animation: 'slideUp 0.2s ease'
                                                    }}>
                                                        <strong>Analysis:</strong> {activeHighlight.explanation}
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <div style={{ marginBottom: 'var(--space-4)' }}>
                                                <strong style={{ color: 'var(--color-accent)', display: 'block', marginBottom: 'var(--space-1)' }}>Classic Example:</strong>
                                                <p style={{ fontStyle: 'italic', fontFamily: 'var(--font-serif)' }}>"{device.classic_example}"</p>
                                            </div>
                                        )}

                                        <div>
                                            <strong style={{ color: 'var(--color-accent)', display: 'block', marginBottom: 'var(--space-1)' }}>Modern Example:</strong>
                                            <p>"{device.modern_example}"</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
            {/* Poetry Genres Section */}
            <section style={{ marginTop: 'var(--space-8)' }}>
                <h2 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2rem',
                    marginBottom: 'var(--space-6)',
                    color: 'var(--color-text-primary)',
                    borderBottom: '1px solid var(--color-border)',
                    paddingBottom: 'var(--space-2)'
                }}>
                    Poetry Genres
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-4)' }}>
                    {[
                        { name: 'Haiku', desc: 'A Japanese form consisting of three phrases with a 5, 7, 5 syllable structure. Focuses on nature and a specific moment.' },
                        { name: 'Sonnet', desc: 'A 14-line poem, typically written in iambic pentameter. Famous for Shakespearean (ABAB CDCD EFEF GG) and Petrarchan rhymes.' },
                        { name: 'Free Verse', desc: 'Poetry that does not use consistent meter patterns, rhyme, or any musical pattern. It tends to follow the rhythm of natural speech.' },
                        { name: 'Limerick', desc: 'A humorous, frequently bawdy, verse of three long and two short lines rhyming aabba.' },
                        { name: 'Epic', desc: 'A lengthy narrative poem, ordinarily involving a time beyond living memory in which occurred the extraordinary doings of the extraordinary men and women.' },
                        { name: 'Spoken Word', desc: 'A performance-based poetry that focuses on the aesthetics of word play such as intonation and voice inflection.' },
                        { name: 'Villanelle', desc: 'A nineteen-line poem with two rhymes throughout, consisting of five tercets and a quatrain.' },
                        { name: 'Ode', desc: 'A lyric poem in the form of an address to a particular subject, often elevated in style or manner.' }
                    ].map((genre, index) => (
                        <div key={index} style={{
                            background: 'var(--color-surface)',
                            padding: 'var(--space-4)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--color-border)'
                        }}>
                            <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-accent)', marginBottom: 'var(--space-2)' }}>{genre.name}</h3>
                            <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>{genre.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Learn;
