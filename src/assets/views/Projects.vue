<template>
  <section id="projects" aria-labelledby="projects-title">
    <div class="projects-container">

      <!-- Header -->
      <div class="projects-header">
        <span class="section-label">Trabajo</span>
        <h2 id="projects-title">Proyectos</h2>
        <p class="projects-subtitle">Una selección de lo que he construido</p>
      </div>

      <!-- Grid -->
      <div class="projects-grid">
        <article
          v-for="project in projects"
          :key="project.id"
          class="project-card"
          :aria-label="`Proyecto: ${project.title}`"
        >
          <!-- Glow -->
          <div class="card-glow" aria-hidden="true"></div>

          <!-- Imagen / icono -->
          <div class="card-image">
            <div v-if="project.type === 'inline'" v-html="project.image" class="project-icon"></div>
            <img
              v-else-if="project.type === 'url'"
              :src="project.image"
              :alt="`Icono del proyecto ${project.title}`"
              class="project-icon"
            />
          </div>

          <!-- Contenido -->
          <div class="card-content">
            <div class="card-top">
              <div class="card-tags">
                <span
                  v-for="tag in project.tags"
                  :key="tag"
                  class="tag"
                >{{ tag }}</span>
              </div>
              <h3 class="card-title">{{ project.title }}</h3>
              <p class="card-desc">{{ project.description }}</p>
            </div>

            <div class="card-footer">
              <a
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                class="card-link"
                :aria-label="`Ver proyecto ${project.title} en GitHub`"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                </svg>
                Ver en GitHub
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" class="arrow-icon">
                  <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </article>
      </div>

    </div>
  </section>
</template>

<script setup>
import imgAPI from '@/assets/logos/proyectos/imgAPI.svg'
import IMGTINDER from '@/assets/logos/proyectos/tinder.svg'
import IMGJOYA from '@/assets/logos/proyectos/jewel.svg'

const projects = [
  {
    id: 1,
    title: 'Portfolio Personal',
    description: 'Sitio web para mostrar mis proyectos, habilidades y experiencia como desarrollador full stack. Construido con Vue 3 y Vite.',
    type: 'inline',
    tags: ['Vue.js', 'Vite', 'CSS'],
    image: `
      <svg width="72" height="72" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 20H52C53.1 20 54 20.9 54 22V46C54 47.1 53.1 48 52 48H12C10.9 48 10 47.1 10 46V22C10 20.9 10.9 20 12 20Z" fill="#2A2941"/>
        <path d="M14 20V18C14 15.79 15.79 14 18 14H46C48.21 14 50 15.79 50 18V20H46V18C46 17.45 45.55 17 45 17H19C18.45 17 18 17.45 18 18V20H14Z" fill="#4C5EFD"/>
        <path d="M24 12H40C41.1 12 42 12.9 42 14V16H22V14C22 12.9 22.9 12 24 12Z" fill="#2A2941"/>
        <rect x="30" y="28" width="4" height="6" rx="1" fill="#FEC34E"/>
        <path d="M10 28H54V30H10V28Z" fill="#FFFFFF" fill-opacity="0.15"/>
        <path d="M12 20H52C53.1 20 54 20.9 54 22V28H10V22C10 20.9 10.9 20 12 20Z" fill="#A694FE" fill-opacity="0.1"/>
      </svg>
    `,
    link: 'https://github.com/mgarciad34',
  },
  {
    id: 2,
    title: 'SwipeSpark',
    description: 'Aplicación cliente inspirada en Tinder. Interfaz de swipe con match en tiempo real, perfiles de usuario y sistema de chat.',
    type: 'url',
    tags: ['Frontend', 'Angular'],
    image: IMGTINDER,
    link: 'https://github.com/mgarciad34/SwipeSpark',
  },
  {
    id: 3,
    title: 'API REST SwipeSpark',
    description: 'Backend REST para SwipeSpark. Gestión de usuarios, matches y mensajes con autenticación JWT y base de datos relacional.',
    type: 'url',
    tags: ['Node.js', 'REST', 'MySQL'],
    image: imgAPI,
    link: 'https://github.com/mgarciad34/API_TINDER',
  },
  {
    id: 4,
    title: 'Proyecto Joyería',
    description: 'Plataforma e-commerce para una joyería. Catálogo de productos, carrito de compra y panel de administración.',
    type: 'url',
    tags: ['Laravel', 'PHP', 'MySQL'],
    image: IMGJOYA,
    link: 'https://github.com/mgarciad34/Proyecto_Joyeria',
  },
]
</script>

<style scoped>
/* ── Variables ── */
section {
  --bg: #0a0c12;
  --card-bg: #0f1219;
  --card-bg-hover: #12151f;
  --card-border: rgba(255, 255, 255, 0.07);
  --card-border-hover: rgba(91, 138, 245, 0.4);
  --accent: #5b8af5;
  --accent-glow: rgba(91, 138, 245, 0.2);
  --text: #e8eaf0;
  --text-muted: rgba(232, 234, 240, 0.45);
  --text-body: rgba(232, 234, 240, 0.68);
  --border: rgba(255, 255, 255, 0.07);
  --font-display: 'DM Serif Display', Georgia, serif;
  --font-body: 'DM Sans', system-ui, sans-serif;
}

section {
  background: var(--bg);
  scroll-margin-top: 68px;
  padding: 6rem 0;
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

/* ── Container ── */
.projects-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 1;
}

/* ── Header ── */
.projects-header {
  margin-bottom: 3.5rem;
}

.section-label {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.75rem;
}

.projects-header h2 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 400;
  font-style: italic;
  color: var(--text);
  margin: 0 0 0.75rem;
  line-height: 1.15;
}

.projects-subtitle {
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--text-muted);
  margin: 0;
}

/* ── Grid ── */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.25rem;
}

/* ── Card ── */
.project-card {
  position: relative;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition:
    border-color 0.3s ease,
    background 0.3s ease,
    transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.3s ease;
}

.project-card:hover {
  border-color: var(--card-border-hover);
  background: var(--card-bg-hover);
  transform: translateY(-4px);
  box-shadow: 0 16px 48px rgba(0,0,0,0.5), 0 0 0 1px var(--card-border-hover);
}

/* Glow superior al hover */
.card-glow {
  position: absolute;
  top: -40%;
  left: 50%;
  transform: translateX(-50%);
  width: 70%;
  height: 60%;
  background: radial-gradient(ellipse, var(--accent-glow), transparent 70%);
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
}

.project-card:hover .card-glow {
  opacity: 1;
}

/* ── Imagen ── */
.card-image {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem 1.5rem 1.5rem;
  position: relative;
  z-index: 1;
}

.project-icon {
  width: 72px;
  height: 72px;
  object-fit: contain;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.3s ease;
  filter: drop-shadow(0 4px 12px rgba(0,0,0,0.5));
}

.project-card:hover .project-icon {
  transform: scale(1.1) translateY(-2px);
  filter: drop-shadow(0 8px 20px rgba(91,138,245,0.3));
}

/* ── Contenido ── */
.card-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 0 1.5rem 1.5rem;
  position: relative;
  z-index: 1;
}

.card-top {
  flex: 1;
}

/* ── Tags ── */
.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.75rem;
}

.tag {
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(91, 138, 245, 0.1);
  border: 1px solid rgba(91, 138, 245, 0.2);
  color: #7aa3f7;
}

/* ── Título ── */
.card-title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 400;
  color: var(--text);
  margin: 0 0 0.6rem;
  line-height: 1.3;
}

/* ── Descripción ── */
.card-desc {
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--text-body);
  line-height: 1.65;
  margin: 0 0 1.5rem;
}

/* ── Footer de la card ── */
.card-footer {
  border-top: 1px solid var(--border);
  padding-top: 1rem;
}

.card-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: var(--font-body);
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s ease, gap 0.2s ease;
}

.card-link:hover {
  color: var(--accent);
  gap: 10px;
}

.arrow-icon {
  transition: transform 0.2s ease;
}

.card-link:hover .arrow-icon {
  transform: translateX(3px);
}

/* ── Responsive ── */
@media (max-width: 640px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>