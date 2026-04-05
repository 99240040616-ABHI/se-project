export default function ProfileSection({ user }) {
  if (!user) return <p>Loading profile...</p>;
  
  const email = user.email || 'N/A';
  const lastSignIn = user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : 'Just now';

  return (
    <>
      <h2 className="section-title">Student Profile</h2>
      <p className="section-desc">Manage your academic and wellness identity.</p>
      
      <div className="card" style={{ maxWidth: '600px', marginTop: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
          <img 
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=e0f2fe&color=0284c7&size=128`} 
            alt="Profile Avatar"
            style={{ borderRadius: '50%', border: '4px solid #f1f5f9' }}
          />
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#1e293b' }}>{email}</h3>
            <span style={{ background: '#e0f2fe', color: '#0284c7', padding: '0.35rem 1rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: '600' }}>Active Student</span>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#64748b', fontSize: '0.85rem', marginBottom: '0.25rem' }}>User ID</label>
            <p style={{ fontFamily: 'monospace', color: '#334155' }}>{user.id}</p>
          </div>
          <div>
            <label style={{ display: 'block', color: '#64748b', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Last Sign In</label>
            <p style={{ color: '#334155' }}>{lastSignIn}</p>
          </div>
        </div>
      </div>
    </>
  );
}
