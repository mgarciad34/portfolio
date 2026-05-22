<template>
  <nav class="navbar fixed-top" :class="{ scrolled: hasScrolled }">
    <div class="navbar-inner">

      <router-link to="/" class="navbar-brand">
        <span class="brand-first">Manuel</span>
        <span class="brand-last">García</span>
        <span class="brand-dot" aria-hidden="true"></span>
      </router-link>

      <ul class="nav-links">
        <li>
          <router-link to="/" class="nav-link" exact-active-class="active">
            <span class="link-text">Inicio</span>
            <span class="link-line" aria-hidden="true"></span>
          </router-link>
        </li>
        <li>
          <router-link to="/proyectos" class="nav-link" exact-active-class="active">
            <span class="link-text">Proyectos</span>
            <span class="link-line" aria-hidden="true"></span>
          </router-link>
        </li>
        <li>
          <router-link to="/contacto" class="nav-link cta-link" exact-active-class="active">
            <span class="link-text">Contacto</span>
          </router-link>
        </li>
      </ul>

      <button
        class="nav-toggle"
        :class="{ open: menuOpen }"
        @click="menuOpen = !menuOpen"
        :aria-expanded="menuOpen"
        aria-label="Abrir menú"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>

    <transition name="menu-slide">
      <div v-if="menuOpen" class="mobile-menu">
        <ul>
          <li><router-link to="/" exact-active-class="active" @click="menuOpen = false">Inicio</router-link></li>
          <li><router-link to="/proyectos" exact-active-class="active" @click="menuOpen = false">Proyectos</router-link></li>
          <li><router-link to="/contacto" exact-active-class="active" @click="menuOpen = false">Contacto</router-link></li>
        </ul>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useScrolled } from '@/composables/useScrolled.js'

const { hasScrolled } = useScrolled()
const menuOpen = ref(false)
</script>

<style scoped>
.navbar {
  --nav-bg-scrolled: rgba(10, 12, 18, 0.92);
  --text-nav-muted: rgba(232, 234, 240, 0.55);
  width: 100%;
  z-index: 1000;
  background: transparent;
  transition: background 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease;
  font-family: var(--font-body);
}

.navbar.scrolled {
  background: var(--nav-bg-scrolled);
  backdrop-filter: blur(14px) saturate(160%);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  box-shadow: 0 1px 0 rgba(255,255,255,0.06), 0 8px 32px rgba(0,0,0,0.35);
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 2rem;
  height: var(--nav-height);
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  text-decoration: none;
}

.brand-first {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 400;
  color: var(--text);
  letter-spacing: 0.01em;
  font-style: italic;
}

.brand-last {
  font-family: var(--font-body);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--text);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.brand-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent-glow);
  margin-left: 2px;
  align-self: flex-end;
  margin-bottom: 4px;
  flex-shrink: 0;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-link {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.4rem 0.85rem;
  text-decoration: none;
  color: var(--text-nav-muted);
  font-size: 0.875rem;
  font-weight: 450;
  letter-spacing: 0.03em;
  transition: color 0.2s ease;
}

.nav-link:hover,
.nav-link.active {
  color: var(--text);
}

.link-line {
  position: absolute;
  bottom: -2px;
  left: 50%;
  transform: translateX(-50%) scaleX(0);
  width: 60%;
  height: 1.5px;
  background: var(--accent);
  border-radius: 2px;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: center;
}

.nav-link:hover .link-line,
.nav-link.active .link-line {
  transform: translateX(-50%) scaleX(1);
}

.cta-link {
  margin-left: 0.5rem;
  padding: 0.4rem 1.1rem;
  border: 1px solid rgba(91, 138, 245, 0.4);
  border-radius: 6px;
  color: var(--accent) !important;
  font-weight: 500;
  transition: background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.cta-link:hover {
  background: rgba(91, 138, 245, 0.1);
  border-color: var(--accent);
  box-shadow: 0 0 16px var(--accent-glow);
  color: #fff !important;
}

.cta-link .link-line {
  display: none;
}

.nav-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 36px;
  height: 36px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.nav-toggle span {
  display: block;
  width: 22px;
  height: 1.5px;
  background: var(--text);
  border-radius: 2px;
  transition: transform 0.3s ease, opacity 0.3s ease;
  transform-origin: center;
}

.nav-toggle.open span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
.nav-toggle.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
.nav-toggle.open span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

.mobile-menu {
  background: rgba(10, 12, 18, 0.97);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-top: 1px solid rgba(255,255,255,0.06);
  padding: 1rem 2rem 1.5rem;
}

.mobile-menu ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.mobile-menu a {
  display: block;
  padding: 0.75rem 0;
  color: var(--text-nav-muted);
  text-decoration: none;
  font-size: 1rem;
  font-weight: 450;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  transition: color 0.2s ease, padding-left 0.2s ease;
}

.mobile-menu a:last-child { border-bottom: none; }

.mobile-menu a:hover,
.mobile-menu a.active {
  color: var(--text);
  padding-left: 0.5rem;
}

.menu-slide-enter-active,
.menu-slide-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.menu-slide-enter-from,
.menu-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 768px) {
  .nav-links { display: none; }
  .nav-toggle { display: flex; }
}
</style>
