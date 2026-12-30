(() => {
  const assets = new URL('.', document.currentScript.src)
  const demo = document.querySelector('.pt-example')
  const cards = [...demo.querySelectorAll('.pt-pair button')]
  const result = demo.querySelector('.pt-outcome p')
  const action = demo.querySelector('.pt-outcome button')
  // Two cards from one seat. A negative value denotes a PRETENDER.
  const pairs = [[2, -6], [-4, 5], [6, -3], [4, 1], [-5, -2], [3, -1]]
  let round = 0
  let hand = null
  let revealed = false

  function showFace(index) {
    const value = pairs[round][index]
    const name = value > 0 ? 'OPEN' : 'PRETENDER'
    const image = new Image()
    image.alt = name + 'の' + Math.abs(value)
    image.src = new URL(name.toLowerCase() + '-' + Math.abs(value) + '.webp', assets)
    cards[index].querySelector('.pt-card').replaceChildren(image)
  }

  function reset() {
    hand = null
    revealed = false
    cards.forEach((button, i) => {
      const value = Math.abs(pairs[round][i])
      const number = document.createElement('span')
      number.textContent = value
      button.querySelector('.pt-card').replaceChildren(number)
      button.querySelector('.destination').textContent = '手札にする'
      button.disabled = false
      button.removeAttribute('data-zone')
    })
    result.textContent = 'カードを選ぶと、手札の正体だけがわかります。'
    action.hidden = true
    cards[0].focus({preventScroll:true})
  }

  cards.forEach((button, i) => button.addEventListener('click', () => {
    if (hand !== null) return
    hand = i
    const values = pairs[round]
    showFace(hand)
    button.dataset.zone = 'hand'
    button.querySelector('.destination').textContent = '手札　−' + Math.abs(values[hand]) + '点'
    const other = cards[1 - hand]
    other.dataset.zone = 'score'
    other.querySelector('.destination').textContent = '得点　？'
    cards.forEach(card => { card.disabled = true })
    result.textContent = '得点にした「' + Math.abs(values[1 - hand]) + '」は本物？　正体を確かめましょう。'
    action.hidden = false
    action.textContent = '得点札を公開'
    action.focus({preventScroll:true})
  }))

  action.addEventListener('click', () => {
    if (hand === null) return
    if (revealed) {
      round = (round + 1) % pairs.length
      reset()
      return
    }
    const scoreIndex = 1 - hand
    showFace(scoreIndex)
    const points = Math.max(pairs[round][scoreIndex], 0)
    const cost = Math.abs(pairs[round][hand])
    cards[scoreIndex].querySelector('.destination').textContent = '得点　' + points + '点'
    result.textContent = (points ? '本物！' : '偽物！') + ' この2枚で ' + points + ' − ' + cost + ' ＝ ' + (points - cost) + '点'
    action.textContent = '別のペアで試す'
    revealed = true
  })
  demo.hidden = false

  const calculator = document.querySelector('#score-tool')
  if (!calculator) return
  const output = calculator.querySelector('output')
  const inputs = [1, 2, 3, 4, 5, 6].map(i => {
    const label = document.createElement('label')
    label.textContent = i === 6 ? '最後の手札' : 'R' + i
    const select = document.createElement('select')
    if (i !== 6) select.add(new Option('偽物', '0'))
    for (let n = 1; n <= 6; n++) select.add(new Option(String(n), String(n)))
    label.append(select)
    calculator.querySelector('.pt-fields').append(label)
    select.onchange = update
    return select
  })
  function update() {
    const scores = inputs.map(input => Number(input.value))
    const last = scores.pop()
    const invalid = scores.find(n => n && scores.filter(v => v === n).length > 8 - n)
    if (invalid) {
      output.textContent = 'OPENの「' + invalid + '」は' + (8 - invalid) + '枚までです。'
      return
    }
    const total = scores.reduce((sum, n) => sum + n, 0) - last
    output.textContent = scores.join(' ＋ ') + ' − ' + last + ' ＝ ' + total + '点'
  }
  function example() {
    const initial = [6, 4, 0, 2, 0, 3]
    inputs.forEach((input, i) => { input.value = initial[i] })
    update()
  }
  calculator.querySelector('button').onclick = example
  example()
  calculator.hidden = false
})()
