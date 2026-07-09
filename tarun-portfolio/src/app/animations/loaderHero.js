import gsap from 'gsap'

export function runLoaderAndHeroAnimations(onReady) {
  const isSmallScreen = window.matchMedia('(max-width: 900px)').matches
  const loaderLineTargetWidth = isSmallScreen ? '140px' : '200px'

  gsap.set('body', { overflow: 'hidden' })
  gsap.set('#heroName1 .hero-name-line', { yPercent: 100, force3D: true })
  gsap.set('#heroName2 .hero-name-line', { yPercent: 108, force3D: true })
  gsap.set('#heroRole', { y: 30, opacity: 0, force3D: true })
  gsap.set('#heroBio', { opacity: 0 })
  gsap.set('#heroBadges > *', { x: 30, opacity: 0, force3D: true })

  const tl = gsap.timeline()

  tl
    .from('#loaderName', {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'power3.out',
      force3D: true
    })
    .to('#loaderLine', {
      width: loaderLineTargetWidth,
      duration: 0.6,
      ease: 'power2.out'
    })
    .to({}, { duration: 0.8 })
    .to('#loaderName, #loaderLine', {
      y: -20,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.in',
      force3D: true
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
      if (typeof onReady === 'function') {
        onReady()
      }

      gsap.timeline()
        .to(['#heroName1 .hero-name-line', '#heroName2 .hero-name-line'], {
          yPercent: 0,
          duration: 1,
          ease: 'power4.out',
          force3D: true,
          stagger: 0.1
        })
        .to('#heroRole', {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          force3D: true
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
          force3D: true,
          stagger: 0.1
        }, '-=0.8')
    })
}
