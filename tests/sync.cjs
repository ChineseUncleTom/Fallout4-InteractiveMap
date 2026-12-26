// Run against Firebase's local Auth, Firestore and Hosting emulators only.
const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')

const url = 'http://127.0.0.1:5000/?emulators=1'
const email = 'wanderer@example.test'
const close = (page) => page.click('#preferences .close')
const synced = (page) =>
  page.waitForFunction(() => document.querySelector('#saveStatus').textContent === 'Synced')
const check = (page, id) => page.click('.toggle[data-id="' + id + '"]')
async function expectChecks(page, ...expected) {
  await page.waitForFunction((ids) => {
    const checked = Array.from(
      document.querySelectorAll('.toggle[aria-pressed="true"]'),
      (el) => el.dataset.id,
    )
    return checked.length === ids.length && ids.every((id) => checked.includes(id))
  }, expected)
  await synced(page)
}

async function login(page, name, existing = false) {
  await page.click('#account')
  const [popup] = await Promise.all([page.waitForEvent('popup'), page.click('#signIn')])
  await popup.waitForURL('http://127.0.0.1:9099/**')
  if (existing) {
    await popup.getByText(name, { exact: true }).click()
  } else {
    await popup.click('#add-account-button')
    await popup.fill('#email-input', name)
    await popup.click('#sign-in')
  }
  await synced(page)
  assert.equal(await page.innerText('#accountName'), name)
}

async function network(page, online) {
  await page.evaluate(async (online) => {
    const { getFirestore, disableNetwork, enableNetwork } = await import(
      'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js'
    )
    const db = getFirestore()
    if (db.app.options.projectId !== 'demo-fo4') throw Error('Expected local demo project')
    await (online ? enableNetwork : disableNetwork)(db)
  }, online)
}

async function main() {
  assert.equal(process.env.GCLOUD_PROJECT, 'demo-fo4')
  assert.equal(process.env.FIRESTORE_EMULATOR_HOST, '127.0.0.1:8080')
  assert.equal(process.env.FIREBASE_AUTH_EMULATOR_HOST, '127.0.0.1:9099')
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true })
  const errors = []
  try {
    async function device() {
      const page = await browser.newPage({ viewport: { width: 1300, height: 800 } })
      page.setDefaultTimeout(15000)
      page.on('pageerror', (error) => {
        console.error(error.message)
        errors.push(error.message)
      })
      page.on('console', (message) => {
        if (message.type() === 'error') console.error(message.text().slice(0, 260))
      })
      await page.goto(url)
      await page.click('#listView')
      await page.waitForSelector('#signIn:enabled', { state: 'attached' })
      return page
    }
    const a = await device()
    const b = await device()
    const first = 'bob-perception',
      second = 'mag-demon-vault-75',
      third = 'mag-demon-vault-81'
    await check(a, first)
    await login(a, email)
    await expectChecks(a)
    assert.match(await a.innerText('#mergeLocal'), /1 local check/)
    await a.click('#mergeLocal')
    await expectChecks(a, first)
    await close(a)
    await login(b, email, true)
    await close(b)
    await expectChecks(b, first)
    console.log('PASS Google popup, explicit local import and second device')
    await Promise.all([check(a, second), check(b, third)])
    for (const p of [a, b]) await expectChecks(p, first, second, third)
    await check(b, first)
    await expectChecks(a, second, third)
    await a.reload()
    await a.click('#listView')
    await expectChecks(a, second, third)
    await check(b, third)
    await b.click('#toast button')
    await expectChecks(b, second, third)
    await expectChecks(a, second, third)
    console.log('PASS simultaneous additions, unchecking, reload without re-import and undo')

    await network(a, false)
    await check(a, first)
    await a.click('#settings')
    assert.equal(await a.isDisabled('#signOut'), true)
    await check(b, second)
    await expectChecks(b, third)
    await network(a, true)
    await expectChecks(b, first, third)
    await expectChecks(a, first, third)
    await a.setInputFiles('#file', {
      name: 'progress.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify({ version: 1, collected: [second, third] })),
    })
    await expectChecks(b, first, second, third)
    await synced(a)
    console.log('PASS reconnect and signed-in JSON import preserve independent changes')
    await close(a)
    for (const page of [a, b]) await page.selectOption('#region', 'nuka-world')
    await check(b, 'nw-star-tower')
    await expectChecks(a, 'nw-star-tower')
    for (const page of [a, b]) {
      await page.selectOption('#region', 'commonwealth')
      await expectChecks(page, first, second, third)
    }
    await a.click('#settings')
    console.log('PASS cross-device DLC updates and independent map counts')
    await a.click('#signOut')
    await a.waitForSelector('#signIn:enabled')
    assert.equal(await a.locator('.toggle[aria-pressed="true"]').count(), 1)
    assert.equal(await a.getAttribute('[data-id="' + first + '"].toggle', 'aria-pressed'), 'true')
    await close(a)
    await login(a, 'another@example.test')
    await expectChecks(a)
    await close(a)
    await check(a, first)
    await expectChecks(a, first)
    await expectChecks(b, first, second, third)
    // A rejected write must not leave local feedback that it was saved.
    await a.evaluate(() => applyChecks(['invalid-id'], true))
    await a.waitForFunction(() => document.querySelector('#saveStatus').textContent === 'Sync failed')
    assert.equal(await a.innerText('#total'), '1 / 267 collected')
    await a.click('#settings')
    await a.click('#retrySync')
    await expectChecks(a, first)
    console.log('PASS rollback and recovery after a rejected write')
    assert.deepEqual(errors, [])
    console.log('PASS local restoration on sign-out and account isolation')
  } finally {
    await browser.close()
  }
}
main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
