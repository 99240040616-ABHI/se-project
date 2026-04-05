import React, { useState, useEffect } from 'react';
import './Widgets.css';

export default function BreathingWidget() {
  const [phase, setPhase] = useState('Idle');
  const [scale, setScale] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    let mounted = true;
    if (!isPlaying) {
      setPhase('Idle');
      setScale(1);
      setTimeLeft(0);
      return;
    }

    const runCycle = async () => {
      while (isPlaying && mounted) {
        // Inhale 4s
        if (!mounted || !isPlaying) break;
        setPhase('Inhale');
        setScale(1.5);
        for(let i=4; i>0; i--) { 
            if (!mounted) break;
            setTimeLeft(i); 
            await new Promise(r => setTimeout(r, 1000)); 
        }
        
        // Hold 7s
        if (!mounted || !isPlaying) break;
        setPhase('Hold');
        for(let i=7; i>0; i--) { 
            if (!mounted) break;
            setTimeLeft(i); 
            await new Promise(r => setTimeout(r, 1000)); 
        }
        
        // Exhale 8s
        if (!mounted || !isPlaying) break;
        setPhase('Exhale');
        setScale(1);
        for(let i=8; i>0; i--) { 
            if (!mounted) break;
            setTimeLeft(i); 
            await new Promise(r => setTimeout(r, 1000)); 
        }
      }
    };
    
    runCycle();

    return () => { mounted = false; };
  }, [isPlaying]);

  return (
    <div className="breathing-container" style={{ textAlign: 'center' }}>
      <h3 style={{ color: 'white', marginBottom: '2rem' }}>4-7-8 Guided Breathing</h3>
      <div 
        className="breathing-circle"
        style={{ transform: `scale(${scale})`, transitionDuration: phase === 'Inhale' ? '4s' : phase === 'Exhale' ? '8s' : '0.1s' }}
      >
        {isPlaying ? timeLeft : ''}
      </div>
      <p style={{ color: '#94a3b8', marginTop: '2rem', minHeight: '24px', fontSize: '1.2rem', fontWeight: '500' }}>
        {phase === 'Idle' ? 'Ready to begin' : `${phase}...`}
      </p>
      <button 
        className="cta-btn" 
        style={{ marginTop: '1.5rem', background: isPlaying ? '#ef4444' : '#0ea5e9', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '8px', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}
        onClick={() => setIsPlaying(!isPlaying)}
      >
        {isPlaying ? 'Stop Session' : 'Start Session'}
      </button>
    </div>
  );
}
