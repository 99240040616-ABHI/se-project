import React, { useState } from 'react';
import { supabase } from '../utils/supabase';
import './Widgets.css';

const MOODS = [
    { label: 'Great', emoji: '😄', stress: 10, energy: 90, focus: 90 },
    { label: 'Good', emoji: '🙂', stress: 30, energy: 70, focus: 80 },
    { label: 'OK', emoji: '😐', stress: 50, energy: 50, focus: 50 },
    { label: 'Sad', emoji: '😞', stress: 70, energy: 30, focus: 30 },
    { label: 'Bad', emoji: '😫', stress: 90, energy: 10, focus: 20 },
];

export default function MoodLogWidget({ onLogAdded }) {
    const [selectedMood, setSelectedMood] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (selectedMood === null) return;
        
        setIsSubmitting(true);
        setSuccess(false);

        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;

        const { error } = await supabase
            .from('mood_logs')
            .insert([
                { 
                    user_id: session.user.id, 
                    stress_level: MOODS[selectedMood].stress, 
                    energy_level: MOODS[selectedMood].energy, 
                    focus_level: MOODS[selectedMood].focus 
                }
            ]);

        setIsSubmitting(false);
        if (!error) {
            setSuccess(true);
            setSelectedMood(null);
            if (onLogAdded) onLogAdded();
            setTimeout(() => setSuccess(false), 3000);
        } else {
            console.error("Error logging mood:", error.message);
        }
    };

    return (
        <div className="card dashboard-card">
            <h3><i className="fas fa-smile"></i> Daily Mood Check-In</h3>
            <form onSubmit={handleSubmit} style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <p style={{ color: '#64748b', fontSize: '0.9rem', textAlign: 'center' }}>How are you feeling today?</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem' }}>
                    {MOODS.map((mood, idx) => (
                        <div 
                            key={idx}
                            onClick={() => setSelectedMood(idx)}
                            style={{
                                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
                                cursor: 'pointer',
                                padding: '0.5rem',
                                borderRadius: '12px',
                                background: selectedMood === idx ? '#e0f2fe' : 'transparent',
                                border: selectedMood === idx ? '2px solid #38bdf8' : '2px solid transparent',
                                transform: selectedMood === idx ? 'scale(1.1)' : 'scale(1)',
                                transition: 'all 0.2s',
                                opacity: selectedMood === null || selectedMood === idx ? 1 : 0.5
                            }}
                        >
                            <span style={{ fontSize: '2rem' }}>{mood.emoji}</span>
                            <span style={{ fontSize: '0.8rem', fontWeight: selectedMood === idx ? 'bold' : 'normal', color: selectedMood === idx ? '#0284c7' : '#64748b' }}>
                                {mood.label}
                            </span>
                        </div>
                    ))}
                </div>
                
                <button type="submit" className="login-btn" style={{ padding: '0.75rem', marginTop: '0.5rem' }} disabled={isSubmitting || selectedMood === null}>
                    {isSubmitting ? 'Saving...' : (success ? 'Mood Logged!' : 'Save Progress')}
                </button>
            </form>
        </div>
    );
}
