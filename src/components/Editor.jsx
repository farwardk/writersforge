import { useState, useEffect, useRef } from 'react';
import Analyzer from './Analyzer';
import Tools from './Tools';
import { usePoeticAnalysis } from '../hooks/usePoeticAnalysis';

const Editor = ({ title, setTitle, content, setContent, onNavigateToLearn, isPremium = false }) => {
    const [wordCount, setWordCount] = useState(0);
    const [charCount, setCharCount] = useState(0);
    const [showAnalyzer, setShowAnalyzer] = useState(false);
    const [showTools, setShowTools] = useState(false);
    const [activeMatchId, setActiveMatchId] = useState(null);

    // Use the hook for analysis
    const analysis = usePoeticAnalysis(content);

    useEffect(() => {
        const words = content.trim().split(/\s+/).filter(word => word.length > 0);
        setWordCount(words.length);
        setCharCount(content.length);
    }, [content]);

    const toggleAnalyzer = () => {
        if (!showAnalyzer) {
            // Check limits if opening analyzer
            if (!isPremium) {
                const today = new Date().toDateString();
                const usage = JSON.parse(localStorage.getItem('wf_daily_usage') || '{}');

                if (usage.date !== today) {
                    usage.date = today;
                    usage.count = 0;
                }

                if (usage.count >= 100) {
                    alert("You've reached your daily free analysis limit (100/100). Upgrade to Premium for unlimited access!");
                    return;
                }

                usage.count++;
                localStorage.setItem('wf_daily_usage', JSON.stringify(usage));
            }
            setShowAnalyzer(true);
        } else {
            setShowAnalyzer(false);
        }
        if (!showAnalyzer) setShowTools(false);
    };

    const toggleTools = () => {
        setShowTools(!showTools);
        if (!showTools) setShowAnalyzer(false);
    };
    const renderHighlightedContent = () => {
        if (!content) return null;

        const elements = [];
        let lastIndex = 0;

        // Sort analysis by start index to be safe
        const sortedAnalysis = [...analysis].sort((a, b) => a.match - b.match);

        sortedAnalysis.forEach((item, index) => {
            // Push text before the match
            if (item.match > lastIndex) {
                elements.push(content.slice(lastIndex, item.match));
            }

            const isActive = item.instanceId === activeMatchId;

            // Push the highlighted match
            elements.push(
                <span
                    key={index}
                    onClick={(e) => {
                        e.stopPropagation();
                        setActiveMatchId(item.instanceId);
                    }}
                    style={{
                        backgroundColor: isActive ? 'var(--color-accent)' : 'rgba(212, 175, 55, 0.2)',
                        color: isActive ? 'var(--color-bg)' : 'inherit',
                        borderBottom: '2px solid var(--color-accent)',
                        cursor: 'pointer',
                        borderRadius: '2px',
                        transition: 'all 0.2s',
                        fontWeight: isActive ? 'bold' : 'normal'
                    }}
                    title={`Click to see ${item.name}`}
                >
                    {item.text}
                </span>
            );

            lastIndex = item.match + item.length;
        });

        // Push remaining text
        if (lastIndex < content.length) {
            elements.push(content.slice(lastIndex));
        }

        return (
            <div
                onClick={() => setActiveMatchId(null)} // Deselect on background click
                style={{
                    whiteSpace: 'pre-wrap',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.125rem',
                    lineHeight: '1.8',
                    color: 'var(--color-text-primary)',
                    padding: 'var(--space-4) 0',
                    height: '100%',
                    overflowY: 'auto',
                    width: '100%'
                }}
            >
                {elements}
            </div>
        );
    };

    return (
        <div className="flex" style={{ height: '100%', width: '100%' }}>
            <div className="flex-col container" style={{ flex: 1, height: '100%', paddingBottom: 'var(--space-4)' }}>
                {/* Title Input */}
                <input
                    type="text"
                    placeholder="Untitled"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        outline: 'none',
                        fontSize: '2.5rem',
                        fontWeight: '700',
                        color: 'var(--color-text-primary)',
                        fontFamily: 'var(--font-sans)',
                        padding: 'var(--space-6) 0 var(--space-2) 0',
                    }}
                />

                {/* Editor Body or Highlight View */}
                <div style={{ flex: 1, position: 'relative', overflow: 'hidden', width: '100%' }}>
                    {showAnalyzer ? (
                        renderHighlightedContent()
                    ) : (
                        <textarea
                            placeholder="Start writing your masterpiece..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            style={{
                                width: '100%',
                                height: '100%',
                                background: 'transparent',
                                border: 'none',
                                outline: 'none',
                                resize: 'none',
                                fontSize: '1.125rem',
                                lineHeight: '1.8',
                                color: 'var(--color-text-primary)',
                                fontFamily: 'var(--font-serif)',
                                padding: 'var(--space-4) 0',
                            }}
                        />
                    )}
                </div>

                {/* Status Bar */}
                <div className="flex items-center justify-between" style={{
                    paddingTop: 'var(--space-4)',
                    borderTop: '1px solid var(--color-border)',
                    color: 'var(--color-text-secondary)',
                    fontSize: '0.875rem',
                    fontFamily: 'var(--font-sans)'
                }}>
                    <div className="flex" style={{ gap: 'var(--space-4)' }}>
                        <span>{wordCount} words</span>
                        <span>{charCount} characters</span>
                    </div>
                    <div className="flex" style={{ gap: 'var(--space-2)' }}>
                        <button
                            onClick={toggleTools}
                            style={{
                                background: showTools ? 'var(--color-accent)' : 'transparent',
                                color: showTools ? 'var(--color-bg)' : 'var(--color-accent)',
                                border: '1px solid var(--color-accent)',
                                borderRadius: 'var(--radius-md)',
                                padding: '0.25rem 0.75rem',
                                cursor: 'pointer',
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                transition: 'all var(--transition-fast)'
                            }}
                        >
                            {showTools ? 'Hide Tools' : 'Writing Tools'}
                        </button>
                        <button
                            onClick={toggleAnalyzer}
                            style={{
                                background: showAnalyzer ? 'var(--color-accent)' : 'transparent',
                                color: showAnalyzer ? 'var(--color-bg)' : 'var(--color-accent)',
                                border: '1px solid var(--color-accent)',
                                borderRadius: 'var(--radius-md)',
                                padding: '0.25rem 0.75rem',
                                cursor: 'pointer',
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                transition: 'all var(--transition-fast)'
                            }}
                        >
                            {showAnalyzer ? 'Hide Analyzer' : 'Run Analyzer'}
                        </button>
                    </div>
                </div>
            </div>

            {showAnalyzer && (
                <Analyzer
                    content={content}
                    isVisible={showAnalyzer}
                    onClose={() => setShowAnalyzer(false)}
                    onNavigateToLearn={onNavigateToLearn}
                    activeMatchId={activeMatchId}
                    onMatchSelect={setActiveMatchId}
                />
            )}
            {showTools && (
                <Tools />
            )}
        </div>
    );
};

export default Editor;
