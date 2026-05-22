import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Projects from '@/views/Projects.vue'
import Contact from '@/views/Contact.vue'

const routes = [
  { path: '/',          name: 'Home',      component: Home },
  { path: '/proyectos', name: 'Proyectos', component: Projects },
  { path: '/contacto',  name: 'Contacto',  component: Contact },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
