<template>
  <section id="contact" class="py-5">
    <div class="container">
      <h2 class="mb-4">Contacto</h2>

      <!-- Formulario -->
      <form @submit.prevent="sendMessage">
        <div class="mb-3">
          <label class="form-label" for="name">Nombre</label>
          <input
            v-model="form.name"
            type="text"
            name="name"
            id="name"
            class="form-control"
            required
          />
        </div>

        <div class="mb-3">
          <label class="form-label" for="email">Correo electrónico</label>
          <input
            v-model="form.email"
            type="email"
            name="email"
            id="email"
            class="form-control"
            required
          />
        </div>

        <div class="mb-3">
          <label class="form-label" for="message">Mensaje</label>
          <textarea
            v-model="form.message"
            name="message"
            id="message"
            class="form-control"
            rows="4"
            required
          ></textarea>
        </div>

        <button class="btn btn-primary" type="submit">Enviar</button>
      </form>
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
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="successModalLabel">Mensaje enviado</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
          </div>
          <div class="modal-body">
            Gracias por tu mensaje, {{ form.name }}. Me pondre en contacto contigo en el menor tiempo posible
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-primary" @click="closeAndRedirect">Aceptar</button>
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
  if (modalInstance) {
    modalInstance.show()
  }
}

function closeAndRedirect() {
  if (modalInstance) {
    modalInstance.hide()
  }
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
