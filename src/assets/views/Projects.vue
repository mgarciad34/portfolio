<template>
  <section class="projects-section">
    <div class="container">
      <h2>Proyectos</h2>
      <div class="projects-grid">
        <div v-for="project in projects" :key="project.id" class="card">
          <div class="svg-wrapper">
            <div v-if="project.type === 'inline'" v-html="project.image"></div>
            <img
              v-else-if="project.type === 'url'"
              :src="project.image"
              alt="Project icon"
            />
          </div>
          <div class="card-body">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <a :href="project.link" target="_blank" class="btn">Ver más</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import GITHUBIMG from '@/assets/logos/proyectos/githubimg.svg'
import IMGAPI from '@/assets/logos/proyectos/IMGAPI.svg'

const projects = [
  {
    id: 1,
    title: 'Portfolio Personal',
    description: 'Un sitio web para mostrar mis trabajos y habilidades.',
    type: 'inline',
    image: GITHUBIMG,
    link: 'https://github.com/mgarciad34',
  },
  {
    id: 2,
    title: 'App de Tareas',
    description: 'Gestor de tareas con Vue y Firebase.',
    type: 'url',
    image: IMGAPI,
    link: 'https://github.com/usuario/todo-app',
  },
  {
    id: 3,
    title: 'Clon de Netflix',
    description: 'Interfaz de usuario inspirada en Netflix usando Vue 3 y TMDB API.',
    type: 'inline',
    image: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <polygon points="10,10 90,50 10,90" fill="#dc3545"/>
      </svg>
    `,
    link: 'https://github.com/usuario/netflix-clone',
  },
]
</script>

<style scoped>
.projects-section {
  padding: 60px 20px;
  background: #f9f9f9;
  font-family: 'Segoe UI', sans-serif;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;
}

h2 {
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #222;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.svg-wrapper {
  width: 130px;
  height: 130px;
  margin-bottom: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.svg-wrapper svg,
.svg-wrapper img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
}

.card-body h3 {
  font-size: 1.3rem;
  margin-bottom: 10px;
  color: #333;
}

.card-body p {
  font-size: 0.95rem;
  color: #555;
  margin-bottom: 20px;
  text-align: center;
}

.btn {
  background: transparent;
  border: 2px solid #007BFF;
  color: #007BFF;
  padding: 8px 18px;
  border-radius: 25px;
  font-weight: bold;
  text-decoration: none;
  transition: 0.3s;
}

.btn:hover {
  background-color: #007BFF;
  color: #fff;
}
</style>
