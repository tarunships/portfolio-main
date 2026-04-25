export function initThemeAndNavbar() {
  const themeToggle = document.getElementById('themeToggle')
  const themeIcon = document.getElementById('themeIcon')
  const themeText = document.getElementById('themeText')
  const navbar = document.getElementById('navbar')

  let theme = localStorage.getItem('theme') || 'dark'
  let navbarCompact = window.scrollY > 92
  let navbarTicking = false
  const NAV_ENTER = 108
  const NAV_EXIT = 52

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
      navbar.style.border = isMobile ? '0' : (isLightTheme ? '1px solid rgba(12, 12, 11, 0.08)' : '1px solid var(--border)')
      navbar.style.boxShadow = isMobile ? 'none' : (isLightTheme ? '0 6px 18px rgba(12, 12, 11, 0.08)' : '0 4px 24px rgba(0, 0, 0, 0.25)')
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

  applyTheme(theme)

  themeToggle?.addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light'
    applyTheme(theme)
    setNavbarCompactState(navbarCompact)
  })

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
}
