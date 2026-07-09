import gsap from 'gsap'

export function initWorkRevealAnimation() {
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

  gsap.set(workHeader, { y: 16, opacity: 0, force3D: true, willChange: 'transform, opacity' })
  gsap.set(workCards, { y: 48, opacity: 0, force3D: true, willChange: 'transform, opacity' })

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
      ease: 'power3.out',
      force3D: true,
      onComplete: () => gsap.set(workHeader, { clearProps: 'willChange' })
    })
  }

  const revealSecondCard = () => {
    if (!secondCard || isSecondCardRevealed || !isFirstCardRevealed) return
    isSecondCardRevealed = true

    gsap.to(secondCard, {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'power2.out',
      force3D: true,
      onComplete: () => gsap.set(secondCard, { clearProps: 'willChange' })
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
      force3D: true,
      onComplete: () => {
        gsap.set(firstCard, { clearProps: 'willChange' })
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
