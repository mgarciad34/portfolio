<template>
  <footer aria-label="Pie de página">
    <div class="footer-inner">

      <!-- Separador decorativo -->
      <div class="footer-divider" aria-hidden="true">
        <span class="divider-dot"></span>
      </div>

      <div class="footer-grid">

        <!-- Brand -->
        <div class="footer-brand">
          <span class="brand-first">Manuel</span>
          <span class="brand-last">García</span>
          <span class="brand-dot" aria-hidden="true"></span>
          <p class="brand-tagline">Desarrollador Full Stack · Apasionado por el detalle</p>
        </div>

        <!-- Nav rápida -->
        <nav class="footer-nav" aria-label="Navegación del footer">
          <span class="footer-nav-label">Explorar</span>
          <ul>
            <li><router-link to="/">Inicio</router-link></li>
            <li><router-link to="/proyectos">Proyectos</router-link></li>
            <li><router-link to="/contacto">Contacto</router-link></li>
          </ul>
        </nav>

        <!-- Redes -->
        <div class="footer-social">
          <span class="footer-nav-label">Conecta</span>
          <div class="social-links">
            <a
              href="https://github.com/mgarciad34"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Perfil de GitHub de Manuel García"
              class="social-link"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
              GitHub
            </a>
            <a
              href="https://es.linkedin.com/in/manuel-garc%C3%ADa-d%C3%ADaz-086bb6151"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Perfil de LinkedIn de Manuel García"
              class="social-link"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
          </div>
        </div>

      </div>
    </div>
  </footer>
</template>

<style scoped>
/* ── Variables ── */
footer {
  --bg: #080a10;
  --bg-surface: #10131c;
  --accent: #5b8af5;
  --accent-glow: rgba(91, 138, 245, 0.3);
  --text: #e8eaf0;
  --text-muted: rgba(232, 234, 240, 0.4);
  --text-body: rgba(232, 234, 240, 0.65);
  --border: rgba(255, 255, 255, 0.06);
  --font-display: 'DM Serif Display', Georgia, serif;
  --font-body: 'DM Sans', system-ui, sans-serif;
}

footer {
  background: var(--bg);
  position: relative;
  overflow: hidden;
}

/* Blob de fondo */
footer::before {
  content: '';
  position: absolute;
  bottom: -20%;
  left: -5%;
  width: 400px;
  height: 400px;
  background: radial-gradient(ellipse, rgba(91,138,245,0.05), transparent 65%);
  pointer-events: none;
}

/* ── Inner ── */
.footer-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 2rem 2.5rem;
  position: relative;
  z-index: 1;
}

/* ── Separador ── */
.footer-divider {
  display: flex;
  align-items: center;
  padding: 2.5rem 0 2.75rem;
  gap: 1rem;
}

.footer-divider::before,
.footer-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border);
}

.divider-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent-glow);
  flex-shrink: 0;
}

/* ── Grid ── */
.footer-grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
}

/* ── Brand ── */
.footer-brand {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
}

.brand-first {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 400;
  font-style: italic;
  color: var(--text);
}

.brand-last {
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text);
}

.brand-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent-glow);
  align-self: flex-end;
  margin-bottom: 3px;
}

.brand-tagline {
  width: 100%;
  font-family: var(--font-body);
  font-size: 0.82rem;
  color: var(--text-muted);
  margin: 0.5rem 0 0;
  line-height: 1.5;
}

/* ── Nav label ── */
.footer-nav-label {
  display: block;
  font-family: var(--font-body);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 1rem;
}

/* ── Nav links ── */
.footer-nav ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.footer-nav a {
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--text-body);
  text-decoration: none;
  transition: color 0.2s ease, padding-left 0.2s ease;
  display: inline-block;
}

.footer-nav a:hover {
  color: var(--text);
  padding-left: 4px;
}

/* ── Social ── */
.social-links {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.social-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--text-body);
  text-decoration: none;
  transition: color 0.2s ease, gap 0.2s ease;
}

.social-link:hover {
  color: var(--accent);
  gap: 14px;
}

/* ── Bottom bar ── */
.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1.75rem;
  border-top: 1px solid var(--border);
  flex-wrap: wrap;
  gap: 0.5rem;
}

.copyright,
.made-with {
  font-family: var(--font-body);
  font-size: 0.75rem;
  color: var(--text-muted);
  margin: 0;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
    gap: 0.4rem;
  }
}

@media (max-width: 480px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
}
</style>