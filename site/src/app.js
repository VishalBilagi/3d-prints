import { POSE, TURN, Viewer, disposeModel, loadModel } from './viewer.js'

const $ = (id) => document.getElementById(id)
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props)
  node.append(...children)
  return node
}
const dot = (color) => {
  const node = el('i', { className: 'dot' })
  node.style.background = color
  return node
}
const byName = (a, b) => a.title.localeCompare(b.title, undefined, { numeric: true })
const byDate = (a, b) => Date.parse(b.added || 0) - Date.parse(a.added || 0) || byName(a, b)
const mm = (n) => String(Math.round(n * 10) / 10)
const sizeText = ({ x, y, z }) => `${mm(x)} × ${mm(y)} × ${mm(z)} mm`
const plural = (n) => `${n} ${n === 1 ? 'print' : 'prints'}`

let prints = []
let sort = 'newest'

/* ---- Pictures in the grid ----
   Phones allow only a few 3D canvases at once, so one hidden viewer draws every
   card in turn and copies the result into the card's own ordinary canvas. */
const still = matchMedia('(prefers-reduced-motion: reduce)')
const PICTURE = { width: 720, height: 540 }
const KEEP = 10 // models held in memory
const AT_ONCE = 3 // models loading at the same time

let painter
const models = new Map() // print id -> Promise of its model, least recently used first
const moving = new Set() // cards whose model is turning

function modelFor(print) {
  const job = models.get(print.id) ?? loadModel(print.files[0], print.colors)
  models.delete(print.id)
  models.set(print.id, job)
  for (const [id, old] of models) {
    if (models.size <= KEEP) break
    if ([...moving].some((card) => card.print.id === id)) continue
    models.delete(id)
    old.then((model) => {
      if (painter?.model === model) painter.show(null)
      disposeModel(model)
    }, () => {})
  }
  return job
}

function paint(card) {
  if (!painter) {
    painter = new Viewer()
    painter.resize(PICTURE.width, PICTURE.height, 1)
  }
  if (painter.model !== card.model) painter.show(card.model)
  painter.turn(card.angle)
  const context = card.canvas.getContext('2d')
  context.clearRect(0, 0, PICTURE.width, PICTURE.height)
  context.drawImage(painter.canvas, 0, 0)
}

let last = 0
function turnTo(card, angle, speed) {
  Object.assign(card, { target: angle, speed })
  if (!moving.size) {
    last = performance.now()
    requestAnimationFrame(step)
  }
  moving.add(card)
}
function step(now) {
  const passed = Math.min(now - last, 60) / 1000
  last = now
  for (const card of moving) {
    card.angle += (card.target - card.angle) * (1 - Math.exp(-passed * card.speed))
    if (Math.abs(card.target - card.angle) < 0.003) {
      card.angle = card.target
      moving.delete(card)
    }
    paint(card)
  }
  if (moving.size) requestAnimationFrame(step)
}

const waiting = new Set() // cards on screen without a picture yet
let loading = 0
const watcher = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) waiting[isIntersecting ? 'add' : 'delete'](cards.get(target.dataset.id))
  loadNext()
}, { rootMargin: '250px' })

function loadNext() {
  while (loading < AT_ONCE && waiting.size) {
    const [card] = waiting
    waiting.delete(card)
    watcher.unobserve(card.link)
    loading++
    firstPicture(card).finally(() => {
      loading--
      loadNext()
    })
  }
}

async function firstPicture(card) {
  try {
    card.model = await modelFor(card.print)
    card.angle = still.matches ? POSE : TURN
    paint(card)
    card.size.textContent = sizeText(card.model.size)
    card.wait.remove()
    // One slow turn as it appears shows that it is a 3D model.
    if (!still.matches) turnTo(card, POSE, 2.2)
  } catch (error) {
    console.error(error)
    card.wait.textContent = 'This model could not be drawn.'
  }
}

/** Moving the mouse across a card turns its model. */
function turnUnderMouse(card) {
  let over = false
  card.link.addEventListener('pointermove', async (e) => {
    if (e.pointerType !== 'mouse' || card.wait.isConnected) return
    over = true
    const box = card.stage.getBoundingClientRect()
    const across = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width))
    if (!moving.has(card)) card.model = await modelFor(card.print)
    if (over) turnTo(card, (across * 2 - 1) * TURN, 9)
  })
  card.link.addEventListener('pointerleave', () => {
    if (over) turnTo(card, POSE, 4)
    over = false
  })
}

const cards = new Map() // print id -> its card, made once and then kept
function cardFor(print) {
  if (cards.has(print.id)) return cards.get(print.id).link
  const canvas = el('canvas', PICTURE)
  const wait = el('span', { className: 'wait', textContent: 'Loading…' })
  const stage = el('div', { className: 'stage' }, canvas, wait)
  const size = el('span', { textContent: '\u00a0' })
  const link = el('a', { className: 'card', href: `#${print.id}` },
    stage,
    el('h3', { textContent: print.title }),
    el('p', { className: 'meta' }, size, ...print.colors.map((c) => dot(c.color))))
  link.dataset.id = print.id
  const card = { print, link, canvas, wait, stage, size, angle: POSE }
  cards.set(print.id, card)
  turnUnderMouse(card)
  watcher.observe(link)
  return link
}

/* ---- Search and filters ---- */
const GROUPS = {
  tags: (print) => print.tags,
  filaments: (print) => print.colors.map((c) => c.name),
}
const chosen = { tags: new Set(), filaments: new Set() }
const options = [] // every tag and filament: { group, value, input, count, chip }
let shown = []

function matching() {
  const words = $('search').value.toLowerCase().split(/\s+/).filter(Boolean)
  return prints.filter((print) => {
    for (const [group, read] of Object.entries(GROUPS)) {
      const values = read(print)
      for (const value of chosen[group]) if (!values.includes(value)) return false
    }
    return words.every((word) => print.text.includes(word))
  }).sort(sort === 'name' ? byName : byDate)
}

function addOption(group, value, mark) {
  const input = el('input', { type: 'checkbox', id: `${group}-${options.length}` })
  const count = el('b')
  input.onchange = () => toggle(group, value)
  $(group).append(el('label', { className: 'row' }, input, ...(mark ? [mark] : []), el('span', { textContent: value }), count))
  const option = { group, value, input, count }
  if (group === 'tags') {
    option.chip = el('button', { type: 'button', className: 'chip', textContent: value })
    option.chip.onclick = () => toggle(group, value)
  }
  options.push(option)
}

function buildFilters() {
  const uses = new Map()
  for (const tag of prints.flatMap((p) => p.tags)) uses.set(tag, (uses.get(tag) ?? 0) + 1)
  for (const tag of [...uses.keys()].sort()) addOption('tags', tag)
  const colors = new Map(prints.flatMap((p) => p.colors.map((c) => [c.name, c.color])))
  for (const [name, color] of [...colors].sort()) addOption('filaments', name, dot(color))
  $('tag-group').hidden = !uses.size
  $('filament-group').hidden = !colors.size
  // The row on phones is short, so the most used tags come first there.
  const chips = options.filter((o) => o.chip).sort((a, b) => uses.get(b.value) - uses.get(a.value))
  $('chips').append(...chips.map((o) => o.chip))
}

function toggle(group, value) {
  if (!chosen[group].delete(value)) chosen[group].add(value)
  draw()
}

function clear() {
  for (const set of Object.values(chosen)) set.clear()
  $('search').value = ''
  draw()
}

function draw() {
  shown = matching()
  for (const { group, value, input, count, chip } of options) {
    // The number is how many prints would be left with this one on.
    const left = shown.filter((p) => GROUPS[group](p).includes(value)).length
    const on = chosen[group].has(value)
    count.textContent = left
    input.checked = on
    input.disabled = !left && !on
    if (chip) {
      chip.setAttribute('aria-pressed', on)
      chip.disabled = input.disabled
    }
  }
  const filtered = shown.length < prints.length || Object.values(chosen).some((set) => set.size) || $('search').value.trim() !== ''
  $('count').textContent = filtered ? `${shown.length} of ${plural(prints.length)}` : plural(prints.length)
  $('clear').hidden = !filtered
  $('all').setAttribute('aria-pressed', !filtered)
  $('all-count').textContent = prints.length
  $('apply').textContent = `Show ${plural(shown.length)}`
  $('empty').hidden = shown.length > 0
  for (const button of $('sort').children) button.setAttribute('aria-pressed', button.dataset.sort === sort)
  $('grid').replaceChildren(...shown.map(cardFor))
}

/* ---- The filter drawer on phones ---- */
const narrow = matchMedia('(max-width: 899px)')
function drawer(open) {
  document.documentElement.classList.toggle('drawer', open)
  $('open-filters').setAttribute('aria-expanded', open)
  if (open) $('close-filters').focus()
  else if ($('filters').contains(document.activeElement)) $('open-filters').focus()
}
$('open-filters').onclick = () => drawer(true)
for (const id of ['close-filters', 'apply', 'shade']) $(id).onclick = () => drawer(false)
narrow.addEventListener('change', () => drawer(false))

/* ---- One print, opened ---- */
let viewer
let current // the model in the viewer
let opened // the print in the dialog
let request = 0
let fromList = false

async function showFile(print, file) {
  const mine = ++request
  for (const b of $('files').children) b.setAttribute('aria-pressed', b.textContent === file.name)
  $('download').href = file.url
  $('download').download = file.name
  $('download').textContent = `Download ${file.name.split('.').pop().toUpperCase()}`
  $('size').textContent = '…'
  $('stage-status').textContent = 'Loading…'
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
    emptyViewer()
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

function emptyViewer() {
  if (!current) return
  viewer.show(null)
  disposeModel(current)
  current = null
}

function route() {
  opened = prints.find((p) => p.id === location.hash.slice(1))
  if (!opened) {
    request++
    emptyViewer()
    if ($('detail').open) $('detail').close()
    document.title = '3D prints'
    return
  }
  const print = opened
  document.title = `${print.title} · 3D prints`
  $('title').textContent = print.title
  $('summary').textContent = print.summary
  $('files').replaceChildren(...print.files.map((file) => {
    const button = el('button', { type: 'button', textContent: file.name })
    button.onclick = () => showFile(print, file)
    return button
  }))
  $('files').hidden = print.files.length < 2
  $('filament-row').hidden = !print.colors.length
  $('filament').replaceChildren(...print.colors.map((c) =>
    el('span', {}, dot(c.color), c.above ? `${c.name} above ${mm(c.above)} mm` : c.name)))
  $('tag-row').hidden = !print.tags.length
  $('detail-tags').replaceChildren(...print.tags.map((tag) => {
    const chip = el('button', { type: 'button', className: 'chip', textContent: tag })
    chip.onclick = () => {
      clear()
      toggle('tags', tag)
      close()
    }
    return chip
  }))
  $('source').hidden = !print.source
  $('source').href = print.source
  $('notes').innerHTML = print.notes // built from the repo's own READMEs
  $('prev').hidden = $('next').hidden = neighbours().length < 2
  if (!$('detail').open) $('detail').showModal()
  $('detail').scrollTop = $('detail').querySelector('.scroll').scrollTop = 0
  showFile(print, print.files[0])
}

/** The prints that Previous and Next step through: those in the grid. */
const neighbours = () => (shown.includes(opened) ? shown : [...prints].sort(byDate))

function go(by) {
  const list = neighbours()
  if (list.length < 2) return
  const print = list[(list.indexOf(opened) + by + list.length) % list.length]
  // Replacing the address keeps Back as one step to the grid.
  history.replaceState(null, '', `#${print.id}`)
  route()
}

function close() {
  if (fromList) return history.back()
  history.replaceState(null, '', location.pathname + location.search)
  route()
}

$('grid').addEventListener('click', (e) => {
  if (e.target.closest('.card') && !(e.ctrlKey || e.metaKey || e.shiftKey)) fromList = true
})
$('close').onclick = close
$('prev').onclick = () => go(-1)
$('next').onclick = () => go(1)
$('reset').onclick = () => viewer?.frame()
$('detail').addEventListener('cancel', (e) => {
  e.preventDefault()
  close()
})
$('detail').addEventListener('click', (e) => { if (e.target === $('detail')) close() }) // the backdrop
addEventListener('hashchange', () => {
  route()
  if (!opened) fromList = false
})
addEventListener('keydown', (e) => {
  if ($('detail').open) {
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  } else if (e.key === 'Escape') drawer(false)
  else if (e.key === '/' && document.activeElement !== $('search')) {
    e.preventDefault()
    $('search').focus()
  }
})

/* ---- Start ---- */
const SAVED = 'prints-sort'
for (const button of $('sort').children) {
  button.onclick = () => {
    sort = button.dataset.sort
    try { localStorage.setItem(SAVED, sort) } catch {}
    draw()
  }
}
$('search').addEventListener('input', draw)
$('clear').onclick = $('all').onclick = clear

try {
  const response = await fetch('prints.json', { cache: 'no-cache' })
  if (!response.ok) throw new Error(`prints.json: HTTP ${response.status}`)
  const data = await response.json()
  prints = data.prints
  for (const p of prints) {
    p.text = [p.title, p.summary, p.notes.replace(/<[^>]+>/g, ' '), ...p.tags, ...p.colors.map((c) => c.name)].join(' ').toLowerCase()
  }
  $('repo').hidden = !data.repo
  $('repo').href = data.repo
  try { if (localStorage.getItem(SAVED) === 'name') sort = 'name' } catch {}
  buildFilters()
  draw()
  route()
} catch (error) {
  console.error(error)
  $('count').textContent = 'The list of prints could not be loaded. Try reloading the page.'
}
