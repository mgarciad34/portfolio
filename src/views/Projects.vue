<template>
  <section id="projects" aria-labelledby="projects-title">
    <div class="projects-container">

      <div class="projects-header">
        <span class="section-label">Trabajo</span>
        <h2 id="projects-title">Proyectos</h2>
        <p class="projects-subtitle">Una selección de lo que he construido</p>
      </div>

      <div class="projects-grid">
        <article
          v-for="project in projects"
          :key="project.id"
          class="project-card"
          :aria-label="`Proyecto: ${project.title}`"
        >
          <div class="card-glow" aria-hidden="true"></div>

          <div class="card-image">
            <div v-if="project.type === 'inline'" v-html="project.image" class="project-icon"></div>
            <img
              v-else-if="project.type === 'url'"
              :src="project.image"
              :alt="`Icono del proyecto ${project.title}`"
              class="project-icon"
            />
          </div>

          <div class="card-content">
            <div class="card-top">
              <div class="card-tags">
                <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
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
import { projects } from '@/data/projects.js'
</script>

<style scoped>
section {
  --bg: #0a0c12;
  --card-bg: #0f1219;
  --card-bg-hover: #12151f;
  --card-border-hover: rgba(91, 138, 245, 0.4);
  background: var(--bg);
  scroll-margin-top: var(--nav-height);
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

.projects-container {
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 1;
}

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

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.25rem;
}

.project-card {
  position: relative;
  background: var(--card-bg);
  border: 1px solid var(--border);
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
  color: var(--accent-hover);
}

.card-title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 400;
  color: var(--text);
  margin: 0 0 0.6rem;
  line-height: 1.3;
}

.card-desc {
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--text-body);
  line-height: 1.65;
  margin: 0 0 1.5rem;
}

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

@media (max-width: 640px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
