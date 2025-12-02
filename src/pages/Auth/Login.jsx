import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const res = login(email, password);
        if (res.success) {
            navigate('/');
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
                    WritersForge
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
                        Log In
                    </button>
                </form>

                <div style={{ marginTop: 'var(--space-4)', textAlign: 'center', color: 'var(--color-text-secondary)' }}>
                    Need an account? <Link to="/signup" style={{ color: 'var(--color-accent)' }}>Sign Up</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
