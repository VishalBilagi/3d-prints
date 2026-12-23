import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { findPrintFolders, readColor, readFrontMatter, readList, readPrint } from './build.mjs'

function repo(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'prints-'))
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true })
    fs.writeFileSync(path.join(root, name), text)
  }
  return root
}

test('finds folders with models, at any depth, and skips the site itself', () => {
  const root = repo({ 'a/a.stl': '', 'toys/car/car.3MF': '', 'notes/x.md': '', 'site/x.stl': '', '.git/x.stl': '' })
  assert.deepEqual(findPrintFolders(root), ['a', 'toys/car'])
})

test('a folder with only a model still becomes a print', () => {
  const print = readPrint(repo({ 'desk-hook/hook.stl': '' }), 'desk-hook', '')
  assert.equal(print.title, 'Desk hook')
  assert.deepEqual(print.tags, [])
})

test('reads title, summary, tags, colors and notes from the README', () => {
  const readme = '---\ntags: [Desk, two-color, desk]\ncolors: [red above 3 mm, gray]\n---\n# Hook & co\n\n![x](x.png)\n\nHolds a bag.\n\n## Files\n\nSee [this](../README.md#a).\n'
  const print = readPrint(repo({ 'hook/hook.stl': '', 'hook/README.md': readme }), 'hook', 'https://github.com/o/r')
  assert.equal(print.title, 'Hook & co')
  assert.equal(print.summary, 'Holds a bag.')
  assert.deepEqual(print.tags, ['desk', 'two-color'])
  assert.deepEqual(print.colors.map((c) => [c.name, c.above]), [['gray', 0], ['red', 3]])
  assert.match(print.notes, /href="https:\/\/github.com\/o\/r\/blob\/main\/README.md#a"/)
  assert.doesNotMatch(print.notes, /<h1|<img|Holds a bag/)
})

test('front matter, lists and colors tolerate the usual variations', () => {
  assert.deepEqual(readFrontMatter('# Hi'), { meta: {}, body: '# Hi' })
  assert.deepEqual(readList('a, "b c"'), ['a', 'b c'])
  assert.deepEqual(readColor('Blue'), { name: 'blue', color: 'blue', above: 0 })
})
