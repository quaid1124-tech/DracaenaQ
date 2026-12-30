(() => {
  const demo = document.querySelector('.demonstration')
  const track = [...demo.querySelectorAll('.track button')]
  const results = demo.querySelectorAll('dd')
  const examples = [
    { number: 7, suits: ['鏡'] },
    { number: 3, suits: ['鈴'] },
    { number: 2, suits: ['刀', '狐面'] }
  ]
  let position = 0

  // A fixed example: one 5 on the table, with no special effects or taboo breaks.
  function move(index) {
    position = index
    track.forEach((button, i) => button.setAttribute('aria-pressed', i === index))
    const banned = track[index].dataset.suit
    const rule = banned ? banned + 'は禁止。大きい数字が強い。' : '暗転！ 禁止なし。小さい数字が強い。'
    demo.querySelector('#edict').textContent = (index + 1) + '番　' + rule
    examples.forEach(({ number, suits }, i) => {
      const blocked = suits.includes(banned)
      const stronger = banned ? number > 5 : number < 5
      const legal = !blocked && (suits.length > 1 || stronger)
      results[i].textContent = blocked ? '× ' + banned + 'は禁止' : legal ? '○ 出せる' : '× 数字が弱い'
      results[i].classList.toggle('legal', legal)
    })
  }
  track.forEach((button, i) => button.addEventListener('click', () => move(i)))
  demo.querySelector('#advance').addEventListener('click', () => move((position + 1) % track.length))
  move(0)
  demo.hidden = false

  const entries = [...document.querySelectorAll('.entry')]
  const dialog = document.querySelector('.catalogue dialog')
  const preview = dialog.querySelector('.fuda')
  const image = preview.querySelector('img')
  let selected
  function show(index) {
    selected = (index + entries.length) % entries.length
    const entry = entries[selected]
    const card = entry.querySelector('.fuda')
    const name = entry.querySelector('h3').textContent
    image.src = card.querySelector('img').src
    image.alt = name
    if (card.dataset.rank) preview.dataset.rank = card.dataset.rank
    else delete preview.dataset.rank
    dialog.querySelector('h3').textContent = name + '　' + entry.querySelector('b').textContent
    dialog.querySelector('p').textContent = entry.querySelector('p').textContent
    if (!dialog.open) dialog.showModal()
  }
  entries.forEach((entry, i) => entry.querySelector('a').addEventListener('click', event => {
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return
    event.preventDefault()
    show(i)
  }))
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.querySelectorAll('.switch button').forEach((button, i) => {
    button.onclick = () => show(selected + (i ? 1 : -1))
  })
  dialog.onkeydown = event => {
    if (event.key === 'ArrowLeft') show(selected - 1)
    if (event.key === 'ArrowRight') show(selected + 1)
  }
})()
