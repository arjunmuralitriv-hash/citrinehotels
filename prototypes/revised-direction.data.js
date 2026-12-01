// Portfolio data for revised-direction.html: country → region → property. Everything on the page that lists,
// counts or groups properties is rendered from this (hero index, bento, filters, enquiry "Where", Stays menu, intro count).
// navVeil: the neutral white veil the frosted header needs over this photo for ink nav text ≥ 4.5:1 (and the logo's black tagline),
// measured on the blurred top band of each hero crop (reference-direction.md §3.5).
// Facts come only from content/properties.md; names, place lines and kinds follow copy/naming.md and copy/pages/home.md. Image sizes are the files' real pixels;
// `sharp` is the mean absolute Laplacian of the file resized to 1000 px wide (a common width, so files of different sizes compare fairly) (see research/reference-direction.md §3.8), null if unmeasured.
window.CITRINE = {
  countries: [
    { id: 'in', name: 'India', regions: [{ id: 'kerala', name: 'Kerala' }] },
        { id: 'es', name: 'Spain', regions: [{ id: 'catalonia', name: 'Catalonia' }] }, // El Pla de Manlleu, Aiguamúrcia, Tarragona (content/external/torres-de-selma.md); coordinates not stated
    { id: 'my', name: 'Malaysia', regions: [{ id: 'johor', name: 'Johor' }] },
  ],
  properties: [
    { id: 'wave', short: 'Wayanad', region: 'kerala', name: 'Wave Water Front Resort', place: 'Ambalavayal, Wayanad', kind: 'Water', line: 'An infinity pool that looks out over Karapuzha Lake.', placeLine: 'Overlooking Karapuzha Lake',
      img: { src: 'assets/wave.jpg', w: 1600, h: 900, sharp: 34.0, pos: '50% 50%', navVeil: 0.49 }, alt: 'Infinity pool at Wave Water Front Resort looking over Karapuzha Lake, Wayanad' },
    { id: 'neelagiri', short: 'Calicut', region: 'kerala', name: 'Neelagiri Heritage', place: 'Calicut', kind: 'City', line: 'A short walk from Calicut Railway Station.', placeLine: 'A short walk from Calicut Railway Station',
      img: { src: 'assets/neelagiri-facade.webp', w: 1564, h: 1006, sharp: 18.5, pos: '50% 55%', navVeil: 0.67 }, alt: 'Front of Neelagiri Heritage hotel in Calicut, lit at night' },
    { id: 'vanya', short: 'Nelliampathi', region: 'kerala', name: 'Vanya Holiday Resort', place: 'Nelliampathi, Palakkad', kind: 'Forest', line: 'SATA Award, Best Jungle Resort/Lodge, 2022 and 2023.', placeLine: 'In the Nelliampathi forests',
      img: { src: 'assets/vanya.jpg', w: 1024, h: 683, sharp: 29.9, pos: '45% 40%', navVeil: 0.51 }, alt: 'Vanya Holiday Resort among the trees of Nelliampathi' },
    { id: 'anubhav', short: 'Munnar', region: 'kerala', name: 'Anubhav Resort', place: 'Munnar', kind: 'Hills', line: 'Valley-view rooms among the tea plantations.', placeLine: 'Among tea plantations and misty valleys',
      img: { src: 'assets/anubhav.jpg', w: 1560, h: 660, sharp: 11.0, pos: '62% 50%', navVeil: 0.3 }, alt: 'Tea plantation slopes and misty valley near Anubhav Resort, Munnar' },
    { id: 'lecrown', short: 'Vagamon', region: 'kerala', name: 'Le Crown Hotel', place: 'Vagamon', kind: 'Hills', line: 'A business class hotel in the Vagamon hills.', placeLine: 'In Vagamon’s rolling hills',
      img: { src: 'assets/lecrown-dusk.webp', w: 1930, h: 815, sharp: 15.6, pos: '50% 50%', heroShade: .09, navVeil: 0.56 }, alt: 'Le Crown Hotel in Vagamon, lit at dusk' }, // supplied by the user, 2026-11-30
    { id: 'mango', short: 'Kollam', region: 'kerala', name: 'Mango Lantern', place: 'Kollam', kind: 'Garden', line: 'Family rooms, a pool, and a play area for children.', placeLine: 'A garden resort for families',
      img: { src: 'assets/mango.jpg', w: 1200, h: 500, sharp: 20.2, pos: '40% 55%', navVeil: 0.62 }, alt: 'Garden and outdoor swimming pool at Mango Lantern, Kollam' },
    { id: 'vishram', short: 'Varkala', region: 'kerala', name: 'Vishram Village', place: 'Edava, near Varkala', kind: 'Water', line: 'Bungalows on a hill above Hariharapuram Lake.', placeLine: 'On the banks of Hariharapuram Lake',
      img: { src: 'assets/vishram.jpg', w: 1560, h: 660, sharp: 37.2, pos: '50% 55%', navVeil: 0.53 }, alt: 'Aerial view of Vishram Village on a green hill above Hariharapuram Lake' },
    { id: 'torres', short: 'Aiguamúrcia', region: 'catalonia', name: 'Torres de Selma', place: 'Aiguamúrcia, Catalonia, Spain', kind: 'Forest', line: 'An Ayurveda retreat in a stone estate begun around 945.', placeLine: 'An Ayurveda retreat in the Catalan mountains',
      // Supplied by the user, 2026-11-30. Location confirmed (El Pla de Manlleu, Catalonia); coordinates unknown: no map position.
      img: { src: 'assets/torres-de-selma.jpg', w: 2000, h: 1334, sharp: 24.2, pos: '45% 35%', navVeil: 0.3 }, alt: 'Aerial view of Torres de Selma, stone buildings among forested hills' },
    { id: 'lotus', short: 'Desaru', region: 'johor', name: 'Lotus Desaru Beach Resort & Spa', place: 'Desaru, Johor, Malaysia', kind: 'Beach', line: 'Family suites for up to eight, a water park and the beach at the door.', placeLine: 'A beach resort laid out for families',
      // Supplied by the user, 2026-11-30. The loudest photo of the set (widest spread of hues): never the large tile,
      // and a light grade (saturate .8) brings it into the family; see reference-direction.md §3.4.
      img: { src: 'assets/lotus-desaru.webp', w: 1536, h: 1024, sharp: 55.0, pos: '50% 55%', busy: true, grade: 'saturate(.8) contrast(.98)', navVeil: 0.54 }, alt: 'Aerial view of the pools and gardens at Lotus Desaru Beach Resort & Spa', scale: 'large' },
  ],
}
