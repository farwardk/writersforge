const Profile = ({ poems = [] }) => {
    // Calculate Stats
    const totalPoems = poems.length;
    const totalWords = poems.reduce((acc, poem) => {
        const words = (poem.content || '').trim().split(/\s+/).filter(w => w.length > 0).length;
        return acc + words;
    }, 0);

    const lastActive = poems.length > 0
        ? new Date(Math.max(...poems.map(p => p.lastModified))).toLocaleDateString()
        : 'N/A';

    return (
        <div className="container" style={{ height: '100%', overflowY: 'auto', paddingBottom: 'var(--space-8)' }}>
            <h2 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                marginBottom: 'var(--space-6)',
                marginTop: 'var(--space-6)',
                color: 'var(--color-text-primary)'
            }}>
                Writer's Profile
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
                {/* Stat Card 1 */}
                <div style={{ padding: 'var(--space-4)', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', textAlign: 'center' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--color-accent)' }}>{totalPoems}</div>
                    <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>Poems Written</div>
                </div>

                {/* Stat Card 2 */}
                <div style={{ padding: 'var(--space-4)', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', textAlign: 'center' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--color-accent)' }}>{totalWords}</div>
                    <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>Total Words</div>
                </div>

                {/* Stat Card 3 */}
                <div style={{ padding: 'var(--space-4)', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-text-primary)', lineHeight: '3rem' }}>{lastActive}</div>
                    <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>Last Active</div>
                </div>
            </div>

            <div style={{
                padding: 'var(--space-6)',
                background: 'rgba(212, 175, 55, 0.1)',
                borderRadius: 'var(--radius-lg)',
                border: '1px dashed var(--color-accent)',
                textAlign: 'center'
            }}>
                <h3 style={{ color: 'var(--color-accent)', marginBottom: 'var(--space-2)' }}>Keep Writing!</h3>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                    "A poem begins as a lump in the throat, a sense of wrong, a homesickness, a lovesickness." <br />— Robert Frost
                </p>
            </div>
        </div>
    );
};

export default Profile;
