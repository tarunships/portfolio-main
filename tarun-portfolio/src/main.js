import './style.css'
import './courser.css'
import './courser'
import gsap from 'gsap'

function startCourser() {
  if (typeof window.initCourser !== 'function') {
    return
  }

  window.initCourser({
    name: 'Guest',
    interactiveSelector: "a, button, [role='button'], input, textarea, select, summary, [data-courser='interactive']"
  })
}

const tl = gsap.timeline()

tl
  .from('#loaderName', {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: 'power3.out'
  })
  .to('#loaderLine', {
    width: '200px',
    duration: 0.6,
    ease: 'power2.out'
  })
  .to({}, { duration: 0.8 })
  .to('#loaderName, #loaderLine', {
    y: -20,
    opacity: 0,
    duration: 0.6,
    ease: 'power2.in'
  })
  .to('#loader', {
    opacity: 0,
    duration: 0.5
  })
  .set('#loader', { display: 'none' })
  .set('body', { overflow: 'auto' })
  .to('#mainSite', {
    opacity: 1,
    duration: 0.5
  })
  .call(startCourser)



const themeToggle = document.getElementById('themeToggle')
const themeIcon = document.getElementById('themeIcon')
const themeText = document.getElementById('themeText')

let theme = localStorage.getItem('theme') || 'dark'

function applyTheme(nextTheme) {
  if (nextTheme === 'light') {
    document.body.setAttribute('data-theme', 'light')
    if (themeText) themeText.textContent = 'Dark'
    if (themeIcon) themeIcon.textContent = '◑'
  } else {
    document.body.removeAttribute('data-theme')
    if (themeText) themeText.textContent = 'Light'
    if (themeIcon) themeIcon.textContent = '◐'
  }
  localStorage.setItem('theme', nextTheme)
}

applyTheme(theme)

themeToggle?.addEventListener('click', () => {
  theme = theme === 'light' ? 'dark' : 'light'
  applyTheme(theme)
})
