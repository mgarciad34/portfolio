<template>
  <section id="skills" class="py-5 bg-white" aria-labelledby="skills-title">
    <div class="container">
      <h2 id="skills-title" class="mb-5 text-start fw-bold display-6 border-start border-4 ps-3 border-primary">
        Habilidades
      </h2>

      <div class="row gx-4 gy-4">
        <div
          class="col-6 col-sm-4 col-md-3 col-lg-2"
          v-for="skill in skills"
          :key="skill.name"
        >
          <div class="card h-100 text-center border-0 shadow-sm skill-card">
            <div class="card-body d-flex flex-column align-items-center justify-content-center">
              <img
                :src="skill.logo"
                :alt="`Logo de ${skill.name}`"
                class="mb-3"
                style="height: 64px;"
              />
              <p class="mb-0 fw-medium">{{ skill.name }}</p>
            </div>
          </div>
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
  { name: 'HTML5', logo: HTML5 },
  { name: 'CSS3', logo: CSS3 },
  { name: 'JavaScript', logo: JS },
  { name: 'PHP', logo: PHP },
  { name: 'Node.js', logo: NODE },
  { name: 'Java', logo: JAVA },
  { name: 'MySQL', logo: MYSQL },
  { name: 'Bootstrap', logo: Bootstrap },
  { name: 'Angular', logo: Angular },
  { name: 'Vue.js', logo: Vue },
  { name: 'Laravel', logo: Laravel },
  { name: 'Sequelize', logo: Sequelize },
  { name: 'Ktor', logo: Ktor },
  { name: 'Git', logo: Git },
  { name: 'GitHub', logo: GitHub }
]
</script>

<style scoped>
#skills {
  scroll-margin-top: 80px;
}

.skill-card {
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  border-radius: 0.75rem;
  background: linear-gradient(135deg, #f8f9fa, #ffffff);
}

.skill-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 0.75rem 1.5rem rgba(0, 0, 0, 0.1);
}
</style>
