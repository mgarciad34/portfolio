import { ref, onMounted, onUnmounted } from 'vue'

export function useScrolled(threshold = 20) {
  const hasScrolled = ref(false)

  function onScroll() {
    hasScrolled.value = window.scrollY > threshold
  }

  onMounted(() => window.addEventListener('scroll', onScroll))
  onUnmounted(() => window.removeEventListener('scroll', onScroll))

  return { hasScrolled }
}
