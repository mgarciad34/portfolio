<template>
  <section id="skills" class="py-5 bg-light">
    <div class="container">
      <h2 class="mb-4 text-center">Habilidades</h2>
      <div class="row text-center justify-content-center">
        <div
          class="col-6 col-md-3 mb-4"
          v-for="skill in skills"
          :key="skill.name"
        >
          <img
            :src="skill.logo"
            :alt="skill.name"
            class="img-fluid mb-2"
            style="height: 60px"
          />
          <p>{{ skill.name }}</p>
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
  { name: 'HTML5', logo: HTML5},
  { name: 'CSS3', logo: CSS3},
  { name: 'JS', logo: JS},
  { name: 'PHP', logo: PHP},
  { name: 'Node.JS', logo: NODE},
  { name: 'Java', logo: JAVA},
  { name: 'MySQL', logo: MYSQL},
  { name: 'Bootstrap', logo: Bootstrap},
  { name: 'Angular', logo: Angular},
  { name: 'Vue', logo: Vue},
  { name: 'Laravel', logo: Laravel},
  { name: 'Sequelize', logo: Sequelize},
  { name: 'Ktor', logo: Ktor},
  { name: 'Git', logo: Git},
  { name: 'GitHub', logo: GitHub},

]
</script>
