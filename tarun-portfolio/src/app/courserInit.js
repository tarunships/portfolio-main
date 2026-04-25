export function startCourser() {
  if (typeof window.initCourser !== 'function') {
    return
  }

  window.initCourser({
    name: 'Guest',
    interactiveSelector: "a, button, [role='button'], input, textarea, select, summary, [data-courser='interactive']"
  })
}
