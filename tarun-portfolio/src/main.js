import './style.css'
import './animation.css'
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

function initWorkRevealAnimation() {
  const workSection = document.getElementById('work')
  const workHeader = document.querySelector('.work-header')
  const workCards = Array.from(document.querySelectorAll('.project-card'))

  if (!workSection || !workHeader || workCards.length === 0) {
    return
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  const firstCard = workCards[0]
  const secondCard = workCards[1]

  gsap.set(workHeader, { y: 16, opacity: 0 })
  gsap.set(workCards, { y: 48, opacity: 0 })

  let isHeaderRevealed = false
  let isFirstCardRevealed = false
  let isSecondCardRevealed = false
  let secondCardInView = false

  const revealHeader = () => {
    if (isHeaderRevealed) return
    isHeaderRevealed = true

    gsap.to(workHeader, {
      y: 0,
      opacity: 1,
      duration: 0.42,
      ease: 'power3.out'
    })
  }

  const revealSecondCard = () => {
    if (!secondCard || isSecondCardRevealed || !isFirstCardRevealed) return
    isSecondCardRevealed = true

    gsap.to(secondCard, {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'power2.out'
    })
  }

  const revealFirstCard = () => {
    if (!firstCard || isFirstCardRevealed) return
    isFirstCardRevealed = true

    gsap.to(firstCard, {
      y: 0,
      opacity: 1,
      duration: 0.86,
      ease: 'power2.out',
      onComplete: () => {
        if (!secondCardInView) return
        window.setTimeout(revealSecondCard, 180)
      }
    })
  }

  const headerObserver = new IntersectionObserver((entries) => {
    if (!entries[0]?.isIntersecting) return
    revealHeader()
    headerObserver.disconnect()
  }, { threshold: 0.01, rootMargin: '0px 0px -24% 0px' })

  headerObserver.observe(workSection)

  const firstCardObserver = new IntersectionObserver((entries) => {
    if (!entries[0]?.isIntersecting) return
    revealHeader()
    revealFirstCard()
    firstCardObserver.disconnect()
  }, { threshold: 0.16, rootMargin: '0px 0px -12% 0px' })

  if (firstCard) {
    firstCardObserver.observe(firstCard)
  }

  const secondCardObserver = new IntersectionObserver((entries, observer) => {
    const entry = entries[0]
    if (!entry) return

    secondCardInView = entry.isIntersecting

    if (!entry.isIntersecting || !isFirstCardRevealed) return

    window.setTimeout(revealSecondCard, 180)
    observer.disconnect()
  }, { threshold: 0.16, rootMargin: '0px 0px -12% 0px' })

  if (secondCard) {
    secondCardObserver.observe(secondCard)
  }
}

gsap.set('#heroName1 .hero-name-line', { yPercent: 100 })
gsap.set('#heroName2 .hero-name-line', { yPercent: 108 })
gsap.set('#heroRole', { y: 30, opacity: 0 })
gsap.set('#heroBio', { opacity: 0 })
gsap.set('#heroBadges > *', { x: 30, opacity: 0 })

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
  .add(() => {
    startCourser()
    initWorkRevealAnimation()

    gsap.timeline()
      .to(['#heroName1 .hero-name-line', '#heroName2 .hero-name-line'], {
        yPercent: 0,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.1
      })
      .to('#heroRole', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.5')
      .to('#heroBio', {
        opacity: 1,
        duration: 1.2,
        ease: 'power2.out'
      }, '-=0.3')
      .to('#heroBadges > *', {
        x: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.1
      }, '-=0.8')
  })


const themeToggle = document.getElementById('themeToggle')
const themeIcon = document.getElementById('themeIcon')
const themeText = document.getElementById('themeText')
const navbar = document.getElementById('navbar')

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
  setNavbarCompactState(navbarCompact)
})

let navbarCompact = window.scrollY > 92
let navbarTicking = false
const NAV_ENTER = 108
const NAV_EXIT = 52

function setNavbarCompactState(isCompact) {
  if (!navbar) return
  const isMobile = window.innerWidth <= 900
  const isLightTheme = document.body.getAttribute('data-theme') === 'light'

  if (isCompact) {
    navbar.style.top = isMobile ? '10px' : '16px'
    navbar.style.left = '0'
    navbar.style.right = '0'
    navbar.style.marginInline = 'auto'
    navbar.style.transform = 'none'
    navbar.style.width = isMobile ? 'calc(100% - 18px)' : 'min(760px, calc(100% - 56px))'
    navbar.style.padding = isMobile ? '10px 14px' : '12px 28px'
    navbar.style.borderRadius = '100px'
    navbar.style.background = isLightTheme ? 'rgba(248, 246, 240, 0.78)' : 'rgba(12, 12, 11, 0.80)'
    navbar.style.backdropFilter = isLightTheme ? 'blur(14px) saturate(130%)' : 'blur(20px)'
    navbar.style.webkitBackdropFilter = isLightTheme ? 'blur(14px) saturate(130%)' : 'blur(20px)'
    navbar.style.border = isLightTheme ? '1px solid rgba(12, 12, 11, 0.08)' : '1px solid var(--border)'
    navbar.style.boxShadow = isLightTheme ? '0 6px 18px rgba(12, 12, 11, 0.08)' : '0 4px 24px rgba(0, 0, 0, 0.25)'
  } else {
    navbar.style.top = '0'
    navbar.style.left = '0'
    navbar.style.right = '0'
    navbar.style.marginInline = '0'
    navbar.style.transform = 'none'
    navbar.style.width = '100%'
    navbar.style.padding = isMobile ? '18px 24px' : '20px 40px'
    navbar.style.borderRadius = '0'
    navbar.style.background = 'transparent'
    navbar.style.backdropFilter = 'none'
    navbar.style.webkitBackdropFilter = 'none'
    navbar.style.border = '0'
    navbar.style.boxShadow = 'none'
  }
}

function updateNavbarFromScroll() {
  const y = window.scrollY
  const shouldCompact = navbarCompact ? y > NAV_EXIT : y > NAV_ENTER

  if (shouldCompact === navbarCompact) return

  navbarCompact = shouldCompact
  setNavbarCompactState(navbarCompact)
}

setNavbarCompactState(navbarCompact)

window.addEventListener('scroll', () => {
  if (navbarTicking) return

  navbarTicking = true

  window.requestAnimationFrame(() => {
    updateNavbarFromScroll()
    navbarTicking = false
  })
}, { passive: true })
window.addEventListener('resize', () => setNavbarCompactState(navbarCompact), { passive: true })
