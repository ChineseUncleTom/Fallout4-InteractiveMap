// Run via node --test tests/data.test.cjs. The site needs no package installation.
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8')
const html = read('index.html')
const scripts = [...html.matchAll(/<script src="(data\/[a-z]+\.js)"/g)].map((match) => match[1])
const tables = Object.fromEntries(
  scripts.map((file) => {
    const name = path.basename(file, '.js')
    return [name, vm.runInNewContext(read(file) + '\n;' + name, {}, { timeout: 1000 })]
  }),
)
const records = Object.values(tables).flat()
const { mainland, farharbor, nukaworld, ...original } = tables
const base = Object.values(original).flat()
const ofType = (type) => base.filter((item) => item.type === type)

test('all pins have stable, unique identifiers and usable location hints', () => {
  assert.equal(new Set(records.map((i) => i.id)).size, records.length)
  for (const i of records) {
    assert.match(i.id, /^[a-z0-9-]+$/)
    assert.ok(i.name && i.place && i.hint.length > 15, i.id)
    assert.ok(Number.isInteger(i.x) && Math.abs(i.x) < 131072, i.id)
    assert.ok(Number.isInteger(i.y) && i.y > -145000 && i.y < (mainland.includes(i) ? 131072 : 110000), i.id)
    assert.doesNotMatch(
      [i.name, i.hint, i.place].join(' '),
      /<|>|X-02|Hellfire|Creation Club|Enclave Encampment|All Hallows’ Eve/i,
    )
  }
})

test('the original-game collections exclude bonus and DLC issues', () => {
  assert.equal(base.length, 267)
  const counts = {
    magazine: 117,
    bobblehead: 20,
    game: 5,
    book: 1,
    model: 8,
    armor: 35,
    core: 32,
    note: 24,
    tape: 25,
  }
  for (const [type, count] of Object.entries(counts)) assert.equal(ofType(type).length, count, type)
  assert.equal(ofType('game').filter((i) => i.hint.includes('RobCo Fun')).length, 4)
  assert.equal(ofType('magazine').filter((i) => i.name.startsWith('Picket Fences')).length, 5)
  assert.equal(ofType('magazine').filter((i) => i.name.startsWith('RobCo Fun')).length, 0)
  const copies = ofType('magazine').filter((i) => i.name.endsWith('Demon Slaves, Demon Sands'))
  assert.deepEqual(copies.map((i) => i.place).sort(), ['Vault 75', 'Vault 81'])
  assert.equal(ofType('note').filter((i) => i.id.startsWith('note-bottle-')).length, 6)
  assert.equal(ofType('tape').filter((i) => i.id.startsWith('tape-winter-')).length, 9)
})

test('DLC maps contain the collectible sets and keep their world coordinates in bounds', () => {
  for (const [items, count, types, bounds] of [
    [mainland, 44, { board: 4, model: 8, game: 1 }, [-131072, 131072, -131072, 131072]],
    [farharbor, 80, { magazine: 5, marine: 7, armor: 3 }, [-66500, 82900, -75200, 74100]],
    [
      nukaworld,
      134,
      { magazine: 5, star: 35, cappy: 10, recipe: 15, medallion: 7, armor: 10 },
      [-67740, 54310, -54125, 67920],
    ],
  ]) {
    assert.equal(items.length, count)
    for (const [type, expected] of Object.entries(types))
      assert.equal(items.filter((i) => i.type === type).length, expected, type)
    const [west, east, south, north] = bounds
    for (const i of items) assert.ok(i.x >= west && i.x <= east && i.y >= south && i.y <= north, i.id)
  }
  for (const map of ['far-harbor', 'nuka-world']) assert.ok(read('assets/' + map + '.jpg').length)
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
