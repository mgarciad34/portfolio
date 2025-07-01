<template>
  <footer class="footer bg-dark text-white py-5 mt-5 border-top border-secondary">
    <div class="container">
      <div class="row align-items-center">
        <!-- Redes sociales -->
        <div class="col-md-6 text-center text-md-start mb-4 mb-md-0">
          <h5 class="fw-bold mb-3">Conecta conmigo</h5>
          <a
            href="https://github.com/mgarciad34"
            class="text-white me-3 fs-4 icon-hover"
            target="_blank"
            rel="noopener"
            aria-label="GitHub"
          >
            <i class="bi bi-github"></i>
          </a>
          <a
            href="https://es.linkedin.com/in/manuel-garc%C3%ADa-d%C3%ADaz-086bb6151?trk=public_profile_browsemap"
            class="text-white fs-4 icon-hover"
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
          >
            <i class="bi bi-linkedin"></i>
          </a>
        </div>

        <!-- Copyright -->
        <div class="col-md-6 text-center text-md-end">
          <p class="mb-0 small">
            © 2025 <strong>Manuel García</strong><br class="d-md-none" />
            Todos los derechos reservados.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: linear-gradient(135deg, #1e1e1e, #121212);
  border-top: 3px solid #444;
}

.icon-hover {
  transition: transform 0.2s ease-in-out, color 0.2s ease-in-out;
}

.icon-hover:hover {
  color: #0d6efd;
  transform: scale(1.2);
}
</style>
