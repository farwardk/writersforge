import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useData } from '../contexts/DataContext';

const SearchPage = () => {
    const location = useLocation();
    const { poems, users } = useData();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState({ poems: [], users: [] });

    useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const q = searchParams.get('q') || '';
        setQuery(q);

        if (q) {
            const lowerQ = q.toLowerCase();
            const filteredPoems = poems.filter(p =>
                p.title.toLowerCase().includes(lowerQ) ||
                p.content.toLowerCase().includes(lowerQ)
            );
            const filteredUsers = users.filter(u =>
                u.username.toLowerCase().includes(lowerQ) ||
                (u.bio && u.bio.toLowerCase().includes(lowerQ))
            );
            setResults({ poems: filteredPoems, users: filteredUsers });
        } else {
            setResults({ poems: [], users: [] });
        }
    }, [location.search, poems, users]);

    return (
        <div className="container" style={{ padding: 'var(--space-6) var(--space-4)', height: '100%', overflowY: 'auto' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: 'var(--space-6)', color: 'var(--color-text-primary)' }}>
                Search Results for "{query}"
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
                {/* Users Section */}
                <section>
                    <h3 style={{ fontSize: '1.2rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-2)' }}>
                        People
                    </h3>
                    {results.users.length > 0 ? (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--space-4)' }}>
                            {results.users.map(user => (
                                <Link key={user.id} to={`/u/${user.username}`} style={{ textDecoration: 'none' }}>
                                    <div style={{
                                        background: 'var(--color-surface)',
                                        padding: 'var(--space-4)',
                                        borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--color-border)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--space-3)',
                                        transition: 'transform 0.2s'
                                    }}>
                                        <div style={{ fontSize: '2rem' }}>{user.avatar || '👤'}</div>
                                        <div>
                                            <div style={{ fontWeight: '600', color: 'var(--color-text-primary)' }}>{user.username}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>{user.bio ? user.bio.substring(0, 30) + '...' : 'No bio'}</div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <p style={{ color: 'var(--color-text-secondary)', fontStyle: 'italic' }}>No users found.</p>
                    )}
                </section>

                {/* Poems Section */}
                <section>
                    <h3 style={{ fontSize: '1.2rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-2)' }}>
                        Poems
                    </h3>
                    {results.poems.length > 0 ? (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-4)' }}>
                            {results.poems.map(poem => (
                                <Link key={poem.id} to={`/editor/${poem.id}`} style={{ textDecoration: 'none' }}>
                                    <div style={{
                                        background: 'var(--color-surface)',
                                        padding: 'var(--space-4)',
                                        borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--color-border)',
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column'
                                    }}>
                                        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
                                            {poem.title || 'Untitled'}
                                        </h4>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', flex: 1, marginBottom: 'var(--space-3)' }}>
                                            {poem.content.substring(0, 100)}...
                                        </p>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-tertiary)' }}>
                                            By {users.find(u => u.id === poem.authorId)?.username || 'Unknown'}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <p style={{ color: 'var(--color-text-secondary)', fontStyle: 'italic' }}>No poems found.</p>
                    )}
                </section>
            </div>
        </div>
    );
};

export default SearchPage;
