import React, { useState } from 'react';
import './Widgets.css';

const prompts = [
    "What is one small step I can take right now to prepare?",
    "Is this a fact, or is this just a thought feeling like a fact?",
    "What is something in this situation I actually have control over?",
    "How would I advise a friend who was thinking this?",
    "In five years, how much will this specific moment matter?",
    "What is a more balanced or realistic way to view this challenge?"
];

export default function ReframingJournal() {
    const [thought, setThought] = useState('');
    const [reframe, setReframe] = useState('');
    const [isAnimating, setIsAnimating] = useState(false);

    const handleReframe = () => {
        if (!thought.trim()) return;
        setIsAnimating(true);
        setReframe('');
        
        setTimeout(() => {
            const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
            setReframe(randomPrompt);
            setIsAnimating(false);
        }, 600);
    };

    return (
        <div className="journal-widget">
            <h3 style={{ marginBottom: '1rem', color: '#1e293b' }}>Cognitive Reframing Journal</h3>
            <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1rem' }}>
                Type a stressful thought, and we'll help you reframe it constructively.
            </p>
            <textarea 
                className="journal-textarea"
                placeholder="E.g., I'm completely overwhelmed and going to fail..."
                value={thought}
                onChange={(e) => setThought(e.target.value)}
            />
            <button 
                onClick={handleReframe}
                style={{ 
                    background: '#10b981', color: 'white', padding: '0.6rem 1.2rem', 
                    border: 'none', borderRadius: '8px', cursor: 'pointer',
                    fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem'
                }}
                disabled={isAnimating || !thought.trim()}
            >
                {isAnimating ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-magic"></i>}
                Reframe Thought
            </button>

            {reframe && (
                <div className="reframe-card">
                    <strong style={{ color: '#047857', display: 'block', marginBottom: '0.5rem' }}>Try answering this:</strong>
                    <p style={{ color: '#065f46' }}>{reframe}</p>
                </div>
            )}
        </div>
    );
}
