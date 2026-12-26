const { chromium } = require('playwright-core')
const browser = () => chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true })
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const url = pathToFileURL(require('node:path').join(__dirname, '../index.html')).href
;(async () => {
  const b = await browser()
  const errors = []
  try {
    const p = await b.newPage({ viewport: { width: 1366, height: 768 }, acceptDownloads: true })
    const watch = (page) => {
      page.setDefaultTimeout(7500)
      page.on('pageerror', (e) => {
        console.error(e)
        errors.push(e.message)
      })
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text())
      })
      page.on('request', (r) => {
        if (!/^(file|blob|data):/.test(r.url())) errors.push(r.url())
      })
    }
    watch(p)
    const total = async (count) =>
      assert.equal(await p.innerText('#total'), count + ' / ' + size + ' collected')
    await p.goto(url)
    await p.waitForTimeout(300)
    const size = await p.evaluate(() => items.length)
    await total(0)
    await p.click('#hideAll')
    assert.equal(await p.locator('.pin').count(), 0)
    await p.click('.category:first-child')
    await p.click('#zoomOut')
    await p.click('.pin[data-id="bob-perception"]')
    await p.click('.collect')
    await total(1)
    await p.reload()
    await total(1)
    await p.fill('#search', 'Perception Bobblehead')
    await p.click('.search-item')
    assert.equal(await p.innerText('.collect'), 'Mark as uncollected')
    await p.click('.collect')
    await total(0)
    await p.click('#toast button')
    await total(1)
    await p.click('.switch:has(#hide)')
    assert.equal(await p.locator('.pin').count(), 0)
    await p.click('#empty button')
    await p.click('#listView')
    assert.equal(await p.locator('.toggle').count(), size)
    assert.equal(await p.locator('.toggle[aria-pressed=true]').count(), 1)
    await p.click('[data-id="mag-demon-vault-81"].toggle')
    await total(2)
    assert.equal(await p.getAttribute('[data-id="mag-demon-vault-75"].toggle', 'aria-pressed'), 'false')
    await p.click('#settings')
    const [download] = await Promise.all([p.waitForEvent('download'), p.click('#export')])
    const backup = await download.path()
    await p.click('#preferences .close')
    await p.click('[data-id="mag-demon-vault-81"].toggle')
    await total(1)
    await p.click('#settings')
    await p.setInputFiles('#file', backup)
    await p.waitForSelector('#backupStatus:not([hidden])')
    await total(2)
    await p.click('#preferences .close')
    console.log('PASS independent statuses, reload, hide, unmark, undo, export/import')
    await p.fill('#search', 'Demon Slaves, Demon Sands')
    await p.click('#suggestions .text-action')
    assert.equal(await p.locator('.toggle').count(), 2)
    await p.click('.row:first-of-type .locate')
    await p.click('.collect')
    await total(3)
    await p.click('#clear')
    await p.click('#resetMap')
    await p.locator('.pin:visible:has(em)').first().click()
    await p.locator('#details .nearby').last().click()
    await p.click('.collect')
    await p.click('#layers')
    await p.click('#atlas')
    assert(await p.locator('.roads').count())
    await p.click('label:has(#placeNames)')
    assert(!(await p.isVisible('#labels')))
    await p.click('#layers')
    await p.click('#collapse')
    assert.equal(await p.isVisible('#sidebar'), false)
    await p.click('#openPanel')
    assert(await p.isVisible('#sidebar'))
    await p.waitForTimeout(150)
    const transform = () => p.locator('#ground').evaluate((e) => e.style.transform)
    const before = await transform()
    await p.mouse.move(730, 285)
    await p.mouse.down()
    await p.mouse.move(815, 405, { steps: 6 })
    await p.mouse.up()
    assert.notEqual(before, await transform())
    const dragged = await transform()
    await p.mouse.wheel(0, -125)
    await p.waitForTimeout(180)
    assert.notEqual(dragged, await transform())
    console.log('PASS search, checklist to map, group, layers, sidebar, drag, wheel')
    const m = await b.newPage({ isMobile: true, hasTouch: true, viewport: { width: 390, height: 844 } })
    watch(m)
    await m.goto(url)
    await m.tap('#openPanel')
    await m.fill('#search', 'pipfall')
    await m.tap('.search-item')
    await m.tap('.collect')
    await m.reload()
    await m.tap('#openPanel')
    assert.equal(await m.innerText('#total'), '1 / ' + size + ' collected')
    await m.tap('#collapse')
    await m.tap('#listView')
    assert.equal(await m.locator('.toggle[aria-pressed=true]').count(), 1)
    await m.tap('#mapView')
    await m.locator('.pin:visible:has(em)').first().tap()
    await m.locator('.nearby').first().tap()
    await m.tap('.collect')
    console.log('PASS mobile drawer, tap, save, reload, group, checklist')
    const session = await m.context().newCDPSession(m)
    const old = await m.locator('#ground').evaluate((e) => e.style.transform)
    for (const [type, points] of [
      [
        'touchStart',
        [
          { x: 120, y: 400 },
          { x: 240, y: 400 },
        ],
      ],
      [
        'touchMove',
        [
          { x: 75, y: 445 },
          { x: 260, y: 390 },
        ],
      ],
      ['touchEnd', []],
    ])
      await session.send('Input.dispatchTouchEvent', { type, touchPoints: points })
    await m.waitForTimeout(200)
    assert.notEqual(old, await m.locator('#ground').evaluate((e) => e.style.transform))
    const locked = await b.newPage({ viewport: { width: 1024, height: 740 } })
    watch(locked)
    await locked.addInitScript(() =>
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new Error('blocked')
        },
      }),
    )
    await locked.goto(url)
    await locked.click('#listView')
    await locked.locator('.toggle').first().click()
    assert.match(await locked.innerText('#saveStatus'), /Session only/)
    await locked.click('#settings')
    await locked.setInputFiles('#file', {
      name: 'invalid.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{"version":1,"collected":["bogus"]}'),
    })
    await locked.waitForSelector('#backupStatus:not([hidden])')
    assert.match(await locked.innerText('#backupStatus'), /Choose a progress JSON/)
    assert.equal(await locked.locator('.toggle[aria-pressed=true]').count(), 1)
    console.log('PASS pinch, blocked browser storage, invalid progress import')
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})()
