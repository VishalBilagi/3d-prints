// Builds the gallery into _site/. Every folder in the repo that holds a model
// file becomes one print, so adding a print needs no change here.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as esbuild from 'esbuild'
import { marked } from 'marked'

const SITE = path.dirname(fileURLToPath(import.meta.url))
const MODEL = /\.(stl|3mf|obj)$/i
const SKIP = new Set(['site', '_site', 'node_modules'])

// How the filament names used in a README's "colors" line look on screen.
// Any other name is used as a CSS color.
const FILAMENT = { gray: '#9a9da1', grey: '#9a9da1', red: '#c8262c', black: '#26272a', white: '#f1f1ef' }

/** Splits a README into its front matter (key: value lines) and its body. */
export function readFrontMatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text)
  if (!match) return { meta: {}, body: text }
  const meta = {}
  for (const line of match[1].split(/\r?\n/)) {
    const pair = /^(\w+):\s*(.*)$/.exec(line)
    if (pair) meta[pair[1]] = pair[2].trim()
  }
  return { meta, body: text.slice(match[0].length) }
}

/** "[a, b]" or "a, b" to ['a', 'b'] */
export function readList(value = '') {
  return value
    .replace(/^\[|\]$/g, '')
    .split(',')
    .map((item) => item.trim().replace(/^(['"])(.*)\1$/, '$2'))
    .filter(Boolean)
}

/** "gray" or "red above 3 mm" to { name, color, above } */
export function readColor(text) {
  const match = /^(.+?)(?:\s+above\s+([\d.]+)\s*mm)?$/i.exec(text)
  const name = match[1].toLowerCase()
  return { name, color: FILAMENT[name] ?? name, above: Number(match[2] ?? 0) }
}

/** Finds every folder under root that directly holds a model file. */
export function findPrintFolders(root, folder = '') {
  const entries = fs.readdirSync(path.join(root, folder), { withFileTypes: true })
  const found = []
  if (folder && entries.some((e) => e.isFile() && MODEL.test(e.name))) found.push(folder)
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith('.') || SKIP.has(entry.name)) continue
    found.push(...findPrintFolders(root, path.posix.join(folder, entry.name)))
  }
  return found.sort()
}

const plain = (html) =>
  html.replace(/<[^>]+>/g, '').replace(/&(amp|lt|gt|quot|#39);/g, (_, e) =>
    ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" })[e]).trim()

const titleFromFolder = (folder) => {
  const words = path.basename(folder).replace(/[-_]+/g, ' ')
  return words[0].toUpperCase() + words.slice(1)
}

export function readPrint(root, folder, repoUrl) {
  const dir = path.join(root, folder)
  const files = fs.readdirSync(dir).filter((name) => MODEL.test(name)).sort()
  const readme = path.join(dir, 'README.md')
  const { meta, body } = readFrontMatter(fs.existsSync(readme) ? fs.readFileSync(readme, 'utf8') : '')

  // The page shows the title, the first paragraph and the model itself, so
  // those (and pictures of the model) are left out of the notes.
  let title = titleFromFolder(folder)
  let summary = ''
  const notes = []
  for (const token of marked.lexer(body)) {
    if (token.type === 'heading' && token.depth === 1) title = plain(marked.parseInline(token.text))
    else if (token.type === 'paragraph' && token.tokens.every((t) => t.type === 'image')) continue
    else if (token.type === 'paragraph' && !summary && !notes.length) summary = plain(marked.parseInline(token.text))
    else if (token.type !== 'space') notes.push(token)
  }

  marked.walkTokens(notes, (token) => {
    if (token.type !== 'link' || /^([a-z]+:|#)/i.test(token.href)) return
    token.href = repoUrl ? new URL(token.href, `${repoUrl}/blob/main/${folder}/`).href : '#'
  })

  return {
    id: folder.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    title,
    summary,
    tags: [...new Set(readList(meta.tags).map((tag) => tag.toLowerCase()))].sort(),
    colors: readList(meta.colors).map(readColor).sort((a, b) => a.above - b.above),
    added: firstCommitDate(root, folder),
    files: files.map((name) => ({ name, url: ['models', ...folder.split('/'), name].map(encodeURIComponent).join('/') })),
    notes: marked.parser(notes),
    source: repoUrl && `${repoUrl}/tree/main/${folder.split('/').map(encodeURIComponent).join('/')}`,
  }
}

function git(root, ...args) {
  try {
    return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch {
    return ''
  }
}

const firstCommitDate = (root, folder) => git(root, 'log', '--reverse', '--format=%cI', '--', folder).split('\n')[0]

function build({ root, out }) {
  const remote = /github\.com[/:]([^/]+\/[^/]+?)(?:\.git)?$/.exec(git(root, 'remote', 'get-url', 'origin'))
  const repoUrl = remote ? `https://github.com/${remote[1]}` : ''
  const prints = findPrintFolders(root).map((folder) => ({ folder, ...readPrint(root, folder, repoUrl) }))
  const ids = new Set()
  for (const { id, folder } of prints) {
    if (ids.has(id)) throw new Error(`Two print folders share the web address "${id}". Rename ${folder}.`)
    ids.add(id)
  }

  fs.rmSync(out, { recursive: true, force: true })
  fs.mkdirSync(out, { recursive: true })
  for (const name of ['index.html', 'style.css']) fs.copyFileSync(path.join(SITE, 'src', name), path.join(out, name))
  for (const { folder, files } of prints) {
    fs.mkdirSync(path.join(out, 'models', folder), { recursive: true })
    for (const { name } of files) fs.copyFileSync(path.join(root, folder, name), path.join(out, 'models', folder, name))
  }

  // One small script for the page, plus one per model format that loads on demand.
  esbuild.buildSync({
    entryPoints: [path.join(SITE, 'src/app.js')],
    outdir: out,
    bundle: true,
    splitting: true,
    minify: true,
    format: 'esm',
    target: ['safari15.4', 'chrome100', 'firefox100'],
    legalComments: 'eof',
    logLevel: 'warning',
  })
  // A content hash in the links stops browsers mixing an old file with a new page.
  const index = path.join(out, 'index.html')
  let html = fs.readFileSync(index, 'utf8')
  for (const name of ['app.js', 'style.css']) {
    const hash = createHash('sha256').update(fs.readFileSync(path.join(out, name))).digest('hex').slice(0, 10)
    html = html.replace(`"${name}"`, `"${name}?v=${hash}"`)
  }
  fs.writeFileSync(index, html)
  fs.mkdirSync(path.join(out, 'fonts'))
  const font = path.join(SITE, 'node_modules/@fontsource-variable/archivo')
  fs.copyFileSync(path.join(font, 'files/archivo-latin-standard-normal.woff2'), path.join(out, 'fonts/archivo.woff2'))
  fs.copyFileSync(path.join(font, 'LICENSE'), path.join(out, 'fonts/LICENSE.txt'))

  fs.writeFileSync(path.join(out, 'prints.json'), JSON.stringify({ repo: repoUrl, prints }, null, 1))
  for (const p of prints) console.log(`${p.folder}: ${p.files.length} model(s), tags: ${p.tags.join(', ') || 'none'}`)
  console.log(`Built ${prints.length} prints into ${path.relative(process.cwd(), out) || out}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  build({
    root: path.dirname(SITE),
    out: path.join(path.dirname(SITE), '_site'),
  })
}
