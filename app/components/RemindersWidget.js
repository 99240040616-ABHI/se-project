import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';

export default function RemindersWidget() {
    const [reminders, setReminders] = useState([]);
    const [newTask, setNewTask] = useState('');

    useEffect(() => {
        fetchReminders();
    }, []);

    const fetchReminders = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if(!session) return;
        const { data } = await supabase
            .from('reminders')
            .select('*')
            .eq('user_id', session.user.id)
            .order('created_at', { ascending: false });
        if(data) setReminders(data);
    };

    const addReminder = async (e) => {
        e.preventDefault();
        if(!newTask.trim()) return;
        
        const { data: { session } } = await supabase.auth.getSession();
        if(session) {
            await supabase.from('reminders').insert([{
                user_id: session.user.id,
                task_title: newTask.trim(),
                is_completed: false
            }]);
            setNewTask('');
            fetchReminders();
        }
    };

    const toggleComplete = async (id, isCompleted) => {
        await supabase.from('reminders').update({ is_completed: !isCompleted }).eq('id', id);
        fetchReminders(); 
    };
    
    const deleteReminder = async (id) => {
        await supabase.from('reminders').delete().eq('id', id);
        fetchReminders();
    };

    return (
        <div className="card">
            <h3><i className="fas fa-tasks"></i> Homework & Tasks</h3>
            <form onSubmit={addReminder} style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <input 
                    type="text" 
                    placeholder="E.g., Finish Math 101 Assignment..." 
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    style={{ flex: 1, padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '8px', fontFamily: 'inherit' }}
                />
                <button type="submit" style={{ background: '#10b981', color: 'white', border: 'none', padding: '0 1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Add</button>
            </form>
            
            <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {reminders.length === 0 ? <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>No active reminders.</p> : null}
                {reminders.map(r => (
                    <div key={r.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem', background: r.is_completed ? '#f1f5f9' : 'white', border: '1px solid #e2e8f0', borderRadius: '6px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', opacity: r.is_completed ? 0.6 : 1 }} onClick={() => toggleComplete(r.id, r.is_completed)}>
                            <i className={r.is_completed ? "fas fa-check-circle" : "far fa-circle"} style={{ color: r.is_completed ? '#10b981' : '#94a3b8', fontSize: '1.2rem' }}></i>
                            <span style={{ textDecoration: r.is_completed ? 'line-through' : 'none', color: '#334155' }}>{r.task_title}</span>
                        </div>
                        <i className="fas fa-trash" style={{ color: '#ef4444', cursor: 'pointer', opacity: 0.5 }} onClick={() => deleteReminder(r.id)}></i>
                    </div>
                ))}
            </div>
        </div>
    );
}
