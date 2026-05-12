import React, { useState } from 'react';

export default function AuthForm({ type, onSubmit, setView, error }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocalError('');
    if (!username || !password || (type === 'register' && !email)) {
      setLocalError('Todos los campos son obligatorios');
      return;
    }
    onSubmit({ username, email, password });
  };

  const displayError = error || localError;

  return (
    <div className="fade-in">
      <div className="form-card" style={{ marginTop: '2rem' }}>
        <h2>{type === 'login' ? 'Bienvenido' : 'Crear cuenta'}</h2>
        <p className="subtitle">
          {type === 'login' ? 'Ingresa para continuar' : 'Únete a la comunidad'}
        </p>

        {displayError && <div className="error-msg">{displayError}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Usuario</label>
            <input className="form-input" value={username} onChange={e => setUsername(e.target.value)} placeholder="Tu nombre de usuario" />
          </div>
          {type === 'register' && (
            <div className="form-group">
              <label className="form-label">Correo Electrónico</label>
              <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="tucorreo@ejemplo.com" />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Contraseña</label>
            <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
          </div>
          <button type="submit" className="btn-submit">
            {type === 'login' ? 'Entrar' : 'Crear Cuenta'}
          </button>
        </form>

        <div className="form-link">
          {type === 'login' ? (
            <p>¿No tienes cuenta? <span onClick={() => setView('register')}>Regístrate</span></p>
          ) : (
            <p>¿Ya tienes cuenta? <span onClick={() => setView('login')}>Inicia sesión</span></p>
          )}
        </div>
      </div>
    </div>
  );
}
