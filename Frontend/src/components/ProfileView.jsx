import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';

export default function ProfileView({ user, token, setUser }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [myEvidence, setMyEvidence] = useState([]);

  React.useEffect(() => {
    const fetchMyEvidence = async () => {
      try {
        const res = await fetch('/api/evidence/user/me', { headers: { Authorization: `Bearer ${token}` } });
        if (res.ok) setMyEvidence(await res.json());
      } catch (e) { console.error(e); }
    };
    if (token) fetchMyEvidence();
  }, [token]);

  const handleDeleteEvidence = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar esta publicación?')) return;
    try {
      const res = await fetch(`/api/evidence/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) {
        setMyEvidence(prev => prev.filter(e => e.id !== id));
      } else {
        const d = await res.json(); alert(d.detail || 'Error al eliminar');
      }
    } catch (e) { console.error(e); }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/avatar', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (res.ok) {
        const updatedUser = await res.json();
        setUser(updatedUser);
      } else {
        const data = await res.json();
        setError(data.detail || 'Error al subir la imagen');
      }
    } catch (err) {
      setError('Error de conexión al subir la imagen');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fade-in" style={{ padding: '2rem 1.25rem' }}>
      <div className="section-bar">
        <h3>Mi Perfil</h3>
      </div>
      
      <div className="form-card" style={{ textAlign: 'center', marginTop: '2rem' }}>
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1.5rem' }}>
          {user.avatar ? (
            <img 
              src={user.avatar} 
              alt="Avatar" 
              style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', border: '4px solid var(--cream)' }}
            />
          ) : (
            <div style={{ 
              width: '120px', height: '120px', borderRadius: '50%', 
              background: 'var(--burgundy)', color: 'white', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', 
              fontSize: '3rem', fontWeight: 'bold', margin: '0 auto',
              border: '4px solid var(--cream)'
            }}>
              {user.username.charAt(0).toUpperCase()}
            </div>
          )}
          
          <label style={{
            position: 'absolute', bottom: '0', right: '0',
            background: 'var(--accent)', color: 'white',
            width: '36px', height: '36px', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
          }}>
            📷
            <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatarChange} disabled={uploading} />
          </label>
        </div>
        
        {uploading && <p style={{ color: 'var(--brown-text)', fontSize: '0.9rem' }}>Subiendo imagen...</p>}
        {error && <p style={{ color: 'red', fontSize: '0.9rem' }}>{error}</p>}
        
        <h2 style={{ color: 'var(--brown-text)', marginBottom: '0.5rem' }}>{user.username}</h2>
        <p style={{ color: 'var(--brown-muted)', marginBottom: '2rem' }}>{user.email}</p>
        
        <div style={{ textAlign: 'left', background: 'var(--cream)', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
          <h4 style={{ color: 'var(--brown-text)', marginBottom: '1rem', borderBottom: '1px solid #E5E0D8', paddingBottom: '0.5rem' }}>
            Información de la cuenta
          </h4>
          <p style={{ margin: '0.5rem 0', color: 'var(--brown-text)', display: 'flex', justifyContent: 'space-between' }}>
            <strong>Insignias:</strong> <span>{user.badges && user.badges.length > 0 ? user.badges.length : '0'}</span>
          </p>
          <p style={{ margin: '0.5rem 0', color: 'var(--brown-text)', display: 'flex', justifyContent: 'space-between' }}>
            <strong>Miembro desde:</strong> <span>{user.created_at ? new Date(user.created_at).toLocaleDateString() : 'Desconocido'}</span>
          </p>
        </div>

        <div style={{ textAlign: 'left' }}>
          <h3 style={{ color: 'var(--brown-text)', marginBottom: '1rem' }}>Mis Publicaciones</h3>
          {myEvidence.length === 0 ? (
            <p style={{ color: 'var(--brown-muted)' }}>Aún no has subido publicaciones.</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '1rem' }}>
              {myEvidence.map(ev => (
                <div key={ev.id} style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                  <img src={ev.image_url} alt="evidencia" style={{ width: '100%', height: '140px', objectFit: 'cover', display: 'block' }} 
                    onError={(e) => { e.target.style.background = 'var(--cream-dark)'; }}/>
                  <button 
                    onClick={() => handleDeleteEvidence(ev.id)}
                    style={{ position: 'absolute', top: '8px', right: '8px', background: 'rgba(255,255,255,0.9)', color: '#e74c3c', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.15)' }}
                    title="Eliminar"
                  >
                    <Trash2 size={16} />
                  </button>
                  <div style={{ padding: '0.5rem', background: 'white', fontSize: '0.75rem', color: 'var(--brown-muted)' }}>
                    {new Date(ev.created_at).toLocaleDateString()}
                    {ev.description && <div style={{ color: 'var(--brown-text)', marginTop: '4px', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{ev.description}</div>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
