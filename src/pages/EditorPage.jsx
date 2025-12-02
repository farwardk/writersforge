import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import Editor from '../components/Editor'; // Reuse the UI component

const EditorPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const { getPoem, createPoem, updatePoem } = useData();

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [visibility, setVisibility] = useState('private');
    const [activePoemId, setActivePoemId] = useState(id || null);

    const lastLoadedIdRef = useRef(null);

    // Load poem if ID exists
    useEffect(() => {
        if (id) {
            // Prevent reloading if we're already editing this poem
            // This fixes the bug where auto-save triggers a reload and overwrites user input
            if (lastLoadedIdRef.current === id) return;

            const poem = getPoem(id);
            if (poem) {
                if (poem.authorId !== currentUser.id) {
                    navigate('/');
                    return;
                }
                setTitle(poem.title);
                setContent(poem.content);
                setVisibility(poem.visibility);
                setActivePoemId(id);
                lastLoadedIdRef.current = id;
            } else {
                // Poem not found (invalid ID), redirect to new
                navigate('/editor', { replace: true });
            }
        } else {
            // New poem - ONLY reset if we haven't already created one in this session
            if (!activePoemId) {
                setTitle('');
                setContent('');
                setVisibility('private');
                setActivePoemId(null);
                lastLoadedIdRef.current = null;
            }
        }
    }, [id, getPoem, currentUser.id, navigate, activePoemId]);

    // Refs for state to access latest values in timeout
    const stateRef = useRef({ title, content, visibility, activePoemId });

    useEffect(() => {
        stateRef.current = { title, content, visibility, activePoemId };
    }, [title, content, visibility, activePoemId]);

    // Auto-save
    useEffect(() => {
        if (!title && !content) return;

        const timer = setTimeout(() => {
            const { title, content, visibility, activePoemId } = stateRef.current;

            if (activePoemId) {
                updatePoem(activePoemId, { title, content, visibility });
            } else {
                const newPoem = createPoem({
                    authorId: currentUser.id,
                    title,
                    content,
                    visibility
                });
                setActivePoemId(newPoem.id);
                stateRef.current.activePoemId = newPoem.id;

                // Silently update URL without navigation/remount
                window.history.replaceState(null, '', `/editor/${newPoem.id}`);
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, [title, content, visibility, createPoem, updatePoem, currentUser.id]);

    const handleNavigateToLearn = (deviceId) => {
        navigate(`/learn#${deviceId}`);
    };

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Toolbar for Visibility */}
            <div style={{
                padding: 'var(--space-2) var(--space-4)',
                borderBottom: '1px solid var(--color-border)',
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center',
                gap: 'var(--space-2)',
                background: 'var(--color-bg)'
            }}>
                <button
                    onClick={() => {
                        const url = window.location.href;
                        navigator.clipboard.writeText(url);
                        alert('Link copied to clipboard!');
                    }}
                    style={{
                        background: 'transparent',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-text-secondary)',
                        padding: 'var(--space-1) var(--space-3)',
                        borderRadius: 'var(--radius-sm)',
                        cursor: 'pointer',
                        fontSize: '0.8rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-1)'
                    }}
                    title="Copy Link"
                >
                    🔗 Share
                </button>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Visibility:</span>
                <select
                    value={visibility}
                    onChange={(e) => setVisibility(e.target.value)}
                    style={{
                        padding: 'var(--space-1)',
                        background: 'var(--color-surface)',
                        color: 'var(--color-text-primary)',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.8rem'
                    }}
                >
                    <option value="private">🔒 Private</option>
                    <option value="friends">👥 Friends Only</option>
                    <option value="public">🌍 Public</option>
                </select>
            </div>

            <Editor
                title={title}
                setTitle={setTitle}
                content={content}
                setContent={setContent}
                onNavigateToLearn={handleNavigateToLearn}
                isPremium={currentUser.isPremium}
            />
        </div>
    );
};

export default EditorPage;
