<template>
  <section
    id="contact"
    class="py-5"
    style="padding-top: 120px; background: white;"
    aria-labelledby="contact-title"
  >
    <div class="container">
      <div
        class="row min-vh-75 align-items-center justify-content-center"
      >
        <div class="col-lg-8 col-xl-6">
          <div
            class="card border-0 shadow-lg rounded-4 p-5 bg-white contact-card"
          >
            <h2
              id="contact-title"
              class="text-center text-primary mb-4 fw-bold"
            >
              Contáctame
            </h2>
            <p class="text-center text-muted mb-5 fs-5">
              ¿Tienes un proyecto o una idea? Estoy listo para escucharte.
            </p>

            <form @submit.prevent="sendMessage" novalidate>
              <div class="mb-4">
                <label for="name" class="form-label fw-semibold"
                  >Nombre</label
                >
                <input
                  v-model="form.name"
                  type="text"
                  id="name"
                  class="form-control rounded-pill shadow-sm"
                  placeholder="Tu nombre"
                  required
                  autocomplete="name"
                />
              </div>

              <div class="mb-4">
                <label for="email" class="form-label fw-semibold"
                  >Correo electrónico</label
                >
                <input
                  v-model="form.email"
                  type="email"
                  id="email"
                  class="form-control rounded-pill shadow-sm"
                  placeholder="tucorreo@ejemplo.com"
                  required
                  autocomplete="email"
                />
              </div>

              <div class="mb-5">
                <label for="message" class="form-label fw-semibold"
                  >Mensaje</label
                >
                <textarea
                  v-model="form.message"
                  id="message"
                  class="form-control rounded-3 shadow-sm"
                  rows="6"
                  placeholder="Escribe tu mensaje aquí..."
                  required
                ></textarea>
              </div>

              <div class="d-grid">
                <button
                  class="btn btn-primary rounded-pill btn-lg fw-semibold shadow"
                  type="submit"
                >
                  Enviar mensaje
                  <i class="bi bi-send ms-2"></i>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- MODAL -->
    <div
      class="modal fade"
      id="successModal"
      tabindex="-1"
      aria-labelledby="successModalLabel"
      aria-hidden="true"
      ref="modalElement"
    >
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content rounded-4 shadow-lg">
          <div class="modal-header bg-primary text-white rounded-top">
            <h5 class="modal-title" id="successModalLabel">
              <i class="bi bi-check-circle-fill me-2"></i> Mensaje enviado
            </h5>
            <button
              type="button"
              class="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label="Cerrar"
            ></button>
          </div>
          <div class="modal-body fs-5">
            ¡Gracias por tu mensaje, {{ form.name }}! Te responderé pronto.
          </div>
          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-primary rounded-pill"
              @click="closeAndRedirect"
            >
              Aceptar
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import * as bootstrap from 'bootstrap'

const form = reactive({
  name: '',
  email: '',
  message: '',
})

const modalElement = ref(null)
let modalInstance = null

onMounted(() => {
  modalInstance = new bootstrap.Modal(modalElement.value)
})

function showModal() {
  modalInstance?.show()
}

function closeAndRedirect() {
  modalInstance?.hide()
  window.location.href = '/'
}

function sendMessage() {
  const formData = new FormData()
  formData.append('name', form.name)
  formData.append('email', form.email)
  formData.append('message', form.message)

  fetch('https://formspree.io/f/mwpbazky', {
    method: 'POST',
    body: formData,
    headers: {
      Accept: 'application/json',
    },
  })
    .then(async (response) => {
      if (response.ok) {
        form.name = ''
        form.email = ''
        form.message = ''
        showModal()
      } else {
        const data = await response.json()
        console.error('Formspree error:', data)
        alert(data?.error || 'Hubo un error al enviar el mensaje.')
      }
    })
    .catch((err) => {
      console.error('Error de red:', err)
      alert('No se pudo conectar con el servidor.')
    })
}
</script>

<style scoped>
.contact-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.contact-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 1rem 2rem rgba(0, 123, 255, 0.25);
}

.btn-primary {
  background: linear-gradient(45deg, #0d6efd, #6610f2);
  border: none;
  box-shadow: 0 0.5rem 1rem rgba(13, 110, 253, 0.4);
  transition: background 0.3s ease, box-shadow 0.3s ease;
}

.btn-primary:hover,
.btn-primary:focus {
  background: linear-gradient(45deg, #6610f2, #0d6efd);
  box-shadow: 0 0.7rem 1.5rem rgba(102, 16, 242, 0.6);
}

textarea.form-control {
  resize: vertical;
}

.modal-content {
  border: none;
}
</style>
