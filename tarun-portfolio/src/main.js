import './style.css'
import './animation.css'
import './courser'

import { startCourser } from './app/courserInit'
import { initThemeAndNavbar } from './app/themeNavbar'
import { initCopyEmail } from './app/copyEmail'
import { initSmoothScroll } from './app/smoothScroll'
import { initWorkRevealAnimation } from './app/animations/workReveal'
import { initPostWorkRevealAnimation } from './app/animations/postWorkReveal'
import { runLoaderAndHeroAnimations } from './app/animations/loaderHero'

initThemeAndNavbar()
initCopyEmail()

runLoaderAndHeroAnimations(() => {
  initSmoothScroll()
  startCourser()
  initWorkRevealAnimation()
  initPostWorkRevealAnimation()
})
