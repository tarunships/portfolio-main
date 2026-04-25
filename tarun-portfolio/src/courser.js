(function (global) {
  'use strict'

  var DEFAULT_INTERACTIVE_SELECTOR =
    "a, button, [role='button'], input, textarea, select, summary, [data-courser='interactive']"

  function isCoarsePointer() {
    if (typeof global.matchMedia !== 'function') {
      return false
    }

    return global.matchMedia('(pointer: coarse)').matches
  }

  function createCourserNode(name) {
    var node = document.createElement('div')
    node.className = 'courser'
    node.setAttribute('aria-hidden', 'true')
    node.innerHTML =
      '<svg class="courser-arrow" viewBox="0 0 28 36" role="presentation">' +
      '<path d="M2 1.5v28.2l7.8-7.3 4.8 12.1 4.4-1.9-4.9-12h10.5L2 1.5z" fill="#ffffff" stroke="#121212" stroke-width="2.2" stroke-linejoin="round"></path>' +
      '</svg>' +
      '<div class="courser-tag">' +
      '<span class="courser-dot"></span>' +
      '<span class="courser-text"></span>' +
      '</div>'

    var textEl = node.querySelector('.courser-text')
    if (textEl) {
      textEl.textContent = name
    }

    return node
  }

  function isElement(value) {
    return typeof Element !== 'undefined' && value instanceof Element
  }

  function initCourser(options) {
    var settings = options || {}
    var mount = isElement(settings.mount) ? settings.mount : document.body
    var interactiveSelector = settings.interactiveSelector || DEFAULT_INTERACTIVE_SELECTOR
    var hideNativeCursor = settings.hideNativeCursor !== false
    var wobbleDuration = Number.isFinite(settings.wobbleDuration)
      ? Math.max(0, settings.wobbleDuration)
      : 320
    var name = typeof settings.name === 'string' && settings.name.trim() ? settings.name : 'Guest'
    var defaultName = name

    if (!mount || isCoarsePointer()) {
      return {
        destroy: function () {},
        setName: function () {}
      }
    }

    if (global.__courserInstance && typeof global.__courserInstance.destroy === 'function') {
      global.__courserInstance.destroy()
    }

    var courser = createCourserNode(name)
    mount.appendChild(courser)

    if (hideNativeCursor) {
      document.documentElement.classList.add('courser-enabled')
    }

    var activeTarget = null
    var wobbleTimer = null
    var destroyed = false

    function setPosition(x, y) {
      courser.style.left = x + 'px'
      courser.style.top = y + 'px'
    }

    function showCourser() {
      courser.style.opacity = '1'
    }

    function hideCourser() {
      courser.style.opacity = '0'
    }

    function setTagName(nextName) {
      var textEl = courser.querySelector('.courser-text')
      if (!textEl) {
        return
      }

      textEl.textContent = String(nextName || '')
    }

    function clearHoverState() {
      activeTarget = null
      courser.classList.remove('is-link-hover')
      courser.classList.remove('is-wobbling')
      setTagName(defaultName)

      if (wobbleTimer) {
        global.clearTimeout(wobbleTimer)
        wobbleTimer = null
      }
    }

    function triggerWobble() {
      courser.classList.remove('is-wobbling')
      void courser.offsetWidth
      courser.classList.add('is-wobbling')

      if (wobbleTimer) {
        global.clearTimeout(wobbleTimer)
      }

      wobbleTimer = global.setTimeout(function () {
        courser.classList.remove('is-wobbling')
        wobbleTimer = null
      }, wobbleDuration)
    }

    function updateHoverState(target) {
      var nextTarget = isElement(target) ? target.closest(interactiveSelector) : null
      if (nextTarget === activeTarget) {
        return
      }

      activeTarget = nextTarget

      if (nextTarget) {
        courser.classList.add('is-link-hover')
        setTagName(nextTarget.getAttribute('data-courser-name') || defaultName)
        triggerWobble()
      } else {
        courser.classList.remove('is-link-hover')
        courser.classList.remove('is-wobbling')
        setTagName(defaultName)
      }
    }

    function onPointerMove(event) {
      setPosition(event.clientX, event.clientY)
      showCourser()
      updateHoverState(event.target)
    }

    function onPointerLeave() {
      hideCourser()
      clearHoverState()
    }

    function onWindowBlur() {
      hideCourser()
      clearHoverState()
    }

    function onVisibilityChange() {
      if (document.hidden) {
        hideCourser()
        clearHoverState()
      }
    }

    function onRootEnter() {
      showCourser()
    }

    function onRootLeave() {
      hideCourser()
      clearHoverState()
    }

    global.addEventListener('pointermove', onPointerMove, { passive: true })
    global.addEventListener('pointerleave', onPointerLeave)
    global.addEventListener('blur', onWindowBlur)
    document.addEventListener('visibilitychange', onVisibilityChange)
    document.documentElement.addEventListener('mouseenter', onRootEnter)
    document.documentElement.addEventListener('mouseleave', onRootLeave)

    var api = {
      setName: function (nextName) {
        defaultName = String(nextName || '')
        if (!activeTarget) {
          setTagName(defaultName)
        }
      },
      destroy: function () {
        if (destroyed) {
          return
        }

        destroyed = true
        global.removeEventListener('pointermove', onPointerMove)
        global.removeEventListener('pointerleave', onPointerLeave)
        global.removeEventListener('blur', onWindowBlur)
        document.removeEventListener('visibilitychange', onVisibilityChange)
        document.documentElement.removeEventListener('mouseenter', onRootEnter)
        document.documentElement.removeEventListener('mouseleave', onRootLeave)

        clearHoverState()
        if (courser.parentNode) {
          courser.parentNode.removeChild(courser)
        }

        if (hideNativeCursor) {
          document.documentElement.classList.remove('courser-enabled')
        }

        if (global.__courserInstance === api) {
          global.__courserInstance = null
        }
      }
    }

    global.__courserInstance = api
    return api
  }

  global.initCourser = initCourser
  global.initCursor = initCourser
})(window)




export {}
