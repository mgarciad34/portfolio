<template>
  <section id="contact" aria-labelledby="contact-title">
    <div class="contact-container">

      <div class="contact-grid">

        <!-- Columna izquierda — info -->
        <div class="contact-info">
          <span class="section-label">Contacto</span>
          <h2 id="contact-title">
            Hablemos de<br />
            <em>tu proyecto</em>
          </h2>
          <p class="info-desc">
            ¿Tienes una idea o proyecto en mente? Estoy disponible para nuevas oportunidades. Escríbeme y te respondo en menos de 24h.
          </p>

          <div class="info-items">
            <div class="info-item">
              <div class="info-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <span class="info-label">Email</span>
                <span class="info-value">Disponible por formulario</span>
              </div>
            </div>

            <div class="info-item">
              <div class="info-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                </svg>
              </div>
              <div>
                <span class="info-label">GitHub</span>
                <a href="https://github.com/mgarciad34" target="_blank" rel="noopener noreferrer" class="info-link">github.com/mgarciad34</a>
              </div>
            </div>

            <div class="info-item">
              <div class="info-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <div>
                <span class="info-label">LinkedIn</span>
                <a href="https://es.linkedin.com/in/manuel-garc%C3%ADa-d%C3%ADaz-086bb6151" target="_blank" rel="noopener noreferrer" class="info-link">Manuel García Díaz</a>
              </div>
            </div>
          </div>
        </div>

        <!-- Columna derecha — formulario -->
        <div class="contact-form-wrapper">
          <form @submit.prevent="sendMessage" novalidate class="contact-form">

            <div class="form-group">
              <label for="name">Nombre</label>
              <input
                v-model="form.name"
                type="text"
                id="name"
                placeholder="Tu nombre"
                required
                autocomplete="name"
                :class="{ error: errors.name }"
              />
              <span v-if="errors.name" class="field-error" role="alert">{{ errors.name }}</span>
            </div>

            <div class="form-group">
              <label for="email">Correo electrónico</label>
              <input
                v-model="form.email"
                type="email"
                id="email"
                placeholder="tucorreo@ejemplo.com"
                required
                autocomplete="email"
                :class="{ error: errors.email }"
              />
              <span v-if="errors.email" class="field-error" role="alert">{{ errors.email }}</span>
            </div>

            <div class="form-group">
              <label for="message">Mensaje</label>
              <textarea
                v-model="form.message"
                id="message"
                rows="5"
                placeholder="Cuéntame sobre tu proyecto o idea..."
                required
                :class="{ error: errors.message }"
              ></textarea>
              <span v-if="errors.message" class="field-error" role="alert">{{ errors.message }}</span>
            </div>

            <button type="submit" class="submit-btn" :disabled="sending">
              <span v-if="!sending">
                Enviar mensaje
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </span>
              <span v-else class="sending-state">
                <span class="spinner" aria-hidden="true"></span>
                Enviando...
              </span>
            </button>

          </form>
        </div>

      </div>
    </div>

    <!-- Toast de éxito -->
    <transition name="toast-slide">
      <div v-if="showToast" class="success-toast" role="status" aria-live="polite">
        <div class="toast-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <div>
          <p class="toast-title">¡Mensaje enviado!</p>
          <p class="toast-sub">Te responderé en menos de 24h, {{ sentName }}.</p>
        </div>
      </div>
    </transition>

  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'

const form = reactive({ name: '', email: '', message: '' })
const errors = reactive({ name: '', email: '', message: '' })
const sending = ref(false)
const showToast = ref(false)
const sentName = ref('')

function validate() {
  let valid = true
  errors.name = ''
  errors.email = ''
  errors.message = ''

  if (!form.name.trim()) {
    errors.name = 'El nombre es obligatorio.'
    valid = false
  }
  if (!form.email.trim()) {
    errors.email = 'El correo es obligatorio.'
    valid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Introduce un correo válido.'
    valid = false
  }
  if (!form.message.trim()) {
    errors.message = 'El mensaje no puede estar vacío.'
    valid = false
  }
  return valid
}

async function sendMessage() {
  if (!validate()) return
  sending.value = true

  try {
    const formData = new FormData()
    formData.append('name', form.name)
    formData.append('email', form.email)
    formData.append('message', form.message)

    const response = await fetch('https://formspree.io/f/mwpbazky', {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
    })

    if (response.ok) {
      sentName.value = form.name
      form.name = ''
      form.email = ''
      form.message = ''
      showToast.value = true
      setTimeout(() => { showToast.value = false }, 5000)
    } else {
      const data = await response.json()
      alert(data?.error || 'Hubo un error al enviar el mensaje.')
    }
  } catch {
    alert('No se pudo conectar con el servidor.')
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
/* ── Variables ── */
section {
  --bg: #0d1017;
  --bg-surface: #10131c;
  --bg-input: #0a0c12;
  --accent: #5b8af5;
  --accent-glow: rgba(91, 138, 245, 0.25);
  --text: #e8eaf0;
  --text-muted: rgba(232, 234, 240, 0.45);
  --text-body: rgba(232, 234, 240, 0.68);
  --border: rgba(255, 255, 255, 0.07);
  --border-focus: rgba(91, 138, 245, 0.5);
  --error: #f07070;
  --green: #5ec995;
  --font-display: 'DM Serif Display', Georgia, serif;
  --font-body: 'DM Sans', system-ui, sans-serif;
}

section {
  background: var(--bg);
  scroll-margin-top: 68px;
  padding: 7rem 0;
  position: relative;
  overflow: hidden;
}

section::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255,255,255,0.025) 1px, transparent 1px);
  background-size: 28px 28px;
  pointer-events: none;
}

section::after {
  content: '';
  position: absolute;
  bottom: -10%;
  right: -5%;
  width: 500px;
  height: 500px;
  background: radial-gradient(ellipse, rgba(91,138,245,0.06), transparent 65%);
  pointer-events: none;
}

/* ── Container ── */
.contact-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 1;
}

/* ── Grid ── */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 5rem;
  align-items: start;
}

/* ── Info ── */
.section-label {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 1rem;
}

.contact-info h2 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 400;
  color: var(--text);
  line-height: 1.15;
  margin: 0 0 1.25rem;
}

.contact-info h2 em {
  font-style: italic;
  color: var(--accent);
}

.info-desc {
  font-family: var(--font-body);
  font-size: 0.95rem;
  color: var(--text-body);
  line-height: 1.75;
  margin: 0 0 2.5rem;
}

.info-items {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.info-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  flex-shrink: 0;
}

.info-label {
  display: block;
  font-family: var(--font-body);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 2px;
}

.info-value {
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--text-body);
}

.info-link {
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--text-body);
  text-decoration: none;
  transition: color 0.2s ease;
}

.info-link:hover {
  color: var(--accent);
}

/* ── Formulario ── */
.contact-form-wrapper {
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 2rem;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--text-muted);
  text-transform: uppercase;
}

.form-group input,
.form-group textarea {
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0.75rem 1rem;
  font-family: var(--font-body);
  font-size: 0.9rem;
  color: var(--text);
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  width: 100%;
  box-sizing: border-box;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: var(--text-muted);
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: var(--border-focus);
  box-shadow: 0 0 0 3px rgba(91, 138, 245, 0.1);
}

.form-group input.error,
.form-group textarea.error {
  border-color: rgba(240, 112, 112, 0.5);
}

.form-group textarea {
  resize: vertical;
  min-height: 130px;
}

.field-error {
  font-family: var(--font-body);
  font-size: 0.75rem;
  color: var(--error);
}

/* ── Botón enviar ── */
.submit-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0.8rem 1.75rem;
  background: var(--accent);
  color: #fff;
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 500;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
  width: 100%;
}

.submit-btn:hover:not(:disabled) {
  background: #7aa3f7;
  box-shadow: 0 0 28px var(--accent-glow);
  transform: translateY(-1px);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.sending-state {
  display: flex;
  align-items: center;
  gap: 10px;
}

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* ── Toast ── */
.success-toast {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 9999;
  background: var(--bg-surface);
  border: 1px solid rgba(94, 201, 149, 0.3);
  border-radius: 12px;
  padding: 1rem 1.25rem;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  max-width: 320px;
}

.toast-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(94, 201, 149, 0.15);
  color: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.toast-title {
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text);
  margin: 0 0 2px;
}

.toast-sub {
  font-family: var(--font-body);
  font-size: 0.8rem;
  color: var(--text-muted);
  margin: 0;
}

.toast-slide-enter-active,
.toast-slide-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.toast-slide-enter-from,
.toast-slide-leave-to {
  opacity: 0;
  transform: translateY(12px);
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .contact-form-wrapper {
    padding: 1.5rem;
  }

  .success-toast {
    left: 1rem;
    right: 1rem;
    max-width: none;
    bottom: 1.5rem;
  }
}
</style>