import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

export function initSmoothScroll() {
  if (reducedMotionQuery.matches) {
    return null
  }

  const lenis = new Lenis({
    autoRaf: true,
    anchors: {
      offset: -72,
      duration: 1.05,
      easing: (t) => 1 - Math.pow(1 - t, 3)
    },
    lerp: 0.085,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.08,
    stopInertiaOnNavigate: true
  })

  window.__smoothScroll = lenis

  const resize = () => lenis.resize()
  window.addEventListener('load', resize, { once: true })

  const stopForReducedMotion = (event) => {
    if (!event.matches) return

    window.removeEventListener('load', resize)
    reducedMotionQuery.removeEventListener('change', stopForReducedMotion)
    lenis.destroy()

    if (window.__smoothScroll === lenis) {
      window.__smoothScroll = null
    }
  }

  reducedMotionQuery.addEventListener('change', stopForReducedMotion)

  return lenis
}
