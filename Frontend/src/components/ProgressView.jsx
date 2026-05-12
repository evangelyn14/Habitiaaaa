import React, { useState, useEffect } from 'react';

const badgeDefinitions = [
  { id: 'primer_paso', icon: '🏆', name: 'Primer paso', description: 'Sube tu primera evidencia' },
  { id: 'constancia', icon: '🔥', name: 'Constancia', description: 'Alcanza 4 evidencias aprobadas' },
  { id: 'equilibrio', icon: '⚖️', name: 'Equilibrio', description: 'Participa en 2 comunidades' },
  { id: 'estrella', icon: '🌟', name: 'Estrella', description: 'Llega al 100% en alguna comunidad' },
  { id: 'lider', icon: '👑', name: 'Líder', description: 'Crea tu propia comunidad' },
  { id: 'amigo', icon: '🤝', name: 'Amigo', description: 'Aprueba las evidencias de 2 personas' },
];

const messages = [
  '¡Excelente trabajo, sigue así! 🌟',
  '¡Vas por buen camino!',
  'Tú puedes, la constancia es la clave.',
  '¡Increíble progreso!',
];

export default function ProgressView({ communities, token, user }) {
  const [tab, setTab] = useState('individual');
  const [progressData, setProgressData] = useState([]);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const res = await fetch('/api/stats/user/progress', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setProgressData(data);
        }
      } catch (e) {
        console.error(e);
      }
    };
    if (token) fetchProgress();
  }, [token]);

  const commIcons = ['🧘', '🥗', '🏃', '⭐', '💪'];
  
  const badges = badgeDefinitions.map(b => ({
    ...b,
    earned: user?.badges?.includes(b.id) || false
  }));

  return (
    <div className="fade-in">
      <div className="top-header" style={{ justifyContent: 'center' }}>
        <h2 style={{ fontSize: '1.25rem' }}>Mi progreso</h2>
      </div>

      {/* Toggle */}
      <div style={{ padding: '0 1.25rem' }}>
        <div className="progress-toggle">
          <button className={tab === 'individual' ? 'active' : ''} onClick={() => setTab('individual')}>
            Individual
          </button>
          <button className={tab === 'group' ? 'active' : ''} onClick={() => setTab('group')}>
            Grupal por comunidad
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="progress-view">
        <div className="fortnight-header">
          <h4>Resumen quincenal</h4>
          <span style={{ fontSize: '0.8rem', color: 'var(--brown-muted)' }}>📅</span>
        </div>
        <p className="fortnight-sub">Así vas con tus objetivos</p>

        {/* Per-community progress */}
        <div className="progress-items-grid">
          {communities.length === 0 ? (
            <div className="progress-item" style={{ textAlign: 'center' }}>
              <p style={{ color: 'var(--brown-muted)', fontSize: '0.9rem' }}>
                Únete a una comunidad para ver tu progreso
              </p>
            </div>
          ) : (
            communities.filter(c => c.members?.includes(user?.id)).map((c, i) => {
              const pData = progressData.find(pd => pd.community_id === c.id);
              
              const pct = tab === 'individual' 
                ? (pData ? pData.progress_percentage : 0)
                : (pData ? pData.collective_progress_percentage : 0);
                
              const evCount = tab === 'individual'
                ? (pData ? pData.approved_evidences : 0)
                : (pData ? pData.collective_approved_evidences : 0);
                
              const textValidaciones = tab === 'individual' ? 'validaciones' : 'totales';

              return (
                <div key={c.id} className="progress-item">
                  <div className="progress-item-header">
                    <div className="left">
                      <span>{commIcons[i % commIcons.length]}</span>
                      <h5>{c.name}</h5>
                    </div>
                    <div className="right">{evCount} {textValidaciones}</div>
                  </div>
                  <div className="progress-pct">{pct}%</div>
                  <div className="progress-bar-track">
                    <div className="progress-bar-fill" style={{ width: `${pct}%` }}></div>
                  </div>
                  <p className="progress-msg">{pct > 0 ? messages[i % messages.length] : 'Sin progreso aún'}</p>
                </div>
              );
            })
          )}
        </div>

        {/* Badges */}
        <div className="badges-section">
          <div className="badges-header">
            <h4>Insignias</h4>
            <span>{badges.filter(b => b.earned).length}/{badges.length} obtenidas</span>
          </div>
          <div className="badges-grid" style={{ gap: '1rem' }}>
            {badges.map((b, i) => (
              <div key={i} className="badge-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <div className={`badge-icon ${b.earned ? 'earned' : 'locked'}`} style={{ marginBottom: '0.5rem' }}>{b.icon}</div>
                <span style={{ fontWeight: '600', fontSize: '0.8rem', color: 'var(--brown-text)' }}>{b.name}</span>
                <span style={{ fontSize: '0.65rem', color: 'var(--brown-muted)', marginTop: '2px', lineHeight: '1.2' }}>{b.description}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
