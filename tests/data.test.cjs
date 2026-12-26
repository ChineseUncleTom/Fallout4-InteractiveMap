// Run via node --test tests/data.test.cjs. The site needs no package installation.
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8')
const html = read('index.html')
const scripts = [...html.matchAll(/<script src="(data\/[a-z]+\.js)"/g)].map((match) => match[1])
const records = scripts.flatMap((file) => {
  const name = path.basename(file, '.js')
  return vm.runInNewContext(read(file) + '\n;' + name, {}, { timeout: 1000 })
})
const ofType = (type) => records.filter((item) => item.type === type)

test('all pins have stable, unique identifiers and usable location hints', () => {
  assert.equal(new Set(records.map((i) => i.id)).size, records.length)
  for (const i of records) {
    assert.match(i.id, /^[a-z0-9-]+$/)
    assert.ok(i.name && i.place && i.hint.length > 15, i.id)
    assert.ok(Number.isInteger(i.x) && Math.abs(i.x) < 131072, i.id)
    assert.ok(Number.isInteger(i.y) && i.y > -145000 && i.y < 110000, i.id)
    assert.doesNotMatch(
      [i.name, i.hint, i.place].join(' '),
      /<|>|X-02|Hellfire|Creation Club|Enclave Encampment|All Hallows’ Eve/i,
    )
  }
})

test('the original-game collections exclude bonus and DLC issues', () => {
  const counts = { magazine: 117, bobblehead: 20, game: 5, book: 1, model: 8, armor: 35, core: 32, note: 24, tape: 25 }
  for (const [type, count] of Object.entries(counts)) assert.equal(ofType(type).length, count, type)
  assert.equal(ofType('game').filter((i) => i.hint.includes('RobCo Fun')).length, 4)
  assert.equal(ofType('magazine').filter((i) => i.name.startsWith('Picket Fences')).length, 5)
  assert.equal(ofType('magazine').filter((i) => i.name.startsWith('RobCo Fun')).length, 0)
  const copies = ofType('magazine').filter((i) => i.name.endsWith('Demon Slaves, Demon Sands'))
  assert.deepEqual(copies.map((i) => i.place).sort(), ['Vault 75', 'Vault 81'])
  assert.equal(ofType('note').filter((i) => i.id.startsWith('note-bottle-')).length, 6)
  assert.equal(ofType('tape').filter((i) => i.id.startsWith('tape-winter-')).length, 9)
})

test('the offline page supplies all local files, categories and symbols', () => {
  const icons = read('icons.js')
  const app = read('app.js')
  for (const type of new Set(records.map((i) => i.type))) {
    assert.ok(icons.includes(type + ':'), type)
    assert.ok(app.includes(type + ':'), type)
  }
  const paths = [
    ...html.matchAll(/(?:src|href)="([^"]+)"/g),
    ...read('style.css').matchAll(/url\((assets\/[^)]+)\)/g),
  ]
  for (const [, file] of paths) assert.ok(read(file).length > 0, file)
})
