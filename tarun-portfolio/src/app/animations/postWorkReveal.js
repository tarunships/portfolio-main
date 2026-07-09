import gsap from 'gsap'

export function initPostWorkRevealAnimation() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  const revealGroups = [
    {
      trigger: document.querySelector('.more-work-row'),
      targets: Array.from(document.querySelectorAll('.more-work-row > *')),
      y: 26,
      duration: 0.9,
      stagger: 0.12
    },
    {
      trigger: document.getElementById('about'),
      targets: [
        document.querySelector('#about .about-header'),
        document.querySelector('#about .about-divider'),
        document.querySelector('#about .about-content')
      ].filter(Boolean),
      y: 34,
      duration: 1.0,
      stagger: 0.14
    },
    {
      trigger: document.getElementById('contact'),
      targets: [
        document.querySelector('#contact .contact-kicker'),
        document.querySelector('#contact .contact-cta'),
        document.querySelector('#contact .contact-meta')
      ].filter(Boolean),
      y: 34,
      duration: 1.0,
      stagger: 0.14
    },
    {
      trigger: document.querySelector('footer'),
      targets: Array.from(document.querySelectorAll('footer > *')),
      y: 22,
      duration: 0.86,
      stagger: 0.1
    }
  ]

  revealGroups.forEach((group) => {
    if (!group.trigger || group.targets.length === 0) return

    gsap.set(group.targets, { y: group.y, opacity: 0, force3D: true, willChange: 'transform, opacity' })

    const observer = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting) return

      gsap.to(group.targets, {
        y: 0,
        opacity: 1,
        duration: group.duration,
        ease: 'power2.out',
        force3D: true,
        stagger: group.stagger,
        onComplete: () => gsap.set(group.targets, { clearProps: 'willChange' })
      })

      observer.disconnect()
    }, { threshold: 0.1, rootMargin: '0px 0px -10% 0px' })

    observer.observe(group.trigger)
  })

  const contactSection = document.getElementById('contact')
  const mobileQuery = window.matchMedia('(max-width: 768px)')

  if (contactSection) {
    const syncContactState = () => {
      if (!mobileQuery.matches) {
        contactSection.classList.remove('contact-mobile-active')
      }
    }

    const contactObserver = new IntersectionObserver((entries) => {
      const entry = entries[0]
      if (!mobileQuery.matches) {
        contactSection.classList.remove('contact-mobile-active')
        return
      }

      if (entry?.isIntersecting) {
        contactSection.classList.add('contact-mobile-active')
      } else {
        contactSection.classList.remove('contact-mobile-active')
      }
    }, { threshold: 0.35, rootMargin: '-10% 0px -35% 0px' })

    contactObserver.observe(contactSection)
    window.addEventListener('resize', syncContactState, { passive: true })
  }
}
