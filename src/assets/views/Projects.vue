<template>
  <section class="py-5">
    <div class="container">
      <h2 class="mb-4">Proyectos</h2>
      <div class="row">
        <div class="col-md-4 mb-4" v-for="project in projects" :key="project.id">
          <div class="card h-100 shadow-sm">
            <img :src="project.image" class="card-img-top" :alt="project.title" />
            <div class="card-body">
              <h5 class="card-title">{{ project.title }}</h5>
              <p class="card-text">{{ project.description }}</p>
              <a :href="project.link" class="btn btn-outline-primary" target="_blank">Ver más</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const projects = [
  {
    id: 1,
    title: 'Portfolio Personal',
    description: 'Un sitio web para mostrar mis trabajos y habilidades.',
    image: 'https://via.placeholder.com/400x200',
    link: 'https://github.com/mgarciad34',
  },
  {
    id: 2,
    title: 'App de Tareas',
    description: 'Gestor de tareas con Vue y Firebase.',
    image: 'https://via.placeholder.com/400x200',
    link: 'https://github.com/usuario/todo-app',
  },
  {
    id: 3,
    title: 'Clon de Netflix',
    description: 'Interfaz de usuario inspirada en Netflix usando Vue 3 y TMDB API.',
    image: 'https://via.placeholder.com/400x200',
    link: 'https://github.com/usuario/netflix-clone',
  },
]
</script>
