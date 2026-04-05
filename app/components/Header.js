import { supabase } from '../utils/supabase';

export default function Header({ toggleSidebar, user, theme, toggleTheme }) {
  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const email = user?.email || 'Student Account';
  const nameLabel = email.split('@')[0];
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(nameLabel)}&background=e0f2fe&color=0284c7`;

  return (
    <header className="top-header">
      <div className="menu-toggle" onClick={toggleSidebar}>
        <i className="fas fa-bars"></i>
      </div>
      <div className="user-profile">
        <button 
          onClick={toggleTheme}
          style={{ background: 'none', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', padding: '0.4rem 0.8rem', borderRadius: '8px', cursor: 'pointer', marginRight: '1rem', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'dark' ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
        </button>
        <button 
          onClick={handleLogout}
          style={{ background: 'none', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', padding: '0.4rem 0.8rem', borderRadius: '8px', cursor: 'pointer', marginRight: '1rem', fontSize: '0.85rem', fontWeight: '500' }}
        >
          <i className="fas fa-sign-out-alt" style={{ marginRight: '6px' }}></i>
          Sign Out
        </button>
        <img 
          src={avatarUrl}
          alt="User Avatar" 
          className="avatar" 
        />
        <span style={{color: 'var(--text-primary)'}}>{email}</span>
      </div>
    </header>
  );
}
