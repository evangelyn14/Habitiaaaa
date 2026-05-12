import React from 'react';

export default function Navbar({ user, onLogout, setView }) {
  return (
    <nav className="navbar">
      <span className="navbar-logo" onClick={() => setView(user ? 'communities' : 'landing')}>
        Habitia
      </span>
      <div className="nav-links">
        {user ? (
          <>
            <span className="nav-user">Hola, {user.username}</span>
            <button className="btn btn-secondary" onClick={() => setView('create-community')}>
              + Comunidad
            </button>
            <button className="btn btn-ghost" onClick={onLogout}>
              Cerrar Sesión
            </button>
          </>
        ) : (
          <>
            <button className="btn btn-ghost" onClick={() => setView('login')}>
              Iniciar Sesión
            </button>
            <button className="btn btn-primary" onClick={() => setView('register')}>
              Registrarse
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
