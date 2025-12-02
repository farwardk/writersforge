import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

const Explore = () => {
    const { currentUser } = useAuth();
    const { getExploreFeed, getUser, toggleLike, hasLiked } = useData();
    const feed = getExploreFeed();

    return (
        <div className="container" style={{ paddingBottom: 'var(--space-8)' }}>
            <h2 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                marginTop: 'var(--space-6)',
                marginBottom: 'var(--space-6)',
                color: 'var(--color-text-primary)'
            }}>
                Explore
            </h2>

            <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
                {feed.map(poem => {
                    const author = getUser(poem.authorId);
                    const isLiked = hasLiked(currentUser.id, poem.id);

                    return (
                        <div key={poem.id} style={{
                            background: 'var(--color-surface)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            padding: 'var(--space-4)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
                                <Link to={`/u/${author?.username}`} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                    <span style={{ fontSize: '1.2rem' }}>{author?.avatar}</span>
                                    <span style={{ fontWeight: '600', color: 'var(--color-text-primary)' }}>{author?.username}</span>
                                </Link>
                                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                                    {new Date(poem.createdAt).toLocaleDateString()}
                                </span>
                            </div>

                            <Link to={`/editor/${poem.id}`} style={{ textDecoration: 'none' }}>
                                <h3 style={{
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: '1.25rem',
                                    color: 'var(--color-text-primary)',
                                    marginBottom: 'var(--space-2)'
                                }}>
                                    {poem.title || 'Untitled'}
                                </h3>
                                <p style={{
                                    color: 'var(--color-text-secondary)',
                                    whiteSpace: 'pre-wrap',
                                    maxHeight: '100px',
                                    overflow: 'hidden',
                                    marginBottom: 'var(--space-4)',
                                    fontFamily: 'var(--font-serif)'
                                }}>
                                    {poem.content}
                                </p>
                            </Link>

                            <div style={{ display: 'flex', gap: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-2)' }}>
                                <button
                                    onClick={() => toggleLike(currentUser.id, poem.id)}
                                    style={{
                                        background: 'transparent',
                                        border: 'none',
                                        color: isLiked ? 'red' : 'var(--color-text-secondary)',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--space-1)'
                                    }}
                                >
                                    {isLiked ? '❤️' : '🤍'} {poem.likes || 0}
                                </button>
                                <button
                                    onClick={() => {
                                        const url = `${window.location.origin}/editor/${poem.id}`;
                                        navigator.clipboard.writeText(url);
                                        alert('Link copied to clipboard!');
                                    }}
                                    style={{
                                        background: 'transparent',
                                        border: 'none',
                                        color: 'var(--color-text-secondary)',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--space-1)'
                                    }}
                                >
                                    🔗 Share
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Explore;
