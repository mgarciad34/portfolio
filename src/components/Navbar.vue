<template>
  <nav class="navbar navbar-expand-lg fixed-top navbar-dark bg-gradient-custom shadow-sm">
    <div class="container">
      <!-- Branding -->
      <router-link to="/" class="navbar-brand fw-bold">
        Manuel García
      </router-link>

      <!-- Toggle button -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Links -->
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <router-link to="/" class="nav-link" exact-active-class="active">Inicio</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/proyectos" class="nav-link" exact-active-class="active">Proyectos</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/contacto" class="nav-link" exact-active-class="active">Contacto</router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* Fondo degradado creativo */
.bg-gradient-custom {
  background: linear-gradient(90deg, #0d1117, #1c1f26);
}

/* Enlace activo */
.nav-link.active {
  color: #0d6efd !important;
  font-weight: 600;
  border-bottom: 2px solid #0d6efd;
}

/* Transición en hover */
.nav-link {
  transition: color 0.2s ease-in-out;
}

.nav-link:hover {
  color: #0d6efd;
}
</style>
