import React from 'react';

export default function EvidenceCard({ evidence, currentUserId, onApprove }) {
  const isApproved = evidence.status === 'approved' || (evidence.approvals?.length || 0) >= 3;
  const hasApproved = evidence.approvals?.includes(currentUserId);
  const isOwn = evidence.user_id === currentUserId;
  const count = evidence.approvals?.length || 0;

  return (
    <div className="evidence-card">
      <img src={evidence.image_url} alt="Evidencia"
        onError={(e) => { e.target.style.background = 'linear-gradient(135deg, var(--cream), var(--cream-dark))'; e.target.style.height = '120px'; }} />
      <div className="evidence-card-body">
        <div className="evidence-user">
          <div className="mini-avatar" style={{ overflow: 'hidden', padding: evidence.user_avatar ? 0 : undefined }}>
            {evidence.user_avatar ? (
              <img src={evidence.user_avatar} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              isOwn ? 'Tú' : (evidence.username ? evidence.username.charAt(0).toUpperCase() : 'U')
            )}
          </div>
          <div className="user-info">
            <div className="name">{isOwn ? 'Tú' : (evidence.username || 'Usuario')}</div>
            <div className="time">
              {new Date(evidence.created_at).toDateString() === new Date().toDateString() 
                ? `Hoy: ${new Date(evidence.created_at).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}` 
                : new Date(evidence.created_at).toLocaleDateString('es-ES')}
            </div>
          </div>
        </div>
        {evidence.description && (
          <div className="evidence-desc" style={{ fontSize: '0.85rem', color: 'var(--brown-text)', marginTop: '0.5rem', marginBottom: '0.5rem' }}>
            {evidence.description}
          </div>
        )}
        <div className="evidence-approvals">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div className="approval-avatars">
              {[0,1,2].map(i => (
                <div key={i} className={`dot ${i < count ? 'filled' : 'empty'}`}>
                  {i < count ? '✓' : '·'}
                </div>
              ))}
            </div>
            <span className="approval-count">{count}/3 aprobaciones</span>
          </div>
          {isOwn ? (
            <span style={{ fontSize: '0.75rem', color: 'var(--brown-muted)', fontStyle: 'italic' }}>Tu evidencia</span>
          ) : isApproved ? (
            <button className="btn-approved">Aprobado ✓</button>
          ) : hasApproved ? (
            <button className="btn-approved">Aprobado ✓</button>
          ) : (
            <button className="btn-approve" onClick={() => onApprove(evidence.id)}>✓ Aprobar</button>
          )}
        </div>
      </div>
    </div>
  );
}
