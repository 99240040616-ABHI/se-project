export default function TechniquesSection() {
  return (
    <>
      <h2 className="section-title">Stress Management Techniques</h2>
      <p className="section-desc">Practical, actionable techniques you can easily apply in your daily routine.</p>
      <div className="cards-grid">
        <div className="feature-card technique-card">
          <div className="card-icon"><i className="fas fa-lungs"></i></div>
          <h3>Deep Breathing</h3>
          <p>Activate your parasympathetic nervous system with 4-7-8 breathing exercises to instantly calm your mind.</p>
        </div>
        <div className="feature-card technique-card">
          <div className="card-icon"><i className="fas fa-hourglass-half"></i></div>
          <h3>Time Management</h3>
          <p>Use task prioritization matrices and structured schedules to prevent last-minute cramming and burnout.</p>
        </div>
        <div className="feature-card technique-card">
          <div className="card-icon"><i className="fas fa-running"></i></div>
          <h3>Exercise</h3>
          <p>Release endorphins and reduce cortisol levels through regular physical activity, from walking to intensive workouts.</p>
        </div>
        <div className="feature-card technique-card">
          <div className="card-icon"><i className="fas fa-yin-yang"></i></div>
          <h3>Meditation</h3>
          <p>Practice guided meditation sessions to clear mental clutter, improve baseline focus, and boost overall mood.</p>
        </div>
      </div>
    </>
  );
}
