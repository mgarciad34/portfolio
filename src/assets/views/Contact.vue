<template>
  <section class="py-5">
    <div class="container">
      <h2 class="mb-4">Contacto</h2>

      <div v-if="success" class="alert alert-success">¡Mensaje enviado con éxito!</div>
      <div v-if="error" class="alert alert-danger">Hubo un error. Intenta de nuevo.</div>

      <form @submit.prevent="sendMessage">
        <div class="mb-3">
          <label class="form-label">Nombre</label>
          <input v-model="form.name" class="form-control" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Correo electrónico</label>
          <input v-model="form.email" type="email" class="form-control" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Mensaje</label>
          <textarea v-model="form.message" class="form-control" rows="4" required></textarea>
        </div>
        <button class="btn btn-primary" type="submit" :disabled="loading">
          {{ loading ? 'Enviando...' : 'Enviar' }}
        </button>
      </form>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'
import emailjs from 'emailjs-com'

const form = reactive({
  name: '',
  email: '',
  message: '',
})

const success = ref(false)
const error = ref(false)
const loading = ref(false)

function sendMessage() {
  success.value = false
  error.value = false
  loading.value = true

  emailjs
    .send(
      'service_e9exu4a',
      'tu_template_id', // Reemplaza con tu Template ID
      {
        name: form.name,
        email: form.email,
        message: form.message,
      },
      'tu_public_key' // Reemplaza con tu Public Key
    )
    .then(() => {
      success.value = true
      form.name = ''
      form.email = ''
      form.message = ''
    })
    .catch(() => {
      error.value = true
    })
    .finally(() => {
      loading.value = false
    })
}
</script>
