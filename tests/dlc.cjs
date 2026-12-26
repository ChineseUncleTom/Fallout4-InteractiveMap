// Run with the same playwright-core and CHROME_PATH as tests/browser.cjs.
const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const url = pathToFileURL(require('node:path').join(__dirname, '../index.html')).href
const regions = ['commonwealth', 'mainland', 'far-harbor', 'nuka-world']

;(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true })
  const errors = []
  async function open(options) {
    const page = await browser.newPage(options)
    page.setDefaultTimeout(7500)
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('request', (r) => {
      if (!/^(file|blob|data):/.test(r.url())) errors.push(r.url())
    })
    await page.goto(url)
    return page
  }
  async function checkMap(page, region) {
    assert.equal(await page.inputValue('#region'), region)
    await page.locator('.atlas').evaluate((img) => img.decode())
    assert(await page.locator('.atlas').evaluate((img) => img.naturalWidth > 0), region)
    await page.locator('.pin:visible').first().waitFor()
  }
  try {
    const p = await open({ viewport: { width: 1366, height: 768 } })
    const saved = new Map()
    const total = async (n, size) =>
      assert.equal(await p.innerText('#total'), n + ' / ' + size + ' collected')
    const toggle = (id) => p.locator('.toggle[data-id="' + id + '"]')
    for (const region of regions) {
      if (region !== 'commonwealth') await p.selectOption('#region', region)
      await checkMap(p, region)
      const data = await p.evaluate(() => items.map(({ id, type }) => ({ id, type })))
      assert(data.length > 0, region)
      if (region === 'commonwealth') assert.equal(data.length, 267)
      if (region === 'nuka-world') {
        for (const [type, expected] of Object.entries({ star: 35, cappy: 10, recipe: 15, medallion: 7 }))
          assert.equal(data.filter((item) => item.type === type).length, expected, type)
      }
      await total(0, data.length)
      await p.click('#listView')
      const rows = await p.locator('.toggle').evaluateAll((buttons) => buttons.map((b) => b.dataset.id))
      assert.deepEqual(rows.sort(), data.map((item) => item.id).sort(), region)
      const id = data[0].id
      await toggle(id).click()
      await total(1, data.length)
      saved.set(region, { id, size: data.length })
      await p.click('#mapView')
    }
    for (const [region, { id, size }] of saved) {
      await p.selectOption('#region', region)
      await total(1, size)
      await p.click('#listView')
      assert.equal(await toggle(id).getAttribute('aria-pressed'), 'true', region)
      assert.equal(await p.locator('.toggle[aria-pressed=true]').count(), 1)
      await p.click('#mapView')
    }
    for (const region of ['far-harbor', 'nuka-world']) {
      await p.goto(url + '#' + region)
      await p.reload()
      await checkMap(p, region)
      await total(1, saved.get(region).size)
    }
    await p.fill('#search', 'islander')
    await p.locator('#suggestions .text-action').filter({ hasText: 'Far Harbor' }).click()
    assert.equal(await p.inputValue('#region'), 'far-harbor')
    assert.equal(await p.locator('.toggle').count(), 5)
    await p.locator('.locate').first().click()
    assert.match(await p.innerText('#details'), /Almanac/i)
    await p.click('#settings')
    const [download] = await Promise.all([p.waitForEvent('download'), p.click('#export')])
    const file = await download.path()
    const backup = JSON.parse(require('node:fs').readFileSync(file, 'utf8'))
    assert.deepEqual(backup.collected.sort(), [...saved.values()].map((value) => value.id).sort())
    const mobile = await open({ isMobile: true, hasTouch: true, viewport: { width: 390, height: 844 } })
    const picker = mobile.locator('#region').and(mobile.getByRole('combobox', { name: /\S/ }))
    await picker.tap({ trial: true })
    await picker.selectOption('nuka-world')
    await checkMap(mobile, 'nuka-world')
    await mobile.tap('#listView')
    assert.equal(await mobile.locator('.toggle').count(), saved.get('nuka-world').size)
    await mobile.tap('#openPanel')
    await mobile.tap('#settings')
    await mobile.setInputFiles('#file', file)
    await mobile.waitForFunction(() =>
      document.querySelector('#backupStatus').textContent.includes('Imported 4'),
    )
    await mobile.tap('#preferences .close')
    await mobile.tap('#collapse')
    assert.equal(await mobile.locator('.toggle[aria-pressed=true]').count(), 1)
    await mobile.tap('#mapView')
    await checkMap(mobile, 'nuka-world')
    assert.deepEqual(errors, [])
    console.log('PASS offline maps, region checklists, isolated progress, direct links and mobile selector')
  } finally {
    await browser.close()
  }
})()
