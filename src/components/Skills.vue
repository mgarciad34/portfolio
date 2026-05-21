<template>
  <section id="skills" aria-labelledby="skills-title">
    <div class="skills-container">
 
      <div class="skills-header">
        <span class="section-label">Stack técnico</span>
        <h2 id="skills-title">Habilidades</h2>
        <p class="skills-subtitle">Tecnologías con las que construyo productos reales</p>
      </div>
 
      <div class="skills-grid">
        <div
          class="skill-card"
          v-for="skill in skills"
          :key="skill.name"
          :data-category="skill.category"
        >
          <div class="skill-glow" aria-hidden="true"></div>
          <img
            :src="skill.logo"
            :alt="`Logo de ${skill.name}`"
            class="skill-logo"
          />
          <span class="skill-name">{{ skill.name }}</span>
          <span class="skill-tag">{{ skill.category }}</span>
        </div>
      </div>
 
    </div>
  </section>
</template>
 
<script setup>
import HTML5 from '@/assets/logos/html5.svg'
import CSS3 from '@/assets/logos/css.svg'
import JS from '@/assets/logos/javascript.svg'
import PHP from '@/assets/logos/php.svg'
import NODE from '@/assets/logos/node.svg'
import JAVA from '@/assets/logos/java.svg'
import MYSQL from '@/assets/logos/mysql.svg'
import Bootstrap from '@/assets/logos/bootstrap.svg'
import Angular from '@/assets/logos/angular.svg'
import Vue from '@/assets/logos/vue.svg'
import Laravel from '@/assets/logos/laravel.svg'
import Sequelize from '@/assets/logos/sequelize.svg'
import Ktor from '@/assets/logos/ktor.svg'
import Git from '@/assets/logos/git.svg'
import GitHub from '@/assets/logos/github.svg'
 
const skills = [
  { name: 'HTML5',      logo: HTML5,      category: 'Frontend' },
  { name: 'CSS3',       logo: CSS3,       category: 'Frontend' },
  { name: 'JavaScript', logo: JS,         category: 'Frontend' },
  { name: 'Vue.js',     logo: Vue,        category: 'Frontend' },
  { name: 'Angular',    logo: Angular,    category: 'Frontend' },
  { name: 'Bootstrap',  logo: Bootstrap,  category: 'Frontend' },
  { name: 'Node.js',    logo: NODE,       category: 'Backend' },
  { name: 'PHP',        logo: PHP,        category: 'Backend' },
  { name: 'Java',       logo: JAVA,       category: 'Backend' },
  { name: 'Laravel',    logo: Laravel,    category: 'Backend' },
  { name: 'Ktor',       logo: Ktor,       category: 'Backend' },
  { name: 'MySQL',      logo: MYSQL,      category: 'Base de datos' },
  { name: 'Sequelize',  logo: Sequelize,  category: 'Base de datos' },
  { name: 'Git',        logo: Git,        category: 'Herramientas' },
  { name: 'GitHub',     logo: GitHub,     category: 'Herramientas' },
]
</script>
 
<style scoped>
/* ── Variables ── */
section {
  --bg: #0a0c12;
  --card-bg: #10131c;
  --card-border: rgba(255, 255, 255, 0.07);
  --card-border-hover: rgba(91, 138, 245, 0.45);
  --accent: #5b8af5;
  --accent-glow: rgba(91, 138, 245, 0.2);
  --text: #e8eaf0;
  --text-muted: rgba(232, 234, 240, 0.45);
  --tag-frontend: rgba(91, 138, 245, 0.15);
  --tag-frontend-text: #7aa3f7;
  --tag-backend: rgba(80, 200, 140, 0.15);
  --tag-backend-text: #5ec995;
  --tag-db: rgba(250, 174, 80, 0.15);
  --tag-db-text: #f0ad4e;
  --tag-tools: rgba(180, 130, 240, 0.15);
  --tag-tools-text: #c49bf5;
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
 
/* Fondo sutil con puntos */
section::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px);
  background-size: 28px 28px;
  pointer-events: none;
}
 
/* ── Container ── */
.skills-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
}
 
/* ── Header ── */
.skills-header {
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
 
.skills-header h2 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 400;
  font-style: italic;
  color: var(--text);
  margin: 0 0 0.75rem;
  line-height: 1.15;
}
 
.skills-subtitle {
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--text-muted);
  margin: 0;
}
 
/* ── Grid ── */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 1rem;
}
 
/* ── Card ── */
.skill-card {
  position: relative;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 14px;
  padding: 1.5rem 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  cursor: default;
  transition:
    border-color 0.3s ease,
    transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.3s ease;
  overflow: hidden;
}
 
.skill-card:hover {
  border-color: var(--card-border-hover);
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4), 0 0 0 1px var(--card-border-hover);
}
 
/* Glow interno al hover */
.skill-glow {
  position: absolute;
  top: -30%;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  height: 60%;
  background: radial-gradient(ellipse, var(--accent-glow), transparent 70%);
  opacity: 0;
  transition: opacity 0.35s ease;
  pointer-events: none;
  border-radius: 50%;
}
 
.skill-card:hover .skill-glow {
  opacity: 1;
}
 
/* ── Logo ── */
.skill-logo {
  height: 48px;
  width: auto;
  object-fit: contain;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  filter: drop-shadow(0 2px 8px rgba(0,0,0,0.4));
}
 
.skill-card:hover .skill-logo {
  transform: scale(1.12);
}
 
/* ── Nombre ── */
.skill-name {
  font-family: var(--font-body);
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text);
  text-align: center;
  line-height: 1.2;
}
 
/* ── Tag de categoría ── */
.skill-tag {
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: 20px;
}
 
.skill-card[data-category="Frontend"] .skill-tag {
  background: var(--tag-frontend);
  color: var(--tag-frontend-text);
}
.skill-card[data-category="Backend"] .skill-tag {
  background: var(--tag-backend);
  color: var(--tag-backend-text);
}
.skill-card[data-category="Base de datos"] .skill-tag {
  background: var(--tag-db);
  color: var(--tag-db-text);
}
.skill-card[data-category="Herramientas"] .skill-tag {
  background: var(--tag-tools);
  color: var(--tag-tools-text);
}
 
/* ── Responsive ── */
@media (max-width: 480px) {
  .skills-grid {
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
    gap: 0.75rem;
  }
  .skill-card {
    padding: 1.25rem 0.75rem 1rem;
  }
}
</style>