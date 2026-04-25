export function initCopyEmail() {
  const copyEmailButtons = Array.from(document.querySelectorAll('[data-copy-email]'))

  copyEmailButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const email = button.getAttribute('data-copy-email')
      if (!email) return

      try {
        await navigator.clipboard.writeText(email)
        const previousLabel = button.textContent
        button.textContent = 'Copied'
        window.setTimeout(() => {
          button.textContent = previousLabel
        }, 1200)
      } catch {
        const textarea = document.createElement('textarea')
        textarea.value = email
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'absolute'
        textarea.style.left = '-9999px'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
    })
  })
}
