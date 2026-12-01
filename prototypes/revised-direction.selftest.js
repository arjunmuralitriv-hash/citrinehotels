// Self-check for revised-direction.html, loaded only with ?selftest (add &stress=N to pad the portfolio to N).
// Run it in a visible or headless tab (anime pauses in hidden ones); add --force-prefers-reduced-motion for the reduced run.
// The result is written to <body data-selftest="…">. Everything is derived from window.CITRINE, never from a fixed count.
const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]
const wait = ms => new Promise(r => setTimeout(r, ms))
const op = el => +getComputedStyle(el).opacity
const ty = el => new DOMMatrix(getComputedStyle(el).transform).m42
const root = document.documentElement
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const stress = +new URLSearchParams(location.search).get('stress') || 0
const D = window.CITRINE, P = window.CITRINE_PROPS, R = window.CITRINE_RULES
const fails = [], notes = {}
const check = (name, ok, info) => { notes[name] = info; if (!ok) fails.push(name) }
const desktop = innerWidth > 1100

await wait(3400) // entrance: ≤600 ms start, then up to ~2.3 s for a full index of nine plus group labels
check('ready', root.classList.contains('is-ready'))
check('lenis', reduce ? !root.classList.contains('lenis') : root.classList.contains('lenis'))
check('heroCopyVisible', $$('.hero-copy > *').every(e => op(e) > 0.9), $$('.hero-copy > *').map(op))
check('indexVisible', $$('.places .group-items > li, .places .group-label').every(e => op(e) > 0.99))
check('dockVisible', op($('.enquiry-dock .wrap')) > 0.99)
check('pauseState', $('.pause-label').textContent === (reduce ? 'Play' : 'Pause'), $('.pause-label').textContent)
const fill = new DOMMatrix(getComputedStyle($('.place[aria-selected=true] .fill')).transform).a
const ruleShown = getComputedStyle($('.place .rule')).display !== 'none'
check('timer', reduce || !ruleShown ? true : fill > 0 && fill < 1, fill)

// Brand scope: no region or count hard-wired at brand level; counts follow the data.
const brandText = [$('#h1').textContent, $('.display').textContent, $('#choose').textContent, document.title].join(' | ')
check('brandNotKerala', !/kerala/i.test(brandText) && !/\bseven\b/i.test(brandText), brandText)
const countries = D.countries.filter(c => P.some(p => c.regions.some(r => r.id === p.region)))
check('h1NoCount', !/(one|two|three|four|five|six|seven|eight|nine|ten|\d+)/i.test($('#h1').textContent), $('#h1').textContent)
check('indexFromData', $$('.place').length === window.CITRINE_INDEX.length && $$('.place').length <= R.INDEX_MAX, $$('.place').length)
check('whereGrouped', $$('#q-place optgroup').length === new Set(P.map(p => p.region)).size && $$('#q-place option[value]').filter(o => o.value).length === P.length)

// No hue in the UI: no pink, yellow, orange or amber in any element's computed colours (the logo image and photos are exempt).
const pinkish = c => { const m = c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/); if (!m || (m[4] !== undefined && +m[4] < 0.05)) return false
  const [r, g, b] = [+m[1], +m[2], +m[3]]; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (mx - mn < 12) return false
  let h = mx === r ? ((g - b) / (mx - mn)) % 6 : mx === g ? (b - r) / (mx - mn) + 2 : (r - g) / (mx - mn) + 4; h = (h * 60 + 360) % 360
  return h >= 300 || h < 70 } // magenta through red, orange, amber and yellow
const pinkHits = []
for (const el of document.querySelectorAll('body *')) {
  if (el.closest('.brand') || el.tagName === 'IMG' || el.tagName === 'CANVAS' || el.closest('svg')) continue
  const cs = getComputedStyle(el)
  for (const prop of ['color', 'backgroundColor', 'borderTopColor', 'outlineColor']) if (pinkish(cs[prop]) && (prop !== 'outlineColor' || cs.outlineStyle !== 'none') && (prop !== 'borderTopColor' || parseFloat(cs.borderTopWidth) > 0)) pinkHits.push(`${el.tagName}.${el.className} ${prop} ${cs[prop]}`)
}
check('noHueUI', pinkHits.length === 0, pinkHits.slice(0, 5))

// Liquid glass labels: worst-case contrast from each element's live tint and minimum opacity (backdrop pure black or pure white).
const lin = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }
const Lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
const CR = (a, b) => { const [x, y] = [Lum(a), Lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const glassReport = []
for (const g of document.querySelectorAll('.glass')) {
  const cs = getComputedStyle(g); const tint = cs.getPropertyValue('--g-tint').trim().split(/\s+/).map(Number); const a = parseFloat(cs.getPropertyValue('--g-a'))
  const txt = cs.color.match(/[\d.]+/g).slice(0, 3).map(Number)
  const worst = Math.min(...[[0, 0, 0], [255, 255, 255]].map(bg => CR(tint.map((t, i) => a * t + (1 - a) * bg[i]), txt)))
  glassReport.push(`${g.className.replace(/\s+/g, '.')} ${worst.toFixed(2)}`)
  if (worst < 4.5) fails.push('glassContrast')
}
notes.glassContrast = glassReport

// The cursor-following ground is removed (client: colourless; it added nothing on white).
check('noGround', !document.querySelector('canvas, [data-ground]'), document.querySelectorAll('canvas, [data-ground]').length)
// The H1 carries the SEO line, visually hidden; the display line is not a heading.
check('h1Hidden', $('#h1').getBoundingClientRect().width <= 1 && !$('.display').matches('h1, h2, h3'), $('#h1').textContent)

// Hero is scroll-linked only with motion on.
scrollTo(0, 380); await wait(900)
check('parallax', reduce ? ty($('.slides')) === 0 : ty($('.slides')) > 20, ty($('.slides')))
check('copyExit', reduce ? op($('.hero-copy')) === 1 : op($('.hero-copy')) < 0.5, op($('.hero-copy')))

const hero = $('.hero'), headerH = $('.site-header').offsetHeight, hasDock = getComputedStyle($('#dock')).display !== 'none'
const heroBottom = hero.offsetTop + hero.offsetHeight
if (hasDock) {
  scrollTo(0, heroBottom - 56 - headerH + 4); await wait(900)
  check('docked', $('#dock').classList.contains('is-docked'), $('#dock').getBoundingClientRect().top)
}
scrollTo(0, heroBottom + 640); await wait(2600) // the bento unveil is 1100 ms + 90 ms per tile
check('headerHidesDown', reduce ? ty($('.site-header')) === 0 : ty($('.site-header')) < -(headerH - 8), ty($('.site-header')))
if (hasDock) check('dockFollows', Math.abs($('#dock').getBoundingClientRect().top - $('.site-header').getBoundingClientRect().bottom) < 2, $('#dock').getBoundingClientRect().top)
// only tiles in view now: the test jumps past tiles above the viewport, which a real scroll would have passed through
check('tilesRevealed', $$('.tile').filter(c => { const r = c.getBoundingClientRect(); return r.top < innerHeight - 40 && r.bottom > 40 }).every(c => op(c) > 0.99), $$('.tile').map(op))

await wait(600)

// Bento geometry: reading order = DOM order; rows fill the width with no holes; equal gaps; every photo shown whole
// (crop measured from the rendered box against the file's own pixel size); text inside the scrim zone.
const crops = {}
function geometry (label) {
  const tiles = $$('.tile'), rects = tiles.map(x => x.getBoundingClientRect())
  const ro = rects.every((r, k) => k === 0 || r.top > rects[k - 1].top + 1 || (Math.abs(r.top - rects[k - 1].top) <= 1 && r.left > rects[k - 1].left))
  check(label + ':readingOrder', ro, rects.map(r => [Math.round(r.left), Math.round(r.top)]))
  const B = $('.bento').getBoundingClientRect()
  const rows = []; rects.forEach((r, k) => { const row = rows.find(w => Math.abs(w.top - r.top) < 1); row ? row.items.push(k) : rows.push({ top: r.top, items: [k] }) })
  const rowFill = rows.map(w => { const L = Math.min(...w.items.map(k => rects[k].left)), Rr = Math.max(...w.items.map(k => rects[k].right)); return +(Math.abs(L - B.left) + Math.abs(Rr - B.right)).toFixed(2) })
  check(label + ':noHoles', rowFill.every(v => v <= 2), rowFill)
  const sameHeight = rows.every(w => Math.max(...w.items.map(k => rects[k].height)) - Math.min(...w.items.map(k => rects[k].height)) <= 1.5)
  check(label + ':rowsEvenHeight', sameHeight, rows.map(w => w.items.map(k => Math.round(rects[k].height))))
  const gaps = new Set(); rows.forEach(w => w.items.slice(1).forEach((k, i) => gaps.add(Math.round(rects[k].left - rects[w.items[i]].right))))
  check(label + ':evenGaps', gaps.size <= 1, [...gaps])
  // crop: share of the photo cut away by object-fit: cover, from the rendered media box and the file's pixel size
  const cropList = tiles.filter(x => x.querySelector('.tile-media img')).map(x => {
    const img = x.querySelector('.tile-media img'), m = x.querySelector('.tile-media').getBoundingClientRect()
    const a = (+img.getAttribute('width')) / (+img.getAttribute('height')), b = m.width / m.height
    const crop = 1 - Math.min(a / b, b / a)
    crops[label + ':' + x.dataset.id] = +(crop * 100).toFixed(2)
    return crop
  })
  check(label + ':photosWhole', cropList.every(c => c <= 0.03), Object.fromEntries(Object.entries(crops).filter(([k]) => k.startsWith(label + ':'))))
  const onPhoto = $('.tile-media') && getComputedStyle($('.tile-media')).position === 'absolute' // phone sets text below the photo instead
  const occ = tiles.filter(x => x.querySelector('.tile-media')).map(x => { const b = x.querySelector('.tile-body').getBoundingClientRect(), r = x.getBoundingClientRect(); return Math.round(r.bottom - b.top) })
  check(label + ':textInScrim', !onPhoto || occ.every(v => v <= 190), occ) // px of text from the tile's bottom; the scrim is ≥ 60 % black for 190 px
  notes[label + ':sizes'] = tiles.map((x, k) => `${x.dataset.id} ${Math.round(rects[k].width)}x${Math.round(rects[k].height)}`)
}
geometry('all')
if (stress > R.BENTO_MAX) check('stressCapped', $$('.tile:not(.tile--ask)').length === R.BENTO_MAX - 1 && /See all/.test($('.tile--ask').textContent), $$('.tile').length)

// Whole-tile focus ring from keyboard focus on a tile link (programmatic focus may not count as keyboard focus).
const tl = $$('.tile-link'), t2 = tl[Math.min(2, tl.length - 1)]
t2.focus({ preventScroll: true }) // a scrolling focus would re-hide the header before the scroll-up check
const fv = t2.matches(':focus-visible')
check('focusRing', !fv || getComputedStyle(t2.closest('.tile')).outlineStyle === 'solid', { focusVisible: fv })
t2.blur()
check('enquireReachable', $$('.tile[data-id]:not(.tile--ask)').every(x => { const a = x.querySelector('.enquire'), r = a.getBoundingClientRect(); return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('.enquire') === a || r.bottom > innerHeight || r.top < 0 }))

scrollTo(0, scrollY - 100); await wait(1000) // relative: a short page may clamp the earlier scroll
check('headerReturnsUp', ty($('.site-header')) === 0, ty($('.site-header')))

// Filters: Where leads, Landscape refines; landscapes with no match in the chosen place are disabled.
const region0 = P[0].region
const n0 = P.filter(p => p.region === region0).length
$(`#f-where .tab[data-where="${region0}"]`).click(); await wait(1900)
check('whereFilter', $$('.tile').length === n0 + 1 && $$('.tile').every(c => op(c) > 0.99), $$('.tile').length)
geometry('where')
const kind = P[0].kind, nk = P.filter(p => p.region === region0 && p.kind === kind).length
$(`#f-kind .tab[data-kind="${kind}"]`).click(); await wait(1900)
check('kindFilter', $$('.tile').length === nk + 1 && $$('.tile').every(c => op(c) > 0.99), $$('.tile').length)
const other = P.find(p => p.region !== region0)
if (other) {
  $(`#f-where .tab[data-where="${other.region}"]`).click(); await wait(1900)
  const disabled = $$('#f-kind .tab[aria-disabled=true]').map(b => b.dataset.kind)
  const expectDisabled = [...new Set(P.map(p => p.kind))].filter(k => !P.some(p => p.region === other.region && p.kind === k))
  check('kindsDisabledPerPlace', JSON.stringify(disabled.sort()) === JSON.stringify(expectDisabled.sort()), { disabled, expectDisabled })
  check('kindResetWhenUnavailable', P.some(p => p.region === other.region && p.kind === kind) || $('#f-kind .tab[data-kind="any"]').getAttribute('aria-pressed') === 'true')
}
$('#f-where .tab[data-where="all"]').click(); await wait(400)
if ($('#f-kind .tab[aria-pressed=true]').dataset.kind !== 'any') { $('#f-kind .tab[data-kind="any"]').click() }
await wait(1900)
check('backToBento', $$('.tile').length === Math.min(P.length, R.BENTO_MAX - 1) + 1 && $$('.tile').every(c => op(c) > 0.99) && !$('.bento').style.height, $$('.tile').length)
geometry('back')

// Enquire on a tile prefills that property in the Where list (desktop; phones open the sheet).
if (hasDock && !stress) {
  const last = P.at(-1)
  $(`.tile[data-id="${last.id}"] .enquire`).click(); await wait(1600)
  check('enquirePrefill', $('#q-place').value === last.id, $('#q-place').value)
}

const k3 = Math.min(3, window.CITRINE_INDEX.length - 1)
$$('.place')[k3].click(); await wait(1600)
check('manualSwitch', $$('.slide')[k3].classList.contains('is-active') && op($$('.slide')[k3]) > 0.99 && $('.place-line').textContent.includes(window.CITRINE_INDEX[k3].name), $('.place-line').textContent)

// Hero index alignment: one top for every progress rule, one baseline for every place name, no label overlapping a neighbour.
// (Scrolled back to the top first; on phones the index is a chip row and the rules are hidden, so names share one row instead.)
scrollTo(0, 0); await wait(900)
{
  const rules = $$('.place .rule').filter(r => getComputedStyle(r).display !== 'none').map(r => +r.getBoundingClientRect().top.toFixed(1))
  const names = $$('.place').map(b => { const r = document.createRange(); r.selectNodeContents(b.lastChild); return +r.getBoundingClientRect().bottom.toFixed(1) })
  const labels = $$('.group-label').map(l => l.getBoundingClientRect())
  const overlap = labels.some((a, i) => labels.some((b, j) => i < j && a.right > b.left + 0.5 && b.right > a.left + 0.5 && a.bottom > b.top + 0.5 && b.bottom > a.top + 0.5))
  const spread = v => v.length ? Math.max(...v) - Math.min(...v) : 0
  check('indexAligned', spread(rules) <= 0.5 && spread(names) <= 0.5 && !overlap, { ruleTops: [...new Set(rules)], nameBaselines: [...new Set(names)], overlap })
}

// Split headings: after scrolling the whole page and two resize cycles, each heading holds its text at most twice
// (the accessible copy plus the visible lines) and its descendant count does not grow.
const splitEls = $$('[data-split], .display')
const plain = el => (el.querySelector('span[style*="clip-path"]')?.textContent || el.textContent).trim()
const count0 = splitEls.map(el => el.querySelectorAll('*').length)
for (let y = 0; y <= document.documentElement.scrollHeight; y += 600) { scrollTo(0, y); await wait(120) }
await wait(1500)
const count1 = splitEls.map(el => el.querySelectorAll('*').length)
for (let k = 0; k < 2; k++) { dispatchEvent(new Event('resize')); await wait(800) }
const count2 = splitEls.map(el => el.querySelectorAll('*').length)
const reps = splitEls.map(el => { const t = plain(el); return t ? el.textContent.split(t).length - 1 : 0 })
check('splitOnce', reps.every(r => r <= 2) && count2.every((c, i) => c === count1[i]), { reps, count0, count1, count2 })

notes.crops = crops
document.body.dataset.selftest = JSON.stringify({ reduce, stress, pass: fails.length === 0, fails, notes })
