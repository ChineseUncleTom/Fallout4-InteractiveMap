// World space uses 4096 units per game cell. The terrain image covers 64 cells.
const places = [
  ['Sanctuary Hills', -80300, 90900],
  ['Concord', -60554, 73037],
  ['Lexington', -32863, 40688],
  ['Cambridge', -17400, 12800, 'major'],
  ['Boston', 15800, -20100, 'major'],
  ['Diamond City', -14983, -27496],
  ['Salem', 93264, 80526],
  ['Fort Hagen', -88309, -5672],
  ['Malden', 15400, 59700],
  ['Quincy', 27167, -85672],
  ['The Glowing Sea', -82600, -97100, 'sea'],
  ['Massachusetts\nBay', 96100, -31200, 'sea'],
  ['The Castle', 48344, -46534],
  ['Natick', -86900, -47200],
  ['Revere', 57246, 29647],
  ['Bunker Hill', 18180, 14064],
  ['Nahant', 90400, 28335],
  ['Jamaica Plain', 9997, -63267],
  ['Lynn Woods', 41800, 90500],
  ['Covenant', -8205, 46693],
  ['Spectacle Island', 74933, -59263],
  ['Vault 111', -89084, 91051],
  ['Goodneighbor', 21075, -12150],
  ['Boston Airport', 47952, -3154],
  ['Vault 81', -37903, -23820],
  ['The Prydwen', 52793, -11388],
  ['Walden Pond', -73758, 41816],
  ['University Point', 26403, -57775],
  ['Saugus Ironworks', 54987, 58896],
  ['Vault 95', -50143, -89927],
  ['Crater of Atom', -102319, -117033],
  ['Fort Strong', 76984, -17472],
]

const islandPlaces = [
  ['Far Harbor', 55296, 34112, 'major'],
  ['Acadia', 38868, 5734, 'major'],
  ['The Nucleus', -1128, -8282, 'major'],
  ['Echo Lake Lumber', -21160, 4785],
  ['Rayburn Point', -49875, 5560],
  ["Longfellow's Cabin", 54576, 42430],
  ["National Park Visitor's Center", 24295, 45805],
  ['Vim! Pop Factory', 7204, -30984],
  ['Southwest Harbor', 16161, -24412],
  ["Brooke's Head Lighthouse", -3332, -61117],
  ['Oceanarium', -10779, 50088],
  ['MS Azalea', 67974, -11121],
  ['Haddock Cove', -35478, -32168],
  ['Cranberry Island Bog', 29349, -50017],
  ['Aldersea Day Spa', 9189, 43632],
  ['Horizon Flight 1207', 17408, 16896],
  ['Beaver Creek Lanes', 50353, 24250],
  ['Old Pond House', 29951, -8256],
  ["DiMA's Cache", -59085, 13270],
  ['Fringe Cove Docks', -18234, -50360],
  ["Cliff's Edge Hotel", 31357, 36893],
  ['Ruined Church', -14161, -34062],
  ['Rock Point Camp', -44019, -21604],
  ['National Park HQ', 13768, 34791],
  ['Pine Crest Cavern', 20619, -5739],
  ['Wind Farm Maintenance', 45873, 5712],
  ['Harbor Grand Hotel', 42101, -23909],
  ['Northwood Ridge Quarry', 1632, -45296],
  ["Eagle's Cove Tannery", -9600, 34816],
  ['Huntress Island', 38714, -41461],
  ['Waves Crest Orphanage', 10361, -53780],
  ['Children of Atom Shrine', -29780, -24451],
  ['Glowing Grove', -22746, -9778],
  ['Coastal Pier', 4254, 61320],
]
const parkPlaces = [
  ['Nuka-Town USA', 596, -21444, 'major'],
  ['Galactic Zone', -15265, -2598, 'major'],
  ['Dry Rock Gulch', -14666, 18836],
  ['Safari Adventure', -1900, 37960, 'major'],
  ['Kiddie Kingdom', 11600, 10585],
  ['Nuka-World Junkyard', -35232, -19872],
  ['Nuka-World Power Plant', -57250, 6311],
  ['Nuka-Cola Bottling Plant', 12095, 28518],
  ['Bradberton', 29043, 46955],
  ['Nuka-Station', 3968, -33504],
  ['Grandchester Mystery Mansion', -32753, -38532],
  ['Bradberton Overpass', 28956, 14969],
  ['World of Refreshment', 10494, 23507],
  ['Starport Nuka', -17393, -2965],
  ['Fizztop Mountain', 3424, -5101],
  ["Evan's Home", -965, -47191],
  ['Morton Residence', 37755, 41234],
  ["Hubologist's Camp", -17041, -34616],
  ['Nuka-World Airfield', 11829, 38762],
  ['Nuka-World Red Rocket', 22262, 32637],
  ['Nuka-Galaxy', -20260, 2119],
  ['RobCo Battlezone', -13343, 2052],
  ['The Angry Anaconda', -5584, 45600],
  ["King Cola's Castle", 15675, 13488],
  ["Wixon's Shovel Museum", 23946, -15326],
  ['Safari Adventure Reptile House', -5616, 38944],
  ['Fun House', 11200, 13870],
  ['Cola-Cars Arena', 5120, -18560],
]

// Convert the cartography backgrounds' crop and offset into world-space bounds.
// Coordinates and landmark labels stay in each DLC's native game units.
function expansion(image, labels, range, scale, x, y, dx, dy) {
  const span = range / scale
  return { image, labels, span, x: x - (dx * span) / 4096, y: y + (dy * span) / 4096 }
}
const worlds = {
  commonwealth: { image: 'atlas', labels: places, span: 262144, x: 0, y: 0 },
  'far-harbor': expansion('far-harbor', islandPlaces, 186327, 1.247, -9001, 16907, -470, -475),
  'nuka-world': expansion('nuka-world', parkPlaces, 202584, 1.66, -9692, -2926, -100, 330),
}

function createMap({ select, dismiss, describe, category, isDone }) {
  let world = worlds.commonwealth
  const map = document.querySelector('#map')
  const ground = document.querySelector('#ground')
  const pins = document.querySelector('#pins')
  const labels = document.querySelector('#labels')
  const tooltip = document.querySelector('#tooltip')
  const coords = document.querySelector('#coords')
  const pointers = new Map()
  let items = [],
    groups = [],
    chosen,
    origin,
    drag,
    suppressClick = false
  let width, height, size, scale, offsetX, offsetY

  const baseSize = () => Math.max(width * 1.24, height * 1.5, 900)
  const minSize = () => Math.min(width, height) * 0.97
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v))
  const project = (p) => ({
    x: (0.5 + (p.x - world.x) / world.span) * size,
    y: (0.5 - (p.y - world.y) / world.span) * size,
  })
  const unproject = (x, y) => ({
    x: world.x + (x - offsetX - size / 2) / scale,
    y: world.y + (size / 2 + offsetY - y) / scale,
  })
  function updateCoords(x, y) {
    const point = unproject(x, y)
    coords.textContent = 'X ' + Math.round(point.x) + '  /  Y ' + Math.round(point.y)
  }
  // Avoid clipping text at the edges and placing pins behind the fixed controls.
  function updateVisibility() {
    const small = window.innerWidth <= 760
    const blocked = (x, y, w, h) => {
      const left = x - w + offsetX,
        right = x + w + offsetX
      const top = y - h + offsetY,
        bottom = y + h + offsetY
      return (
        (top < (small ? 57 : 74) && (right > width - (small ? 210 : 290) || left < (small ? 60 : 275))) ||
        (bottom > height - 224 && right > width - 71) ||
        (bottom > height - 110 && left < (small ? 64 : 90)) ||
        (bottom > height - 51 && left < (small ? 155 : 260))
      )
    }
    for (const group of groups) {
      const x = group.x + offsetX,
        y = group.y + offsetY
      group.button.hidden =
        x < 5 || x > width - 5 || y < 5 || y > height - 5 || blocked(group.x, group.y, 18, 18)
    }
    for (const el of labels.children) {
      const { x, y, w, h } = el.box
      el.hidden =
        x + offsetX < w ||
        x + offsetX > width - w ||
        y + offsetY < h ||
        y + offsetY > height - h ||
        blocked(x, y, w, h)
    }
  }
  function pan(x, y) {
    // Keep a margin so pins near the limits can move clear of the controls.
    const marginX = Math.min(width * 0.46, size * 0.55)
    const marginY = Math.min(height * 0.46, size * 0.55)
    offsetX = clamp(x, marginX - size, width - marginX)
    offsetY = clamp(y, marginY - size, height - marginY)
    const translate = `translate3d(${offsetX}px,${offsetY}px,0)`
    ground.style.transform = translate + ' scale(' + size / 2048 + ')'
    pins.style.transform = labels.style.transform = translate
    updateCoords(width / 2, height / 2)
    updateVisibility()
    tooltip.hidden = true
  }

  function labelPlaces() {
    const boxes = groups.map(({ x, y }) => [x - 21, y - 23, x + 23, y + 20])
    const content = document.createDocumentFragment()
    for (const [index, [name, x, y, style = '']] of world.labels.entries()) {
      if ((index >= 12 && size < 1050) || (index >= 21 && size < 1450) || (index >= 26 && size < 1850))
        continue
      const point = project({ x, y })
      const w = Math.max(...name.split('\n').map((line) => line.length)) * (style ? 6.8 : 5.1)
      const h = style === 'sea' ? 25 : 11
      const options = [
        [0, 0],
        [0, -34],
        [0, 36],
        [0, -53],
        [0, 56],
        [w + 28, 0],
        [-w - 28, 0],
      ]
      for (const dy of [40, -42, 63, -65, 84, -86]) {
        for (const dx of [20, -20, 44, -44, 60, -60, 0]) options.push([dx, dy])
      }
      for (const [dx, dy] of options) {
        const cx = point.x + dx,
          cy = point.y + dy
        if (boxes.some(([l, t, r, b]) => l < cx + w && r > cx - w && t < cy + h && b > cy - h)) continue
        const place = document.createElement('div')
        place.className = 'place ' + style
        place.textContent = name
        place.style.left = cx + 'px'
        place.style.top = cy + 'px'
        place.box = { x: cx, y: cy, w, h }
        content.append(place)
        boxes.push([cx - w - 8, cy - h - 4, cx + w + 8, cy + h + 4])
        break
      }
    }
    labels.replaceChildren(content)
  }

  function groupPins() {
    groups = []
    // Prefer showing a remaining pickup when a group is partly collected.
    const priority = (item) => (item === chosen ? -1 : Number(isDone(item)))
    const ordered = [...items].sort((a, b) => priority(a) - priority(b))
    for (const item of ordered) {
      const { x, y } = project(item)
      const existing = groups.find((g) => Math.hypot(g.x - x, g.y - y) < (size < 2200 ? 58 : 44))
      if (existing) existing.items.push(item)
      else groups.push({ x, y, items: [item] })
    }
    const buttons = document.createDocumentFragment()
    for (const group of groups) {
      const list = group.items
      const first = list[0]
      const done = list.every(isDone)
      const pin = document.createElement('button')
      pin.className = 'pin' + (done ? ' done' : '')
      pin.style.left = group.x + 'px'
      pin.style.top = group.y + 'px'
      pin.style.setProperty('--color', category(first).color)
      pin.innerHTML =
        icon(done ? 'check' : first.type) + (list.length > 1 ? '<em>' + list.length + '</em>' : '')
      pin.setAttribute('aria-label', describe(list) + (done ? ', collected' : ''))
      pin.dataset.id = first.id
      pin.addEventListener('click', () => {
        tooltip.hidden = true
        highlight(first)
        select(list, { x: group.x + offsetX, y: group.y + offsetY })
      })
      pin.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'touch' || pointers.size || pin.classList.contains('chosen')) return
        tooltip.textContent = list.length > 1 ? list.length + ' items nearby' : first.name
        const subtitle = document.createElement('small')
        subtitle.textContent =
          list.length > 1 ? [...new Set(list.map((i) => i.place))].slice(0, 3).join(' · ') : first.place
        tooltip.append(subtitle)
        tooltip.hidden = false
        tooltip.style.left =
          clamp(group.x + offsetX - tooltip.offsetWidth / 2, 8, width - tooltip.offsetWidth - 8) + 'px'
        const above = group.y + offsetY - tooltip.offsetHeight - 27
        tooltip.style.top = (above > 8 ? above : group.y + offsetY + 26) + 'px'
      })
      pin.addEventListener('pointerleave', () => (tooltip.hidden = true))
      pin.addEventListener('focus', () => {
        if (!pin.matches(':focus-visible')) return
        // Keep keyboard focus on the map rather than scrolling the outer document.
        map.parentElement.scrollTo(0, 0)
        if (
          group.x + offsetX < 28 ||
          group.x + offsetX > width - 35 ||
          group.y + offsetY < 90 ||
          group.y + offsetY > height - 35
        )
          pan(width / 2 - group.x, height / 2 - group.y)
      })
      group.button = pin
      buttons.append(pin)
    }
    pins.replaceChildren(buttons)
    highlight(chosen)
    labelPlaces()
    updateVisibility()
  }
  function highlight(item) {
    chosen = item
    for (const group of groups) group.button.classList.toggle('chosen', group.items.includes(item))
  }
  function draw(newSize, center, anchorX = width / 2, anchorY = height / 2) {
    size = clamp(newSize, minSize(), 9500)
    scale = size / world.span
    const pos = project(center)
    pan(anchorX - pos.x, anchorY - pos.y)
    groupPins()
    document.querySelector('#zoomIn').disabled = size >= 9500
    document.querySelector('#zoomOut').disabled = size <= minSize()
  }
  function reset() {
    dismiss()
    if (world === worlds.commonwealth) draw(baseSize(), { x: -5900, y: 13400 })
    else draw(Math.max(width, height, 800), world)
    fitIfOffscreen()
  }
  function fitIfOffscreen() {
    if (!items.length || groups.some((group) => !group.button.hidden)) return
    const x = items.map((item) => item.x),
      y = items.map((item) => item.y)
    const center = { x: (Math.min(...x) + Math.max(...x)) / 2, y: (Math.min(...y) + Math.max(...y)) / 2 }
    const fit = Math.min(
      (width - 100) / (Math.max(...x) - Math.min(...x)),
      (height - 180) / (Math.max(...y) - Math.min(...y)),
    )
    draw(Math.min(size, fit * world.span), center)
  }
  function zoom(factor, x = width / 2, y = height / 2) {
    dismiss()
    draw(size * factor, unproject(x, y), x, y)
  }
  function resize() {
    if (!map.clientWidth || !map.clientHeight) return
    if (width === map.clientWidth && height === map.clientHeight) return
    const center = size && unproject(width / 2, height / 2)
    const ratio = size && size / baseSize()
    width = map.clientWidth
    height = map.clientHeight
    if (size) {
      dismiss()
      draw(baseSize() * ratio, center)
    } else reset()
  }

  map.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      const rect = map.getBoundingClientRect()
      zoom(
        2 ** (-clamp(e.deltaY * (e.deltaMode === 1 ? 20 : 1), -140, 140) / 330),
        e.clientX - rect.left,
        e.clientY - rect.top,
      )
    },
    { passive: false },
  )
  map.addEventListener('dblclick', (e) => {
    if (e.target.closest('.pin')) return
    const rect = map.getBoundingClientRect()
    zoom(1.6, e.clientX - rect.left, e.clientY - rect.top)
  })
  function gesture() {
    const [a, b] = pointers.values()
    if (!b) return { ...a, distance: 0 }
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) }
  }
  function startGesture() {
    if (!pointers.size) return
    origin = gesture()
    drag = { x: offsetX, y: offsetY, center: unproject(origin.x, origin.y), size }
  }
  function localPoint(e) {
    const rect = map.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }
  map.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return
    pointers.set(e.pointerId, localPoint(e))
    // Keep pinch events on the stationary viewport while zoom rebuilds the pins.
    if (pointers.size > 1) for (const id of pointers.keys()) map.setPointerCapture(id)
    else e.target.setPointerCapture(e.pointerId)
    suppressClick = pointers.size > 1
    if (suppressClick) dismiss()
    startGesture()
  })
  map.addEventListener('pointermove', (e) => {
    const point = localPoint(e)
    if (!pointers.has(e.pointerId)) return updateCoords(point.x, point.y)
    pointers.set(e.pointerId, point)
    const next = gesture(),
      dx = next.x - origin.x,
      dy = next.y - origin.y
    if (!suppressClick && Math.hypot(dx, dy) < 5) return
    if (!suppressClick) dismiss()
    suppressClick = true
    map.classList.add('dragging')
    if (origin.distance) draw((drag.size * next.distance) / origin.distance, drag.center, next.x, next.y)
    else pan(drag.x + dx, drag.y + dy)
  })
  function endPointer(e) {
    if (!pointers.delete(e.pointerId)) return
    if (!pointers.size) map.classList.remove('dragging')
    else startGesture()
  }
  window.addEventListener('pointerup', endPointer)
  window.addEventListener('pointercancel', endPointer)
  map.addEventListener(
    'click',
    (e) => {
      if (suppressClick && e.detail) return e.stopPropagation()
      if (!e.target.closest('.pin')) dismiss()
    },
    true,
  )
  map.addEventListener('keydown', (e) => {
    const delta = { ArrowUp: [0, 85], ArrowDown: [0, -85], ArrowLeft: [85, 0], ArrowRight: [-85] }[e.key]
    if (!delta) return
    e.preventDefault()
    dismiss()
    pan(offsetX + delta[0], offsetY + delta[1])
  })
  document.querySelector('#zoomIn').onclick = () => zoom(1.4)
  document.querySelector('#zoomOut').onclick = () => zoom(1 / 1.4)
  document.querySelector('#resetMap').onclick = reset
  function locate(item) {
    // Give the requested pickup priority over other pins sharing its entrance.
    chosen = item
    draw(
      Math.max(2600, size),
      item,
      width * (width < 600 ? 0.5 : 0.35),
      height * (window.innerWidth <= 760 ? 0.28 : 0.46),
    )
    const pos = project(item)
    return { x: pos.x + offsetX, y: pos.y + offsetY }
  }
  // Delay the first render until all the application callbacks have been assigned.
  const observer = new ResizeObserver(resize)
  observer.observe(map)
  return {
    update(next, region) {
      items = next
      const target = worlds[region] || worlds.commonwealth
      if (world !== target) {
        world = target
        map.classList.toggle('expansion', world !== worlds.commonwealth)
        ground.querySelector('.atlas').src = 'assets/' + world.image + '.jpg'
        document.querySelector('.basemaps').hidden = world !== worlds.commonwealth
        if (size) reset()
        return
      }
      if (!size) return
      groupPins()
      fitIfOffscreen()
    },
    resetView() {
      if (size) reset()
    },
    locate,
    highlight,
    zoom,
    resize,
  }
}
