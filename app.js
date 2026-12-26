const $ = (selector) => document.querySelector(selector)
const categories = {
  bobblehead: { label: 'Bobbleheads', color: '#ffda72' },
  star: { label: 'Star Cores', color: '#80e7fa' },
  cappy: { label: 'Hidden Cappy', color: '#ff8b88' },
  medallion: { label: 'Park Medallions', color: '#ffda72' },
  magazine: { label: 'Magazines', color: '#fb9982' },
  recipe: { label: 'Recipes & Plans', color: '#a4e983' },
  marine: { label: 'Marine Armor', color: '#93d3ec' },
  board: { label: 'Control Boards', color: '#8de4b7' },
  armor: { label: 'Power Armor', color: '#8ec8ff' },
  core: { label: 'Fusion Cores', color: '#72e8cc' },
  game: { label: 'Holotape Games', color: '#d1acff' },
  tape: { label: 'Holotapes', color: '#f6a4cc' },
  note: { label: 'Notes', color: '#e5e2bb' },
  model: { label: 'Robot Models', color: '#ffb361' },
  book: { label: 'SPECIAL Book', color: '#b5ed7a' },
}
const regions = {
  commonwealth: [...special, ...armor, ...cores, ...tapes, ...notes, ...magazines],
  mainland,
  'far-harbor': farharbor,
  'nuka-world': nukaworld,
}
// A single portable collection spans all regions, including v1 Commonwealth backups.
const allItems = Object.values(regions).flat()
const ids = new Set(allItems.map((i) => i.id))
let region = 'commonwealth'
let items = regions[region]
const active = new Set(Object.keys(categories))
const category = (item) => categories[item.type]
const byType = (type) => items.filter((i) => i.type === type)
const isDone = (item) => collected.has(item.id)
const key = 'commonwealth.progress.v1'
const mobile = window.matchMedia('(max-width: 760px)')
let collected = new Set()
let saved = true
let listing = false
let toastTimer
let searchMatches = []
let filtered = []

function decode(text) {
  const data = JSON.parse(text)
  if (data?.version !== 1 || !Array.isArray(data.collected) || !data.collected.every((id) => ids.has(id))) {
    throw new Error('Invalid progress file')
  }
  return new Set(data.collected)
}
function encode() {
  return JSON.stringify({ version: 1, collected: [...collected] }, null, 2)
}
function storageStatus(success) {
  saved = success
  $('#saveStatus').textContent = saved
    ? $('#account').hidden
      ? 'Progress saved locally'
      : 'Saved locally'
    : 'Session only · Export to save'
  $('#storageInfo').textContent = saved
    ? 'Local checks stay in this browser. Export a backup before clearing browser data. Importing adds checks to your current collection.'
    : 'Browser storage is unavailable. Export a backup to keep your progress after this session.'
}
try {
  const data = localStorage.getItem(key)
  if (data) collected = decode(data)
} catch {
  storageStatus(false)
}

function save() {
  try {
    localStorage.setItem(key, encode())
    storageStatus(true)
  } catch {
    storageStatus(false)
  }
}

function toast(message, action, label = 'Undo') {
  clearTimeout(toastTimer)
  const panel = $('#toast')
  panel.textContent = message
  if (action) {
    const undo = document.createElement('button')
    undo.innerHTML = icon('undo') + label
    undo.onclick = () => {
      panel.hidden = true
      action()
    }
    panel.append(undo)
  }
  panel.hidden = false
  toastTimer = setTimeout(() => (panel.hidden = true), 4500)
}

// Local progress always stays available on sign-out, even if browser storage is blocked.
let guest = collected
let account = null
let auth = null
let authBusy = false
let authError = ''

function missingLocal() {
  return [...guest].filter((id) => !collected.has(id))
}

function showStatus() {
  $('#account').textContent = account ? 'Account' : 'Sign in'
  $('#profile').hidden = !account
  $('#accountName').textContent = account?.email || ''
  $('#signIn').hidden = !!account
  $('#signIn').disabled = !auth || authBusy
  $('#signOut').disabled = authBusy || !!account?.pending
  $('#retrySync').hidden = !account?.error
  $('#retrySync').disabled = !!account?.pending
  $('#mergeLocal').hidden = true
  $('#import').disabled = !!account && !account.ready
  $('#export').disabled = !!account && !account.ready && !account.confirmed

  if (!account) {
    storageStatus(saved)
    $('#syncInfo').textContent =
      authError ||
      (!auth
        ? 'Connecting to Google…'
        : 'Sync your collection across devices with Google. You choose whether to add checks saved in this browser.')
    return
  }
  const missing = missingLocal().length
  const saving = account.pending || account.localWrites
  let state = 'Synced'
  let info = 'Your collection is up to date across devices.'
  if (account.error) {
    state = 'Sync failed'
    info = account.confirmed
      ? 'Sync failed. Showing your last synced collection. Reconnect and check your recent changes.'
      : 'Could not load your collection. Check your connection and retry.'
  } else if (saving) {
    state = 'Syncing…'
    info = 'Keep this tab open until your changes finish syncing.'
  } else if (account.fromCache) {
    state = 'Waiting for sync'
    info = 'Waiting for a connection to Firebase.'
  } else if (!account.ready) {
    state = 'Loading…'
    info = 'Loading your collection…'
  }
  $('#saveStatus').textContent = state
  $('#syncInfo').textContent = authError || info
  $('#storageInfo').textContent =
    'Backups apply to your signed-in collection. Sign out to return to your separate local checks.'
  $('#mergeLocal').hidden = !account.ready || !missing
  $('#mergeLocal').disabled = !!saving
  $('#mergeLocal').textContent =
    'Add ' + missing + ' local ' + (missing === 1 ? 'check' : 'checks') + ' to this account'
}

function syncFailed(session) {
  if (account !== session) return
  session.stop?.()
  session.error = true
  session.ready = false
  // A rejected write might still be visible in the optimistic checklist.
  if (session.confirmed) {
    collected = new Set(session.confirmed)
    refresh()
  }
  $('#backupStatus').hidden = true
  showStatus()
  toast('Sync failed. Open settings to retry.')
}

async function loadAccount(session) {
  session.error = false
  session.localWrites = false
  session.fromCache = false
  showStatus()
  try {
    const collection = await session.open()
    if (account !== session) return
    session.write = collection.write
    session.stop = collection.watch(
      (checks, metadata, exists) => {
        if (account !== session || session.error) return
        session.fromCache = metadata.fromCache
        session.localWrites = metadata.hasPendingWrites
        // An empty cache is not proof that a new account has no progress.
        if (!metadata.fromCache || exists) {
          session.ready = true
          const next = new Set(checks.filter((id) => ids.has(id)))
          if (!metadata.fromCache && !metadata.hasPendingWrites) session.confirmed = new Set(next)
          if (next.size !== collected.size || [...next].some((id) => !collected.has(id))) {
            collected = next
            refresh()
          }
        }
        showStatus()
      },
      () => syncFailed(session),
    )
  } catch {
    syncFailed(session)
  }
}

function changeAccount(next) {
  if (!account && !next) return
  account?.stop?.()
  account = next
  authError = ''
  $('#toast').hidden = $('#backupStatus').hidden = true
  $('#toast').replaceChildren()
  collected = account ? new Set() : guest
  refresh()
  if (account) {
    account.pending = 0
    loadAccount(account)
  } else showStatus()
}

function applyChecks(changes, checked) {
  const session = account
  if (session && !session.ready) {
    toast(session.error ? 'Open settings to retry sync' : 'Waiting for your collection to load')
    return false
  }
  if (!changes.length) return true
  for (const id of changes) {
    if (checked) collected.add(id)
    else collected.delete(id)
  }
  if (session) {
    session.pending++
    showStatus()
    session
      .write(changes, checked)
      .catch(() => syncFailed(session))
      .finally(() => {
        session.pending--
        if (session === account) showStatus()
      })
  } else save()
  refresh()
  return true
}

function toggle(item) {
  const before = isDone(item)
  if (!applyChecks([item.id], !before)) return
  toast(before ? 'Marked as uncollected' : 'Marked as collected', () => applyChecks([item.id], before))
}

$('#mergeLocal').onclick = () => applyChecks(missingLocal(), true)
$('#retrySync').onclick = () => loadAccount(account)
window.addEventListener('beforeunload', (event) => {
  if (account?.pending) {
    event.preventDefault()
    event.returnValue = true
  }
})

async function authenticate(method) {
  authBusy = true
  authError = ''
  showStatus()
  try {
    await auth[method]()
  } catch (error) {
    if (error.code === 'auth/popup-blocked') authError = 'Allow pop-ups for this site and try again.'
    else if (error.code !== 'auth/popup-closed-by-user')
      authError = 'Google account connection failed. Please try again.'
  } finally {
    authBusy = false
    showStatus()
  }
}
$('#signIn').onclick = () => authenticate('signIn')
$('#signOut').onclick = () => authenticate('signOut')

async function startSync() {
  const emulated =
    ['localhost', '127.0.0.1'].includes(location.hostname) &&
    new URLSearchParams(location.search).get('emulators') === '1'
  if (
    !emulated &&
    !['fallout4-interactive-map.web.app', 'fallout4-interactive-map.firebaseapp.com'].includes(
      location.hostname,
    )
  )
    return
  $('#account').hidden = $('#sync').hidden = false
  showStatus()
  try {
    const { connect } = await import('./sync.js')
    auth = await connect(emulated, changeAccount)
  } catch {
    authError = 'Sync unavailable. Check your connection and reload to sign in.'
  }
  showStatus()
}

function setDrawer(open) {
  document.body.classList.toggle('drawer', open && mobile.matches)
  document.body.classList.toggle('collapsed', !open && !mobile.matches)
  $('#collapse').innerHTML = icon(mobile.matches ? 'close' : 'collapse')
  $('#openPanel').setAttribute('aria-expanded', String(open))
  $('main').inert = open && mobile.matches
  if (!open) $('#suggestions').hidden = true
}
mobile.addEventListener('change', () => setDrawer(!mobile.matches))
setDrawer(!mobile.matches)
$('#collapse').onclick = $('#scrim').onclick = () => setDrawer(false)
$('#openPanel').onclick = () => setDrawer(true)

function dismiss() {
  $('#details').hidden = true
  $('#tooltip').hidden = true
  $('#layerPanel').hidden = true
  $('#layers').setAttribute('aria-expanded', 'false')
  $('#suggestions').hidden = true
  atlas.highlight(null)
}

const atlas = createMap({
  category,
  isDone,
  dismiss,
  describe: (list) =>
    list.length > 1 ? list.length + ' items near ' + list[0].place : list[0].name + ' at ' + list[0].place,
  select(group, position) {
    dismiss()
    atlas.highlight(group[0])
    if (group.length > 1) showGroup(group, position)
    else showItem(group[0], position)
  },
})
function typesymbol(item) {
  return `<span style="--color:${category(item).color}" class="item-symbol" data-icon="${item.type}">${icon(item.type)}</span>`
}
function summary(item) {
  return (
    typesymbol(item) +
    `<span class="item-name"><b class="${isDone(item) ? 'ticked' : ''}">${item.name}</b><small>${item.dlc ? item.dlc + ' · ' : ''}${item.place}</small></span>`
  )
}
function itemButton(item, className) {
  const btn = document.createElement('button')
  btn.className = className
  btn.innerHTML = summary(item)
  if (className !== 'locate' && isDone(item))
    btn.innerHTML += '<span class="done-text">' + icon('check') + '</span>'
  btn.onclick = () => focusItem(item)
  return btn
}
function popup(content) {
  const panel = $('#details')
  panel.innerHTML =
    '<button aria-label="Close details" class="plain close">' + icon('close') + '</button>' + content
  panel.querySelector('.close').onclick = dismiss
  panel.hidden = false
  panel.scrollTop = 0
  return panel
}
function placePanel(panel, { x, y }) {
  const width = $('main').clientWidth
  const height = $('main').clientHeight
  const left = x + panel.offsetWidth + 40 < width ? x + 30 : x - panel.offsetWidth - 30
  panel.style.left = Math.min(width - panel.offsetWidth - 12, Math.max(12, left)) + 'px'
  panel.style.top =
    Math.min(height - panel.offsetHeight - 12, Math.max(80, y - panel.offsetHeight / 2)) + 'px'
  if (document.activeElement?.matches('.pin,.nearby,.search-item,.locate')) {
    panel.querySelector('.collect,.nearby')?.focus({ preventScroll: true })
  }
}
function showItem(item, position) {
  const panel = popup(`
    <div class="popup-head" style="--color:${category(item).color}">${icon(item.type)}${item.dlc || category(item).label}</div>
    <h2>${item.name}</h2>
    <div class="location">${icon('pin')}${item.place}</div>
    <p>${item.hint}</p>
    <button class="collect" aria-pressed="${isDone(item)}">${icon(isDone(item) ? 'undo' : 'check')}${isDone(item) ? 'Mark as uncollected' : 'Mark as collected'}</button>`)
  panel.querySelector('.collect').onclick = () => toggle(item)
  placePanel(panel, position)
}
function showGroup(group, position) {
  const panel = popup('<div class="popup-head accent">' + icon('pin') + group.length + ' items nearby</div>')
  for (const item of group) panel.append(itemButton(item, 'nearby'))
  placePanel(panel, position)
}
function focusItem(item) {
  dismiss()
  if (mobile.matches) setDrawer(false)
  if (listing) switchView(false)
  const pos = atlas.locate(item)
  showItem(item, pos)
}

const categoryRows = {}
for (const [type, cat] of Object.entries(categories)) {
  const row = document.createElement('button')
  row.className = 'category'
  row.style.setProperty('--color', cat.color)
  row.innerHTML =
    icon(type) + cat.label + '<span class="amount"></span><span class="visibility" data-icon="eye"></span>'
  row.onclick = () => {
    if (active.has(type)) active.delete(type)
    else active.add(type)
    refresh()
  }
  categoryRows[type] = row
  $('#categories').append(row)
}

function renderProgress() {
  const count = items.filter(isDone).length
  const percent = Number(((100 * count) / items.length).toFixed(1))
  $('#total').innerHTML = '<b>' + count + ' / ' + items.length + '</b> collected'
  $('#percent').textContent = percent + '%'
  const meter = $('#meter')
  meter.setAttribute('aria-valuenow', count)
  meter.setAttribute('aria-valuemax', items.length)
  meter.firstElementChild.style.width = (100 * count) / items.length + '%'
  for (const [type, row] of Object.entries(categoryRows)) {
    const all = byType(type)
    row.hidden = !all.length
    const amount = all.filter(isDone).length
    row.querySelector('.amount').innerHTML = '<b>' + amount + '</b> / ' + all.length
    row.querySelector('.visibility').innerHTML = icon(active.has(type) ? 'eye' : 'eyeOff')
    row.setAttribute('aria-pressed', active.has(type))
    row.setAttribute(
      'aria-label',
      categories[type].label + ', ' + amount + ' of ' + all.length + ' collected',
    )
    row.title = (active.has(type) ? 'Hide ' : 'Show ') + categories[type].label
  }
}
function showAll(show = true) {
  active.clear()
  if (show) Object.keys(categories).forEach((type) => active.add(type))
  refresh()
}
$('#showAll').onclick = () => showAll()
$('#hideAll').onclick = () => showAll(false)
$('#hide').onchange = () => refresh()
function resetFilters() {
  $('#hide').checked = false
  $('#search').value = ''
  showAll()
}
$('#empty button').onclick = resetFilters
const normalize = (text) =>
  text
    .toLowerCase()
    .replaceAll('&', 'and')
    .replace(/[^a-z0-9]+/g, '')
const index = new Map(
  allItems.map((i) => [i, normalize([i.name, i.place, i.dlc, category(i).label, i.hint].join(' '))]),
)
function openRegion(name, search = '') {
  region = Object.hasOwn(regions, name) ? name : 'commonwealth'
  items = regions[region]
  $('#region').value = region
  const title = $('#region').selectedOptions[0].textContent
  $('#map').setAttribute(
    'aria-label',
    'Interactive map of ' + title + '. Drag to pan or use arrow keys. Zoom with the wheel or plus and minus.',
  )
  $('#search').value = search
  $('#hide').checked = false
  $('#list').scrollTop = 0
  $('#toast').hidden = true
  showAll()
  if (region === 'commonwealth' || region === 'mainland') atlas.resetView()
}
function chooseRegion(name, search) {
  openRegion(name, search)
  history.replaceState(null, '', '#' + region)
}
$('#region').onchange = (event) => chooseRegion(event.target.value)
window.addEventListener('hashchange', () => openRegion(location.hash.slice(1)))

function refresh() {
  dismiss()
  renderProgress()
  const tokens = $('#search').value.split(/\s+/).map(normalize).filter(Boolean)
  searchMatches = items.filter((item) => tokens.every((t) => index.get(item).includes(t)))
  filtered = searchMatches.filter((i) => active.has(i.type) && (!$('#hide').checked || !isDone(i)))
  $('#clear').hidden = !$('#search').value
  $('#empty').hidden = !!filtered.length
  $('#empty strong').textContent = !active.size ? 'All categories hidden' : 'No matching items'
  atlas.update(filtered, region)
  if (listing) renderList()
}
function suggest() {
  const box = $('#suggestions')
  if (!$('#search').value.trim()) {
    box.hidden = true
    return
  }
  box.replaceChildren()
  if (filtered.length) {
    const all = document.createElement('button')
    all.className = 'text-action'
    all.textContent =
      'View ' + filtered.length + (filtered.length === 1 ? ' match' : ' matches') + ' in checklist'
    all.onclick = () => {
      switchView(true)
      if (mobile.matches) setDrawer(false)
    }
    box.append(all)
    filtered.forEach((item) => box.append(itemButton(item, 'search-item')))
  } else {
    const message = document.createElement('p')
    message.textContent = searchMatches.length
      ? 'Matches hidden by filters.'
      : 'No matching items or locations.'
    box.append(message)
    if (searchMatches.length) {
      const reveal = document.createElement('button')
      reveal.textContent = 'Show matching items'
      reveal.className = 'text-action'
      reveal.onclick = () => {
        $('#hide').checked = false
        showAll()
        suggest()
      }
      box.append(reveal)
    }
  }
  // Make matches on other maps discoverable from the current search.
  const words = $('#search').value.split(/\s+/).map(normalize).filter(Boolean)
  for (const [name, records] of Object.entries(regions)) {
    if (name === region || !words.length) continue
    const count = records.filter((item) => words.every((word) => index.get(item).includes(word))).length
    if (!count) continue
    const jump = document.createElement('button')
    jump.className = 'text-action'
    jump.textContent =
      $('#region option[value="' + name + '"]').textContent +
      ' · ' +
      count +
      (count === 1 ? ' match' : ' matches')
    jump.onclick = () => {
      chooseRegion(name, $('#search').value)
      switchView(true)
      if (mobile.matches) setDrawer(false)
    }
    box.append(jump)
  }
  box.hidden = false
  box.scrollTop = 0
}
$('#search').oninput = () => {
  refresh()
  suggest()
}
$('#search').onfocus = $('#search').onclick = suggest
$('#search').onkeydown = (e) => {
  if (e.key === 'Enter' && filtered.length) focusItem(filtered[0])
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    $('#suggestions .search-item')?.focus()
  }
}
$('#clear').onclick = () => {
  $('#search').value = ''
  refresh()
  $('#search').focus()
}
document.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.searchbox,#suggestions')) $('#suggestions').hidden = true
  if (!e.target.closest('#layers,#layerPanel')) {
    $('#layerPanel').hidden = true
    $('#layers').setAttribute('aria-expanded', 'false')
  }
})

function renderList() {
  const list = $('#listItems')
  $('#resultCount').textContent = filtered.length + ' of ' + items.length + ' items'
  list.replaceChildren()
  if (!filtered.length) {
    const reset = document.createElement('button')
    reset.className = 'text-action'
    reset.textContent = 'No items shown. Reset filters'
    reset.onclick = resetFilters
    list.append(reset)
  }
  for (const [type, cat] of Object.entries(categories)) {
    const matches = filtered.filter((i) => i.type === type)
    if (!matches.length) continue
    const label = document.createElement('h3')
    label.className = 'list-label'
    label.style.setProperty('--color', cat.color)
    label.innerHTML =
      cat.label + '<span>' + matches.filter(isDone).length + ' / ' + matches.length + '</span>'
    list.append(label)
    for (const item of matches) {
      const row = document.createElement('div')
      row.className = 'row'
      const tick = document.createElement('button')
      tick.className = 'toggle'
      tick.setAttribute(
        'aria-label',
        (isDone(item) ? 'Mark as uncollected, ' : 'Mark as collected, ') + item.name + ' at ' + item.place,
      )
      tick.setAttribute('aria-pressed', isDone(item))
      tick.dataset.id = item.id
      if (isDone(item)) tick.innerHTML = icon('check')
      tick.onclick = () => {
        const next = row.nextElementSibling?.querySelector('.toggle')?.dataset.id
        toggle(item)
        const focus =
          list.querySelector('[data-id="' + item.id + '"]') || list.querySelector('[data-id="' + next + '"]')
        focus?.focus({ preventScroll: true })
      }
      const locate = itemButton(item, 'locate')
      locate.title = 'Show on map'
      const jump = document.createElement('button')
      jump.innerHTML = icon('pin')
      jump.className = 'plain'
      jump.title = 'Show on map'
      jump.setAttribute('aria-label', 'Show ' + item.place + ' on map')
      jump.onclick = locate.onclick
      row.append(tick, locate, jump)
      list.append(row)
    }
  }
}
function switchView(useList) {
  dismiss()
  listing = useList
  $('main').classList.toggle('listing', listing)
  $('#map').inert = listing
  $('#mapTools').hidden = listing
  $('#list').hidden = !listing
  $('#mapView').setAttribute('aria-pressed', !listing)
  $('#listView').setAttribute('aria-pressed', listing)
  if (listing) {
    renderList()
    $('#list').scrollTop = 0
  }
}
$('#mapView').onclick = () => switchView(false)
$('#listView').onclick = () => switchView(true)
$('#layers').onclick = () => {
  const open = $('#layerPanel').hidden
  dismiss()
  $('#layerPanel').hidden = !open
  $('#layers').setAttribute('aria-expanded', open)
}
for (const layer of ['terrain', 'atlas']) {
  $('#' + layer).onclick = () => {
    $('#map').classList.toggle('roads', layer === 'atlas')
    $('#terrain').setAttribute('aria-pressed', layer === 'terrain')
    $('#atlas').setAttribute('aria-pressed', layer === 'atlas')
  }
}
$('#placeNames').onchange = (e) => ($('#labels').hidden = !e.target.checked)
$('#gridSwitch').onchange = (e) => ($('.grid').hidden = !e.target.checked)
$('#full').hidden = !document.fullscreenEnabled
$('#full').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {
    toast('Full screen is unavailable in this browser')
  }
}
document.addEventListener('fullscreenchange', () => {
  const full = !!document.fullscreenElement
  $('#full').innerHTML = icon(full ? 'shrink' : 'fullscreen')
  $('#full').title = full ? 'Exit full screen' : 'Full screen'
  $('#full').setAttribute('aria-label', $('#full').title)
})

$('#account').onclick = $('#settings').onclick = () => {
  dismiss()
  showStatus()
  $('#backupStatus').hidden = true
  $('#preferences').showModal()
}
$('#preferences .close').onclick = () => $('#preferences').close()
$('#export').onclick = () => {
  const url = URL.createObjectURL(new Blob([encode()], { type: 'application/json' }))
  const anchor = document.createElement('a')
  anchor.download = 'fallout-4-progress.json'
  anchor.href = url
  anchor.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
$('#import').onclick = () => $('#file').click()
$('#file').onchange = async (e) => {
  const file = e.target.files[0]
  if (!file) return
  const session = account
  const status = $('#backupStatus')
  status.hidden = false
  try {
    if (file.size > 100000) throw new Error()
    const backup = decode(await file.text())
    if (session !== account) return
    const changes = [...backup].filter((id) => !collected.has(id))
    if (!applyChecks(changes, true)) return
    status.textContent = 'Imported ' + changes.length + ' new entries. Existing progress was kept.'
  } catch {
    status.textContent = 'Choose a progress JSON file exported by this map.'
  } finally {
    e.target.value = ''
  }
}
window.addEventListener('storage', (e) => {
  if (e.key !== key && e.key !== null) return
  try {
    guest = e.newValue ? decode(e.newValue) : new Set()
    if (!account) {
      collected = guest
      refresh()
    }
    saved = true
  } catch {
    saved = false
  } finally {
    showStatus()
  }
})
window.addEventListener('keydown', (e) => {
  if ($('#preferences').open || e.ctrlKey || e.altKey || e.metaKey) return
  if (e.key === 'Escape') {
    if (!$('#suggestions').hidden) $('#suggestions').hidden = true
    else if (mobile.matches && document.body.classList.contains('drawer')) setDrawer(false)
    else dismiss()
    return
  }
  if (e.target.matches('input,select')) return
  if (e.key === '/') {
    e.preventDefault()
    setDrawer(true)
    $('#search').focus()
  }
  if (!listing && ['+', '=', '-'].includes(e.key)) {
    e.preventDefault()
    atlas.zoom(e.key === '-' ? 1 / 1.4 : 1.4)
  }
})
openRegion(location.hash.slice(1))
atlas.resize()
startSync()
