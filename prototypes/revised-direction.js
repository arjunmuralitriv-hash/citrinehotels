// Revised direction prototype: motion on Lenis + anime.js (reference-direction.md §3.9).
// Scroll-linked work (hero parallax and copy exit, enquiry-bar docking, header hide/show) is driven from
// Lenis's scroll event, not anime's onScroll, which runs one frame late with Lenis (prototypes/README.md).
// One-shot reveals use anime's onScroll as a trigger only, as shared/common.js does.
import { animate, createTimeline, onScroll, splitText, stagger, utils } from 'animejs'
import { t, ease, reduce, initLenis } from './shared/common.js'

// Split each heading exactly once. A second splitText on an element that is already split takes the split markup as its
// "original" text, so anime's own re-split (on resize or font load) then nests a hidden copy inside a hidden copy.
// One instance per element, kept here; a resize lets anime re-split that same instance (it reverts first).
const splits = new WeakMap()
const splitOnce = (el, opts) => { if (!splits.has(el)) splits.set(el, splitText(el, opts)); return splits.get(el) }

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const root = document.documentElement
const mobile = () => matchMedia('(max-width: 860px)').matches
const lenis = initLenis() // null under reduced motion
window.CITRINE_LENIS = lenis // prototype debugging hook (probe scripts read its direction)

/* ---------- liquid glass: refraction where Chromium can do it; a pointer-reactive highlight on clear glass ---------- */
// backdrop-filter: url(#…) renders only in Chromium; elsewhere the declaration would be dropped, so it is opted in by class
if (CSS.supports('backdrop-filter', 'blur(1px)') && navigator.userAgentData?.brands?.some(b => /Chromium/.test(b.brand))) root.classList.add('lg-refract')
let glassRaf = 0, glassEv = null
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || reduce) return
  glassEv = e
  if (!glassRaf) glassRaf = requestAnimationFrame(() => {
    glassRaf = 0
    const g = glassEv.target.closest?.('.glass:not(.glass--dark)')
    if (!g) return
    const r = g.getBoundingClientRect()
    g.style.setProperty('--mx', `${glassEv.clientX - r.left}px`); g.style.setProperty('--my', `${glassEv.clientY - r.top}px`)
  })
}, { passive: true })

/* ---------- hero: the places in the index (rendered from data by revised-direction.render.js) ---------- */
const PLACES = window.CITRINE_INDEX.map(p => [p.line, p.name])
const hero = $('.hero'), copy = $('.hero-copy'), slidesBox = $('.slides')
const slides = $$('.slide'), tabs = $$('.place')
const lineBox = $('.place-line'), link = $('#place-link'), pauseBtn = $('.pause')
const dwell = () => (mobile() ? t('--duration-dwell-mobile') : t('--duration-dwell')) || 7000
let current = 0, timer = null
let userPaused = reduce || sessionStorage.getItem('citrine-paused') === '1' // reduced motion: starts paused
const holds = new Set()
const running = () => !userPaused && holds.size === 0

// The active rule's fill is the timer: anime pauses it in a hidden tab, and its completion advances the place.
function startTimer () {
  timer?.revert()
  const fill = tabs[current].querySelector('.fill')
  timer = animate(fill, { scaleX: [0, 1], duration: dwell(), ease: 'linear', autoplay: running(), onComplete: () => go(current + 1, 'auto') })
}
const syncTimer = () => { if (!timer) return; running() ? timer.play() : timer.pause() }
const hold = (k, on) => { if (on === holds.has(k)) return; on ? holds.add(k) : holds.delete(k); syncTimer() }

function setPauseUI () {
  pauseBtn.setAttribute('aria-pressed', userPaused)
  pauseBtn.querySelector('.pause-label').textContent = userPaused ? 'Play' : 'Pause'
  pauseBtn.querySelector('.i-pause').style.display = userPaused ? 'none' : ''
  pauseBtn.querySelector('.i-play').style.display = userPaused ? '' : 'none'
}

function swapLine (text) {
  const old = lineBox.lastElementChild
  const next = document.createElement('span'); next.textContent = text
  lineBox.append(next)
  const d = t('--motion-reveal-distance')
  if (reduce) { old?.remove(); return }
  if (old) animate(old, { opacity: [1, 0], y: [0, -d], duration: t('--duration-base'), ease: ease('exit'), onComplete: () => old.remove() })
  animate(next, { opacity: [0, 1], y: [d, 0], duration: t('--duration-slower'), ease: ease('emphasized'), delay: 120 })
}

function go (i, how = 'manual') {
  i = (i + slides.length) % slides.length
  if (i === current) return
  const prev = current; current = i
  tabs.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1 })
  utils.set(tabs[prev].querySelector('.fill'), { scaleX: 0 })
  // crossfade: the new slide fades in on top, then the old one is cleared
  slides.forEach((s, k) => { s.style.zIndex = k === i ? 2 : k === prev ? 1 : 0 })
  const inc = slides[i], out = slides[prev], img = inc.querySelector('img')
  img.loading = 'eager'
  img.decode().catch(() => {}).then(() => {
    animate(inc, { opacity: [0, 1], duration: how === 'auto' ? t('--duration-crossfade') : t('--duration-crossfade-manual'), ease: ease('crossfade'),
      onComplete: () => { if (current === i) { out.style.opacity = 0; out.classList.remove('is-active') } } })
    inc.classList.add('is-active')
    if (!reduce) animate(img, { scale: [t('--hero-drift-scale'), 1], duration: dwell() + t('--duration-crossfade'), ease: 'linear' })
  })
  swapLine(PLACES[i][0])
  syncHeaderVeil()
  link.firstChild.textContent = 'Explore ' + PLACES[i][1] + ' '
  if (mobile()) { const li = tabs[i].parentElement, row = $('.places'); row.scrollTo({ left: li.offsetLeft - (row.clientWidth - li.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' }) }
  startTimer()
}

slides.forEach((s, k) => { s.style.opacity = k === 0 ? 1 : 0 })
tabs.forEach((b, k) => {
  b.addEventListener('click', () => go(k))
  b.addEventListener('keydown', e => {
    const map = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: tabs.length - 1 }
    if (e.key in map) { e.preventDefault(); go(map[e.key]); tabs[current].focus() }
  })
})
pauseBtn.addEventListener('click', () => { userPaused = !userPaused; sessionStorage.setItem('citrine-paused', userPaused ? '1' : '0'); setPauseUI(); syncTimer() })
$('.places').addEventListener('pointerenter', e => e.pointerType === 'mouse' && hold('hover', true))
$('.places').addEventListener('pointerleave', () => hold('hover', false))
hero.addEventListener('focusin', () => hold('focus', true))
hero.addEventListener('focusout', e => { if (!hero.contains(e.relatedTarget)) hold('focus', false) })
setPauseUI()

/* ---------- scroll: one handler, fed by Lenis (or native scroll under reduced motion) ---------- */
const header = $('.site-header'), dock = $('#dock')
const headerH = () => header.offsetHeight
// Scrubbed, paused timeline: photo drifts down at 12 % of scroll speed (parallax); the copy lifts and fades over the first half of the hero.
const heroOut = reduce ? null : createTimeline({ autoplay: false })
  .add(slidesBox, { y: [0, hero.offsetHeight * t('--hero-parallax')], duration: 1000, ease: 'linear' }, 0) // shortcut: distance measured once at load; rebuild on resize in production
  .add(copy, { opacity: [1, 0], y: [0, -40], duration: 500, ease: 'linear' }, 0)
let docked = false, headerHidden = false, lastY = scrollY

function setHeaderHidden (hide) {
  if (hide === headerHidden) return
  headerHidden = hide
  const y = hide ? -headerH() : 0
  const opts = { duration: t('--duration-slow'), ease: ease('emphasized') }
  animate(header, { y, ...opts })
  animate(dock, { y, ...opts }) // the docked bar follows the header up and down, so it never leaves a gap
}

// Frosted header, one uniform neutral veil: over the hero, the active slide's measured navVeil; past it, 86 % white glass.
function syncHeaderVeil () {
  const overHero = hero.getBoundingClientRect().bottom > header.getBoundingClientRect().bottom
  header.style.setProperty('--nav-veil', overHero ? Math.max(0.3, +slides[current].dataset.navVeil) : 0.86)
}

function onScrollFrame (y, direction) {
  syncHeaderVeil()
  const heroBottom = hero.offsetTop + hero.offsetHeight
  const p = Math.min(1, Math.max(0, y / hero.offsetHeight))
  heroOut?.seek(heroOut.duration * p)
  copy.inert = p > 0.45
  hold('scroll', p > 0.6)
  // Geometry, not scroll maths: Lenis reports its eased value, so read where the bar actually is.
  const isDocked = !mobile() && dock.getBoundingClientRect().top <= header.getBoundingClientRect().bottom + 1
  if (isDocked !== docked) { docked = isDocked; dock.classList.toggle('is-docked', docked) }
  // Header: hides on the way down once past the hero, returns on any scroll up (Marriott keeps only the search bar).
  if (reduce) return
  if (y <= heroBottom + 120 || direction < 0) setHeaderHidden(false)
  else if (direction > 0) setHeaderHidden(true)
}
if (lenis) lenis.on('scroll', l => onScrollFrame(l.scroll, l.direction))
else addEventListener('scroll', () => { const y = scrollY; onScrollFrame(y, Math.sign(y - lastY)); lastY = y }, { passive: true })
addEventListener('resize', () => onScrollFrame(scrollY, 0))
onScrollFrame(scrollY, 0)

/* ---------- enquiry entry: buttons scroll to the bar and prefill it ---------- */
const select = $('#q-place')
function toEnquiry (id) {
  if (mobile()) { alert('Prototype: on a phone this opens the existing enquiry sheet' + (id ? ', prefilled.' : '.')); return }
  if (id) select.value = id
  const target = hero.offsetTop + hero.offsetHeight - 56 - headerH()
  const focus = () => select.focus({ preventScroll: true })
  if (scrollY >= target - 2) return focus()
  lenis ? lenis.scrollTo(target, { duration: 1.1, onComplete: focus }) : (scrollTo(0, target), focus())
}
// Delegated, because the bento re-renders when filtered. A tile's Enquire prefills its property in the Where list.
document.addEventListener('click', e => {
  const a = e.target.closest('a[href="#plan"]')
  if (!a) return
  e.preventDefault()
  const tile = a.closest('.tile[data-id]')
  toEnquiry(tile && tile.dataset.id !== 'ask' && !tile.classList.contains('tile--placeholder') ? tile.dataset.id : null)
})

/* ---------- Stays menu: country → region → property, from data ---------- */
const staysBtn = $('.nav-stays'), staysPanel = $('#stays-panel')
function setStays (open) {
  staysBtn.setAttribute('aria-expanded', open)
  staysPanel.hidden = !open
  if (open && !reduce) animate(staysPanel, { opacity: [0, 1], y: [-8, 0], duration: t('--duration-slow'), ease: ease('emphasized') })
}
staysBtn.addEventListener('click', () => setStays(staysBtn.getAttribute('aria-expanded') !== 'true'))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !staysPanel.hidden) { setStays(false); staysBtn.focus() } })
document.addEventListener('click', e => { if (!staysPanel.hidden && !e.target.closest('#stays-panel, .nav-stays')) setStays(false) })

/* ---------- section reveals (one-shot triggers) ---------- */
function revealGroup (group) {
  const items = $$('[data-reveal]', group)
  const d = t('--motion-reveal-distance')
  onScroll({
    target: group, enter: 'bottom-=10% top', repeat: false,
    onEnter: () => {
      if (group.dataset.revealed) return // a group reveals once, whatever fires the trigger again
      group.dataset.revealed = '1'
      items.forEach((el, k) => {
        const delay = k * t('--stagger-base')
        if (el.hasAttribute('data-split') && document.fonts.status === 'loaded') {
          // Headings rise line by line out of a clipping mask.
          utils.set(el, { opacity: 1 })
          const { lines } = splitOnce(el, { lines: { wrap: 'clip' } })
          animate(lines, { y: ['100%', '0%'], duration: t('--duration-unveil'), ease: ease('emphasized'), delay: stagger(t('--stagger-base'), { start: delay }) })
        } else {
          animate(el, { opacity: [0, 1], y: [d, 0], duration: t('--duration-reveal'), ease: ease('emphasized'), delay })
        }
      })
    }
  })
}

/* ---------- bento: unveil, hover, filter ---------- */
const bento = $('.bento')
const visibleTiles = () => $$('.tile', bento)

// Unveil: each tile opens from below (clip-path), its photo settles from 1.1 to 1, its text rises after; reading order, 90 ms apart.
function unveil (list, { gap = t('--stagger-card'), dur = t('--duration-unveil'), force = false } = {}) {
  list = list.filter(x => force || !x.dataset.shown) // a late scroll trigger must not replay a tile the filter already showed
  list.forEach(x => { x.dataset.shown = '1' })
  if (reduce) { utils.set(list, { opacity: 1 }); return }
  list.forEach((tile, k) => {
    const delay = k * gap
    animate(tile, { opacity: [0, 1], clipPath: ['inset(8% 0% 0% 0% round 6px)', 'inset(0% 0% 0% 0% round 6px)'], duration: dur, ease: ease('emphasized'), delay })
    const img = $('.tile-media img', tile)
    if (img) animate(img, { scale: [1.04, 1], duration: dur + 300, ease: ease('emphasized'), delay })
    const body = $('.tile-body', tile)
    if (body) animate(body, { opacity: [0, 1], y: [12, 0], duration: t('--duration-reveal'), ease: ease('emphasized'), delay: delay + 200 })
  })
}
function revealCards () {
  if (mobile()) {
    // One column: each tile unveils as it arrives (looked up at trigger time, since filtering re-renders tiles).
    visibleTiles().forEach(tile => onScroll({ target: tile, enter: 'bottom-=8% top', repeat: false, onEnter: () => tile.isConnected && unveil([tile]) }))
  } else {
    // The block is one composition, so it unveils as one, in reading order.
    onScroll({ target: bento, enter: 'bottom-=12% top', repeat: false, onEnter: () => unveil(visibleTiles()) })
  }
}

// Hover (mouse only), delegated: the photo eases to 1.03 and back. Restrained: no tilt, no text movement.
let hovered = null
bento.addEventListener('pointerover', e => {
  const tile = e.target.closest('.tile'); if (tile === hovered) return
  if (hovered && !reduce) { const im = $('.tile-media img', hovered); im && animate(im, { scale: 1, duration: t('--duration-slower'), ease: ease('emphasized') }) }
  hovered = tile
  const img = tile && $('.tile-media img', tile)
  if (img && e.pointerType === 'mouse' && !reduce) animate(img, { scale: 1.03, duration: t('--duration-slower'), ease: ease('emphasized') })
})
bento.addEventListener('pointerleave', () => { if (hovered && !reduce) { const im = $('.tile-media img', hovered); im && animate(im, { scale: 1, duration: t('--duration-slower'), ease: ease('emphasized') }) } hovered = null })

// Filters: "Where" (region and country) leads, "Landscape" refines. With both at their defaults the bento shows;
// any filter shows the matches as even rows of single tiles plus the enquiry tile, so no tile is enlarged past
// what its photo carries. Landscape options with no match in the chosen place are disabled, not hidden.
const props = window.CITRINE_PROPS
const state = { where: 'all', kind: 'any' }
const match = p => (state.where === 'all' || p.region === state.where) && (state.kind === 'any' || p.kind === state.kind)
function syncKinds () {
  $$('#f-kind .tab').forEach(b => {
    const k = b.dataset.kind
    const has = k === 'any' || props.some(p => p.kind === k && (state.where === 'all' || p.region === state.where))
    b.toggleAttribute('aria-disabled', !has); if (!has) b.setAttribute('aria-disabled', 'true')
    if (!has && state.kind === k) { state.kind = 'any' }
  })
  $$('#f-kind .tab').forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === state.kind))
}
let filtering = null
function applyFilter () {
  const list = props.filter(match)
  const even = !(state.where === 'all' && state.kind === 'any')
  const swap = () => {
    const h0 = bento.offsetHeight
    window.CITRINE_RENDER_BENTO(list, { even })
    if (reduce) { utils.set(visibleTiles(), { opacity: 1 }); visibleTiles().forEach(x => { x.dataset.shown = '1' }); return }
    const h1 = bento.offsetHeight
    utils.set(visibleTiles(), { opacity: 0 })
    animate(bento, { height: [h0, h1], duration: t('--duration-slower'), ease: ease('emphasized'), onComplete: () => { bento.style.height = '' } })
    unveil(visibleTiles(), { gap: 60, dur: 800, force: true })
  }
  filtering?.cancel()
  if (reduce) return swap()
  filtering = animate(visibleTiles(), { opacity: 0, y: [0, -8], duration: t('--duration-base'), ease: ease('exit'), onComplete: swap })
}
$('#f-where').addEventListener('click', e => {
  const b = e.target.closest('.tab'); if (!b || b.getAttribute('aria-pressed') === 'true') return
  $$('#f-where .tab').forEach(x => x.setAttribute('aria-pressed', x === b))
  state.where = b.dataset.where; syncKinds(); applyFilter()
})
$('#f-kind').addEventListener('click', e => {
  const b = e.target.closest('.tab'); if (!b || b.getAttribute('aria-pressed') === 'true' || b.getAttribute('aria-disabled') === 'true') return
  state.kind = b.dataset.kind; syncKinds(); applyFilter()
})
syncKinds()

/* ---------- entrance: starts when the photo has decoded or after 600 ms, whichever is first ---------- */
async function enter () {
  if (reduce) { root.classList.add('is-ready'); revealAll(); startTimer(); return }
  const first = slides[0].querySelector('img')
  await Promise.race([Promise.all([first.decode().catch(() => {}), document.fonts.ready]), new Promise(r => setTimeout(r, 600))])
  const d = t('--motion-reveal-distance')
  const r = { duration: t('--duration-reveal'), ease: ease('emphasized') }
  const display = $('.display')
  const kids = [lineBox, link] // no eyebrow pill above the display line; the H1 is visually hidden
  const indexItems = $$('.places .group-label, .places .group-items > li')
  utils.set([...kids, display, ...indexItems, pauseBtn, $('.enquiry-dock .wrap')], { opacity: 0 })
  root.classList.add('is-ready')
  const tl = createTimeline()
    .add(first, { scale: [t('--hero-settle-scale'), 1], duration: t('--duration-hero'), ease: ease('emphasized') }, 0)
    .add(kids[0], { opacity: [0, 1], y: [d, 0], ...r }, 560)
    .add(kids[1], { opacity: [0, 1], y: [d, 0], ...r }, 640)
    .add(indexItems, { opacity: [0, 1], y: [12, 0], duration: t('--duration-slower'), ease: ease('emphasized') }, stagger(t('--stagger-base'), { start: 700 }))
    .add(pauseBtn, { opacity: [0, 1], duration: t('--duration-slower'), ease: ease('emphasized') }, 700)
    .add($('.enquiry-dock .wrap'), { opacity: [0, 1], y: [24, 0], ...r }, 820)
    .call(() => { startTimer(); slides.slice(1).forEach(s => { s.querySelector('img').loading = 'eager' }) }, t('--duration-hero'))
  // The display line rises line by line out of a mask once the font is in; otherwise as one block (never held back by fonts).
  if (document.fonts.status === 'loaded') {
    utils.set(display, { opacity: 1 })
    const { lines } = splitOnce(display, { lines: { wrap: 'clip' } })
    tl.add(lines, { y: ['105%', '0%'], duration: t('--duration-unveil'), ease: ease('emphasized') }, stagger(t('--stagger-base'), { start: 300 }))
  } else {
    tl.add(display, { opacity: [0, 1], y: [d, 0], ...r }, 300)
  }
  revealAll()
}
function revealAll () {
  if (reduce) return
  $$('[data-reveal-group]').forEach(revealGroup)
  revealCards()
}
enter()
if (new URLSearchParams(location.search).has('selftest')) import('./revised-direction.selftest.js')
