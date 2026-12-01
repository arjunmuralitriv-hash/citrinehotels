// Concept 2 "Aerial Descent" (research/hero-concepts.md), with a drifting still standing in for the film.
import { animate, createTimeline, stagger, svg, utils } from 'animejs'
import { PLACES, countWord, t, ease, reduce, isMobile, initLenis, initNav, initReveals, wireActions, createDock, createMobileBar } from './shared/common.js'

const $ = s => document.querySelector(s)
const hero = $('#hero'), film = $('.film'), poster = $('.film-poster'), alt = $('.film-alt'), line = $('.film-line h1')
const contents = $('.contents'), toggle = $('#film-toggle')
const lenis = initLenis()
wireActions()
document.querySelectorAll('[data-count-lower]').forEach(e => { e.textContent = countWord().toLowerCase() })

/* ---------- contents page: Hills and Forest left; Water, Garden and City right ---------- */
const item = p => `<li><a href="${p.url}" data-id="${p.id}"><span class="p">${p.place}</span><span class="n">${p.name}</span></a></li>`
const left = PLACES.filter(p => ['Hills', 'Forest'].includes(p.group)), right = PLACES.filter(p => !['Hills', 'Forest'].includes(p.group))
const [ulL, ulR] = contents.querySelectorAll('ul')
ulL.innerHTML = '<li class="group">Hills · Forest</li>' + left.map(item).join('')
ulR.innerHTML = '<li class="group">Water · Garden · City</li>' + right.map(item).join('')
$('.places-list ul').innerHTML = PLACES.map(p => `<li><a href="${p.url}"><span class="p">${p.place}</span><span class="n">${p.name} · ${p.kind}</span></a></li>`).join('')
const swap = id => {
  const p = PLACES.find(x => x.id === id)
  if (p) { alt.src = p.img; alt.style.objectPosition = p.pos }
  animate(alt, { opacity: p ? 1 : 0, duration: t('--duration-slow'), ease: ease('crossfade') })
}
contents.addEventListener('pointerover', e => { const a = e.target.closest('a'); if (a) swap(a.dataset.id) })
contents.addEventListener('pointerleave', () => swap(null))
contents.addEventListener('focusin', e => { const a = e.target.closest('a'); if (a) swap(a.dataset.id) })
contents.addEventListener('focusout', e => { if (!contents.contains(e.relatedTarget)) swap(null) })

/* ---------- the stand-in "film": a slow drift with a visible Pause (WCAG 2.2.2) ---------- */
const saveData = navigator.connection?.saveData || /2g|3g/.test(navigator.connection?.effectiveType || '')
let drift = null, userPaused = reduce || saveData // reduced motion / Save-Data: poster only, opt in with "Play film"
const ICON_PAUSE = '<rect x="2" y="1" width="3.5" height="12" rx="1"/><rect x="8.5" y="1" width="3.5" height="12" rx="1"/>', ICON_PLAY = '<path d="M3 1.5v11l9.5-5.5z"/>'
const setUI = () => { toggle.querySelector('span').textContent = userPaused ? 'Play film' : 'Pause film'; toggle.querySelector('svg').innerHTML = userPaused ? ICON_PLAY : ICON_PAUSE }
let inView = true
const sync = () => { if (!drift) return; !userPaused && inView ? drift.play() : drift.pause() }
function startFilm () {
  // 16 s each way, linear-ish in-out; not a token: it stands in for footage, not UI motion
  drift = animate(poster, { scale: [1, 1.12], x: ['0%', '-3%'], y: ['0%', '1.5%'], duration: 16000, ease: 'inOut(2)', loop: true, alternate: true, autoplay: false })
  sync()
}
toggle.addEventListener('click', () => { userPaused = !userPaused; if (!drift) startFilm(); setUI(); sync() })
new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync() }).observe(hero)
setUI()

/* ---------- scroll ---------- */
const distance = () => Math.max(1, hero.offsetHeight - innerHeight)
const pinned = () => !reduce && !isMobile()
const progress = () => Math.min(1, Math.max(0, scrollY / (pinned() ? distance() : hero.offsetHeight)))
const lineOut = reduce ? null : animate(line, { opacity: [1, 0], y: [0, -t('--motion-reveal-distance')], duration: t('--duration-base'), ease: ease('exit'), autoplay: false })
const names = () => contents.querySelectorAll('li')
let lineGone = false, namesIn = false
const setDock = createDock()
createMobileBar()
function onProgress () {
  const p = progress()
  if ((p > 0.05) !== lineGone) { lineGone = p > 0.05; lineOut && (lineGone ? lineOut.play() : lineOut.reverse()) }
  if (pinned() && (p > 0.3) !== namesIn) {
    namesIn = p > 0.3
    contents.inert = !namesIn
    $('.hero-sticky').classList.toggle('is-framed', namesIn)
    animate(names(), namesIn
      ? { opacity: [0, 1], y: [16, 0], duration: t('--duration-slow'), ease: ease('emphasized'), delay: stagger(t('--stagger-base')) }
      : { opacity: 0, duration: t('--duration-base'), ease: ease('exit') })
  }
  setDock(pinned() && p >= 0.5)
}
addEventListener('scroll', onProgress, { passive: true })
initNav(() => progress() > 0.05)
if (pinned()) {
  // 0 → 0.45 the film shrinks into a window (transform only; corners were always there, outside the clip)
  const tl = createTimeline({ autoplay: false }).add(film, { scale: [1, 0.58], duration: 450, ease: 'linear' }, 0).add({ duration: 550 }, 450)
  const seek = () => tl.seek(tl.duration * progress())
  lenis?.on('scroll', seek); addEventListener('resize', seek); seek()
}

/* ---------- load: poster first (LCP), film after load + idle, then the line and the cue ---------- */
async function enter () {
  if (reduce) return
  await new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true }))
  await new Promise(r => (window.requestIdleCallback || setTimeout)(r))
  if (!saveData) startFilm()
  createTimeline()
    .add(line, { opacity: [0, 1], y: [t('--motion-reveal-distance'), 0], duration: t('--duration-reveal'), ease: ease('emphasized') }, 600)
    .add(svg.createDrawable('.cue path'), { draw: ['0 0', '0 1', '1 1'], duration: t('--duration-hero'), ease: ease('crossfade'), loop: 2 }, 900)
}
utils.set(alt, { opacity: 0 })
enter()
onProgress()
initReveals()
