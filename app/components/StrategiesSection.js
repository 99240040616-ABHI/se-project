export default function StrategiesSection() {
  return (
    <>
      <h2 className="section-title">Cognitive Resilience Strategies</h2>
      <p className="section-desc">Core strategies to build a resilient mindset and overcome academic challenges.</p>
      <div className="cards-grid">
        <div className="feature-card">
          <div className="card-icon"><i className="fas fa-smile"></i></div>
          <h3>Positive Thinking</h3>
          <p>Reframing negative thoughts into constructive challenges, shifting focus from distress to growth opportunities.</p>
        </div>
        <div className="feature-card">
          <div className="card-icon"><i className="fas fa-bullseye"></i></div>
          <h3>Goal Setting</h3>
          <p>Breaking large academic tasks into smaller, manageable milestones to maintain motivation and clarity.</p>
        </div>
        <div className="feature-card">
          <div className="card-icon"><i className="fas fa-balance-scale"></i></div>
          <h3>Emotional Regulation</h3>
          <p>Understanding and managing intense feelings to respond thoughtfully rather than react impulsively to stress.</p>
        </div>
        <div className="feature-card">
          <div className="card-icon"><i className="fas fa-om"></i></div>
          <h3>Mindfulness</h3>
          <p>Staying present in the moment without judgment, reducing anxiety commonly associated with future deadlines.</p>
        </div>
      </div>
    </>
  );
}
