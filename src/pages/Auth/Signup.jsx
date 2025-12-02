import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Signup = () => {
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const res = signup(email, password, username);
        if (res.success) {
            navigate('/profile-setup');
        } else {
            setError(res.error);
        }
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
                maxWidth: '400px',
                padding: 'var(--space-8)',
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)'
            }}>
                <h2 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2rem',
                    marginBottom: 'var(--space-6)',
                    color: 'var(--color-accent)',
                    textAlign: 'center'
                }}>
                    Join the Forge
                </h2>

                {error && <div style={{
                    color: 'red',
                    marginBottom: 'var(--space-4)',
                    textAlign: 'center',
                    background: 'rgba(255,0,0,0.1)',
                    padding: 'var(--space-2)',
                    borderRadius: 'var(--radius-sm)'
                }}>{error}</div>}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        style={{
                            padding: 'var(--space-3)',
                            background: 'var(--color-bg)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            color: 'var(--color-text-primary)'
                        }}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                            padding: 'var(--space-3)',
                            background: 'var(--color-bg)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            color: 'var(--color-text-primary)'
                        }}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{
                            padding: 'var(--space-3)',
                            background: 'var(--color-bg)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            color: 'var(--color-text-primary)'
                        }}
                        required
                    />
                    <button type="submit" style={{
                        padding: 'var(--space-3)',
                        background: 'var(--color-accent)',
                        color: 'var(--color-bg)',
                        border: 'none',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: '600',
                        cursor: 'pointer'
                    }}>
                        Sign Up
                    </button>
                </form>

                <div style={{ marginTop: 'var(--space-4)', textAlign: 'center', color: 'var(--color-text-secondary)' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--color-accent)' }}>Log In</Link>
                </div>
            </div>
        </div>
    );
};

export default Signup;
