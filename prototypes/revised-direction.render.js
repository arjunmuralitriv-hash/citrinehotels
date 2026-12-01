// Renders every data-driven part of revised-direction.html from window.CITRINE, synchronously, before first paint
// (in the Next.js build this is server-rendered from the same data). Nothing here assumes a count.
// ?stress=N pads the portfolio to N with clearly marked placeholder properties, to show the layouts at larger counts.
(function () {
  const D = window.CITRINE
  const $ = s => document.querySelector(s)
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
  const word = n => WORDS[n] || String(n)

  // ---- stress mode (prototype only) ----
  const stress = +new URLSearchParams(location.search).get('stress') || 0
  const only = +new URLSearchParams(location.search).get('only') || 0 // ?only=N keeps the first N properties (fewer-properties check)
  if (only) D.properties.splice(only)
  if (stress > D.properties.length) {
    D.countries.push({ id: 'zz', name: 'Placeholder country', regions: [{ id: 'zz-a', name: 'Placeholder region' }] })
    const reuse = ['assets/vishram.jpg', 'assets/wave.jpg', 'assets/vanya.jpg']
    for (let k = D.properties.length + 1, j = 0; k <= stress; k++, j++) {
      D.properties.push({ id: 'ph' + k, short: 'Placeholder', region: 'zz-a', name: 'Placeholder ' + k, place: '', kind: ['Hills', 'Beach', 'City'][j % 3],
        line: 'Stress-test tile. Not a real property.', placeLine: 'Stress-test tile', placeholder: true,
        img: j % 2 ? null : { src: reuse[j % 3], w: 1024, h: 683, sharp: 20, pos: '50% 50%' }, alt: '' })
    }
  }

  // ---- lookups ----
  const regions = D.countries.flatMap(c => c.regions.map(r => ({ ...r, country: c })))
  const regionOf = p => regions.find(r => r.id === p.region)
  const home = D.countries[0]
  const regionLabel = r => [r.name, r.country.name].filter(Boolean).join(', ')
  const placeLabel = p => { const r = regionOf(p); return [p.short, r.name, r.country === home ? '' : r.country.name].filter(Boolean).join(', ') }
  const props = D.properties
  const countriesUsed = D.countries.filter(c => props.some(p => regionOf(p).country === c))
  const listWords = a => a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1)

  // ---- photo capacity: CSS px per source px when an image covers a w × h box; × 2 for a 2× screen ----
  const cover = (img, w, h) => img ? Math.max(w / img.w, h / img.h) : Infinity
  const score = (img, w, h) => img ? (img.sharp ?? 20) / (2 * cover(img, w, h)) : 0 // detail delivered on a 2× screen
  const HERO = { w: 1440, h: 756 }, XL = { w: 612, h: 704 }, WIDE = { w: 612, h: 340 }, SINGLE = { w: 294, h: 340 }
  window.CITRINE_RULES = { HERO_MAX_1X: 1.55, XL_MAX_2X: 1.6, WIDE_MAX_2X: 1.25, INDEX_MAX: 9, BENTO_MAX: 11 }
  const R = window.CITRINE_RULES

  // ---- brand-level copy (no region, no hard-coded count) ----
  // The H1, title and intro are fixed brand copy from copy/pages/home.md (no state, no count); counts appear only where generated below.

  // ---- hero: properties whose photo can fill the hero; at most INDEX_MAX, taken round-robin across regions ----
  const heroOK = props.filter(p => !p.placeholder || p.img).filter(p => cover(p.img, HERO.w, HERO.h) <= R.HERO_MAX_1X)
  let heroList = heroOK
  if (heroOK.length > R.INDEX_MAX) {
    const queues = regions.map(r => heroOK.filter(p => p.region === r.id)).filter(q => q.length)
    heroList = []
    while (heroList.length < R.INDEX_MAX) for (const q of queues) if (q.length && heroList.length < R.INDEX_MAX) heroList.push(q.shift())
    heroList.sort((a, b) => props.indexOf(a) - props.indexOf(b))
  }
  window.CITRINE_INDEX = heroList.map(p => ({ id: p.id, line: [p.name, p.place, p.placeLine].filter(Boolean).join(' · '), name: p.name })) // copy/pages/home.md place-line format
  // heroShade: extra centre shade for a photo whose bright subject sits behind the text (measured per photo; reference-direction.md §3.2)
  $('.slides').innerHTML = heroList.map((p, k) => `<li class="slide${k ? '' : ' is-active'}" data-nav-veil="${p.img.navVeil ?? 0.5}"${p.img.heroShade ? ` style="--shade-extra:${p.img.heroShade}"` : ''}><img src="${esc(p.img.src)}" alt="" ${k ? 'loading="lazy"' : 'fetchpriority="high"'} style="object-position:${p.img.pos}${p.img.grade ? ';filter:' + p.img.grade : ''}"></li>`).join('')
  const groups = []
  heroList.forEach(p => { const r = regionOf(p); const g = groups.at(-1); g && g.r === r ? g.items.push(p) : groups.push({ r, items: [p] }) })
  $('.places').style.setProperty('--n', heroList.length)
  $('.places').innerHTML = groups.map(g => `<li class="place-group" role="presentation" style="--span:${g.items.length}"><span class="group-label" aria-hidden="true">${esc(regionLabel(g.r))}</span><ul class="group-items" role="presentation">` +
    g.items.map(p => { const k = heroList.indexOf(p); return `<li role="presentation"><button class="place" role="tab" aria-selected="${!k}" tabindex="${k ? -1 : 0}" aria-label="${esc(p.name + ', ' + placeLabel(p))}"><span class="rule"><span class="fill"></span></span>${esc(p.placeholder || !p.short ? p.name : p.short)}</button></li>` }).join('') + '</ul></li>').join('')
  $('#place-text').textContent = window.CITRINE_INDEX[0].line
  $('#place-link').firstChild.textContent = `Explore ${heroList[0].name} `

  // ---- enquiry "Where": grouped by region and country ----
  $('#q-place').innerHTML = regions.filter(r => props.some(p => p.region === r.id)).map(r => `<optgroup label="${esc(regionLabel(r))}">` +
    props.filter(p => p.region === r.id).map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('') + '</optgroup>').join('') + '<option value="">Not sure yet, suggest a place</option>'

  // ---- Stays menu: country → region → property ----
  $('#stays-panel').innerHTML = `<div class="wrap stays-grid">` + countriesUsed.map(c => `<section><p class="eyebrow">${esc(c.name)}</p>` +
    c.regions.filter(r => props.some(p => p.region === r.id)).map(r => (r.name ? `<p class="stays-region">${esc(r.name)}</p>` : '') + '<ul>' +
      props.filter(p => p.region === r.id).map(p => `<li><a href="#">${esc(p.name)}</a>${p.short && p.short !== 'Placeholder' ? `<span>${esc(p.short)}</span>` : ''}</li>`).join('') + '</ul>').join('') + '</section>').join('') +
    `<section class="stays-all"><a class="link" href="#">All ${word(props.length)} stays <span aria-hidden="true">→</span></a></section></div>`

  // ---- filters: Where leads, Landscape refines ----
  const usedRegions = regions.filter(r => props.some(p => p.region === r.id))
  $('#f-where').innerHTML = `<li><button class="tab" aria-pressed="true" data-where="all">All places <span class="count">${props.length}</span></button></li>` +
    usedRegions.map(r => `<li><button class="tab" aria-pressed="false" data-where="${r.id}">${esc(regionLabel(r))} <span class="count">${props.filter(p => p.region === r.id).length}</span></button></li>`).join('')
  const kinds = [...new Set(props.map(p => p.kind))]
  $('#f-kind').innerHTML = `<li><button class="tab tab--small" aria-pressed="true" data-kind="any">Any landscape</button></li>` +
    kinds.map(k => `<li><button class="tab tab--small" aria-pressed="false" data-kind="${k}">${k}</button></li>`).join('')

  // ---- bento: justified rows. Every tile takes its own photo's aspect ratio, so the whole photo shows (client: "get the image
  // to fit completely"). Rows are chosen by a small optimal partition (reading order kept) so each row's height lands near a
  // target; each tile's width is its share of the row in proportion to its ratio, so a row fills the width exactly and every
  // tile in it has the same height. The "Not sure yet?" tile has no photo, so its ratio is free: it closes the last row. ----
  const GAP = 24
  const modeOf = () => matchMedia('(max-width: 860px)').matches ? 'phone' : matchMedia('(max-width: 1100px)').matches ? 'tablet' : 'desktop'
  const MODES = {
    desktop: { target: 320, min: 210, maxPerRow: 3, askMin: 300, askMaxShare: 0.5 },
    tablet: { target: 250, min: 200, maxPerRow: 2, askMin: 260, askMaxShare: 0.6 },
    phone: { target: 0, min: 0, maxPerRow: 1, askMin: 0, askMaxShare: 1 },
  }
  const arOf = p => p.img ? p.img.w / p.img.h : 1.5 // a tile without a photo gets a 3:2 sand panel
  window.CITRINE_LAYOUT = function layout (list, opts = {}) {
    const n = list.length
    const capped = n > R.BENTO_MAX ? list.slice(0, R.BENTO_MAX - 1) : list
    const mode = opts.mode || modeOf(), M = MODES[mode]
    const W = opts.width || $('.bento').clientWidth || 1280
    const ars = capped.map(arOf)
    if (mode === 'phone') return { rows: [...capped.map((p, i) => ({ items: [{ p, ar: ars[i] }] })), { items: [], ask: true }], ask: { ar: 1 }, hidden: n - capped.length, total: n, mode, W }
    const rowH = (sum, m) => (W - (m - 1) * GAP) / sum
    // cost of a photo row [i, j): squared distance from the target height, and a heavy penalty below the legibility minimum
    // a photo shown wider than its own pixels on a 1× screen is penalised too, so a small file never gets a row to itself
    const enlarge = (i, j, h) => { let pen = 0; for (let k = i; k < j; k++) { const p = capped[k]; if (p.img) { const f = h * ars[k] / p.img.w; if (f > 0.85) pen += ((f - 0.85) * 1000) ** 2 } } return pen }
    const cost = (i, j) => { let sum = 0; for (let k = i; k < j; k++) sum += ars[k]; const h = rowH(sum, j - i); return (h - M.target) ** 2 + (h < M.min ? 1e6 + (M.min - h) * 1e4 : 0) + enlarge(i, j, h) }
    // the last row also holds the ask tile, which takes whatever width is left at the target height (within limits)
    const lastRow = (i, j) => {
      let sum = 0; for (let k = i; k < j; k++) sum += ars[k]
      const m = j - i + 1
      let h = M.target, askW = W - (m - 1) * GAP - h * sum
      if (askW < M.askMin) { askW = M.askMin; h = (W - (m - 1) * GAP - askW) / sum }
      const over = Math.max(0, askW - M.askMaxShare * W)
      return { h, askW, c: (h - M.target) ** 2 + over * over + (h < M.min ? 1e6 : 0) + enlarge(i, j, h) }
    }
    // best[j] = best cost of laying out photos [0, j) as full rows; the final row [i, n) shares with the ask tile
    const N = capped.length, best = new Array(N + 1).fill(Infinity), from = new Array(N + 1).fill(-1)
    best[0] = 0
    for (let j = 1; j <= N; j++) for (let i = Math.max(0, j - M.maxPerRow); i < j; i++) { const c = best[i] + cost(i, j); if (c < best[j]) { best[j] = c; from[j] = i } }
    let bestEnd = { total: Infinity }
    for (let i = Math.max(0, N - (M.maxPerRow - 1)); i <= N; i++) { // last row: photos [i, N) plus the ask tile (it may stand alone)
      if (!isFinite(best[i])) continue
      const L = i === N ? { h: M.target * 0.6, askW: W, c: (M.target * 0.4) ** 2 } : lastRow(i, N)
      if (best[i] + L.c < bestEnd.total) bestEnd = { total: best[i] + L.c, i, L }
    }
    const cuts = []; for (let j = bestEnd.i; j > 0; j = from[j]) cuts.unshift([from[j], j])
    const rows = cuts.map(([a, b]) => ({ items: capped.slice(a, b).map((p, k) => ({ p, ar: ars[a + k] })) }))
    const tail = capped.slice(bestEnd.i).map((p, k) => ({ p, ar: ars[bestEnd.i + k] }))
    const askAr = bestEnd.L.askW / bestEnd.L.h
    rows.push({ items: tail, ask: true })
    return { rows, ask: { ar: askAr }, hidden: n - capped.length, total: n, mode, W }
  }
  // Width of a tile as a share of the row: (row width − gaps) × ar ÷ Σar. A 0.5 px trim keeps rounding from wrapping the row;
  // flex-grow (in proportion to ar) gives it back, so the ratio is preserved.
  const flexFor = (ar, sum, m) => `flex:${ar.toFixed(4)} 1 calc((100% - ${(m - 1) * GAP}px) * ${(ar / sum).toFixed(6)} - .5px);aspect-ratio:${ar.toFixed(4)}`
  const tileHTML = (p, ar, sum, m, W) => {
    const w = (W - (m - 1) * GAP) * ar / sum
    const h = w / ar
    const size = (w >= 560 ? 'wide' : 's') + (h < 270 ? ' tile--short' : '') // short rows: the line clamps to one line so text stays in the scrim zone
    const media = p.img ? `<figure class="tile-media"><img src="${esc(p.img.src)}" alt="${esc(p.alt)}" loading="lazy" width="${p.img.w}" height="${p.img.h}" style="${p.img.grade ? 'filter:' + p.img.grade : ''}"></figure>` : ''
    return `<li class="tile tile--${size}${p.img ? '' : ' tile--noimg'}${p.placeholder ? ' tile--placeholder' : ''}" data-id="${p.id}" data-region="${p.region}" data-kind="${p.kind}" data-ar="${ar.toFixed(4)}" style="--ar:${ar.toFixed(4)};${flexFor(ar, sum, m)}">${media}
      <div class="tile-body">${p.placeholder ? '<p class="ph-badge">Placeholder</p>' : ''}<p class="eyebrow tile-place">${esc(placeLabel(p))} · ${esc(p.kind)}</p><h3 class="h3"><a class="tile-link" href="#">${esc(p.name)}</a></h3><p class="line">${esc(p.line)}</p>
      <div class="tile-actions"><span class="explore" aria-hidden="true">Explore</span><a class="enquire" href="#plan">Enquire<span class="visually-hidden"> about ${esc(p.name)}</span></a></div></div></li>`
  }
  let lastArgs = null
  window.CITRINE_RENDER_BENTO = function (list, opts = {}) {
    lastArgs = [list, opts]
    const L = window.CITRINE_LAYOUT(list, opts)
    const more = L.hidden ? `<a class="link" href="#">See all ${word(L.total)} stays <span aria-hidden="true">→</span></a>` : ''
    const askBody = `<h3 class="h3">Not sure yet? Tell us where and when. We’ll do the rest.</h3><div class="ask-actions"><a class="btn btn--primary glass glass--ink" href="#plan">Plan your stay</a>${more}</div>`
    let html = ''
    for (const row of L.rows) {
      const m = row.items.length + (row.ask ? 1 : 0)
      const sum = row.items.reduce((a, t) => a + t.ar, 0) + (row.ask ? L.ask.ar : 0)
      html += row.items.map(t => tileHTML(t.p, t.ar, sum || 1, m, L.W)).join('')
      if (row.ask) html += `<li class="tile tile--ask" data-id="ask" style="${L.mode === 'phone' ? '' : flexFor(L.ask.ar, sum, m)}">${askBody}</li>`
    }
    $('.bento').innerHTML = html
    $('.bento').dataset.mode = L.mode
    return L
  }
  // Re-lay out only when the mode changes (desktop ↔ tablet ↔ phone); within a mode the shares are percentages and scale.
  let mode = modeOf()
  addEventListener('resize', () => {
    const m = modeOf(); if (m === mode || !lastArgs) return
    mode = m; window.CITRINE_RENDER_BENTO(...lastArgs)
    document.querySelectorAll('.bento .tile').forEach(t => { t.style.opacity = 1; t.dataset.shown = '1' })
  })
  window.CITRINE_RENDER_BENTO(props)
  window.CITRINE_PROPS = props
  window.CITRINE_REGIONS = regions
})()
