// Concept 1 "Seven Landscapes" (research/hero-concepts.md). Timings come from tokens.css.
import { animate, createTimeline, onScroll, splitText, stagger, utils } from 'animejs'
import { PLACES, countWord, t, ease, reduce, isMobile, initLenis, initNav, initReveals, wireActions, createDock, createMobileBar, swapText } from './shared/common.js'

const $ = s => document.querySelector(s)
const hero = $('#hero'), panel = $('#hero-panel'), media = $('.hero-media'), copy = $('.hero-copy'), index = $('.hero-index')
const eyebrow = $('.hero-eyebrow'), sub = $('.hero-sub'), list = $('.places'), pauseBtn = $('.pause'), title = $('.hero-title')
// The scrubbed frame is driven from Lenis's scroll event: measured in headless Chromium, anime's onScroll read
// Lenis's position one frame late (mean 8 px behind), Lenis's own event was in sync (0.1 px). ?driver=anime compares.
const driver = new URLSearchParams(location.search).get('driver') === 'anime' ? 'anime' : 'lenis'

const lenis = initLenis()
let current = 0
wireActions(() => PLACES[current].id)
document.querySelectorAll('[data-count]').forEach(e => { e.textContent = countWord() })
document.querySelectorAll('[data-count-lower]').forEach(e => { e.textContent = countWord().toLowerCase() })

/* ---------- place index (tablist) ---------- */
list.innerHTML = PLACES.map((p, i) => `<li role="presentation"><button class="place" role="tab" type="button" id="tab-${p.id}" aria-selected="${i === 0}" aria-controls="hero-panel" tabindex="${i === 0 ? 0 : -1}"><span class="rule"><span class="fill"></span></span>${p.place}</button></li>`).join('')
const tabs = [...list.querySelectorAll('.place')]
const pos = p => isMobile() ? p.posM : p.pos
media.querySelector('img').style.objectPosition = pos(PLACES[0])

/* ---------- auto-advance: the active rule's fill is the timer (anime pauses it when the tab is hidden) ---------- */
let fillAnim = null
let userPaused = sessionStorage.getItem('c1-paused') === '1'
const holds = new Set() // 'hover' | 'focus' | 'scroll'
const dwell = () => t(isMobile() ? '--duration-dwell-mobile' : '--duration-dwell')
const running = () => !reduce && !userPaused && holds.size === 0
function syncRun () { if (fillAnim) running() ? fillAnim.play() : fillAnim.pause() }
function startFill () {
  fillAnim?.pause()
  fillAnim = animate(tabs[current].querySelector('.fill'), { scaleX: [0, 1], duration: dwell(), ease: 'linear', autoplay: false, onComplete: () => go(current + 1, 'auto') })
  syncRun()
}
function setPauseUI () {
  pauseBtn.querySelector('.pause-text').textContent = userPaused ? 'Play' : 'Pause'
  pauseBtn.setAttribute('aria-label', userPaused ? 'Play the slideshow' : 'Pause the slideshow')
  pauseBtn.querySelector('svg').innerHTML = userPaused ? '<path d="M3 1.5v11l9.5-5.5z"/>' : '<rect x="2" y="1" width="3.5" height="12" rx="1"/><rect x="8.5" y="1" width="3.5" height="12" rx="1"/>'
}
if (reduce) pauseBtn.hidden = true
setPauseUI()
pauseBtn.addEventListener('click', () => { userPaused = !userPaused; sessionStorage.setItem('c1-paused', userPaused ? '1' : '0'); setPauseUI(); syncRun() })
const hold = (k, on) => { on ? holds.add(k) : holds.delete(k); syncRun() }
index.addEventListener('pointerenter', e => e.pointerType === 'mouse' && hold('hover', true))
index.addEventListener('pointerleave', () => hold('hover', false))
hero.addEventListener('focusin', () => hold('focus', true))
hero.addEventListener('focusout', e => { if (!hero.contains(e.relatedTarget)) hold('focus', false) })

/* ---------- switching places ---------- */
function preload (i) { const p = PLACES[(i + PLACES.length) % PLACES.length]; const im = new Image(); im.src = p.img }
function crossfade (p, dur) {
  const img = new Image()
  img.className = 'hero-img'; img.alt = p.alt; img.src = p.img
  img.style.objectPosition = pos(p); img.style.opacity = 0; img.style.transform = 'none'
  const old = [...media.children]
  media.append(img)
  img.decode().catch(() => {}).then(() => {
    animate(img, { opacity: [0, 1], duration: dur, ease: ease('crossfade'), onComplete: () => old.forEach(o => img.isConnected && o.remove()) })
    if (!reduce) animate(img, { scale: [t('--hero-drift-scale'), 1], duration: dwell() + t('--duration-crossfade'), ease: 'linear' })
  })
}
function centreChip (i) {
  if (!isMobile()) return
  const li = tabs[i].parentElement
  list.scrollTo({ left: li.offsetLeft - (list.clientWidth - li.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' })
}
function go (i, how = 'manual') {
  i = (i + PLACES.length) % PLACES.length
  if (i === current && how !== 'auto') return
  const prev = current
  current = i
  const p = PLACES[i]
  tabs.forEach((tab, k) => { tab.setAttribute('aria-selected', String(k === i)); tab.tabIndex = k === i ? 0 : -1 })
  panel.setAttribute('aria-labelledby', tabs[i].id)
  fillAnim?.pause()
  if (prev !== i) animate(tabs[prev].querySelector('.fill'), { scaleX: 0, duration: t('--duration-fast'), ease: ease('standard') })
  crossfade(p, how === 'auto' ? t('--duration-crossfade') : t('--duration-crossfade-manual'))
  swapText(eyebrow, `${p.place} · ${p.name} · ${p.kind}`)
  swapText(sub, `<a href="${p.url}">Explore ${p.name} →</a>`)
  centreChip(i)
  if (!reduce) { startFill(); preload(i + 1) }
}
list.addEventListener('click', e => { const b = e.target.closest('.place'); if (b) go(tabs.indexOf(b)) })
list.addEventListener('keydown', e => {
  const k = { ArrowRight: 1, ArrowLeft: -1, Home: 'first', End: 'last' }[e.key]
  if (k === undefined) return
  e.preventDefault()
  const i = k === 'first' ? 0 : k === 'last' ? PLACES.length - 1 : (current + k + PLACES.length) % PLACES.length
  go(i); tabs[i].focus()
})
// swipe on the photo (mobile): pointer events, no library
let sx = null
$('.hero-sticky').addEventListener('pointerdown', e => { if (!e.target.closest('.places, button, a')) sx = e.clientX })
addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50 && isMobile()) go(current + (dx < 0 ? 1 : -1)) })

/* ---------- scroll: text leaves once, frame is scrubbed, dock docks ---------- */
const textOut = reduce ? null : animate([copy, index], { opacity: [1, 0], y: [0, -t('--motion-reveal-distance')], duration: t('--duration-base'), ease: ease('exit'), autoplay: false })
let textGone = false
const TEXT_EXIT = 0.12 // of the pin (≈ 86 px at 1440×900; ≈ 100 px of the hero on a 390×844 phone). 5 % hid the headline on the first wheel tick.
const setDock = createDock(() => PLACES[current].id)
createMobileBar()
const distance = () => Math.max(1, hero.offsetHeight - innerHeight)
const progress = () => Math.min(1, Math.max(0, scrollY / (isMobile() ? hero.offsetHeight : distance())))
function onProgress () {
  const p = progress()
  const gone = p > TEXT_EXIT
  if (gone !== textGone) {
    textGone = gone
    copy.inert = index.inert = gone
    if (textOut) gone ? textOut.play() : textOut.reverse()
    else copy.style.opacity = index.style.opacity = gone ? 0 : ''
    hold('scroll', gone)
  }
  setDock(!isMobile() && p >= (t('--enquiry-dock-after') || 0.5))
}
addEventListener('scroll', onProgress, { passive: true })
initNav(() => progress() > TEXT_EXIT)

let frameTl = null
function buildFrame () {
  if (reduce || isMobile()) return
  if (driver === 'anime') {
    frameTl = createTimeline({ autoplay: onScroll({ target: hero, enter: 'top top', leave: 'bottom bottom', sync: true }) })
  } else {
    frameTl = createTimeline({ autoplay: false })
  }
  // 0 → 0.6: scale to the framed photo; 0.6 → 1: hold (internal length, not a token)
  frameTl.add('.hero-frame', { scale: [1, t('--hero-frame-scale')], duration: 600, ease: 'linear' }, 0).add({ duration: 400 }, 600)
  if (driver === 'lenis') {
    const seek = () => frameTl.seek(frameTl.duration * progress())
    lenis?.on('scroll', seek)
    addEventListener('resize', seek)
    seek()
  }
}

/* ---------- entrance (T = hero image decoded, or 600 ms, whichever is first) ---------- */
async function enter () {
  const heroImg = media.querySelector('img')
  if (reduce) { utils.set(heroImg, { scale: 1 }); return }
  // never wait more than ~600 ms on the photo or the fonts: the headline must not stay invisible on a slow connection
  await Promise.race([Promise.all([heroImg.decode().catch(() => {}), document.fonts.ready]), new Promise(r => setTimeout(r, 600))])
  const reveal = { duration: t('--duration-reveal'), ease: ease('emphasized') }
  const d = t('--motion-reveal-distance')
  let played = false
  if (document.fonts.status !== 'loaded') {
    // fonts still loading: splitText would wait for them, so rise the headline as one block instead of by line
    played = true
    document.body.classList.add('is-ready')
    animate(title, { opacity: [0, 1], y: [d, 0], ...reveal, delay: 280 })
  }
  const split = played ? null : splitText(title, { lines: true })
  split?.addEffect(({ lines }) => {
    if (played) return // re-splits on resize keep the final state
    played = true
    utils.set(lines, { opacity: 0 })
    document.body.classList.add('is-ready')
    return animate(lines, { opacity: [0, 1], y: [d, 0], ...reveal, delay: stagger(t('--stagger-base'), { start: 280 }) })
  })
  createTimeline()
    .add(heroImg, { scale: [t('--hero-settle-scale'), 1], duration: t('--duration-hero'), ease: ease('emphasized') }, 0)
    .add(eyebrow, { opacity: [0, 1], y: [d, 0], ...reveal }, 200)
    .add(sub, { opacity: [0, 1], y: [d, 0], ...reveal }, 520)
    .add('.places li', { opacity: [0, 1], y: [16, 0], duration: t('--duration-slow'), ease: ease('emphasized') }, stagger(t('--stagger-base'), { start: 600 }))
    .add(pauseBtn, { opacity: [0, 1], duration: t('--duration-slow'), ease: ease('emphasized') }, 600 + 7 * t('--stagger-base'))
    .call(() => { startFill(); preload(1) }, t('--duration-hero'))
}

buildFrame()
enter()
onProgress()
initReveals()
if (driver === 'anime') {
  const n = document.createElement('div'); n.className = 'driver-note'; n.textContent = 'Comparison: frame driven by anime onScroll'
  document.body.append(n)
}
