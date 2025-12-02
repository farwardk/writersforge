import { useState } from 'react';

const Tools = () => {
    const [mode, setMode] = useState('dictionary'); // dictionary, thesaurus, rhyme
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSearch = async () => {
        if (!query.trim()) return;
        setLoading(true);
        setError(null);
        setResults([]);

        try {
            let data = [];
            if (mode === 'dictionary') {
                const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${query}`);
                if (!response.ok) throw new Error('Word not found');
                const json = await response.json();
                // Extract definitions
                data = json[0].meanings.flatMap(m => m.definitions.map(d => ({
                    text: d.definition,
                    type: m.partOfSpeech
                })));
            } else if (mode === 'thesaurus') {
                const response = await fetch(`https://api.datamuse.com/words?ml=${query}&max=10`);
                const json = await response.json();
                data = json.map(item => ({ text: item.word }));
            } else if (mode === 'rhyme') {
                const response = await fetch(`https://api.datamuse.com/words?rel_rhy=${query}&max=20`);
                const json = await response.json();
                data = json.map(item => ({ text: item.word }));
            }
            setResults(data);
        } catch (err) {
            setError(err.message || 'Failed to fetch results');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            background: 'var(--color-surface)',
            borderLeft: '1px solid var(--color-border)',
            padding: 'var(--space-4)',
            height: '100%',
            overflowY: 'auto',
            width: '300px',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <h3 style={{
                fontSize: '1.25rem',
                marginBottom: 'var(--space-4)',
                color: 'var(--color-text-primary)',
                fontFamily: 'var(--font-serif)'
            }}>
                Writing Tools
            </h3>

            {/* Mode Switcher */}
            <div className="flex" style={{ gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
                {['dictionary', 'thesaurus', 'rhyme'].map(m => (
                    <button
                        key={m}
                        onClick={() => { setMode(m); setResults([]); setError(null); }}
                        style={{
                            flex: 1,
                            padding: 'var(--space-2)',
                            fontSize: '0.75rem',
                            background: mode === m ? 'var(--color-accent)' : 'transparent',
                            color: mode === m ? 'var(--color-bg)' : 'var(--color-text-secondary)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-sm)',
                            textTransform: 'capitalize'
                        }}
                    >
                        {m}
                    </button>
                ))}
            </div>

            {/* Search Input */}
            <div className="flex" style={{ gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder={`Search ${mode}...`}
                    style={{
                        flex: 1,
                        background: 'rgba(0,0,0,0.2)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-text-primary)',
                        padding: 'var(--space-2)',
                        borderRadius: 'var(--radius-sm)',
                        outline: 'none'
                    }}
                />
                <button
                    onClick={handleSearch}
                    disabled={loading}
                    style={{
                        background: 'var(--color-surface-hover)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-text-primary)',
                        padding: 'var(--space-2)',
                        borderRadius: 'var(--radius-sm)'
                    }}
                >
                    🔍
                </button>
            </div>

            {/* Results */}
            <div style={{ flex: 1, overflowY: 'auto' }}>
                {loading && <p style={{ color: 'var(--color-text-secondary)', fontStyle: 'italic' }}>Searching...</p>}
                {error && <p style={{ color: 'var(--color-error)' }}>{error}</p>}

                {!loading && !error && results.length > 0 && (
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {results.map((item, index) => (
                            <li key={index} style={{
                                marginBottom: 'var(--space-2)',
                                padding: 'var(--space-2)',
                                borderBottom: '1px solid var(--color-border)'
                            }}>
                                <span style={{ color: 'var(--color-text-primary)' }}>{item.text}</span>
                                {item.type && (
                                    <span style={{
                                        fontSize: '0.75rem',
                                        color: 'var(--color-text-secondary)',
                                        marginLeft: 'var(--space-2)',
                                        fontStyle: 'italic'
                                    }}>
                                        ({item.type})
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                )}

                {!loading && !error && results.length === 0 && query && (
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                        Enter a word to find {mode === 'dictionary' ? 'definitions' : mode === 'thesaurus' ? 'synonyms' : 'rhymes'}.
                    </p>
                )}
            </div>
        </div>
    );
};

export default Tools;
