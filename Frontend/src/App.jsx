import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import AuthForm from './components/AuthForm';
import CommunityCard from './components/CommunityCard';
import CommunityDetail from './components/CommunityDetail';
import ProgressView from './components/ProgressView';
import EvidenceCard from './components/EvidenceCard';
import StatsCard from './components/StatsCard';
import ProfileView from './components/ProfileView';
import { Home, BarChart2, User } from 'lucide-react';

const API = '';

export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [view, setView] = useState('landing');
  const [authError, setAuthError] = useState('');
  const [communities, setCommunities] = useState([]);
  const [selectedCommunity, setSelectedCommunity] = useState(null);
  const [selectedCommunityData, setSelectedCommunityData] = useState(null);
  const [goals, setGoals] = useState([]);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [evidence, setEvidence] = useState([]);
  const [communityEvidence, setCommunityEvidence] = useState([]);
  const [stats, setStats] = useState([]);
  const [activeTab, setActiveTab] = useState(0);

  const [newCommunityName, setNewCommunityName] = useState('');
  const [newCommunityDesc, setNewCommunityDesc] = useState('');
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalDesc, setNewGoalDesc] = useState('');
  const [newGoalDuration, setNewGoalDuration] = useState(1);
  const [evidenceFile, setEvidenceFile] = useState(null);
  const [evidenceDesc, setEvidenceDesc] = useState('');
  const [progressData, setProgressData] = useState([]);

  useEffect(() => { if (token) fetchProfile(); }, [token]);
  useEffect(() => {
    if (user) { 
      fetchCommunities(); 
      if (['landing','login','register'].includes(view)) setView('communities'); 
    }
  }, [user]);

  useEffect(() => {
    if (token && user && view === 'communities') {
      fetch(`${API}/api/stats/user/progress`, { headers: { Authorization: `Bearer ${token}` } })
        .then(r => r.ok ? r.json() : [])
        .then(data => setProgressData(data))
        .catch(console.error);
    }
  }, [token, user, view]);

  const fetchProfile = async () => {
    try {
      const r = await fetch(`${API}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
      if (r.ok) setUser(await r.json()); else handleLogout();
    } catch(e) { console.error(e); }
  };
  const fetchCommunities = async () => {
    try { const r = await fetch(`${API}/api/communities`); if (r.ok) setCommunities(await r.json()); } catch(e) { console.error(e); }
  };
  const handleLogin = async (creds) => {
    setAuthError('');
    try {
      const fd = new URLSearchParams(); fd.append('username', creds.username); fd.append('password', creds.password);
      const r = await fetch(`${API}/api/auth/login`, { method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body: fd });
      if (r.ok) { const d = await r.json(); localStorage.setItem('token', d.access_token); setToken(d.access_token); }
      else { const d = await r.json(); setAuthError(d.detail || 'Error'); }
    } catch(e) { setAuthError('Error de conexión'); }
  };
  const handleRegister = async (creds) => {
    setAuthError('');
    try {
      const r = await fetch(`${API}/api/auth/register`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(creds) });
      if (r.ok) await handleLogin(creds);
      else { const d = await r.json(); setAuthError(d.detail || 'Error'); }
    } catch(e) { setAuthError('Error de conexión'); }
  };
  const handleLogout = () => { localStorage.removeItem('token'); setToken(''); setUser(null); setView('landing'); };

  const handleCreateCommunity = async (e) => {
    e.preventDefault();
    try {
      const r = await fetch(`${API}/api/communities`, { method:'POST', headers:{'Content-Type':'application/json','Authorization':`Bearer ${token}`}, body: JSON.stringify({name:newCommunityName, description:newCommunityDesc}) });
      if (r.ok) { setNewCommunityName(''); setNewCommunityDesc(''); fetchCommunities(); setView('communities'); }
    } catch(e) { console.error(e); }
  };
  const handleJoinCommunity = async (id) => {
    try { const r = await fetch(`${API}/api/communities/${id}/join`, { method:'POST', headers:{Authorization:`Bearer ${token}`} }); if (r.ok) fetchCommunities(); } catch(e) { console.error(e); }
  };
  const handleDeleteCommunity = async (id) => {
    try {
      const r = await fetch(`${API}/api/communities/${id}`, { method:'DELETE', headers:{Authorization:`Bearer ${token}`} });
      if (r.ok) { fetchCommunities(); setView('communities'); }
      else { const d = await r.json(); alert(d.detail); }
    } catch(e) { console.error(e); }
  };
  const handleLeaveCommunity = async (id) => {
    try {
      const r = await fetch(`${API}/api/communities/${id}/leave`, { method:'POST', headers:{Authorization:`Bearer ${token}`} });
      if (r.ok) { fetchCommunities(); setView('communities'); }
      else { const d = await r.json(); alert(d.detail); }
    } catch(e) { console.error(e); }
  };

  const fetchCommunityEvidence = async (goalIds) => {
    const allEv = [];
    for (const gId of goalIds) {
      try {
        const r = await fetch(`${API}/api/evidence/goal/${gId}`);
        if (r.ok) { const data = await r.json(); allEv.push(...data); }
      } catch(e) { console.error(e); }
    }
    setCommunityEvidence(allEv);
  };

  const handleViewCommunity = async (id) => {
    setSelectedCommunity(id);
    setSelectedCommunityData(communities.find(c => c.id === id));
    setView('community-detail');
    try {
      const r = await fetch(`${API}/api/goals/community/${id}`);
      if (r.ok) {
        const goalsData = await r.json();
        setGoals(goalsData);
        if (goalsData.length > 0) fetchCommunityEvidence(goalsData.map(g => g.id));
        else setCommunityEvidence([]);
      }
    } catch(e) { console.error(e); }
  };

  const handleCreateGoal = async (e) => {
    e.preventDefault();
    try {
      const r = await fetch(`${API}/api/goals`, { method:'POST', headers:{'Content-Type':'application/json','Authorization':`Bearer ${token}`}, body: JSON.stringify({title:newGoalTitle, description:newGoalDesc, duration_months:parseInt(newGoalDuration), community_id:selectedCommunity}) });
      if (r.ok) { setNewGoalTitle(''); setNewGoalDesc(''); handleViewCommunity(selectedCommunity); }
    } catch(e) { console.error(e); }
  };
  const handleDeleteGoal = async (goalId) => {
    if (!window.confirm('¿Seguro que deseas eliminar este objetivo?')) return;
    try {
      const r = await fetch(`${API}/api/goals/${goalId}`, { method:'DELETE', headers:{Authorization:`Bearer ${token}`} });
      if (r.ok) handleViewCommunity(selectedCommunity);
      else { const d = await r.json(); alert(d.detail); }
    } catch(e) { console.error(e); }
  };
  const handleViewEvidence = async (goalId) => {
    setSelectedGoal(goalId); setView('goal-evidence');
    try {
      const [re, rs] = await Promise.all([
        fetch(`${API}/api/evidence/goal/${goalId}`),
        fetch(`${API}/api/stats/goal/${goalId}`, { headers:{Authorization:`Bearer ${token}`} })
      ]);
      if (re.ok) setEvidence(await re.json());
      if (rs.ok) setStats(await rs.json());
    } catch(e) { console.error(e); }
  };
  const handleUploadEvidence = async (e) => {
    e.preventDefault(); if (!evidenceFile) return;
    const fd = new FormData(); fd.append('goal_id', selectedGoal); fd.append('file', evidenceFile);
    if (evidenceDesc) fd.append('description', evidenceDesc);
    try {
      const r = await fetch(`${API}/api/evidence`, { method:'POST', headers:{Authorization:`Bearer ${token}`}, body: fd });
      if (r.ok) { setEvidenceFile(null); setEvidenceDesc(''); handleViewEvidence(selectedGoal); }
    } catch(e) { console.error(e); }
  };
  const handleApprove = async (evId) => {
    try {
      const r = await fetch(`${API}/api/evidence/${evId}/approve`, { method:'POST', headers:{Authorization:`Bearer ${token}`} });
      if (r.ok) {
        if (view === 'community-detail') handleViewCommunity(selectedCommunity);
        else handleViewEvidence(selectedGoal);
      } else { const d = await r.json(); alert(d.detail); }
    } catch(e) { console.error(e); }
  };

  const isAuth = ['landing','login','register'].includes(view);
  const navItems = [
    { icon: <Home size={24} />, label: 'Inicio', view: 'communities' },
    { icon: <BarChart2 size={24} />, label: 'Progreso', view: 'progress' },
    { icon: <User size={24} />, label: 'Perfil', view: 'profile' },
  ];
  const sidebarItems = [
    { icon: <Home size={20} />, label: 'Inicio', view: 'communities' },
    { icon: <BarChart2 size={20} />, label: 'Progreso', view: 'progress' },
    { icon: <User size={20} />, label: 'Perfil', view: 'profile' },
  ];

  return (
    <>
      {/* Desktop top bar */}
      {user && (
        <div className="desktop-topbar">
          <span className="logo" onClick={() => setView('communities')}>Habitia</span>
          <div className="right-area">
            <span style={{fontSize:'0.85rem', color:'var(--brown-muted)'}}>Hola, {user.username}</span>
            <div className="avatar-circle" style={{width:34,height:34,fontSize:'0.8rem', overflow:'hidden', padding: user.avatar ? 0 : undefined}}>
              {user.avatar ? <img src={user.avatar} alt="avatar" style={{width:'100%',height:'100%',objectFit:'cover'}}/> : user.username.charAt(0).toUpperCase()}
            </div>
            <button className="btn-create" style={{background:'var(--cream)',color:'var(--brown-text)',fontSize:'0.78rem',padding:'0.4rem 0.85rem'}} onClick={handleLogout}>Salir</button>
          </div>
        </div>
      )}
      {!user && (
        <div className="desktop-topbar">
          <span className="logo" onClick={() => setView('landing')}>Habitia</span>
          <div className="right-area">
            <button className="btn-create" style={{background:'transparent',color:'var(--burgundy)',border:'1.5px solid var(--burgundy)'}} onClick={() => setView('login')}>Iniciar Sesión</button>
            <button className="btn-create" onClick={() => setView('register')}>Registrarse</button>
          </div>
        </div>
      )}

      <div className={user && !isAuth ? 'desktop-layout' : ''}>
        {/* Sidebar (desktop only) */}
        {user && !isAuth && (
          <nav className="sidebar-nav">
            {sidebarItems.map((item, i) => (
              <button key={i} className={view === item.view || (item.view === 'communities' && ['community-detail','create-community','goal-evidence','upload-evidence'].includes(view)) ? 'active' : ''}
                onClick={() => { setActiveTab(i); setView(item.view); }}>
                <span className="sicon">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        )}

        <div className={user && !isAuth ? 'main-content' : ''}>
          <div className="mobile-shell" style={user && !isAuth ? {maxWidth:'none'} : {}}>
            {view === 'landing' && <LandingPage setView={setView} />}
            {view === 'login' && <AuthForm type="login" onSubmit={handleLogin} setView={setView} error={authError} />}
            {view === 'register' && <AuthForm type="register" onSubmit={handleRegister} setView={setView} error={authError} />}

            {view === 'communities' && user && (
              <div className="fade-in">
                <div className="top-header">
                  <div className="top-header-left">
                    <h2>¡Hola, {user.username}!</h2>
                    <p>Estás haciendo un gran trabajo 🌟</p>
                  </div>
                  <div className="avatar-circle" style={{overflow:'hidden', padding: user.avatar ? 0 : undefined}}>
                    {user.avatar ? <img src={user.avatar} alt="avatar" style={{width:'100%',height:'100%',objectFit:'cover'}}/> : user.username.charAt(0).toUpperCase()}
                  </div>
                </div>
                <div className="section-bar">
                  <h3>Mis comunidades</h3>
                  <button className="btn-create" onClick={() => setView('create-community')}>+ Crear comunidad</button>
                </div>
                <div className="comm-cards-grid">
                  {communities.map((c, i) => (
                    <CommunityCard key={c.id} community={c} index={i} userId={user?.id}
                      onJoin={handleJoinCommunity} onView={handleViewCommunity} progressData={progressData} />
                  ))}
                </div>
                {communities.length === 0 && (
                  <div style={{textAlign:'center',padding:'3rem 1.25rem',color:'var(--brown-muted)'}}>
                    <p>Aún no hay comunidades. ¡Crea la primera!</p>
                  </div>
                )}
              </div>
            )}

            {view === 'create-community' && (
              <div className="fade-in">
                <div className="form-card">
                  <button onClick={() => setView('communities')} style={{background:'none',border:'none',color:'var(--brown-muted)',cursor:'pointer',marginBottom:'1rem',fontSize:'0.85rem'}}>← Volver</button>
                  <h2>Nueva Comunidad</h2>
                  <p className="subtitle">Crea un espacio para lograr objetivos juntos</p>
                  <form onSubmit={handleCreateCommunity}>
                    <div className="form-group">
                      <label className="form-label">Nombre</label>
                      <input className="form-input" value={newCommunityName} onChange={e => setNewCommunityName(e.target.value)} required placeholder="Ej. Vida Saludable" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Descripción</label>
                      <textarea className="form-input" value={newCommunityDesc} onChange={e => setNewCommunityDesc(e.target.value)} required placeholder="¿De qué trata?" style={{minHeight:'80px',resize:'vertical'}} />
                    </div>
                    <button type="submit" className="btn-submit">Crear</button>
                  </form>
                </div>
              </div>
            )}

            {view === 'community-detail' && (
              <CommunityDetail
                community={selectedCommunityData} goals={goals}
                evidence={communityEvidence} currentUserId={user?.id}
                onBack={() => setView('communities')}
                onDeleteCommunity={handleDeleteCommunity}
                onLeaveCommunity={handleLeaveCommunity}
                onCreateGoal={handleCreateGoal} onDeleteGoal={handleDeleteGoal}
                onViewEvidence={handleViewEvidence}
                onUploadEvidence={(gId) => { setSelectedGoal(gId); setView('upload-evidence'); }}
                onApproveEvidence={handleApprove}
                newGoalTitle={newGoalTitle} setNewGoalTitle={setNewGoalTitle}
                newGoalDesc={newGoalDesc} setNewGoalDesc={setNewGoalDesc}
                newGoalDuration={newGoalDuration} setNewGoalDuration={setNewGoalDuration}
              />
            )}

            {view === 'upload-evidence' && (
              <div className="fade-in">
                <div className="form-card">
                  <button onClick={() => setView('community-detail')} style={{background:'none',border:'none',color:'var(--brown-muted)',cursor:'pointer',marginBottom:'1rem',fontSize:'0.85rem'}}>← Cancelar</button>
                  <h2>Subir Evidencia</h2>
                  <p className="subtitle">Sube una foto de tu progreso. Necesita 3 validaciones.</p>
                  <form onSubmit={handleUploadEvidence}>
                    <div className="form-group">
                      <label className="form-label">Imagen</label>
                      <input type="file" accept="image/*" onChange={e => setEvidenceFile(e.target.files[0])} required className="form-input" style={{padding:'0.5rem'}} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Descripción (opcional)</label>
                      <textarea className="form-input" value={evidenceDesc} onChange={e => setEvidenceDesc(e.target.value)} placeholder="Agrega un pequeño comentario..." style={{minHeight:'60px',resize:'vertical'}} />
                    </div>
                    <button type="submit" className="btn-submit">Subir</button>
                  </form>
                </div>
              </div>
            )}

            {view === 'goal-evidence' && (
              <div className="fade-in">
                <div style={{padding:'1rem 1.25rem'}}>
                  <button onClick={() => handleViewCommunity(selectedCommunity)} style={{background:'none',border:'none',color:'var(--brown-muted)',cursor:'pointer',fontSize:'0.85rem'}}>← Volver a objetivos</button>
                </div>
                <StatsCard stats={stats} />
                <div className="section-bar"><h3>Evidencias</h3></div>
                <div className="evidence-grid">
                  {evidence.map(ev => (
                    <EvidenceCard key={ev.id} evidence={ev} currentUserId={user?.id} onApprove={handleApprove} />
                  ))}
                </div>
                {evidence.length === 0 && (
                  <div style={{textAlign:'center',padding:'2rem',color:'var(--brown-muted)',fontSize:'0.9rem'}}>
                    Aún no hay evidencias.
                  </div>
                )}
              </div>
            )}

            {view === 'progress' && user && (
              <ProgressView communities={communities} token={token} user={user} />
            )}

            {view === 'profile' && user && (
              <ProfileView user={user} token={token} setUser={setUser} />
            )}

            {user && (
              <div className="bottom-nav">
                {navItems.map((item, i) => (
                  <button key={i} className={activeTab === i ? 'active' : ''} onClick={() => { setActiveTab(i); setView(item.view); }}>
                    <span className="nav-icon">{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
