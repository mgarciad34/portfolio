<template>
  <section id="contact" class="py-5" style="padding-top: 120px; background-color: white;">
    <div class="container">
      <div class="row min-vh-100 align-items-center justify-content-center">
        <div class="col-lg-8 col-xl-6">
          <div class="card border-0 shadow rounded-4 p-4 mb-5">
            <h2 class="text-center text-dark mb-4 fw-bold">Contáctame</h2>
            <p class="text-center text-muted mb-4">
              ¿Tienes un proyecto o una idea? Estoy listo para escucharte.
            </p>

            <form @submit.prevent="sendMessage">
              <div class="mb-3">
                <label for="name" class="form-label">Nombre</label>
                <input
                  v-model="form.name"
                  type="text"
                  id="name"
                  class="form-control rounded-3"
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div class="mb-3">
                <label for="email" class="form-label">Correo electrónico</label>
                <input
                  v-model="form.email"
                  type="email"
                  id="email"
                  class="form-control rounded-3"
                  placeholder="tucorreo@ejemplo.com"
                  required
                />
              </div>

              <div class="mb-4">
                <label for="message" class="form-label">Mensaje</label>
                <textarea
                  v-model="form.message"
                  id="message"
                  class="form-control rounded-3"
                  rows="5"
                  placeholder="Escribe tu mensaje aquí..."
                  required
                ></textarea>
              </div>

              <div class="d-grid">
                <button class="btn btn-dark rounded-pill btn-lg" type="submit">
                  Enviar mensaje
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
        <div class="modal-content rounded-4">
          <div class="modal-header bg-dark text-white">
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
          <div class="modal-body">
            ¡Gracias por tu mensaje, {{ form.name }}! Te responderé pronto.
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-dark rounded-pill" @click="closeAndRedirect">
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
