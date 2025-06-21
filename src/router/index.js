import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/assets/views/Home.vue'
import Contact from '@/assets/views/Contact.vue'
import Projects from '@/assets/views/Projects.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/contacto', name: 'Contacto', component: Contact },
  { path: '/proyectos', name: 'Proyectos', component: Projects }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
