<template>
  <section id="about" aria-labelledby="about-title">
    <div class="about-container">

      <div class="about-grid">

        <!-- Columna foto -->
        <div class="photo-col">
          <div class="photo-wrapper">
            <div class="photo-ring" aria-hidden="true"></div>
            <div class="photo-ring photo-ring--2" aria-hidden="true"></div>
            <img
              src="@/assets/logos/photos/1726070412592.jpg"
              alt="Foto de perfil de Manuel García"
              class="profile-photo"
            />
            <div class="photo-badge" aria-hidden="true">
              <span class="badge-dot"></span>
              Disponible para trabajar
            </div>
          </div>
        </div>

        <!-- Columna texto -->
        <div class="text-col">
          <span class="section-label">Sobre mí</span>

          <h2 id="about-title">
            Hola, soy<br />
            <em>Manuel García</em>
          </h2>

          <p class="about-lead">
            Me apasiona convertir ideas en productos funcionales. Domino tanto el frontend como el backend, y disfruto aprendiendo nuevas tecnologías mientras colaboro en equipos creativos.
          </p>
          <p class="about-body">
            En cada proyecto busco soluciones elegantes, escalables y bien estructuradas. Mi enfoque está en la calidad del código, la experiencia de usuario y la mejora continua.
          </p>

          <!-- Stats -->
          <div class="stats-row" aria-label="Estadísticas de experiencia">
            <div class="stat">
              <span class="stat-num">+15</span>
              <span class="stat-label">Tecnologías</span>
            </div>
            <div class="stat-divider" aria-hidden="true"></div>
            <div class="stat">
              <span class="stat-num">Full</span>
              <span class="stat-label">Stack</span>
            </div>
            <div class="stat-divider" aria-hidden="true"></div>
            <div class="stat">
              <span class="stat-num">100%</span>
              <span class="stat-label">Compromiso</span>
            </div>
          </div>

          <div class="about-actions">
            <a href="#skills" class="btn-primary-custom">
              Ver habilidades
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
            <a href="#contacto" class="btn-ghost-custom">
              Contáctame
            </a>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection'
}
</script>

<style scoped>
/* ── Variables ── */
section {
  --bg: #0d1017;
  --bg-surface: #10131c;
  --accent: #5b8af5;
  --accent-glow: rgba(91, 138, 245, 0.25);
  --text: #e8eaf0;
  --text-muted: rgba(232, 234, 240, 0.5);
  --text-body: rgba(232, 234, 240, 0.72);
  --border: rgba(255, 255, 255, 0.07);
  --green: #5ec995;
  --font-display: 'DM Serif Display', Georgia, serif;
  --font-body: 'DM Sans', system-ui, sans-serif;
}

/* ── Section ── */
section {
  background: var(--bg);
  scroll-margin-top: 68px;
  padding: 7rem 0;
  position: relative;
  overflow: hidden;
}

section::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255,255,255,0.025) 1px, transparent 1px);
  background-size: 28px 28px;
  pointer-events: none;
}

/* Blob de luz de fondo */
section::after {
  content: '';
  position: absolute;
  top: -10%;
  right: -5%;
  width: 500px;
  height: 500px;
  background: radial-gradient(ellipse, rgba(91,138,245,0.07), transparent 65%);
  pointer-events: none;
}

/* ── Container ── */
.about-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 1;
}

/* ── Grid ── */
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 5rem;
  align-items: center;
}

/* ── Foto ── */
.photo-col {
  display: flex;
  justify-content: center;
  overflow: visible;
  padding: 2.5rem 1rem;
}

.photo-wrapper {
  position: relative;
  width: 280px;
  height: 280px;
}

.photo-ring {
  position: absolute;
  inset: -16px;
  border-radius: 50%;
  border: 1px solid rgba(91, 138, 245, 0.2);
  animation: ring-pulse 3s ease-in-out infinite;
}

.photo-ring--2 {
  inset: -32px;
  border-color: rgba(91, 138, 245, 0.1);
  animation-delay: 0.5s;
}

@keyframes ring-pulse {
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.02); }
}

.profile-photo {
  width: 280px;
  height: 280px;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid var(--border);
  display: block;
  position: relative;
  z-index: 1;
  filter: grayscale(15%);
  transition: filter 0.4s ease;
}

.profile-photo:hover {
  filter: grayscale(0%);
}

.photo-badge {
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 6px 14px;
  font-family: var(--font-body);
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--text-body);
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 7px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.4);
}

.badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 8px var(--green);
  animation: dot-blink 2s ease-in-out infinite;
  flex-shrink: 0;
}

@keyframes dot-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

/* ── Texto ── */
.section-label {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 1rem;
}

.text-col h2 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 400;
  color: var(--text);
  line-height: 1.15;
  margin: 0 0 1.5rem;
}

.text-col h2 em {
  font-style: italic;
  color: var(--accent);
}

.about-lead {
  font-family: var(--font-body);
  font-size: 1.05rem;
  color: var(--text-body);
  line-height: 1.75;
  margin: 0 0 0.9rem;
}

.about-body {
  font-family: var(--font-body);
  font-size: 0.95rem;
  color: var(--text-muted);
  line-height: 1.75;
  margin: 0 0 2rem;
}

/* ── Stats ── */
.stats-row {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2.25rem;
  padding: 1.25rem 1.5rem;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: 14px;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stat-num {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 400;
  color: var(--text);
  line-height: 1;
}

.stat-label {
  font-family: var(--font-body);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.stat-divider {
  width: 1px;
  height: 36px;
  background: var(--border);
  flex-shrink: 0;
}

/* ── Botones ── */
.about-actions {
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
}

.btn-primary-custom {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0.65rem 1.4rem;
  background: var(--accent);
  color: #fff;
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  border-radius: 8px;
  transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.btn-primary-custom:hover {
  background: #7aa3f7;
  box-shadow: 0 0 24px var(--accent-glow);
  transform: translateY(-1px);
  color: #fff;
}

.btn-ghost-custom {
  display: inline-flex;
  align-items: center;
  padding: 0.65rem 1.4rem;
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  border-radius: 8px;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.btn-ghost-custom:hover {
  border-color: rgba(255,255,255,0.2);
  color: var(--text);
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
  }

  .photo-col {
    order: -1;
  }

  .stats-row {
    justify-content: center;
  }

  .about-actions {
    justify-content: center;
  }

  .section-label {
    display: block;
    text-align: center;
  }
}
</style>