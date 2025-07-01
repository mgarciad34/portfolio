<template>
  <section class="projects-section py-5 bg-white">
    <div class="container">
      <h2 class="text-center mb-5 fw-bold text-primary">Proyectos</h2>
      <div class="row g-4 justify-content-center">
        <div
          v-for="project in projects"
          :key="project.id"
          class="col-12 col-md-6 col-lg-4"
        >
          <div
            class="card h-100 border-0 shadow-sm hover-shadow transition-transform"
            role="region"
            :aria-label="`Proyecto: ${project.title}`"
          >
            <div class="d-flex justify-content-center align-items-center py-4">
              <div v-if="project.type === 'inline'" v-html="project.image" class="project-icon"></div>
              <img
                v-else-if="project.type === 'url'"
                :src="project.image"
                alt="Ícono del proyecto"
                class="project-icon"
              />
            </div>
            <div class="card-body d-flex flex-column">
              <h3 class="card-title fs-5 text-dark mb-3">{{ project.title }}</h3>
              <p class="card-text text-secondary flex-grow-1">{{ project.description }}</p>
              <a
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline-primary mt-3 align-self-start rounded-pill px-4 fw-semibold"
              >
                Ver más <i class="bi bi-box-arrow-up-right ms-2"></i>
              </a>
            </div>
          </div>
        </div>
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
    description: 'Un sitio web para mostrar mis trabajos y habilidades.',
    type: 'inline',
    image: `
      <svg width="120" height="120" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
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
    description: 'Cliente basado en la aplicación TINDER.',
    type: 'url',
    image: IMGTINDER,
    link: 'https://github.com/mgarciad34/SwipeSpark',
  },
   {
    id: 3,
    title: 'API REST SwipeSpark',
    description: 'API REST basado en la aplicación TINDER.',
    type: 'url',
    image: imgAPI,
    link: 'https://github.com/mgarciad34/API_TINDER',
  },
  {
    id: 4,
    title: 'Proyecto Joyeria',
    description: 'Cliente basado en la aplicación TINDER.',
    type: 'url',
    image: IMGJOYA,
    link: 'https://github.com/mgarciad34/Proyecto_Joyeria',
  },
]
</script>

<style scoped>
.projects-section {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.project-icon {
  width: 120px;
  height: 120px;
  object-fit: contain;
  filter: drop-shadow(0 2px 2px rgba(0,0,0,0.1));
  transition: filter 0.3s ease;
}

.card:hover .project-icon {
  filter: drop-shadow(0 4px 6px rgba(0, 123, 255, 0.4));
}

.transition-transform {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-shadow:hover {
  transform: translateY(-8px);
  box-shadow: 0 1rem 1.5rem rgba(0, 123, 255, 0.3);
}

.btn-outline-primary {
  border-width: 2.5px;
  font-size: 1rem;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.btn-outline-primary:hover,
.btn-outline-primary:focus {
  background-color: #0d6efd;
  color: #fff;
  border-color: #0d6efd;
}

.card-body p {
  line-height: 1.4;
}

h2 {
  font-weight: 700;
}
</style>
