// Concept 3 "The Kerala Line" (research/hero-concepts.md). The outline is a deliberately schematic hand-placed
// polyline of the state (coast and eastern boundary, north to south). No national borders, not copied from a map.
import { animate, createTimeline, onScroll, svg } from 'animejs'
import { PLACES, countWord, t, ease, reduce, isMobile, initLenis, initReveals, wireActions, createDock, createMobileBar } from './shared/common.js'

const COAST = [[12.79, 74.86], [12.5, 74.99], [12.2, 75.13], [11.9, 75.35], [11.6, 75.58], [11.25, 75.77], [10.9, 75.9], [10.55, 76.02], [10.2, 76.17], [9.9, 76.25], [9.55, 76.32], [9.2, 76.42], [8.9, 76.56], [8.65, 76.78], [8.45, 76.95], [8.29, 77.1]]
const EAST = [[12.79, 74.86], [12.75, 75.15], [12.45, 75.45], [12.05, 75.75], [11.85, 75.95], [11.75, 76.25], [11.6, 76.45], [11.35, 76.42], [11.2, 76.55], [11.0, 76.75], [10.75, 76.85], [10.6, 76.85], [10.45, 77.0], [10.25, 77.25], [10.0, 77.25], [9.75, 77.2], [9.5, 77.15], [9.2, 77.2], [8.9, 77.25], [8.6, 77.2], [8.29, 77.1]]
const proj = ([lat, lon]) => [+((lon - 74.7) * 98.3).toFixed(1), +((12.95 - lat) * 100).toFixed(1)] // equirectangular, cos(10.5°)
const d = pts => pts.map((p, i) => (i ? 'L' : 'M') + proj(p).join(' ')).join('')

const $ = s => document.querySelector(s)
const coast = $('.kerala-coast'), east = $('.kerala-east')
coast.setAttribute('d', d(COAST)); east.setAttribute('d', d(EAST))
initLenis()
wireActions()
document.querySelectorAll('[data-count]').forEach(e => { e.textContent = countWord() })
document.querySelectorAll('[data-count-lower]').forEach(e => { e.textContent = countWord().toLowerCase() })

// One fact per place, quoted or paraphrased from content/properties.md.
const FACT = {
  wayanad: 'Overlooking the scenic Karapuzha Lake, near the Edakkal Caves.',
  calicut: 'In the heart of Calicut, a short walk from the railway station.',
  nelliampathi: 'SATA Award, Best Jungle Resort/Lodge, 2022 and 2023.',
  munnar: 'Surrounded by tea plantations and misty valleys.',
  vagamon: 'Rolling hills and a cool climate.',
  kollam: 'Garden, pool and play area; Ashtamudi Lake is 14 km away.',
  varkala: 'On a green hill that slopes down to Hariharapuram Lake.',
}
$('.pts').innerHTML = PLACES.map(p => {
  const [x, y] = proj([p.lat, p.lon])
  return `<g class="pt" data-id="${p.id}" transform="translate(${x} ${y})"><a href="#panel-${p.id}" aria-label="${p.place}, ${p.name}">
    <g class="mark"><circle class="ring" r="7.5"/><circle class="dot" r="3.6"/></g>
    <text x="-12" y="4" text-anchor="end">${p.place}</text></a></g>`
}).join('')
$('.panels').innerHTML = PLACES.map(p => `<li class="panel" id="panel-${p.id}" data-id="${p.id}">
  <img src="${p.img}" alt="${p.alt}" loading="lazy" style="object-position:${p.posM}">
  <div><p class="eyebrow">${p.place} · ${p.kind}</p><h2 class="h4">${p.name}</h2><p>${FACT[p.id]}</p>
  <div class="acts"><a class="text-link" href="${p.url}">Explore →</a><button class="text-link" type="button" data-enquire="${p.id}">Enquire</button></div></div></li>`).join('')
const pts = [...document.querySelectorAll('.pt')]
const setActive = id => pts.forEach(g => g.classList.toggle('is-active', g.dataset.id === id))
// the dots jump to their panel through Lenis (anchors: true), so no extra handler is needed

/* ---------- load: both lines draw north to south; each point lights as the coast line reaches its latitude ---------- */
function enter () {
  if (reduce) { $('.pts').classList.add('is-live'); return }
  const dur = t('--duration-settle') // spec 2200 ms; nearest token is settle (2400 ms)
  const drawEase = ease('crossfade')
  // when does the coast line reach latitude y? sample the path, then invert the ease numerically
  const len = coast.getTotalLength()
  const fracAtY = y => { for (let l = 0; l <= len; l += 2) if (coast.getPointAtLength(l).y >= y) return l / len; return 1 }
  const timeFor = f => { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; drawEase(m) < f ? lo = m : hi = m } return lo * dur }
  const tl = createTimeline().add(svg.createDrawable('.kerala'), { draw: ['0 0', '0 1'], duration: dur, ease: drawEase }, 0)
  pts.forEach(g => {
    const at = timeFor(fracAtY(g.transform.baseVal[0].matrix.f))
    tl.add(g.querySelector('.mark'), { opacity: [0, 1], scale: [0, 1], duration: t('--duration-slow'), ease: ease('emphasized') }, at)
      .add(g.querySelector('text'), { opacity: [0, 1], translateX: [-8, 0], duration: t('--duration-slow'), ease: ease('emphasized') }, at + 80)
  })
  tl.add('.cta-row', { opacity: [0, 1], y: [t('--motion-reveal-distance'), 0], duration: t('--duration-reveal'), ease: ease('emphasized') }, dur + 200)
    .call(() => document.querySelectorAll('.pt .mark, .pt text').forEach(el => { el.style.opacity = ''; el.style.transform = '' }) || $('.pts').classList.add('is-live'), dur + 1200) // hand the marks back to CSS for the active scale
}

/* ---------- scroll: the active panel grows its point (desktop) ---------- */
document.querySelectorAll('.panel').forEach(panel => onScroll({
  target: panel, enter: 'center start', leave: 'center end',
  onEnter: () => !isMobile() && setActive(panel.dataset.id),
  onLeave: () => !isMobile() && setActive(null),
}))
const setDock = createDock()
createMobileBar()
const panelsEl = $('.panels')
addEventListener('scroll', () => {
  const r = panelsEl.getBoundingClientRect()
  setDock(!isMobile() && scrollY > innerHeight * 0.5 && r.bottom > innerHeight * 0.4)
}, { passive: true })

enter()
initReveals()
