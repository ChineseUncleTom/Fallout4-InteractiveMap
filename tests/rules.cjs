// firebase emulators:exec --project demo-fo4 --only auth,firestore "node tests/rules.cjs"
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

function emulator(variable) {
  const host = process.env[variable]
  assert.match(
    host || '',
    /^(?:127\.0\.0\.1|localhost):\d+$/,
    'Run with the local Auth and Firestore emulators',
  )
  return 'http://' + host
}

async function request(url, method, body, token, expected = 200) {
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = 'Bearer ' + token
  const response = await fetch(url, { method, headers, body: JSON.stringify(body), redirect: 'error' })
  const result = await response.json()
  assert.equal(
    response.status,
    expected,
    method + ' ' + url + ' returned ' + response.status + (result.error ? ' ' + result.error.message : ''),
  )
  return result
}

function signIn(name) {
  const base = emulator('FIREBASE_AUTH_EMULATOR_HOST') + '/identitytoolkit.googleapis.com/v1/accounts:'
  if (!name) return request(base + 'signUp?key=demo', 'POST', { returnSecureToken: true })
  const identity = { sub: name, email: name + '@example.test', email_verified: true }
  return request(base + 'signInWithIdp?key=demo', 'POST', {
    postBody: new URLSearchParams({
      providerId: 'google.com',
      id_token: JSON.stringify(identity),
    }).toString(),
    requestUri: 'http://localhost',
    returnSecureToken: true,
  })
}

function itemIds() {
  const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8')
  const scripts = [...read('index.html').matchAll(/<script src="data\/([a-z]+)\.js"/g)]
  return scripts.flatMap(([, name]) => {
    const items = vm.runInNewContext(read('data/' + name + '.js') + '\n;' + name, {}, { timeout: 1000 })
    return items.map((item) => item.id)
  })
}

const collection = (ids) => ({
  collected: { arrayValue: { values: ids.map((stringValue) => ({ stringValue })) } },
})

test('only a Google account can read and update its own valid collection', async () => {
  assert.equal(process.env.GCLOUD_PROJECT, 'demo-fo4')
  const base =
    emulator('FIRESTORE_EMULATOR_HOST') + '/v1/projects/demo-fo4/databases/(default)/documents/collections'
  const ids = itemIds()
  assert.equal(ids.length, 525)
  const alice = await signIn('alice')
  const bob = await signIn('bob')
  const anonymous = await signIn()
  const own = base + '/' + alice.localId
  const write = (fields, expected = 200) => request(own, 'PATCH', { fields }, alice.idToken, expected)
  const empty = { fields: collection([]) }

  await request(own, 'PATCH', empty, bob.idToken, 403)
  await request(base + '/' + anonymous.localId, 'PATCH', empty, anonymous.idToken, 403)
  await write(collection(['unknown']), 403)
  await write(collection([]))
  await write(collection(ids))

  for (const token of [undefined, bob.idToken]) {
    await request(own, 'GET', undefined, token, 403)
    await request(own, 'PATCH', empty, token, 403)
  }
  await request(base, 'GET', undefined, alice.idToken, 403)
  await request(own, 'DELETE', undefined, alice.idToken, 403)

  for (const fields of [
    {},
    { collected: { stringValue: ids[0] } },
    { ...collection([]), extra: { booleanValue: true } },
    collection([ids[0], ids[0]]),
    collection([ids[0], 'unknown']),
    collection([...ids, ids[0]]),
  ])
    await write(fields, 403)

  const saved = await request(own, 'GET', undefined, alice.idToken)
  assert.deepEqual(saved.fields, collection(ids))
  await write(collection([]))
})
