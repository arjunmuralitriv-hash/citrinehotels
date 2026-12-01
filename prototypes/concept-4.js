// Concept 4 "Plan-your-stay sentence" (research/hero-concepts.md). Every bold token is a real, labelled form control.
import { animate, createTimeline, stagger } from 'animejs'
import { PLACES, countWord, t, ease, reduce, isMobile, initLenis, initNav, initReveals, wireActions, openEnquiry, createMobileBar, isoDate, WHATSAPP } from './shared/common.js'

const $ = s => document.querySelector(s)
const form = $('#plan'), hero = $('#hero'), bg = $('.bg')
initLenis()
document.querySelectorAll('[data-count-lower]').forEach(e => { e.textContent = countWord().toLowerCase() })

const KINDS = [
  { group: 'Water', label: 'by a lake', img: 'assets/soft-lake.jpg' },
  { group: 'Forest', label: 'in a forest', img: 'assets/soft-forest.jpg' },
  { group: 'Hills', label: 'in the tea hills', img: 'assets/soft-hills.jpg' },
  { group: 'Garden', label: 'in a garden', img: 'assets/soft-garden.jpg' },
  { group: 'City', label: 'in a heritage hotel', img: 'assets/soft-city.jpg' },
]
const f = form.elements
f.kind.innerHTML = KINDS.map(k => `<option value="${k.group}">${k.label}</option>`).join('')
f.guests.innerHTML = [1, 2, 3, 4, 5, 6].map(n => `<option value="${n}"${n === 2 ? ' selected' : ''}>${n} guest${n > 1 ? 's' : ''}</option>`).join('')
f.date.value = f.date.min = isoDate(0) // prefilled to tonight, as Ace does
const fillPlaces = () => {
  const keep = f.place.value
  const list = PLACES.filter(p => p.group === f.kind.value)
  f.place.innerHTML = list.map(p => `<option value="${p.id}">${p.place}</option>`).join('')
  f.place.value = list.some(p => p.id === keep) ? keep : list[0].id
}
fillPlaces()
const fmtDate = v => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) }
const texts = () => ({
  kind: f.kind.selectedOptions[0].text,
  place: f.place.selectedOptions[0].text,
  date: f.date.value ? fmtDate(f.date.value) : 'any date',
  guests: f.guests.selectedOptions[0].text,
})
const place = () => PLACES.find(p => p.id === f.place.value)
wireActions(() => f.place.value)

/* token text swap: old leaves up through the clip, new rises from below */
function setToken (key, text, animateIt) {
  const box = document.querySelector(`.tv[data-for="${key}"]`)
  const old = box.lastElementChild
  if (old.textContent === text) return
  if (!animateIt || reduce) { old.textContent = text; return }
  const next = document.createElement('span'); next.textContent = text; box.append(next)
  animate(old, { y: ['0%', '-105%'], duration: t('--duration-base'), ease: ease('exit'), onComplete: () => old.remove() })
  animate(next, { y: ['105%', '0%'], duration: t('--duration-slow'), ease: ease('emphasized') })
}
function setBg (src) {
  const cur = bg.querySelector('img:last-child')
  if (cur.getAttribute('src') === src) return
  const img = new Image(); img.src = src; img.alt = ''; img.style.opacity = 0; bg.append(img)
  img.decode().catch(() => {}).then(() => animate(img, { opacity: [0, 1], duration: reduce ? t('--duration-fast') : t('--duration-reveal'), ease: ease('crossfade'), onComplete: () => [...bg.querySelectorAll('img')].slice(0, -1).forEach(o => o.remove()) }))
}
function render (animateIt = true) {
  const tx = texts()
  Object.entries(tx).forEach(([k, v]) => setToken(k, v, animateIt))
  setBg(KINDS.find(k => k.group === f.kind.value).img)
  const p = place()
  $('#wa').href = `${WHATSAPP}?text=${encodeURIComponent(`Hello Citrine, I'd like to stay at ${p.name}, ${p.place}, from ${tx.date}, for ${tx.guests}.`)}`
  $('.sdock .sum').innerHTML = [tx.kind[0].toUpperCase() + tx.kind.slice(1), tx.place, tx.date, tx.guests].map(s => `<span>${s}</span>`).join('')
}
f.kind.addEventListener('change', () => { fillPlaces(); render() })
form.addEventListener('change', e => { if (e.target !== f.kind) render() })
// the date token opens the native picker wherever it is clicked
f.date.addEventListener('click', () => { try { f.date.showPicker() } catch {} })
form.addEventListener('submit', e => { e.preventDefault(); openEnquiry({ property: f.place.value, in: f.date.value, out: isoDate(1), guests: +f.guests.value }) })
render(false)

/* ---------- load ---------- */
async function enter () {
  if (reduce) return
  await document.fonts.ready
  createTimeline()
    .add('.word>span, .tv>span', { y: ['105%', '0%'], duration: t('--duration-reveal'), ease: ease('emphasized'), delay: stagger(t('--stagger-tight')) }, 0)
    .add('.token-rule', { scaleX: [0, 1], duration: t('--duration-slow'), ease: ease('emphasized'), delay: stagger(t('--stagger-base')) }, 700)
    .add('.actions', { opacity: [0, 1], y: [t('--motion-reveal-distance'), 0], duration: t('--duration-reveal'), ease: ease('emphasized') }, 1100)
}

/* ---------- scroll: the sentence follows the guest as a compact dock ---------- */
const sdock = $('.sdock')
let docked = false
function onScrollDock () {
  const show = !isMobile() && scrollY > hero.offsetHeight * 0.6
  if (show === docked) return
  docked = show
  sdock.inert = !show
  if (show) sdock.classList.add('is-shown')
  animate(sdock, show
    ? { y: ['100%', '0%'], opacity: [0, 1], duration: t('--duration-slow'), ease: ease('flutter') }
    : { y: ['0%', '100%'], opacity: [1, 0], duration: t('--duration-base'), ease: ease('exit'), onComplete: () => !docked && sdock.classList.remove('is-shown') })
}
sdock.inert = true
addEventListener('scroll', onScrollDock, { passive: true })
// solid as soon as the sentence would slide under the transparent bar (the photo stays, the type must not collide)
initNav(() => $('.kicker').getBoundingClientRect().top < (isMobile() ? 80 : 88) + 8)
createMobileBar()
enter()
initReveals()
