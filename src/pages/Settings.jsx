import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Settings = () => {
    const { logout, currentUser } = useAuth();
    const navigate = useNavigate();
    const [theme, setTheme] = useState(() => localStorage.getItem('wf_theme') || 'dark');

    useEffect(() => {
        localStorage.setItem('wf_theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="container" style={{ padding: 'var(--space-8)' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--space-6)', color: 'var(--color-text-primary)' }}>Settings</h2>

            <div style={{ marginBottom: 'var(--space-8)' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: 'var(--space-4)', color: 'var(--color-text-primary)' }}>Appearance</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                    <label style={{ color: 'var(--color-text-secondary)' }}>Theme</label>
                    <select
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        style={{
                            padding: 'var(--space-2)',
                            background: 'var(--color-surface)',
                            color: 'var(--color-text-primary)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)'
                        }}
                    >
                        <option value="dark">Dark Academia</option>
                        <option value="light">Light Mode</option>
                    </select>
                </div>
            </div>

            <div style={{ marginBottom: 'var(--space-8)' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: 'var(--space-4)', color: 'var(--color-text-primary)' }}>Account</h3>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
                    Logged in as <strong>{currentUser?.username}</strong> ({currentUser?.email})
                </p>
                <button
                    onClick={handleLogout}
                    style={{
                        padding: 'var(--space-2) var(--space-4)',
                        background: 'transparent',
                        border: '1px solid red',
                        color: 'red',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer'
                    }}
                >
                    Log Out
                </button>
            </div>
        </div>
    );
};

export default Settings;
