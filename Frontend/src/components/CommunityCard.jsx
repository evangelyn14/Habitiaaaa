import React from 'react';

const emojis = ['🧘', '🥗', '🏃', '⭐', '💪', '🧠', '🌿', '🎯'];

export default function CommunityCard({ community, index = 0, userId, onJoin, onView, progressData = [] }) {
  const isMember = community.members?.includes(userId);
  const goalCount = community.goals?.length || 0;
  const memberCount = community.members?.length || 0;
  
  const pData = progressData.find(pd => pd.community_id === community.id);
  const progress = pData ? pData.progress_percentage : 0;
  
  const r = 18, c = 2 * Math.PI * r, offset = c - (progress / 100) * c;

  return (
    <div className="comm-card" onClick={() => isMember ? onView(community.id) : null}>
      <div className="comm-card-img-placeholder">
        {emojis[index % emojis.length]}
      </div>
      <div className="comm-card-info">
        <h4>{community.name}</h4>
        <span className="members">{memberCount} miembros</span>
        {goalCount > 0 && (
          <>
            <div className="goal-label">Objetivo actual</div>
            <div className="goal-name">{community.description?.substring(0, 30)}</div>
          </>
        )}
        <div className="days-left">{community.description?.substring(0, 50)}</div>
      </div>
      {isMember ? (
        <div className="progress-circle" onClick={(e) => { e.stopPropagation(); onView(community.id); }}>
          <svg width="48" height="48" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r={r} fill="none" stroke="#F5F0EB" strokeWidth="3" />
            <circle cx="24" cy="24" r={r} fill="none" stroke="#5C2E2E" strokeWidth="3"
              strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round" />
          </svg>
          <span className="pct">{progress}%</span>
        </div>
      ) : (
        <button className="btn-create" onClick={(e) => { e.stopPropagation(); onJoin(community.id); }}
          style={{ fontSize: '0.75rem', padding: '0.4rem 0.85rem' }}>
          Unirse
        </button>
      )}
    </div>
  );
}
