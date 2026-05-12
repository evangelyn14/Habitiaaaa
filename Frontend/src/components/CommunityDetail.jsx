import React, { useState } from 'react';

export default function CommunityDetail({
  community, goals, evidence, onBack, onDeleteCommunity, onLeaveCommunity, onCreateGoal, onDeleteGoal, onViewEvidence, onUploadEvidence,
  onApproveEvidence, currentUserId,
  newGoalTitle, setNewGoalTitle, newGoalDesc, setNewGoalDesc,
  newGoalDuration, setNewGoalDuration
}) {
  const [activeTab, setActiveTab] = useState('activity');
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [openGoalMenuId, setOpenGoalMenuId] = useState(null);
  const tabs = [
    { key: 'activity', label: 'Actividad' },
    { key: 'goals', label: 'Objetivos' },
    { key: 'members', label: 'Miembros' },
  ];

  const emojis = ['🧘', '🥗', '🏃', '⭐', '💪'];

  return (
    <div className="fade-in">
      {/* Header */}
      <div className="comm-header-desk" style={{ position: 'relative' }}>
        <button style={{ background:'rgba(255,255,255,0.2)', border:'none', color:'white', width:36, height:36, borderRadius:'50%', cursor:'pointer', fontSize:'1.1rem', marginRight:'0.5rem' }}
          onClick={onBack}>←</button>
        <div className="comm-avatar">{emojis[0]}</div>
        <div className="comm-info" style={{ flex: 1 }}>
          <h2>{community?.name || 'Comunidad'}</h2>
          <p>{community?.description}</p>
          <div className="mcount">👥 {community?.members?.length || 0} miembros</div>
        </div>
        <div style={{ position: 'relative' }}>
          <button onClick={() => setShowMenu(!showMenu)} style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer', padding: '0 0.5rem' }}>
            ⋮
          </button>
          {showMenu && (
            <div style={{ position: 'absolute', top: '100%', right: 0, background: 'var(--bg-card)', color: 'var(--brown-text)', borderRadius: 'var(--radius-md)', padding: '0.5rem', boxShadow: 'var(--shadow)', minWidth: '150px', zIndex: 10 }}>
              {currentUserId === community?.creator_id ? (
                <button 
                  onClick={() => { setShowMenu(false); if(window.confirm('¿Estás seguro de que quieres eliminar esta comunidad? Esta acción no se puede deshacer.')) onDeleteCommunity(community.id); }}
                  style={{ background: 'none', border: 'none', color: '#e74c3c', fontSize: '0.9rem', cursor: 'pointer', width: '100%', textAlign: 'left', padding: '0.5rem' }}>
                  Eliminar comunidad
                </button>
              ) : (
                <button 
                  onClick={() => { setShowMenu(false); if(window.confirm('¿Estás seguro de que quieres salir de esta comunidad?')) onLeaveCommunity(community.id); }}
                  style={{ background: 'none', border: 'none', color: '#e74c3c', fontSize: '0.9rem', cursor: 'pointer', width: '100%', textAlign: 'left', padding: '0.5rem' }}>
                  Salir de la comunidad
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Tabs + actions bar */}
      <div className="tabs-bar">
        <div className="tabs-left">
          {tabs.map(t => (
            <button key={t.key} className={`tab ${activeTab === t.key ? 'active' : ''}`}
              onClick={() => setActiveTab(t.key)}>{t.label}</button>
          ))}
        </div>
        <div className="tabs-right">
          <button className="upload-evidence-btn" onClick={() => {
            if (goals.length > 0) onUploadEvidence(goals[0].id);
          }}>📷 Subir evidencia</button>
        </div>
      </div>

      {/* ─── ACTIVITY TAB ─── */}
      {activeTab === 'activity' && (
        <>
          <div className="activity-title">
            <h3>Actividad</h3>
            <p>Aprueba las evidencias de otros miembros y suma al progreso grupal.</p>
          </div>

          <div className="ev-horiz-grid" style={{ padding: '0.75rem 0' }}>
            {(!evidence || evidence.length === 0) ? (
              <div style={{ textAlign: 'center', padding: '2rem 1.25rem', color: 'var(--brown-muted)', fontSize: '0.9rem', gridColumn: '1 / -1' }}>
                Aún no hay evidencias. ¡Sube tu progreso para comenzar!
              </div>
            ) : (
              evidence.map(ev => {
                const isApproved = ev.status === 'approved' || (ev.approvals?.length || 0) >= 3;
                const hasApproved = ev.approvals?.includes(currentUserId);
                const isOwn = ev.user_id === currentUserId;
                const count = ev.approvals?.length || 0;
                const createdDate = new Date(ev.created_at);
                const dayNum = Math.max(1, Math.ceil((Date.now() - createdDate.getTime()) / (1000*60*60*24)));
                
                const isToday = createdDate.toDateString() === new Date().toDateString();
                const timeDisplay = isToday 
                  ? `Hoy: ${createdDate.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`
                  : createdDate.toLocaleDateString('es-ES');

                return (
                  <div key={ev.id} className="ev-horiz">
                    <img className="ev-horiz-img" src={ev.image_url} alt="Evidencia"
                      onError={(e) => { e.target.style.background = 'linear-gradient(135deg, var(--cream), var(--cream-dark))'; }} />
                    <div className="ev-horiz-body">
                      <div className="ev-horiz-top">
                        <div className="ev-horiz-user">
                          <div className="mini-av" style={{ overflow: 'hidden', padding: ev.user_avatar ? 0 : undefined }}>
                            {ev.user_avatar ? (
                              <img src={ev.user_avatar} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                              isOwn ? 'Tú' : (ev.username ? ev.username.charAt(0).toUpperCase() : 'U')
                            )}
                          </div>
                          <div>
                            <div className="uname">{isOwn ? 'Tú' : (ev.username || 'Miembro')}</div>
                            <div className="utime">{timeDisplay}</div>
                          </div>
                        </div>
                        <span className="ev-horiz-day">Día {dayNum} de 30</span>
                      </div>
                      <div className="ev-horiz-desc">{ev.goal_id ? 'Progreso del objetivo' : ''}</div>
                      <div className="ev-horiz-footer">
                        <div className="ev-horiz-dots">
                          {[0,1,2].map(i => (
                            <div key={i} className={`dot ${i < count ? 'filled' : 'empty'}`}>
                              {i < count ? '✓' : '·'}
                            </div>
                          ))}
                          <span className="count">{count}/3 aprobaciones</span>
                        </div>
                        <div className="ev-horiz-actions">
                          {isOwn ? null : isApproved || hasApproved ? (
                            <button className="btn-sm btn-sm-done">Aprobado ✓</button>
                          ) : (
                            <button className="btn-sm btn-sm-primary" onClick={() => onApproveEvidence(ev.id)}>✓ Aprobar</button>
                          )}
                          <button className="btn-sm btn-sm-outline" onClick={() => onViewEvidence(ev.goal_id)}>Ver detalle</button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}

      {/* ─── OBJECTIVES TAB ─── */}
      {activeTab === 'goals' && (
        <>
          <button className="add-goal-btn" onClick={() => setShowGoalForm(!showGoalForm)}>
            + Agregar objetivo
          </button>

          {showGoalForm && (
            <div style={{ padding: '0 1.25rem', marginBottom: '1rem' }}>
              <form onSubmit={(e) => { onCreateGoal(e); setShowGoalForm(false); }}
                style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', boxShadow: 'var(--shadow)' }}>
                <div className="form-group">
                  <label className="form-label">Nombre del objetivo</label>
                  <input className="form-input" value={newGoalTitle} onChange={e => setNewGoalTitle(e.target.value)}
                    required placeholder="Ej. Meditar 15 min al día" />
                </div>
                <div className="form-group">
                  <label className="form-label">Descripción</label>
                  <input className="form-input" value={newGoalDesc} onChange={e => setNewGoalDesc(e.target.value)}
                    required placeholder="Detalles del hábito..." />
                </div>
                <div className="form-group">
                  <label className="form-label">Duración</label>
                  <select className="form-input" value={newGoalDuration} onChange={e => setNewGoalDuration(e.target.value)}>
                    <option value={1}>1 Mes</option>
                    <option value={2}>2 Meses</option>
                  </select>
                </div>
                <button type="submit" className="btn-submit">Crear Objetivo</button>
              </form>
            </div>
          )}

          <div style={{ padding: '0.5rem 0' }}>
            {goals.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--brown-muted)', fontSize: '0.9rem' }}>
                Aún no hay objetivos. ¡Crea el primero!
              </div>
            ) : (
              goals.map((g, i) => {
                const start = new Date(g.start_date);
                const end = new Date(g.end_date);
                const now = new Date();
                const totalDays = Math.ceil((end - start) / (1000*60*60*24));
                const elapsed = Math.ceil((now - start) / (1000*60*60*24));
                const remaining = Math.max(0, totalDays - elapsed);

                return (
                  <div key={g.id} className="comm-card" style={{ position: 'relative' }}>
                    {currentUserId === community?.creator_id && (
                      <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
                        <button onClick={(e) => { e.stopPropagation(); setOpenGoalMenuId(openGoalMenuId === g.id ? null : g.id); }} style={{ background: 'transparent', border: 'none', color: 'var(--brown-muted)', fontSize: '1.2rem', cursor: 'pointer', padding: '0 0.5rem' }}>
                          ⋮
                        </button>
                        {openGoalMenuId === g.id && (
                          <div style={{ position: 'absolute', top: '100%', right: 0, background: 'white', borderRadius: 'var(--radius-md)', padding: '0.5rem', boxShadow: 'var(--shadow)', minWidth: '130px', zIndex: 10 }}>
                            <button 
                              onClick={() => { setOpenGoalMenuId(null); onDeleteGoal(g.id); }}
                              style={{ background: 'none', border: 'none', color: '#e74c3c', fontSize: '0.85rem', cursor: 'pointer', width: '100%', textAlign: 'left', padding: '0.25rem' }}>
                              Eliminar objetivo
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                    <div className="comm-card-img-placeholder" style={{ width: 65, height: 65, fontSize: '1.2rem' }}>
                      🎯
                    </div>
                    <div className="comm-card-info" style={{ flex: 1, paddingRight: currentUserId === community?.creator_id ? '2rem' : '0' }}>
                      <h4>{g.title}</h4>
                      <span className="members">Duración: {g.duration_months} mes(es)</span>
                      <div className="goal-name">{g.description}</div>
                      <div className="days-left">{remaining} días restantes</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', flexShrink: 0 }}>
                      <button className="btn-sm btn-sm-primary" onClick={() => onViewEvidence(g.id)}>📊 Ver</button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}

      {/* ─── MEMBERS TAB ─── */}
      {activeTab === 'members' && (
        <div style={{ padding: '1rem 1.25rem' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--brown-muted)', marginBottom: '0.75rem' }}>
            {community?.members?.length || 0} miembros en esta comunidad
          </p>
          {community?.member_details?.map((m, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.65rem 0', borderBottom: '1px solid var(--cream)' }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--burgundy)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 600, overflow: 'hidden' }}>
                {m.avatar ? <img src={m.avatar} alt="avatar" style={{width:'100%', height:'100%', objectFit:'cover'}} /> : m.username.charAt(0).toUpperCase()}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1 }}>
                <span style={{ fontSize: '0.9rem' }}>{m.username}</span>
                {m.id === community?.creator_id && (
                  <span style={{ fontSize: '0.65rem', background: 'var(--gold)', color: 'white', padding: '0.15rem 0.4rem', borderRadius: '1rem', fontWeight: 600 }}>Creador</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
