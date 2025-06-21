<template>
  <section id="contact" class="py-5">
    <div class="container">
      <h2 class="mb-4">Contacto</h2>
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
        <button class="btn btn-primary" type="submit">Enviar</button>
      </form>
    </div>
  </section>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  name: '',
  email: '',
  message: '',
})

function sendMessage() {
  alert(`Gracias por tu mensaje, ${form.name}!`)
  form.name = ''
  form.email = ''
  form.message = ''
}
</script>
