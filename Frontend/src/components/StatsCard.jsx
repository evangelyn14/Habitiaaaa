import React from 'react';

export default function StatsCard({ stats }) {
  if (!stats || stats.length === 0) {
    return (
      <div style={{ padding: '1.25rem' }}>
        <div className="progress-item" style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--brown-muted)', fontSize: '0.9rem' }}>Aún no hay datos de progreso.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '0 1.25rem' }}>
      <div className="fortnight-header">
        <h4>Resumen quincenal</h4>
        <span>📅</span>
      </div>
      <p className="fortnight-sub">Progreso del objetivo en la comunidad</p>
      <div className="progress-items-grid">
        {stats.map((item, i) => {
          const groupPct = Math.min(100, Math.round((item.collective / (Math.max(1, item.members_count) * 10)) * 100));
          const indPct = Math.min(100, item.individual * 10);
          return (
            <div key={i} className="progress-item">
              <div className="progress-item-header">
                <div className="left">
                  <span>📊</span>
                  <h5>{item.label}</h5>
                </div>
              </div>
              
              <div style={{ marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem', color: 'var(--brown-text)', fontWeight: 600 }}>
                  <span>Progreso Grupal ({item.collective} ev.)</span>
                  <span>{groupPct}%</span>
                </div>
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: `${groupPct}%`, background: 'var(--gold)' }}></div>
                </div>
              </div>

              <p className="progress-msg" style={{ marginTop: '0.75rem' }}>
                {groupPct > 80 ? '¡La comunidad está imparable! 🔥' :
                 groupPct > 40 ? '¡Buen avance en equipo, sigan así!' :
                 '¡Anima a la comunidad a subir sus evidencias!'}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
