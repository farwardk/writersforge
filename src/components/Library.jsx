const Library = ({ poems, onLoadPoem, onDeletePoem }) => {
    return (
        <div className="container" style={{ height: '100%', overflowY: 'auto', paddingBottom: 'var(--space-8)' }}>
            <h2 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                marginBottom: 'var(--space-6)',
                marginTop: 'var(--space-6)',
                color: 'var(--color-text-primary)'
            }}>
                Your Library
            </h2>

            {poems.length === 0 ? (
                <div style={{
                    padding: 'var(--space-8)',
                    textAlign: 'center',
                    color: 'var(--color-text-secondary)',
                    background: 'var(--color-surface)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px dashed var(--color-border)'
                }}>
                    <p style={{ fontSize: '1.125rem' }}>No saved poems yet.</p>
                    <p style={{ marginTop: 'var(--space-2)', fontSize: '0.875rem' }}>Start writing in the "Write" tab to build your collection.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
                    {poems.map(poem => (
                        <div key={poem.id} style={{
                            padding: 'var(--space-4)',
                            background: 'var(--color-surface)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--color-border)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            transition: 'all var(--transition-fast)'
                        }}
                            onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--color-accent)'}
                            onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--color-border)'}
                        >
                            <div onClick={() => onLoadPoem(poem.id)} style={{ cursor: 'pointer', flex: 1 }}>
                                <h3 style={{
                                    fontSize: '1.25rem',
                                    color: 'var(--color-text-primary)',
                                    fontFamily: 'var(--font-serif)',
                                    fontWeight: '700'
                                }}>
                                    {poem.title || 'Untitled Story'}
                                </h3>
                                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
                                    {new Date(poem.lastModified).toLocaleDateString()} • {poem.content.split(/\s+/).filter(w => w.length > 0).length} words
                                </p>
                            </div>
                            <button
                                onClick={(e) => { e.stopPropagation(); onDeletePoem(poem.id); }}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--color-error)',
                                    cursor: 'pointer',
                                    padding: 'var(--space-2)',
                                    opacity: 0.7,
                                    transition: 'opacity var(--transition-fast)',
                                    fontSize: '1.25rem'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.opacity = 1}
                                onMouseOut={(e) => e.currentTarget.style.opacity = 0.7}
                                title="Delete Poem"
                            >
                                🗑️
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Library;
