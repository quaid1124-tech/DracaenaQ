(() => {
  const poster = document.querySelector('.trailer')
  const player = document.createElement('iframe')
  player.className = 'trailer'
  player.title = 'メガミスチーフ 紹介動画（60秒）'
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
  player.referrerPolicy = 'strict-origin-when-cross-origin'
  player.allowFullscreen = true

  // Keep the YouTube link usable without scripts and load the player only on request.
  function play(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (poster.isConnected) {
      const id = new URL(poster.href).pathname.slice(1)
      player.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0'
      poster.replaceWith(player)
    }
    player.focus({ preventScroll: true })
    player.scrollIntoView({ block: 'center' })
  }
  poster.addEventListener('click', play)
  document.querySelectorAll('[data-play]').forEach(link => link.addEventListener('click', play))
})()
