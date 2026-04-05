import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { supabase } from '../utils/supabase';
import BreathingWidget from './BreathingWidget';
import ReframingJournal from './ReframingJournal';
import MoodLogWidget from './MoodLogWidget';
import DiaryWidget from './DiaryWidget';
import RemindersWidget from './RemindersWidget';
import DailyTipsWidget from './DailyTipsWidget';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function DashboardSection() {
  const [chartDataState, setChartDataState] = useState({
    labels: ['Waiting for data...'],
    datasets: [
      { label: 'Stress Level', data: [0], borderColor: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', borderWidth: 2, fill: true, tension: 0.4 },
      { label: 'Energy Level', data: [0], borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderWidth: 2, fill: true, tension: 0.4 }
    ]
  });

  const fetchMoodData = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;
    
    const { data } = await supabase
      .from('mood_logs')
      .select('created_at, stress_level, energy_level')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false })
      .limit(7);
      
    if (data && data.length > 0) {
      const sortedData = [...data].reverse();
      const labels = sortedData.map(d => new Date(d.created_at).toLocaleDateString(undefined, { weekday: 'short' }));
      const stressPoints = sortedData.map(d => d.stress_level);
      const energyPoints = sortedData.map(d => d.energy_level);
      
      setChartDataState(prev => ({
        ...prev, labels,
        datasets: [
            { ...prev.datasets[0], data: stressPoints },
            { ...prev.datasets[1], data: energyPoints }
        ]
      }));
    } else {
        setChartDataState(prev => ({
            ...prev, labels: ['No Data Yet'],
            datasets: [
                { ...prev.datasets[0], data: [0] },
                { ...prev.datasets[1], data: [0] }
            ]
        }));
    }
  };

  useEffect(() => {
    fetchMoodData();
  }, []);

  const chartOptions = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { position: 'top', labels: { font: { family: "'Inter', sans-serif" } } } },
    scales: { y: { beginAtZero: true, max: 100 }, x: {} }
  };

  return (
    <>
      <h2 className="section-title">Your Dashboard</h2>
      <p className="section-desc">Track and manage your daily mental wellness progress using live data.</p>
      
      <div className="dashboard-grid">
        <MoodLogWidget onLogAdded={fetchMoodData} />
        <RemindersWidget />
        <DailyTipsWidget />
        
        <div className="card progress-chart">
          <h3><i className="fas fa-chart-bar"></i> Student Progress Chart</h3>
          <div className="chart-container">
            <Line data={chartDataState} options={chartOptions} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', gridColumn: '1 / -1', marginTop: '1rem' }}>
          <DiaryWidget />
          <BreathingWidget />
          <ReframingJournal />
        </div>
      </div>
    </>
  );
}
