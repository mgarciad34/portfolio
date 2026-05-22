import imgAPI from '@/assets/logos/proyectos/imgAPI.svg'
import IMGTINDER from '@/assets/logos/proyectos/tinder.svg'
import IMGJOYA from '@/assets/logos/proyectos/jewel.svg'

const portfolioIcon = `
  <svg width="72" height="72" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 20H52C53.1 20 54 20.9 54 22V46C54 47.1 53.1 48 52 48H12C10.9 48 10 47.1 10 46V22C10 20.9 10.9 20 12 20Z" fill="#2A2941"/>
    <path d="M14 20V18C14 15.79 15.79 14 18 14H46C48.21 14 50 15.79 50 18V20H46V18C46 17.45 45.55 17 45 17H19C18.45 17 18 17.45 18 18V20H14Z" fill="#4C5EFD"/>
    <path d="M24 12H40C41.1 12 42 12.9 42 14V16H22V14C22 12.9 22.9 12 24 12Z" fill="#2A2941"/>
    <rect x="30" y="28" width="4" height="6" rx="1" fill="#FEC34E"/>
    <path d="M10 28H54V30H10V28Z" fill="#FFFFFF" fill-opacity="0.15"/>
    <path d="M12 20H52C53.1 20 54 20.9 54 22V28H10V22C10 20.9 10.9 20 12 20Z" fill="#A694FE" fill-opacity="0.1"/>
  </svg>
`

export const projects = [
  {
    id: 1,
    title: 'Portfolio Personal',
    description: 'Sitio web para mostrar mis proyectos, habilidades y experiencia como desarrollador full stack. Construido con Vue 3 y Vite.',
    type: 'inline',
    tags: ['Vue.js', 'Vite', 'CSS'],
    image: portfolioIcon,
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
