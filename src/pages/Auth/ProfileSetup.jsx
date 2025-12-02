import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import genresList from '../../data/genres.json';

const ProfileSetup = () => {
    const { currentUser } = useAuth();
    const { updateUser } = useData();
    const navigate = useNavigate();

    const [bio, setBio] = useState('');
    const [avatar, setAvatar] = useState('🖋️');
    const [genres, setGenres] = useState([]);

    const availableAvatars = ['🖋️', '📜', '🎭', '🦉', '🕯️', '🌙', '🌊', '🔥'];
    const availableGenres = genresList.map(g => g.name);

    const toggleGenre = (genre) => {
        if (genres.includes(genre)) {
            setGenres(genres.filter(g => g !== genre));
        } else {
            setGenres([...genres, genre]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        updateUser(currentUser.id, { bio, avatar, genres });
        navigate('/');
    };

    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--color-bg)'
        }}>
            <div style={{
                width: '100%',
                maxWidth: '500px',
                padding: 'var(--space-8)',
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)'
            }}>
                <h2 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2rem',
                    marginBottom: 'var(--space-2)',
                    color: 'var(--color-accent)',
                    textAlign: 'center'
                }}>
                    Welcome, {currentUser?.username}
                </h2>
                <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>
                    Let's set up your writer profile.
                </p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>

                    {/* Avatar Selection */}
                    <div style={{ marginBottom: 'var(--space-4)' }}>
                        <label style={{ display: 'block', marginBottom: 'var(--space-2)', color: 'var(--color-text-secondary)' }}>Avatar</label>
                        <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center', flexWrap: 'wrap' }}>
                            <div style={{ fontSize: '3rem', width: '3rem', height: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: '50%', background: 'var(--color-surface)' }}>
                                {avatar.startsWith('data:') ? <img src={avatar} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : avatar}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            if (file.size > 500000) { // 500KB limit
                                                alert("File size too large. Please choose an image under 500KB.");
                                                return;
                                            }
                                            const reader = new FileReader();
                                            reader.onloadend = () => {
                                                setAvatar(reader.result);
                                            };
                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                    style={{ color: 'var(--color-text-primary)', fontSize: '0.9rem' }}
                                />
                                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Or choose an emoji:</span>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-2)', flexWrap: 'wrap' }}>
                            {availableAvatars.map(emoji => (
                                <button
                                    key={emoji}
                                    type="button"
                                    onClick={() => setAvatar(emoji)}
                                    style={{
                                        background: avatar === emoji ? 'var(--color-accent)' : 'var(--color-surface)',
                                        border: '1px solid var(--color-border)',
                                        borderRadius: 'var(--radius-sm)',
                                        fontSize: '1.5rem',
                                        cursor: 'pointer',
                                        padding: 'var(--space-1)'
                                    }}
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Bio */}
                    <div>
                        <label style={{ display: 'block', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>Short Bio</label>
                        <textarea
                            placeholder="Themes I write about..."
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            style={{
                                width: '100%',
                                padding: 'var(--space-3)',
                                background: 'var(--color-bg)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--color-text-primary)',
                                minHeight: '80px'
                            }}
                        />
                    </div>

                    {/* Genres */}
                    <div>
                        <label style={{ display: 'block', marginBottom: 'var(--space-2)', color: 'var(--color-text-primary)' }}>Preferred Genres</label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                            {genresList.map(g => (
                                <button
                                    key={g.name}
                                    type="button"
                                    onClick={() => toggleGenre(g.name)}
                                    title={g.description}
                                    style={{
                                        padding: 'var(--space-1) var(--space-3)',
                                        background: genres.includes(g.name) ? 'var(--color-accent)' : 'transparent',
                                        color: genres.includes(g.name) ? 'var(--color-bg)' : 'var(--color-text-secondary)',
                                        border: '1px solid var(--color-border)',
                                        borderRadius: 'var(--radius-full)',
                                        fontSize: '0.875rem',
                                        cursor: 'pointer'
                                    }}
                                >
                                    {g.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button type="submit" style={{
                        padding: 'var(--space-3)',
                        background: 'var(--color-accent)',
                        color: 'var(--color-bg)',
                        border: 'none',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: '600',
                        cursor: 'pointer',
                        marginTop: 'var(--space-2)'
                    }}>
                        Complete Setup
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ProfileSetup;
