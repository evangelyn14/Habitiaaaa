import React from 'react';

export default function LandingPage({ setView }) {
  return (
    <div className="landing fade-in">
      <section className="landing-hero">
        <span className="badge-tag">Red Social de Hábitos</span>
        <h1>Transforma tus hábitos <em>en comunidad</em></h1>
        <p>
          Únete a comunidades con objetivos de bienestar. Sube tu progreso,
          recibe validación social y alcanza tus metas con el apoyo de otros.
        </p>
        <div className="landing-actions">
          <button className="btn-main" onClick={() => setView('register')}>Crea una cuenta</button>
          <button className="btn-alt" onClick={() => setView('login')}>Ya tengo cuenta</button>
        </div>
      </section>

      <section className="landing-features">
        <h2>¿Por qué Habitia?</h2>
        <div className="feature-item">
          <div className="icon">🎯</div>
          <h4>Objetivos con Fecha</h4>
          <p>Cada objetivo dura de 1 a 2 meses. Sin excusas, un plazo claro para un compromiso real.</p>
        </div>
        <div className="feature-item">
          <div className="icon">✅</div>
          <h4>Validación Social</h4>
          <p>Tu progreso necesita la aprobación de 3 miembros de tu comunidad para contar.</p>
        </div>
        <div className="feature-item">
          <div className="icon">📊</div>
          <h4>Estadísticas Quincenales</h4>
          <p>Visualiza tu avance individual y colectivo cada dos semanas.</p>
        </div>
        <div className="feature-item">
          <div className="icon">🏅</div>
          <h4>Insignias y Logros</h4>
          <p>Gana insignias al cumplir tus objetivos. Muestra tu constancia.</p>
        </div>
      </section>

      <footer className="landing-footer">
        <p>© 2026 Habitia · Construye hábitos, construye comunidad.</p>
      </footer>
    </div>
  );
}
