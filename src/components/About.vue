<template>
  <section id="about" class="py-5 bg-white" aria-labelledby="about-title">
    <div class="container">
      <div class="row align-items-center">
        <h2 id="skills-title" class="mb-5 text-start fw-bold display-6 border-start border-4 ps-3 border-primary">
        Sobre mi
      </h2>
        <div class="col-md-6 text-center mb-4 mb-md-0">
          <img
            src="@/assets/logos/photos/1726070412592.jpg"
            alt="Foto de perfil"
            class="img-fluid rounded-circle shadow-lg"
            style="max-width: 280px;"
          />
        </div>

        <div class="col-md-6">
          <h2 id="about-title" class="mb-3 fw-bold">Hola, soy Manuel García</h2>
          <p class="lead">
            Me apasiona convertir ideas en productos funcionales. Domino tanto el frontend como el backend, y me encanta aprender nuevas tecnologías mientras colaboro en equipos creativos.
          </p>
          <p class="lead">
            En cada proyecto busco soluciones elegantes, escalables y bien estructuradas. Mi enfoque está en la calidad, la experiencia de usuario y la mejora continua.
          </p>

          <!-- Botón opcional -->
          <a href="#skills" class="btn btn-outline-primary mt-3">
            Ver habilidades <i class="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>


<script>
export default {
  name: 'AboutSection'
}
</script>

<style scoped>
#about {
  scroll-margin-top: 80px;
  background-color: #ffffff;
}
</style>
