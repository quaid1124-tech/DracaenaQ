(() => {
  const player = document.createElement('iframe')
  let currentPoster
  player.className = 'trailer'
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
  player.referrerPolicy = 'strict-origin-when-cross-origin'
  player.allowFullscreen = true

  // Keep the YouTube link usable without scripts and load the player only on request.
  function play(event, poster) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (poster !== currentPoster) {
      // Stop the other trailer when switching games and restore its play button.
      if (currentPoster) player.replaceWith(currentPoster)
      currentPoster = poster
      const id = new URL(poster.href).pathname.slice(1)
      player.title = poster.getAttribute('aria-label')
      player.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0'
      poster.replaceWith(player)
    }
    player.focus({ preventScroll: true })
    player.scrollIntoView({ block: 'center' })
  }
  document.querySelectorAll('a.trailer').forEach(poster => {
    const target = poster.closest('section').id
    poster.addEventListener('click', event => play(event, poster))
    document.querySelectorAll('[data-play][href="#' + target + '"]').forEach(link => {
      link.addEventListener('click', event => play(event, poster))
    })
  })
})()
