import { useParams } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

const Profile = () => {
    const { username } = useParams();
    const { currentUser } = useAuth();
    const { getUserByUsername, getUserPoems, isFollowing, followUser, unfollowUser, toggleLike, hasLiked } = useData();

    const user = getUserByUsername(username);
    const isOwnProfile = currentUser?.id === user?.id;
    const poems = user ? getUserPoems(user.id) : [];

    // Filter poems based on visibility if not own profile
    const visiblePoems = isOwnProfile
        ? poems
        : poems.filter(p => p.visibility === 'public' || (p.visibility === 'friends' && isFollowing(currentUser.id, user.id)));

    const following = user && isFollowing(currentUser.id, user.id);

    if (!user) return <div className="container" style={{ padding: 'var(--space-8)' }}>User not found</div>;

    const handleFollow = () => {
        if (following) {
            unfollowUser(currentUser.id, user.id);
        } else {
            followUser(currentUser.id, user.id);
        }
    };

    return (
        <div className="container" style={{ paddingBottom: 'var(--space-8)' }}>
            {/* Header */}
            <div style={{
                marginTop: 'var(--space-8)',
                marginBottom: 'var(--space-8)',
                textAlign: 'center'
            }}>
                <div style={{ fontSize: '4rem', marginBottom: 'var(--space-4)' }}>{user.avatar}</div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--color-text-primary)' }}>
                    {user.username}
                </h2>
                {user.bio && <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>{user.bio}</p>}

                {user.genres && (
                    <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'center', marginTop: 'var(--space-4)' }}>
                        {user.genres.map(g => (
                            <span key={g} style={{
                                fontSize: '0.8rem',
                                padding: 'var(--space-1) var(--space-2)',
                                background: 'var(--color-surface)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-full)',
                                color: 'var(--color-text-secondary)'
                            }}>
                                {g}
                            </span>
                        ))}
                    </div>
                )}

                {!isOwnProfile && (
                    <button
                        onClick={handleFollow}
                        style={{
                            marginTop: 'var(--space-4)',
                            padding: 'var(--space-2) var(--space-6)',
                            background: following ? 'transparent' : 'var(--color-accent)',
                            color: following ? 'var(--color-text-primary)' : 'var(--color-bg)',
                            border: following ? '1px solid var(--color-border)' : 'none',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            fontWeight: '600'
                        }}
                    >
                        {following ? 'Unfollow' : 'Follow'}
                    </button>
                )}
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
                <div style={{ padding: 'var(--space-4)', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-accent)' }}>{poems.length}</div>
                    <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>Poems</div>
                </div>
                {/* Placeholders for real stats */}
                <div style={{ padding: 'var(--space-4)', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-accent)' }}>0</div>
                    <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>Followers</div>
                </div>
                <div style={{ padding: 'var(--space-4)', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-accent)' }}>{user.isPremium ? 'PRO' : 'Free'}</div>
                    <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>Plan</div>
                </div>
            </div>

            {/* Poems List */}
            <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--space-4)', color: 'var(--color-text-primary)' }}>Poems</h3>
            <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
                {visiblePoems.map(poem => {
                    const isLiked = hasLiked(currentUser.id, poem.id);
                    return (
                        <div key={poem.id} style={{
                            background: 'var(--color-surface)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            padding: 'var(--space-4)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Link to={`/editor/${poem.id}`} style={{ textDecoration: 'none' }}>
                                    <h4 style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: '1.2rem',
                                        color: 'var(--color-text-primary)',
                                        marginBottom: 'var(--space-2)'
                                    }}>
                                        {poem.title || 'Untitled'}
                                    </h4>
                                </Link>
                                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                                    {new Date(poem.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            <p style={{
                                color: 'var(--color-text-secondary)',
                                whiteSpace: 'pre-wrap',
                                maxHeight: '60px',
                                overflow: 'hidden',
                                marginBottom: 'var(--space-2)',
                                fontFamily: 'var(--font-serif)',
                                fontSize: '0.9rem'
                            }}>
                                {poem.content}
                            </p>
                            <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                                <span>{isLiked ? '❤️' : '🤍'} {poem.likes || 0}</span>
                                <span>{poem.visibility === 'public' ? '🌍 Public' : poem.visibility === 'friends' ? '👥 Friends' : '🔒 Private'}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Profile;
