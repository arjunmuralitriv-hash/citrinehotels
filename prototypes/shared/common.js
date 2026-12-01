// Shared runtime for the hero prototypes: tokens, Lenis, nav switch, enquiry sheet, dock, mobile bar, reveal R.
import Lenis from 'lenis'
import { animate, cubicBezier, onScroll, stagger } from 'animejs'

const root = document.documentElement
const mqReduce = matchMedia('(prefers-reduced-motion: reduce)')
export const reduce = mqReduce.matches
// shortcut: reduced motion is read once at load; a live change needs a reload in these prototypes.
mqReduce.addEventListener('change', () => location.reload())
export const isMobile = () => matchMedia('(max-width: 1023px)').matches

/** Token readers: tokens.css is the single source, so its reduced-motion overrides reach JS. */
export const t = name => parseFloat(getComputedStyle(root).getPropertyValue(name)) || 0
export const ease = name => cubicBezier(...getComputedStyle(root).getPropertyValue(`--easing-${name}`).match(/-?[\d.]+/g).map(Number))

/** The seven working Kerala properties, north to south (content/properties.md). */
export const PLACES = [
  { id: 'wayanad', place: 'Wayanad', name: 'Wave Water Front Resort', kind: 'Lake', group: 'Water', img: 'assets/wave.jpg', pos: '50% 50%', posM: '42% 50%', lat: 11.7151, lon: 76.1271, url: 'https://citrinehotels.com/directory/business/wave-water-front-resort/', alt: 'Aerial view over the lake and wooded hill, with cottages among the trees' },
  { id: 'calicut', place: 'Calicut', name: 'Neelagiri Heritage', kind: 'City', group: 'City', img: 'assets/neelagiri-facade.webp', pos: '50% 55%', posM: '50% 55%', lat: 11.2452, lon: 75.7820, url: 'https://citrinehotels.com/directory/business/neelagiri-heritage/', alt: 'Front of Neelagiri Heritage hotel in Calicut, lit at night' },
  { id: 'nelliampathi', place: 'Nelliampathi', name: 'Vanya Holiday Resort', kind: 'Forest', group: 'Forest', img: 'assets/vanya.jpg', pos: '50% 40%', posM: '45% 50%', lat: 10.5166, lon: 76.7136, url: 'https://citrinehotels.com/directory/business/vanya-holiday-resort/', alt: 'Resort block among tall forest trees, stone steps in front' },
  { id: 'munnar', place: 'Munnar', name: 'Anubhav Resort', kind: 'Tea hills', group: 'Hills', img: 'assets/anubhav.jpg', pos: '50% 50%', posM: '62% 50%', lat: 10.1432, lon: 77.0433, url: 'https://citrinehotels.com/directory/business/anubhav-resort/', alt: 'Tea plantation slopes under a cloudy sky' },
  { id: 'vagamon', place: 'Vagamon', name: 'Le Crown Hotel', kind: 'Hills', group: 'Hills', img: 'assets/lecrown.jpg', pos: '50% 50%', posM: '50% 50%', lat: 9.6839, lon: 76.9073, url: 'https://citrinehotels.com/directory/business/le-crown/', alt: 'The hotel on a green hillside with mountains behind' },
  { id: 'kollam', place: 'Kollam', name: 'Mango Lantern', kind: 'Garden', group: 'Garden', img: 'assets/mango.jpg', pos: '50% 55%', posM: '40% 50%', lat: 8.9359, lon: 76.5980, url: 'https://citrinehotels.com/directory/business/mango-lantern/', alt: 'A lit open pavilion in the garden at dusk' },
  { id: 'varkala', place: 'Varkala', name: 'Vishram Village', kind: 'Lake', group: 'Water', img: 'assets/vishram.jpg', pos: '50% 50%', posM: '50% 50%', lat: 8.7795, lon: 76.6978, url: 'https://citrinehotels.com/directory/business/vishram-village/', alt: 'A tiled cottage and a stone path through a green hillside garden' },
]
const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten']
export const countWord = (n = PLACES.length) => WORDS[n] || String(n)
export const TOLL_FREE = { label: '1800 2020 166', tel: 'tel:18002020166' }
// From the live site's /rooms/ script (its own comment says the number is to be replaced): confirm with the client.
export const WHATSAPP = 'https://wa.me/917356777860'

/** Lenis: one instance, never under reduced motion (DESIGN.md §5.1). */
export let lenis = null
export function initLenis () {
  if (reduce) return null
  lenis = new Lenis({ autoRaf: true, lerp: t('--scroll-lerp') || 0.1, wheelMultiplier: t('--scroll-wheel-multiplier') || 1, syncTouch: false, anchors: true })
  return lenis
}

/** Nav: transparent over the hero, solid once `isSolid()` says so. */
export function initNav (isSolid) {
  const header = document.querySelector('.site-header')
  const update = () => header.classList.toggle('is-solid', isSolid())
  addEventListener('scroll', update, { passive: true })
  addEventListener('resize', update)
  update()
  return update
}

/** Reveal R (homepage-flow.md): once, at 15 % visibility. */
export function initReveals () {
  if (reduce) return
  document.querySelectorAll('[data-reveal-group]').forEach(group => {
    const items = group.querySelectorAll('[data-reveal]')
    onScroll({
      target: group, enter: 'bottom-=15% top', repeat: false,
      onEnter: () => animate(items, { opacity: [0, 1], y: [t('--motion-reveal-distance'), 0], duration: t('--duration-reveal'), ease: ease('emphasized'), delay: stagger(t('--stagger-base')) })
    })
  })
}

const today = (plus = 0) => { const d = new Date(); d.setDate(d.getDate() + plus); return d.toISOString().slice(0, 10) }
export const isoDate = today
const propertyOptions = (selected) => {
  const groups = ['Hills', 'Forest', 'Water', 'Garden', 'City']
  return '<option value="">Any of our places</option>' + groups.map(g => `<optgroup label="${g}">` + PLACES.filter(p => p.group === g).map(p => `<option value="${p.id}"${p.id === selected ? ' selected' : ''}>${p.name}, ${p.place}</option>`).join('') + '</optgroup>').join('')
}
const ICON_WA = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z"/></svg>'
const ICON_CALL = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>'
export const icons = { wa: ICON_WA, call: ICON_CALL }

/** Enquiry sheet: a native <dialog>, so focus trap and Esc come from the platform. */
let sheet
export function openEnquiry (prefill = {}) {
  if (!sheet) {
    sheet = document.createElement('dialog')
    sheet.className = 'sheet'
    sheet.setAttribute('aria-labelledby', 'enq-title')
    document.body.append(sheet)
    sheet.addEventListener('close', () => lenis?.start())
  }
  sheet.innerHTML = `<form class="sheet__inner" method="dialog" novalidate>
    <div class="sheet__head"><div><h2 class="h4" id="enq-title">Plan your stay</h2><p>Tell us where and when. The team replies by phone or WhatsApp.</p></div>
    <button class="icon-btn" value="cancel" formnovalidate aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
    <label class="field"><span class="label">Property</span><select name="property">${propertyOptions(prefill.property)}</select></label>
    <div class="field-row"><label class="field"><span class="label">Check-in</span><input type="date" name="in" value="${prefill.in || today(0)}"></label>
    <label class="field"><span class="label">Check-out</span><input type="date" name="out" value="${prefill.out || today(1)}"></label></div>
    <label class="field"><span class="label">Guests</span><select name="guests">${[1, 2, 3, 4, 5, 6].map(n => `<option${n === (prefill.guests || 2) ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <div class="field-row"><label class="field"><span class="label">Name</span><input name="name" autocomplete="name" required></label>
    <label class="field"><span class="label">Mobile number</span><input name="mobile" type="tel" autocomplete="tel" required></label></div>
    <label class="field"><span class="label">Special requirements (optional)</span><textarea name="notes"></textarea></label>
    <p class="sheet__note" role="status" hidden>Prototype only: nothing was sent.</p>
    <div class="sheet__actions"><button class="btn btn--primary" type="submit" value="send">Send enquiry</button>
    <a class="btn btn--secondary" href="${WHATSAPP}" target="_blank" rel="noopener">${ICON_WA.replace('<svg', '<svg width="20" height="20"')} WhatsApp</a>
    <a class="btn btn--secondary" href="${TOLL_FREE.tel}">Call ${TOLL_FREE.label}</a></div>
  </form>`
  const form = sheet.querySelector('form')
  form.addEventListener('submit', e => {
    if (e.submitter?.value !== 'send') return
    e.preventDefault()
    if (!form.reportValidity()) return
    form.querySelector('.sheet__note').hidden = false
  })
  lenis?.stop() // the only place Lenis stops (hero-concepts.md house rules)
  sheet.showModal()
}

/** Mobile menu sheet. */
let menu
export function openMenu () {
  if (!menu) {
    menu = document.createElement('dialog')
    menu.className = 'sheet menu-sheet'
    menu.setAttribute('aria-label', 'Menu')
    menu.innerHTML = `<div class="sheet__inner"><div class="sheet__head"><span class="logo"><img src="assets/logo.png" alt="Citrine Hotels and Resorts" width="531" height="212"></span>
      <form method="dialog"><button class="icon-btn" aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></form></div>
      ${['Stays', 'Weddings &amp; Events', 'Our Story', 'Contact'].map(l => `<a class="menu-link" href="#">${l}</a>`).join('')}
      <button class="btn btn--primary" type="button" data-enquire>Plan your stay</button></div>`
    document.body.append(menu)
    menu.addEventListener('close', () => { lenis?.start(); document.querySelector('.menu-btn')?.setAttribute('aria-expanded', 'false') })
    menu.querySelector('[data-enquire]').addEventListener('click', () => { menu.close(); openEnquiry() })
  }
  lenis?.stop()
  document.querySelector('.menu-btn')?.setAttribute('aria-expanded', 'true')
  menu.showModal()
}

/** Wire every [data-enquire] and the menu button. `getProperty` prefills the active place. */
export function wireActions (getProperty = () => '') {
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-enquire]')
    if (b && !b.closest('.menu-sheet')) { e.preventDefault(); openEnquiry({ property: b.dataset.enquire || getProperty() }) }
    if (e.target.closest('.menu-btn')) openMenu()
  })
}

/** Desktop dock: Property · dates · Guests · Enquire · WhatsApp · Call (hero-concepts.md, Concept 1). */
export function createDock (getProperty = () => '') {
  const dock = document.createElement('form')
  dock.className = 'dock'
  dock.setAttribute('aria-label', 'Plan your stay')
  dock.innerHTML = `<label class="dock__field dock__field--prop"><span class="label">Property</span><select name="property">${propertyOptions(getProperty())}</select></label>
    <div class="dock__field dock__field--dates"><span class="label" id="dock-dates">Check-in – Check-out</span><div class="dock__dates"><input type="date" name="in" value="${today(0)}" aria-label="Check-in"><span aria-hidden="true">–</span><input type="date" name="out" value="${today(1)}" aria-label="Check-out"></div></div>
    <label class="dock__field dock__field--guests"><span class="label">Guests</span><select name="guests">${[1, 2, 3, 4, 5, 6].map(n => `<option${n === 2 ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <div class="dock__actions"><button class="btn btn--primary btn--sm" type="submit">Enquire</button>
    <a class="icon-btn" href="${WHATSAPP}" target="_blank" rel="noopener" aria-label="WhatsApp us">${ICON_WA}</a>
    <a class="icon-btn" href="${TOLL_FREE.tel}" aria-label="Call ${TOLL_FREE.label} (toll free)">${ICON_CALL}</a></div>`
  dock.addEventListener('submit', e => { e.preventDefault(); const f = new FormData(dock); openEnquiry({ property: f.get('property'), in: f.get('in'), out: f.get('out'), guests: +f.get('guests') }) })
  document.body.append(dock)
  let shown = false
  const set = show => {
    if (show === shown) return
    shown = show
    if (show) { dock.querySelector('select').value = getProperty() || dock.querySelector('select').value; dock.classList.add('is-shown') }
    dock.inert = !show
    animate(dock, show
      ? { y: ['100%', '0%'], opacity: [0, 1], duration: t('--duration-slow'), ease: ease('flutter') }
      : { y: ['0%', '100%'], opacity: [1, 0], duration: t('--duration-base'), ease: ease('exit'), onComplete: () => !shown && dock.classList.remove('is-shown') })
  }
  dock.inert = true
  return set
}

/** Mobile bottom bar: Plan your stay, WhatsApp, Call; after 40 px of scroll (token). */
export function createMobileBar () {
  const bar = document.createElement('div')
  bar.className = 'mbar'
  bar.innerHTML = `<button class="btn btn--primary" type="button" data-enquire>Plan your stay</button>
    <a class="icon-btn" href="${WHATSAPP}" target="_blank" rel="noopener" aria-label="WhatsApp us">${ICON_WA}</a>
    <a class="icon-btn" href="${TOLL_FREE.tel}" aria-label="Call ${TOLL_FREE.label} (toll free)">${ICON_CALL}</a>`
  document.body.append(bar)
  bar.inert = true
  let shown = false
  const after = t('--enquiry-dock-after-mobile') || 40
  const update = () => {
    const show = isMobile() && scrollY > after
    if (show === shown) return
    shown = show
    bar.inert = !show
    if (show) bar.classList.add('is-shown')
    animate(bar, show
      ? { y: ['100%', '0%'], opacity: [0, 1], duration: t('--duration-slow'), ease: ease('flutter') }
      : { y: ['0%', '100%'], opacity: [1, 0], duration: t('--duration-base'), ease: ease('exit'), onComplete: () => !shown && bar.classList.remove('is-shown') })
  }
  addEventListener('scroll', update, { passive: true })
  update()
}

/** Swap the text in a grid-stacked container: old leaves up, new rises in 120 ms later (Concept 1 eyebrow rule). */
export function swapText (box, html) {
  const old = box.lastElementChild
  if (old && old.innerHTML === html) return
  const next = document.createElement('span')
  next.innerHTML = html
  box.append(next)
  const d = t('--motion-reveal-distance')
  if (old) animate(old, { opacity: [1, 0], y: [0, -d], duration: t('--duration-base'), ease: ease('exit'), onComplete: () => old.remove() })
  animate(next, { opacity: [0, 1], y: [d, 0], duration: t('--duration-slow'), ease: ease('emphasized'), delay: reduce ? 0 : 120 })
  if (reduce && old) old.remove()
}
