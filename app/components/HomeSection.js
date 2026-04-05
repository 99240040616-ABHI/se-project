export default function HomeSection({ onNavigate }) {
  return (
    <div className="hero">
      <div className="hero-text">
        <h1>Building Cognitive Resilience for Stress Management</h1>
        <p>Discover practical strategies to manage academic stress, enhance well-being, and build long-lasting mental toughness throughout your student journey.</p>
        <button className="cta-btn" onClick={() => onNavigate('dashboard-section')}>
          View Dashboard
        </button>
      </div>
      <div className="hero-image">
        <img src="https://illustrations.popsy.co/blue/freelancer.svg" alt="Student managing stress" />
      </div>
    </div>
  );
}
