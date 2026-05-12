import React from 'react';

export default function GoalCard({ goal, onViewEvidence, onUploadEvidence }) {
  const startDate = new Date(goal.start_date).toLocaleDateString('es-ES');
  const endDate = new Date(goal.end_date).toLocaleDateString('es-ES');

  return (
    <div className="card">
      <div className="card-gradient" style={{ background: 'linear-gradient(135deg, var(--accent-secondary), var(--accent-success))', height: '140px' }}>
        {goal.title}
      </div>
      <div className="card-content">
        <h3 className="card-title">{goal.title}</h3>
        <p className="card-desc">{goal.description}</p>
        <div style={{ marginBottom: '1rem', fontSize: '0.85rem', color: 'var(--text-light)' }}>
          <div>📅 {goal.duration_months} mes(es)</div>
          <div>{startDate} → {endDate}</div>
        </div>
        <div className="card-footer" style={{ gap: '0.75rem' }}>
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => onViewEvidence(goal.id)}>
            📊 Progreso
          </button>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => onUploadEvidence(goal.id)}>
            📷 Subir
          </button>
        </div>
      </div>
    </div>
  );
}
