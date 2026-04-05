export default function Sidebar({ activeSection, onNavigate, sidebarOpen }) {
  const links = [
    { id: 'home-section', icon: 'fa-home', label: 'Home' },
    { id: 'dashboard-section', icon: 'fa-chart-line', label: 'Dashboard' },
    { id: 'strategies-section', icon: 'fa-lightbulb', label: 'Strategies' },
    { id: 'techniques-section', icon: 'fa-spa', label: 'Techniques' },
    { id: 'profile-section', icon: 'fa-user-circle', label: 'Student Profile' },
  ];

  return (
    <nav className={`sidebar ${sidebarOpen ? 'active' : ''}`}>
      <div 
        className="sidebar-header" 
        onClick={() => onNavigate('home-section')} 
        style={{ cursor: 'pointer' }} 
        title="Go to Home"
      >
        <i className="fas fa-brain logo-icon"></i>
        <h2>CALM MIND</h2>
      </div>
      <ul className="nav-links">
        {links.map(link => (
          <li 
            key={link.id} 
            className={activeSection === link.id ? 'active' : ''} 
            onClick={() => onNavigate(link.id)}
          >
            <i className={`fas ${link.icon}`}></i> <span>{link.label}</span>
          </li>
        ))}
      </ul>
    </nav>
  );
}
