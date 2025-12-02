import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

const LibraryPage = () => {
    const { currentUser } = useAuth();
    const { getUserPoems, deletePoem } = useData();
    const poems = getUserPoems(currentUser.id);

    return (
        <div className="container" style={{ padding: 'var(--space-8)' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--space-6)', color: 'var(--color-text-primary)' }}>Your Library</h2>

            {poems.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--color-text-secondary)' }}>
                    <p>No poems yet.</p>
                    <Link to="/editor" style={{ color: 'var(--color-accent)' }}>Start writing</Link>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
                    {poems.map(poem => (
                        <div key={poem.id} style={{
                            padding: 'var(--space-4)',
                            background: 'var(--color-surface)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <div>
                                <Link to={`/editor/${poem.id}`} style={{
                                    textDecoration: 'none',
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: '1.2rem',
                                    color: 'var(--color-text-primary)',
                                    fontWeight: '600'
                                }}>
                                    {poem.title || 'Untitled'}
                                </Link>
                                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
                                    {new Date(poem.createdAt).toLocaleDateString()} • {poem.visibility}
                                </div>
                            </div>
                            <button
                                onClick={() => deletePoem(poem.id)}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--color-text-secondary)',
                                    cursor: 'pointer',
                                    fontSize: '1.2rem'
                                }}
                                title="Delete"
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

export default LibraryPage;
