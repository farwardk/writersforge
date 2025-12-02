import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useState, useEffect } from 'react';

const Layout = () => {
    const { currentUser, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [theme, setTheme] = useState(() => localStorage.getItem('wf_theme') || 'dark');

    useEffect(() => {
        localStorage.setItem('wf_theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const isActive = (path) => {
        if (path === '/' && location.pathname === '/') return true;
        if (path !== '/' && location.pathname.startsWith(path)) return true;
        return false;
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex-col" style={{ height: '100%' }}>
            {/* Header */}
            <header style={{
                padding: 'var(--space-4) 0',
                borderBottom: '1px solid var(--color-border)',
                background: 'var(--color-bg)'
            }}>
                <div className="container flex items-center justify-between">
                    <div className="flex items-center" style={{ gap: 'var(--space-4)' }}>
                        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                            <img
                                src="/logo.png"
                                alt="WritersForge Logo"
                                style={{
                                    height: '2.5rem',
                                    width: 'auto',
                                    objectFit: 'contain'
                                }}
                            />
                            <h1 className="mobile-hidden" style={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: '1.5rem',
                                color: 'var(--color-accent)',
                                fontWeight: '700'
                            }}>
                                WritersForge
                            </h1>
                        </Link>
                    </div>
                    <div className="flex items-center" style={{ gap: 'var(--space-2)' }}>
                        {/* Search Input - Hidden on mobile */}
                        <div className="mobile-hidden" style={{ marginRight: 'var(--space-4)' }}>
                            <input
                                type="text"
                                placeholder="Search..."
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        navigate(`/search?q=${e.target.value}`);
                                    }
                                }}
                                style={{
                                    padding: 'var(--space-1) var(--space-3)',
                                    background: 'var(--color-surface)',
                                    border: '1px solid var(--color-border)',
                                    borderRadius: 'var(--radius-full)',
                                    color: 'var(--color-text-primary)',
                                    fontSize: '0.9rem',
                                    width: '200px'
                                }}
                            />
                        </div>

                        {/* User Avatar / Link */}
                        <Link to={`/u/${currentUser?.username}`} style={{
                            marginRight: 'var(--space-2)',
                            textDecoration: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--space-2)'
                        }}>
                            <div style={{
                                width: '2rem',
                                height: '2rem',
                                borderRadius: '50%',
                                overflow: 'hidden',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: 'var(--color-surface)',
                                border: '1px solid var(--color-border)'
                            }}>
                                {currentUser?.avatar?.startsWith('data:') ?
                                    <img src={currentUser.avatar} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    : <span style={{ fontSize: '1.2rem' }}>{currentUser?.avatar || '👤'}</span>
                                }
                            </div>
                            {/* Username text - Hidden on mobile */}
                            <span className="mobile-hidden" style={{ color: 'var(--color-text-primary)', fontWeight: '600', fontSize: '0.9rem' }}>
                                {currentUser?.username}
                            </span>
                        </Link>

                        <button
                            onClick={() => {
                                document.body.classList.toggle('dyslexia-mode');
                            }}
                            style={{
                                background: 'transparent',
                                border: '1px solid var(--color-border)',
                                color: 'var(--color-text-secondary)',
                                padding: 'var(--space-2)',
                                borderRadius: 'var(--radius-md)',
                                fontSize: '0.875rem',
                                fontFamily: 'OpenDyslexic, sans-serif'
                            }}
                            title="Toggle Dyslexia-Friendly Font"
                        >
                            Aa
                        </button>
                        <button
                            onClick={toggleTheme}
                            style={{
                                background: 'transparent',
                                border: '1px solid var(--color-border)',
                                color: 'var(--color-text-secondary)',
                                padding: 'var(--space-2)',
                                borderRadius: 'var(--radius-md)',
                                fontSize: '0.875rem'
                            }}
                        >
                            {theme === 'dark' ? '☀️' : '🌙'}
                        </button>
                        <button
                            onClick={handleLogout}
                            style={{
                                background: 'transparent',
                                border: '1px solid var(--color-border)',
                                color: 'var(--color-text-secondary)',
                                padding: 'var(--space-2)',
                                borderRadius: 'var(--radius-md)',
                                fontSize: '0.875rem',
                                cursor: 'pointer'
                            }}
                            title="Logout"
                        >
                            🚪
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
                <Outlet />
            </main>

            {/* Navigation Bar */}
            <nav style={{
                padding: 'var(--space-4) 0',
                borderTop: '1px solid var(--color-border)',
                background: 'var(--color-bg)'
            }}>
                <div className="container flex justify-center" style={{ gap: 'clamp(var(--space-2), 4vw, var(--space-8))' }}>
                    {[
                        { path: '/', label: 'Home' },
                        { path: '/explore', label: 'Explore' },
                        { path: '/editor', label: 'Write' },
                        { path: '/learn', label: 'Learn' },
                        { path: '/library', label: 'Library' }
                    ].map(item => (
                        <Link
                            key={item.path}
                            to={item.path}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                color: isActive(item.path) ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                                fontFamily: 'var(--font-sans)',
                                fontWeight: isActive(item.path) ? '600' : '400',
                                textTransform: 'capitalize',
                                fontSize: '1rem',
                                padding: 'var(--space-2)',
                                borderBottom: isActive(item.path) ? '2px solid var(--color-accent)' : '2px solid transparent',
                                transition: 'all var(--transition-fast)',
                                textDecoration: 'none'
                            }}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            </nav>
        </div>
    );
};

export default Layout;
