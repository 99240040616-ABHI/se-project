import React, { useState, useEffect } from 'react';

const TIPS = [
    { quote: "Take a 5-minute break every 25 minutes of studying to keep your mind fresh and reduce cognitive load.", author: "The Pomodoro Technique" },
    { quote: "You don't have to control your thoughts. You just have to stop letting them control you.", author: "Dan Millman" },
    { quote: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },
    { quote: "The greatest weapon against stress is our ability to choose one thought over another.", author: "William James" },
    { quote: "Rule number one is, don't sweat the small stuff. Rule number two is, it's all small stuff.", author: "Richard Carlson" },
    { quote: "It’s not the load that breaks you down, it’s the way you carry it.", author: "Lou Holtz" }
];

export default function DailyTipsWidget() {
    const [tipIndex, setTipIndex] = useState(0);

    useEffect(() => {
        setTipIndex(Math.floor(Math.random() * TIPS.length));
    }, []);

    return (
        <div className="card daily-tips" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', border: '1px solid #bae6fd', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ color: '#0369a1' }}><i className="fas fa-lightbulb" style={{ color: '#0ea5e9' }}></i> Daily Quote & Tip</h3>
            
            <div style={{ marginTop: '1rem', padding: '1.25rem', background: 'white', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <blockquote style={{ fontStyle: 'italic', color: '#1e293b', borderLeft: '4px solid #38bdf8', paddingLeft: '1rem', margin: 0, fontSize: '1rem', lineHeight: '1.6' }}>
                    "{TIPS[tipIndex]?.quote}"
                </blockquote>
                <p style={{ textAlign: 'right', marginTop: '1rem', fontSize: '0.85rem', color: '#64748b', fontWeight: 'bold' }}>
                    — {TIPS[tipIndex]?.author}
                </p>
            </div>
            
            <button 
                onClick={() => setTipIndex((prev) => (prev + 1) % TIPS.length)}
                style={{ 
                    background: '#ffffff', border: '1px solid #bae6fd', color: '#0ea5e9', 
                    cursor: 'pointer', marginTop: '1rem', fontSize: '0.85rem', fontWeight: 'bold',
                    padding: '0.5rem', borderRadius: '8px', transition: 'all 0.2s', alignSelf: 'flex-start'
                }}
            >
                <i className="fas fa-sync-alt" style={{ marginRight: '0.4rem' }}></i> Next Quote
            </button>
        </div>
    );
}
