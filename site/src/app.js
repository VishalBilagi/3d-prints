import { SWAY, Viewer, disposeModel, loadModel } from './viewer.js'

const $ = (id) => document.getElementById(id)
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props)
  node.append(...children)
  return node
}
const byName = (a, b) => a.title.localeCompare(b.title, undefined, { numeric: true })
const newest = (a, b) => Date.parse(b.added || 0) - Date.parse(a.added || 0) || byName(a, b)
const mm = (n) => String(Math.round(n * 10) / 10)
const sizeText = ({ x, y, z }) => `${mm(x)} × ${mm(y)} × ${mm(z)} mm`

let prints = []
const chosen = new Set()

/* ---- Models on show ----
   Phones allow only a few 3D canvases at once, so one hidden viewer draws every
   card in turn and copies the result into the card's own ordinary canvas. The
   large model at the top has a viewer to itself. */
const still = matchMedia('(prefers-reduced-motion: reduce)')
const CARD = { width: 720, height: 540 }
const KEEP = 12 // models held in memory for the cards

let painter
const models = new Map() // print id -> Promise of its model, least recently used first
let queue = Promise.resolve()

function cardModel(print) {
  let job = models.get(print.id)
  if (job) models.delete(print.id)
  else {
    job = queue.then(() => loadModel(print.files[0], print.colors))
    queue = job.catch(() => {})
  }
  models.set(print.id, job)
  for (const [id, old] of models) {
    if (models.size <= KEEP) break
    if ([...onScreen].some((card) => card.dataset.id === id)) continue
    models.delete(id)
    old.then(disposeModel, () => {})
  }
  return job
}

function paint(card, time) {
  if (!painter) {
    painter = new Viewer()
    painter.resize(CARD.width, CARD.height, 1)
  }
  if (painter.model !== card.model) painter.show(card.model)
  painter.turn(still.matches ? -0.3 : Math.sin(time / 2600 + card.phase) * SWAY)
  const context = card.querySelector('canvas').getContext('2d')
  context.clearRect(0, 0, CARD.width, CARD.height)
  context.drawImage(painter.canvas, 0, 0)
}

const onScreen = new Set()
const watcher = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (isIntersecting) {
      onScreen.add(target)
      if (!target.model) wake(target)
    } else {
      onScreen.delete(target)
      target.model = null // its last picture stays; the model may be dropped
    }
  }
}, { rootMargin: '200px' })

async function wake(card) {
  const wait = card.querySelector('.wait')
  try {
    const model = await cardModel(prints.find((p) => p.id === card.dataset.id))
    if (!onScreen.has(card)) return
    card.model = model
    card.querySelector('.size').textContent = sizeText(model.size)
    paint(card, performance.now())
    wait.textContent = ''
  } catch (error) {
    console.error(error)
    wait.textContent = 'This model could not be drawn.'
  }
}

const hero = { index: 0, angle: 0, dragged: false, visible: true, request: 0 }

async function feature(index) {
  const mine = ++hero.request
  const list = [...prints].sort(newest)
  const print = list[hero.index = (index + list.length) % list.length]
  $('hero-title').textContent = print.title
  $('hero-size').textContent = '\u00a0'
  $('hero-open').href = `#${print.id}`
  $('steps').hidden = list.length < 2
  $('hero-status').textContent = hero.viewer?.model ? '' : 'Loading model…'
  try {
    if (!hero.viewer) {
      hero.viewer = new Viewer()
      $('hero').prepend(hero.viewer.canvas)
      new ResizeObserver(sizeHero).observe($('hero'))
      new IntersectionObserver(([entry]) => { hero.visible = entry.isIntersecting }).observe($('hero'))
      turnByHand(hero.viewer.canvas)
    }
    const model = await loadModel(print.files[0], print.colors)
    if (mine !== hero.request) return disposeModel(model)
    const old = hero.viewer.model
    sizeHero()
    hero.viewer.show(model)
    if (old) disposeModel(old)
    Object.assign(hero, { dragged: false, start: performance.now(), angle: still.matches ? -0.3 : 0 })
    hero.viewer.turn(hero.angle)
    $('hero-size').textContent = sizeText(model.size)
    $('hero-status').textContent = ''
  } catch (error) {
    if (mine !== hero.request) return
    console.error(error)
    $('hero-status').textContent = 'This model could not be drawn.'
  }
}

function sizeHero() {
  hero.viewer.resize($('hero').clientWidth, $('hero').clientHeight)
  hero.viewer.turn(hero.angle)
}

// Sideways drags turn the model; up and down still scrolls the page.
function turnByHand(canvas) {
  let last = null
  canvas.addEventListener('pointerdown', (e) => {
    last = e.clientX
    canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove', (e) => {
    if (last === null) return
    hero.dragged = true
    hero.angle += (e.clientX - last) * 0.01
    last = e.clientX
    hero.viewer.turn(hero.angle)
  })
  for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, () => { last = null })
}

let lastFrame = 0
function animate(time) {
  requestAnimationFrame(animate)
  if (still.matches || $('detail').open || time - lastFrame < 30) return
  lastFrame = time
  if (hero.visible && hero.viewer?.model && !hero.dragged) {
    hero.angle = Math.sin((time - hero.start) / 2600) * SWAY
    hero.viewer.turn(hero.angle)
  }
  for (const card of onScreen) if (card.model) paint(card, time)
}

/* ---- List, search and tags ---- */
function matching() {
  const words = $('search').value.toLowerCase().split(/\s+/).filter(Boolean)
  const sorted = prints.filter((p) => {
    const text = [p.title, p.summary, p.notes.replace(/<[^>]+>/g, ' '), ...p.tags, ...p.colors.map((c) => c.name)].join(' ').toLowerCase()
    return [...chosen].every((tag) => p.tags.includes(tag)) && words.every((w) => text.includes(w))
  })
  return sorted.sort($('sort').value === 'name' ? byName : newest)
}

function card(print) {
  const node = el('a', { className: 'card', href: `#${print.id}` },
    el('div', { className: 'stage' }, el('canvas', CARD), el('span', { className: 'wait', textContent: 'Loading model…' })),
    el('h3', { textContent: print.title }),
    el('p', { className: 'size', textContent: '\u00a0' }),
    el('p', { textContent: print.tags.join(', ') }))
  node.dataset.id = print.id
  node.phase = prints.indexOf(print) * 1.3 + 0.8
  watcher.observe(node)
  return node
}
const grid = (list) => el('div', { className: 'grid' }, ...list.map(card))

function tagButton(tag, count) {
  const button = el('button', { type: 'button', className: 'tag' }, tag)
  if (count !== undefined) {
    button.append(el('span', { textContent: count }))
    button.setAttribute('aria-pressed', chosen.has(tag))
  }
  button.dataset.tag = tag
  return button
}

function draw() {
  watcher.disconnect()
  onScreen.clear()
  const list = matching()
  const tags = [...new Set(prints.flatMap((p) => p.tags))].sort()
  const focused = document.activeElement?.closest?.('#tags .tag')?.dataset.tag
  $('tags').replaceChildren(...tags.map((tag) => {
    // The number is how many prints would be left with this tag on.
    return tagButton(tag, list.filter((p) => p.tags.includes(tag)).length)
  }))
  if (focused) [...$('tags').children].find((b) => b.dataset.tag === focused)?.focus()

  const filtered = chosen.size > 0 || $('search').value.trim() !== ''
  const noun = prints.length === 1 ? 'print' : 'prints'
  $('count').textContent = filtered ? `Showing ${list.length} of ${prints.length} ${noun}` : `${prints.length} ${noun}`
  if (filtered) $('count').append(el('button', { type: 'button', id: 'clear', textContent: 'Clear filters' }))

  if (!$('group').checked) return $('list').replaceChildren(grid(list))
  const groups = tags.map((tag) => [tag, list.filter((p) => p.tags.includes(tag))])
  groups.push(['No tags', list.filter((p) => !p.tags.length)])
  $('list').replaceChildren(...groups.filter(([, items]) => items.length)
    .map(([name, items]) => el('section', {}, el('h2', { textContent: name }), grid(items))))
}

const SAVED = 'prints-view'
function save() {
  try { localStorage.setItem(SAVED, JSON.stringify({ sort: $('sort').value, group: $('group').checked })) } catch {}
}
function restore() {
  try {
    const { sort, group } = JSON.parse(localStorage.getItem(SAVED)) ?? {}
    if (sort === 'name' || sort === 'newest') $('sort').value = sort
    $('group').checked = group === true
  } catch {}
}

/* ---- One print, opened ---- */
let viewer
let current
let request = 0
let openedFromList = false

async function showFile(print, file) {
  const mine = ++request
  for (const b of $('files').children) b.setAttribute('aria-pressed', b.textContent === file.name)
  $('download').href = file.url
  $('download').download = file.name
  $('size').textContent = '…'
  $('stage-status').textContent = 'Loading model…'
  try {
    if (!viewer) {
      viewer = new Viewer({ interactive: true })
      viewer.canvas.setAttribute('role', 'img')
      $('stage').prepend(viewer.canvas)
      new ResizeObserver(() => {
        viewer.resize($('stage').clientWidth, $('stage').clientHeight)
        viewer.render()
      }).observe($('stage'))
    }
    clearModel()
    viewer.canvas.setAttribute('aria-label', `3D view of ${print.title}. Drag to turn it.`)
    const model = await loadModel(file, print.colors)
    if (mine !== request) return disposeModel(model)
    current = model
    viewer.resize($('stage').clientWidth, $('stage').clientHeight)
    viewer.show(model)
    $('size').textContent = sizeText(model.size)
    $('stage-status').textContent = ''
  } catch (error) {
    if (mine !== request) return
    console.error(error)
    $('size').textContent = 'Unknown'
    $('stage-status').textContent = 'This model could not be drawn.'
  }
}

function clearModel() {
  if (!current) return
  viewer.show(null)
  disposeModel(current)
  current = null
}

function route() {
  const print = prints.find((p) => p.id === location.hash.slice(1))
  if (!print) {
    request++
    clearModel()
    if ($('detail').open) $('detail').close()
    document.title = '3D prints'
    return
  }
  document.title = `${print.title} · 3D prints`
  $('detail-title').textContent = print.title
  $('detail-summary').textContent = print.summary
  $('files').replaceChildren(...print.files.map((file) => {
    const button = el('button', { type: 'button', className: 'tag', textContent: file.name })
    button.onclick = () => showFile(print, file)
    return button
  }))
  $('files').hidden = print.files.length < 2
  $('filament-row').hidden = !print.colors.length
  $('filament').replaceChildren(...print.colors.map((c) => {
    const dot = el('i')
    dot.style.background = c.color
    return el('span', {}, dot, c.above ? `${c.name} above ${mm(c.above)} mm` : c.name)
  }))
  $('source').hidden = !print.source
  $('source').href = print.source
  $('detail-tags').replaceChildren(...print.tags.map((tag) => tagButton(tag)))
  $('notes').innerHTML = print.notes // built from the repo's own READMEs
  if (!$('detail').open) $('detail').showModal()
  $('detail').scrollTop = 0
  showFile(print, print.files[0])
}

function close() {
  if (openedFromList) history.back()
  else location.hash = ''
  openedFromList = false
}

$('list').addEventListener('click', (e) => { if (e.target.closest('.card')) openedFromList = true })
$('hero-open').addEventListener('click', () => { openedFromList = true })
$('prev').onclick = () => feature(hero.index - 1)
$('next').onclick = () => feature(hero.index + 1)
$('close').onclick = close
$('reset').onclick = () => viewer?.frame()
$('detail').addEventListener('cancel', (e) => { e.preventDefault(); close() })
$('detail-tags').addEventListener('click', (e) => {
  const tag = e.target.closest('.tag')?.dataset.tag
  if (!tag) return
  chosen.clear()
  chosen.add(tag)
  $('search').value = ''
  draw()
  close()
})
$('tags').addEventListener('click', (e) => {
  const tag = e.target.closest('.tag')?.dataset.tag
  if (!tag) return
  if (!chosen.delete(tag)) chosen.add(tag)
  draw()
})
$('count').addEventListener('click', (e) => {
  if (e.target.id !== 'clear') return
  chosen.clear()
  $('search').value = ''
  draw()
  $('search').focus()
})
$('search').addEventListener('input', draw)
for (const id of ['sort', 'group']) $(id).addEventListener('change', () => { save(); draw() })
addEventListener('hashchange', route)

try {
  const response = await fetch('prints.json', { cache: 'no-cache' })
  if (!response.ok) throw new Error(`prints.json: HTTP ${response.status}`)
  prints = await response.json()
  restore()
  draw()
  route()
  if (prints.length) feature(0)
  requestAnimationFrame(animate)
} catch (error) {
  console.error(error)
  $('count').textContent = 'The list of prints could not be loaded. Try reloading the page.'
}
