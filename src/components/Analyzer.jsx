import { useState, useEffect, useRef } from 'react';
import { usePoeticAnalysis } from '../hooks/usePoeticAnalysis';
import { generateDetailedReview } from '../utils/reviewGenerator';

const Analyzer = ({ content, isVisible, onClose, onNavigateToLearn, activeMatchId, onMatchSelect }) => {
    const [activeMode, setActiveMode] = useState('detect'); // 'detect' or 'review'
    const [review, setReview] = useState(null);
    const [showDetailedReview, setShowDetailedReview] = useState(false);
    const analysis = usePoeticAnalysis(content);
    const cardRefs = useRef({});

    // Scroll to focused device
    useEffect(() => {
        if (activeMatchId && cardRefs.current[activeMatchId]) {
            cardRefs.current[activeMatchId].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, [activeMatchId]);

    useEffect(() => {
        if (!content) {
            setReview(null);
            return;
        }
        // Generate review data
        const detailedReview = generateDetailedReview(content, analysis);
        setReview(detailedReview);
    }, [content, analysis]);

    if (!isVisible) return null;

    return (
        <div style={{
            width: '320px',
            borderLeft: '1px solid var(--color-border)',
            background: 'var(--color-bg)',
            display: 'flex',
            flexDirection: 'column',
            height: '100%'
        }}>
            {/* Header with Mode Toggle */}
            <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border)' }}>
                <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-4)' }}>
                    <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-accent)', margin: 0 }}>Analyzer</h3>
                    <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--color-text-secondary)', fontSize: '1.2rem', cursor: 'pointer' }}>×</button>
                </div>
                <div className="flex" style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', padding: '2px' }}>
                    {['detect', 'review'].map(mode => (
                        <button
                            key={mode}
                            onClick={() => { setActiveMode(mode); setShowDetailedReview(false); }}
                            style={{
                                flex: 1,
                                background: activeMode === mode ? 'var(--color-bg)' : 'transparent',
                                color: activeMode === mode ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                                border: 'none',
                                padding: 'var(--space-2)',
                                borderRadius: 'var(--radius-sm)',
                                fontSize: '0.875rem',
                                textTransform: 'capitalize',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                        >
                            {mode}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content Area */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-4)' }}>
                {activeMode === 'detect' ? (
                    <div className="flex-col gap-4">
                        {analysis.length === 0 ? (
                            <p style={{ color: 'var(--color-text-secondary)', fontStyle: 'italic' }}>Start writing to detect devices...</p>
                        ) : (
                            analysis.map((item, index) => {
                                const isActive = item.instanceId === activeMatchId;
                                return (
                                    <div
                                        key={index}
                                        data-testid={`card-${item.instanceId}`}
                                        ref={el => cardRefs.current[item.instanceId] = el}
                                        onClick={() => onMatchSelect(item.instanceId)}
                                        style={{
                                            background: isActive ? 'rgba(212, 175, 55, 0.1)' : 'var(--color-surface)',
                                            padding: 'var(--space-3)',
                                            borderRadius: 'var(--radius-md)',
                                            border: isActive ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                                            marginBottom: 'var(--space-3)',
                                            transition: 'all 0.2s',
                                            cursor: 'pointer',
                                            transform: isActive ? 'scale(1.02)' : 'scale(1)'
                                        }}
                                    >
                                        <div className="flex justify-between items-center">
                                            <strong style={{ color: 'var(--color-text-primary)' }}>{item.name}</strong>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{item.confidence}</span>
                                        </div>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', margin: 'var(--space-2) 0' }}>{item.description}</p>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-primary)', fontStyle: 'italic', marginBottom: 'var(--space-2)', borderLeft: '2px solid var(--color-accent)', paddingLeft: 'var(--space-2)' }}>
                                            "{item.text}"
                                        </div>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onNavigateToLearn(item.id);
                                            }}
                                            style={{
                                                width: '100%',
                                                background: 'transparent',
                                                border: '1px solid var(--color-accent)',
                                                color: 'var(--color-accent)',
                                                padding: 'var(--space-1)',
                                                borderRadius: 'var(--radius-sm)',
                                                fontSize: '0.75rem',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            Learn More
                                        </button>
                                    </div>
                                );
                            })
                        )}
                    </div>
                ) : (
                    <div className="flex-col gap-4">
                        {!showDetailedReview ? (
                            <>
                                {/* Score Card */}
                                <div style={{ textAlign: 'center', padding: 'var(--space-4)', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', marginBottom: 'var(--space-4)' }}>
                                    <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--color-accent)' }}>{review?.rating || 0}<span style={{ fontSize: '1rem', color: 'var(--color-text-secondary)' }}>/10</span></div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Overall Rating</p>
                                </div>



                                {/* Quick Summary */}
                                <div style={{ marginBottom: 'var(--space-4)' }}>
                                    <h4 style={{ fontSize: '0.9rem', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>Quick Summary</h4>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: '1.5', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                                        <div><strong style={{ color: 'var(--color-accent)' }}>Tone:</strong> {review?.voice}</div>
                                        <div><strong style={{ color: 'var(--color-accent)' }}>Impact:</strong> {review?.impact}</div>
                                        <div>
                                            <strong style={{ color: '#22c55e' }}>Strengths:</strong>
                                            <ul style={{ paddingLeft: '1rem', marginTop: 'var(--space-1)', margin: 0 }}>
                                                {review?.strengths?.map((s, i) => <li key={i}>{s.point}</li>)}
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setShowDetailedReview(true)}
                                    style={{
                                        width: '100%',
                                        background: 'var(--color-accent)',
                                        color: 'var(--color-bg)',
                                        border: 'none',
                                        padding: 'var(--space-3)',
                                        borderRadius: 'var(--radius-md)',
                                        fontSize: '0.9rem',
                                        fontWeight: '600',
                                        cursor: 'pointer'
                                    }}
                                >
                                    View Detailed Review
                                </button>
                            </>
                        ) : (
                            <div className="flex-col gap-4" style={{ animation: 'fadeIn 0.3s ease' }}>
                                <button
                                    onClick={() => setShowDetailedReview(false)}
                                    style={{ background: 'transparent', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', marginBottom: 'var(--space-2)', fontSize: '0.85rem' }}
                                >
                                    ← Back to Summary
                                </button>

                                {[
                                    { title: 'Voice & Tone', content: review?.voice },
                                    { title: 'Imagery & Symbolism', content: review?.imagery },
                                    { title: 'Structure & Rhythm', content: review?.structure },
                                    { title: 'Themes', content: review?.themes },
                                    { title: 'Emotional Impact', content: review?.impact }
                                ].map((section, i) => (
                                    <div key={i} style={{ marginBottom: 'var(--space-4)' }}>
                                        <h4 style={{ color: 'var(--color-accent)', fontSize: '0.9rem', marginBottom: 'var(--space-1)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-1)' }}>{section.title}</h4>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>{section.content}</p>
                                    </div>
                                ))}

                                <div style={{ marginBottom: 'var(--space-4)' }}>
                                    <h4 style={{ color: '#22c55e', fontSize: '0.9rem', marginBottom: 'var(--space-2)' }}>Strengths</h4>
                                    <ul style={{ paddingLeft: '1rem', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                                        {review?.strengths?.map((s, i) => <li key={i}>{s.point}</li>)}
                                    </ul>
                                </div>

                                <div style={{ marginBottom: 'var(--space-4)' }}>
                                    <h4 style={{ color: '#eab308', fontSize: '0.9rem', marginBottom: 'var(--space-2)' }}>Areas to Strengthen</h4>
                                    <ul style={{ paddingLeft: '1rem', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                                        {review?.improvements?.map((s, i) => <li key={i}>{s.point}</li>)}
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Analyzer;
