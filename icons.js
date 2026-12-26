// Shared by the legend, map buttons and checklist.
const icons = {
  board: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 9h6v6H9z"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  star: '<path d="m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8-6.1-3.2-6.1 3.2L7.1 14 2.2 9.2l6.8-1Z"/><circle cx="12" cy="12" r="2"/>',
  recipe: '<path d="M8 2h8M10 2v7l-6 9a2.5 2.5 0 0 0 2 4h12a2.5 2.5 0 0 0 2-4l-6-9V2M8 14h8m-6 4h.1m4-1h.1"/>',
  medallion: '<circle cx="12" cy="15" r="7"/><path d="M8 9 4 2h5l4 6m2-2 2-4h4l-4 8m-7 5 2 2 3-4"/>',
  cappy: '<path d="M2 11q0-8 10-8t10 8l-1 6q-2 2-4 0-2 3-5 0-3 3-5 0-2 2-4 0ZM2 11q10 6 20 0M9 8h.1m5 0h.1"/>',
  marine: '<path d="M4 5 9 2q3 6 6 0l5 3-2 6 2 8-8 3-8-3 2-8ZM6 11l6 3 6-3m-6 3v7M9 8h6"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.3"/><path d="m16 16 5 5"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  collapse: '<path d="m14 6-6 6 6 6"/>',
  flag: '<path d="M4 21V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0"/>',
  pin: '<path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  map: '<path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12M2 6l1 1 2-2M2 12l1 1 2-2M2 18l1 1 2-2"/>',
  eye: '<path d="M2 12Q12-2 22 12 12 26 2 12Z"/><circle cx="12" cy="12" r="3.2"/>',
  eyeOff: '<path d="m3 3 18 18M9 5.5Q16 3 22 12l-3 3.5M5 8l-3 4q6 9 14 6M10 10a3 3 0 0 0 4 4"/>',
  check: '<path d="m4 12 5 5L20 6" stroke-width="2.7"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  fit: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2"/><path d="M1 12h4m14 0h4M12 1v4m0 14v4"/>',
  layers: '<path d="m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  fullscreen: '<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
  shrink: '<path d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6"/>',
  save: '<path d="M4 3h13l4 4v14H3V3h1m3 0v6h9V3M7 21v-8h10v8"/><path d="M13 6v1"/>',
  settings:
    '<path d="m14 2 .6 2.6 2.4 1.5 2.6-.8 2.1 3.5-2 1.9v2.6l2 1.9-2.1 3.5-2.6-.8-2.4 1.5L14 22h-4l-.6-2.6L7 17.9l-2.6.8-2.1-3.5 2-1.9v-2.6l-2-1.9 2.1-3.5 2.6.8 2.4-1.5L10 2Z"/><circle cx="12" cy="12" r="3.2"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  upload: '<path d="M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5"/>',
  undo: '<path d="M4 5v6h6M4 11a8 8 0 1 1 1 6"/>',
  bobblehead:
    '<g fill="currentColor" stroke="none"><path fill-rule="evenodd" d="M5 5C5-1 20 0 19 6v2q3 1 0 4-1 4-7 4t-7-4Q2 9 5 8zm1.8 2v4Q8 14.5 12 14.5t5.2-3.5V7l-3-2q-2 2.4-7.4 2"/><ellipse cx="9.6" cy="9.2" rx=".86" ry="1.2"/><ellipse cx="14.4" cy="9.2" rx=".86" ry="1.2"/><path d="M7 16.4q5 2 10 0l2 4H5ZM4 21h16v2H4Z"/></g><path stroke-width="1.2" d="M10 12q2 1.7 4 0"/>',
  magazine:
    '<g transform="rotate(12 12 12)"><path stroke-width="2.2" d="M5 19V4q0-1 2-1h11v14H7a2 2 0 0 0 0 4h12"/><path stroke-width="1.7" d="M8 4v12m3-9h4m-4 3h4m2 7v3"/></g>',
  armor:
    '<path stroke-width="2" d="M4 11V8Q4 2 12 2t8 6v3M3 10h18v5l-3 2-3-4H9l-3 4-3-2ZM6 16v3l3 1m9-4v3l-3 1M8 18l2-2h4l2 2-1 4H9Z"/><path d="M12 2v5M2 13v4m20-4v4M12 18v2"/>',
  core: '<path d="M6 6V3q6-2 12 0v3Zm0 12v3q6 2 12 0v-3ZM7 6v12M17 6v12"/><path stroke="none" fill="currentColor" d="M12.6 7h2l-2 4h2.9l-5 6 1.1-4H9Z"/>',
  game: '<rect x="1.6" y="5" width="20.8" height="14" rx="2.5"/><rect x="5" y="8" width="14" height="5.4" rx="2.7"/><path d="m6 19 1-3h10l1 3M8 10.7h.2m7.6 0h.2"/>',
  model:
    '<rect x="3.5" y="7" width="17" height="13" rx="3"/><circle cx="12" cy="3" r="1"/><path d="M12 4v3M1 12v4m22-4v4M8 11v2m8-2v2m-7 3h6"/>',
  book: '<path d="M2 4q5-1 10 2 5-3 10-2v15q-5-1-10 2-5-3-10-2ZM12 6v15m-7-9h4M7 10v4m8-5 4-1m-4 5 4-1"/>',
  tape: '<circle cx="7" cy="13" r="5"/><circle cx="17" cy="13" r="5"/><path d="M7 18h10M7 12.5v1m10-1v1M2 13V6h20v7"/>',
  note: '<path d="M5 2h10l5 5v15H5ZM14 2v6h6M9 12h7m-7 3h7m-7 3h4"/>',
}

function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icons[name]}</svg>`
}

document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)))
