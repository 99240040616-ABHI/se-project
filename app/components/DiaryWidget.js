import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';

export default function DiaryWidget() {
    const [entries, setEntries] = useState([]);
    const [newEntry, setNewEntry] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        fetchEntries();
    }, []);

    const fetchEntries = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;
        const { data } = await supabase
            .from('diary_entries')
            .select('*')
            .eq('user_id', session.user.id)
            .order('created_at', { ascending: false })
            .limit(5);
        if (data) setEntries(data);
    };

    const handleSave = async () => {
        if (!newEntry.trim()) return;
        setIsSaving(true);
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session) {
            await supabase.from('diary_entries').insert([{ 
                user_id: session.user.id, 
                content: newEntry.trim()
            }]);
            setNewEntry('');
            fetchEntries();
        }
        setIsSaving(false);
    };

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h3><i className="fas fa-book"></i> Private Diary</h3>
            <textarea 
                placeholder="What's bothering you today? Get it out of your head..."
                value={newEntry}
                onChange={(e) => setNewEntry(e.target.value)}
                style={{ width: '100%', minHeight: '100px', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '1rem', resize: 'none', fontFamily: 'inherit' }}
            />
            <button 
                onClick={handleSave} 
                disabled={isSaving || !newEntry.trim()}
                style={{ background: '#0ea5e9', color: 'white', border: 'none', padding: '0.5rem', borderRadius: '8px', marginTop: '0.5rem', cursor: 'pointer', fontWeight: 'bold' }}>
                {isSaving ? 'Saving...' : 'Save Entry'}
            </button>
            
            <div style={{ marginTop: '1.5rem', flex: 1, overflowY: 'auto' }}>
                <h4 style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.25rem' }}>Recent Entries</h4>
                {entries.length === 0 ? <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>No entries found.</p> : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {entries.map(e => (
                            <div key={e.id} style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '6px', borderLeft: '3px solid #38bdf8' }}>
                                <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.25rem' }}>{new Date(e.created_at).toLocaleDateString()}</p>
                                <p style={{ fontSize: '0.9rem', color: '#334155' }}>{e.content}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
