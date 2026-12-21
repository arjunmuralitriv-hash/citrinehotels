/**
 * Stay pages for Le Crown Hotel, Mango Lantern and Neelagiri Heritage (user, 2026-12-03: "build the stay pages for those
 * three"), joined to data/stays.ts there. Copy: copy/pages/stays-<slug>.md, from the client's fact sheet or brochure and
 * each property's own site (content/external/<short>-factsheet.md); every client-placeholder part is left out. Photos:
 * the client's brochures (Mango Lantern, Neelagiri) and the ones already on the site (Le Crown). No prices, no role line.
 */
import { contact } from "../config/contact.ts";
import { childPolicy } from "./policies.ts";
import type { SiteImage } from "./properties.ts";
import type { StayPage, WidePhoto } from "./stays.ts";

const img = (src: string, width: number, height: number, alt: string, position = "50% 50%", positionMobile = position): SiteImage => ({ src, width, height, alt, position, positionMobile });
const wide = (i: SiteImage, caption?: string): WidePhoto => ({ ...i, caption });
const READ = "Read these instructions before you start your journey.";

export const keralaStays: StayPage[] = [
  {
    slug: "neelagiri-heritage-calicut",
    seo: {
      title: "Hotel Near Calicut Railway Station · Neelagiri Heritage",
      description: "50 m from Calicut Railway Station, in the heart of the city: a hotel for business stays, corporate bookings and transit, with a spa. Enquire now.",
    },
    h1: "Neelagiri Heritage",
    lede: "A hotel in the heart of Calicut, just 50 metres from the railway station.",
    eyebrow: "Calicut (Kozhikode)",
    intro: [
      "Step off the train and you're almost at the hotel. Neelagiri Heritage is just 50 metres from Calicut Railway Station, right in the heart of the city.",
      "An ideal choice for business stays, corporate bookings and travellers passing through Calicut, the hotel also offers a spa to help you unwind after a long journey.",
    ],
    hero: img("/images/neelagiri/neelagiri-facade.webp", 1564, 1006, "Front of Neelagiri Heritage hotel in Calicut, lit at night", "50% 45%"),
    // the client's Neelagiri shoot (2026-12-01); the hero stays the facade (user, 2026-12-03)
    introImage: img("/images/neelagiri/neelagiri-station-dusk.webp", 2560, 1707, "Calicut Railway Station at dusk, seen from Neelagiri Heritage: the platforms and footbridge lit below the trees", "50% 55%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Calicut Railway Station", value: "50 m" },
        { label: "Kozhikode Bus Station", value: "2 km" },
        { label: "Calicut International Airport", value: "26 km" },
        { label: "Spa", value: "At the hotel" },
        // check-in, check-out and no restaurant: the client, 2026-12-07
        { label: "Check-in", value: "From 2 pm" },
        { label: "Check-out", value: "By 11 am" },
        { label: "Ideal for", value: "Business stays, corporate bookings and transit" },
      ],
    },
    // the brochure's two kinds of stay, as a short list after the intro
    programmes: {
      heading: "For business and for leisure",
      items: [
        { name: "On business", concept: "A convenient city-centre location, just 50 metres from the railway station. Corporate bookings are welcome." },
        { name: "On holiday", concept: "A comfortable base from which to explore Calicut's food, history and seafront, or spend a night before heading up to Wayanad." },
        { name: "Calicut on your doorstep", concept: "The city's markets, food streets and seafront are all within easy reach." },
      ],
    },
    rooms: {
      heading: "Rooms",
      // the room names: the user, from the shoot (2026-12-03); sizes, beds and guests per room still open [N-06]
      intro: "Choose from three room categories: Smart Rooms, Business Suites and the Premium Suite.",
      // one editorial row per kind (user, 2026-12-03); each line says only what its photo shows [N-06]
      items: [
        { name: "Smart Room", tagline: "Everything you need, just steps from the station.", text: "A king-size bed, wall-mounted television and tea-making facilities, complemented by warm wooden finishes and soft lighting.", image: img("/images/neelagiri/neelagiri-room-twin-view.webp", 2560, 1707, "A Smart Room at Neelagiri Heritage with a king bed, a wall-mounted TV and a tea tray", "50% 55%") },
        { name: "Business Suite", tagline: "Room to work and unwind.", text: "A king-size bed set against a stone feature wall, a dedicated writing desk and a window overlooking the surrounding trees.", image: img("/images/neelagiri/neelagiri-room-window.webp", 2560, 1707, "A Business Suite at Neelagiri Heritage with a king bed, a stone feature wall and a window onto the trees", "50% 55%") },
        { name: "Premium Suite", tagline: "A little more room to settle in.", text: "A king-size bed against a distinctive stone feature wall, complemented by a separate sitting area with two armchairs and a warm, inviting interior.", image: img("/images/neelagiri/neelagiri-room-wide.webp", 2560, 1786, "The Premium Suite at Neelagiri Heritage, its bed set against a stone feature wall", "50% 55%") },
      ],
    },
    // services from the brochure's amenity icons [p3]; no restaurant (client, 2026-12-07); breakfast not stated [N-07]
    included: {
      heading: "For every guest",
      items: [
        { icon: "wifi", title: "Wi-Fi", detail: "Stay connected throughout the hotel" },
        { icon: "parking", title: "Parking", detail: "Convenient parking at the property" },
        { icon: "front-desk", title: "Concierge", detail: "Assistance from our multilingual team" },
        { icon: "restaurant", title: "In-room dining", detail: "Food delivered to your room. Ask the front desk for details." },
        { icon: "laundry", title: "Laundry", detail: "Laundry services available during your stay" },
        { icon: "doctor", title: "Doctor on call", detail: "Medical assistance when you need it" },
      ],
      note: { title: "Meals", detail: "The hotel has no restaurant of its own. In‑room dining is available; please ask about the options included in your room rate.", icon: "restaurant" },
    },
    amenities: {
      heading: "Amenities",
      image: img("/images/neelagiri/neelagiri-reception.webp", 2560, 1707, "The reception at Neelagiri Heritage, a wooden desk under warm lights", "50% 50%"),
    },
    nearby: {
      heading: "Nearby",
      rows: [
        { label: "Pazhassi Raja Archaeological Museum", value: "6 km" },
        { label: "Kadalundi Bird Sanctuary", value: "17 km" },
      ],
      note: "A concierge and multilingual team are available to assist with your arrival and travel plans. The hotel also offers in-room dining, laundry services, Wi-Fi and parking, with a doctor on call.",
    },
    gettingThere: {
      heading: "Getting there",
      rows: [
        { label: "Kozhikode (Calicut) Railway Station", value: "50 m" },
        { label: "Kozhikode Bus Station", value: "2 km" },
        { label: "Calicut International Airport", value: "26 km" },
      ],
      note: "Arriving by train, bus or flight? Let us know your travel details when you enquire, and our team can help you plan your arrival.",
      address: "Kozhikode, Kerala, India",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: "A few useful details to help you plan your arrival and make the most of your stay.",
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "train", title: "Train", chip: "50 m", text: "Calicut Railway Station is just 50 metres from the hotel, an easy walk from the station." },
          { icon: "plane", title: "Airport", chip: "26 km", text: "Calicut International Airport is approximately 26 km from the hotel. Share your flight details when making your enquiry." },
          { icon: "bus", title: "Bus", chip: "2 km", text: "Kozhikode Bus Station is approximately 2 km away." },
          { icon: "parking", title: "Parking", chip: "At the hotel", text: "Parking is available at the hotel for guests arriving by car." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { ...childPolicy.tip, text: "Children up to 6 years stay free. For children aged 6–12, an applicable percentage of the room rate is charged. Guests above 12 years are considered adults. Please check the applicable child rate when enquiring." },
          { icon: "id", title: "Health", text: "A doctor is available on call. Please contact the front desk if you require medical assistance." },
          { icon: "parking", title: "Wi-Fi and parking", text: "Complimentary Wi-Fi is available throughout the hotel, and parking is available for guests." },
          { icon: "food", title: "In-room dining", text: "Food can be ordered to your room. Please contact the front desk for available options." },
          { icon: "train", title: "Late trains", text: "Arriving late? Share your train details with us when you enquire, so our team can be aware of your arrival." },
          { icon: "check-in", title: "Check-in and check-out", text: "Check-in is from 2 pm, and check-out is by 11 am." },
        ],
      },
    },
    plan: { heading: "Plan your stay at Neelagiri", text: "Tell us when you're arriving, whether by train or flight, your preferred dates and the number of guests. Our reservations team will check your dates and get back to you with the applicable rates." },
    alsoIn: { heading: "Going on from Calicut", items: [{ slug: "wave-water-front-resort-wayanad", text: "an infinity pool overlooking Karapuzha Lake, set among the green landscapes of Wayanad" }] },
    faqs: [
      { q: "How far is Neelagiri Heritage from Calicut Railway Station?", a: "The hotel is just 50 metres from Calicut Railway Station, a short walk from the station." },
      { q: "How far is the airport?", a: "Calicut International Airport is approximately 26 km from the hotel." },
      { q: "Is Neelagiri Heritage suitable for business travellers?", a: "Yes. With its central location, just 50 metres from the railway station, Neelagiri Heritage is well suited to business stays and corporate bookings. The hotel also offers Wi-Fi, concierge assistance and multilingual staff." },
      { q: "Does the hotel have a spa?", a: "Yes. Neelagiri Heritage has a spa." },
      { q: "Is Wi-Fi and parking available?", a: "Yes. Complimentary Wi-Fi is available throughout the hotel, and parking is available for guests." },
      { q: "What are the check-in and check-out times?", a: "Check-in begins at 2 pm, and check-out is by 11 am." },
      { q: "Is there a restaurant at the hotel?", a: "No. Neelagiri Heritage does not have an in-house restaurant. However, in-room dining is available. Please contact the front desk for available options." },
      { q: "How can I contact reservations?", a: `Call ${contact.mobiles[0].label} or email ${contact.email}. Guests calling from India can also reach us on our toll-free number, ${contact.tollFree.label}, ${contact.tollFreeHours.label}.` },
      { q: "Is there a doctor on call?", a: "Yes. A doctor is available on call. Please contact the front desk if you require medical assistance." },
      { q: "What are the room categories available?", a: "Neelagiri Heritage offers three room categories: Smart Rooms, Business Suites and the Premium Suite. The Premium Suite also features a separate sitting area." },
      { q: "Can I stay here on my way to Wayanad?", a: "Absolutely. Neelagiri Heritage makes a convenient stop for travellers arriving in Calicut by train before continuing their journey to Wayanad. Our Wave Water Front Resort overlooks Karapuzha Lake in Ambalavayal." },
      { ...childPolicy.faq, a: "Children up to 6 years stay free. For children aged 6–12, a percentage of the room rate applies. Guests above 12 years are considered adults. Please contact our reservations team for the applicable child rates." },
    ],
    schema: { description: "A hotel in the heart of Calicut, 50 metres from Calicut Railway Station, for business stays, corporate bookings and transit guests, with a spa.", streetAddress: "", locality: "Kozhikode", region: "Kerala", postalCode: "", checkinTime: "14:00", petsAllowed: false, amenities: ["Spa", "In-room dining", "Concierge", "Laundry", "Doctor on call", "Wi-Fi", "Parking"] },
  },
  {
    slug: "le-crown-hotel-vagamon",
    seo: {
      title: "Hotel in Vagamon with a Rooftop Infinity Pool · Le Crown",
      description: "A rooftop infinity pool, 30 rooms with balconies, a glass-walled restaurant and a banquet hall, just off the highway in Vagamon. Send us an enquiry.",
    },
    h1: "Le Crown Hotel",
    lede: "A hotel in the Vagamon hills, with an infinity pool on the roof.",
    eyebrow: "Vagamon, Idukki",
    intro: [
      "Set against the rolling hills of Vagamon, Le Crown brings together the comfort of a well-appointed hotel and the charm of a mountain escape. Wake up to sweeping valley views, spend an unhurried afternoon by the rooftop infinity pool, or enjoy a meal at the glass-walled restaurant overlooking the landscape.",
      "With 30 rooms, each featuring a private balcony, and dedicated spaces for meetings, celebrations and gatherings, Le Crown is as suited to a leisurely holiday as it is to a change of setting for your next corporate retreat.",
    ],
    // intro, rooms, pool, dining and things to do: the client's copy (user, 2026-12-08)
    // photos: the hotel's own site, lecrownhotel.com (2026-12-03; content/external/le-crown-factsheet.md)
    hero: img("/images/lecrown/lecrown-dusk-lit.webp", 2000, 1100, "Le Crown Hotel in Vagamon lit up at dusk, its terraces glowing above the hills", "50% 55%"),
    introImage: img("/images/lecrown/lecrown-terrace-dusk.webp", 2000, 1100, "The open-air terrace at Le Crown at dusk, tables set along the railing above the valley", "50% 60%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Rooms", value: "30, every one with a balcony" },
        { label: "Pool", value: "An infinity pool on the roof" },
        { label: "Meetings", value: "A banquet hall and a board room" },
        { label: "Check-in", value: "From 1 pm; check-out by 11 am" },
        { label: "Cochin airport", value: "About 3 hours by road" },
      ],
    },
    rooms: {
      heading: "Rooms",
      tagline: "The Tiara collection.",
      intro: "Every room at Le Crown comes with a private balcony, offering a place to take in the fresh mountain air and the changing views of Vagamon. Choose from five room categories, each with its own character and outlook.",
      // one editorial row per category, each with the hotel's own photo of it (user, 2026-12-03)
      items: [
        { name: "Pearl Tiara", tagline: "Above the tea valley.", text: "Wake up to the green expanse of tea plantations and rolling hills. Pearl Tiara offers a comfortable retreat with a king-size bed and a spacious balcony overlooking the valley.", facts: [{ label: "Bed", value: "King" }, { label: "The view", value: "A valley of tea plantations and hills" }], image: img("/images/lecrown/lecrown-pearl-tiara.webp", 1512, 1009, "A Pearl Tiara room at Le Crown with a king bed, an armchair and a wall of glass onto the balcony", "50% 55%") },
        { name: "Emerald Tiara", tagline: "Where the stream runs to the lake.", text: "Follow the view of a stream as it winds through the valley towards the lake. Emerald Tiara brings the surrounding landscape closer, with wide windows and a private balcony.", facts: [{ label: "The view", value: "A stream winding down the valley into a lake" }], image: img("/images/lecrown/lecrown-emerald-tiara.webp", 1512, 1009, "An Emerald Tiara room at Le Crown with a king bed and glass doors onto the balcony", "50% 55%") },
        { name: "Sapphire Tiara", tagline: "Room to breathe.", text: "A welcoming space to slow down after a day out in the hills. With a balcony overlooking the green mountain slopes, Sapphire Tiara offers a comfortable stay at excellent value.", facts: [{ label: "The view", value: "Green mountain slopes" }], image: img("/images/lecrown/lecrown-sapphire-tiara.webp", 1512, 1009, "A Sapphire Tiara room at Le Crown with a king bed, an armchair and a balcony onto the hills", "50% 55%") },
        { name: "Ruby Tiara", tagline: "Calm, in cream and brown.", text: "Warm interiors in soft shades of cream, brown and white create a relaxed setting. Step out onto the sit-out and take in the views of the lake.", facts: [{ label: "Bed", value: "King" }, { label: "The view", value: "Over a lake" }], image: img("/images/lecrown/lecrown-ruby-tiara.webp", 1512, 1009, "A Ruby Tiara room at Le Crown in cream, brown and white, with a king bed and an armchair", "50% 55%") },
        { name: "Diamond Tiara Suite", tagline: "The whole view, wrapped around you.", text: "For a little more room to settle in, the Diamond Tiara Suite offers a king-size bedroom, separate living and dining areas, and floor-to-ceiling windows. Its wraparound balconies open up views of the lake and surrounding mountains.", facts: [{ label: "Bed", value: "King" }, { label: "Layout", value: "Bedroom, with a living and dining area" }, { label: "The view", value: "A lake beneath the mountains" }], image: img("/images/lecrown/lecrown-diamond-tiara-bedroom.webp", 1512, 1009, "The bedroom of the Diamond Tiara Suite at Le Crown, with a king bed and windows onto the hills", "50% 55%") },
      ],
      common: { heading: "In every room", items: ["balcony", "air-conditioning", "tv", "minibar", "kettle", "safe", "wifi"], note: "Also mineral water, hot and cold water, a telephone and housekeeping. Double and twin beds are available; tell us which you need when you enquire." },
    },
    // services from the fact sheet [p2]; what a rate includes (meals) is not stated (LC-13)
    included: {
      heading: "For every guest",
      items: [
        { icon: "wifi", title: "Free Wi-Fi", detail: "In every room" },
        { icon: "parking", title: "Free parking", detail: "On site" },
        { icon: "balcony", title: "A private balcony", detail: "With every room" },
        { icon: "front-desk", title: "Front desk", detail: "Open 24 hours" },
        { icon: "housekeeping", title: "Housekeeping", detail: "For every room" },
        { icon: "kids-play", title: "Children's play area", detail: "On the grounds" },
      ],
      note: { title: "Meals and activities", detail: "Tell us what you'd like and we'll confirm what your rate includes", icon: "restaurant" },
    },
    amenities: {
      heading: "At the hotel",
      image: img("/images/lecrown/lecrown-lobby.webp", 2000, 1100, "The lobby at Le Crown, with a reception desk, armchairs and tall windows onto the hills", "50% 50%"),
    },
    activity: {
      heading: "Take in the view from the rooftop",
      text: "Some of Vagamon's best moments are best enjoyed at a slower pace. At Le Crown, the rooftop infinity pool offers just that. Swim with the hills in view, enjoy the cool mountain air and spend a little longer taking in the landscape.",
      image: img("/images/lecrown/lecrown-rooftop-pool.webp", 1524, 1032, "The rooftop infinity pool at Le Crown, its edge meeting the green hills", "50% 60%"),
    },
    dining: {
      heading: "Dining with a view",
      intro: "Enjoy a varied selection of Chinese, Continental and pan-Indian dishes at the glass-walled restaurant. With the hills, stream and reservoir forming the backdrop, dining at Le Crown is as much about the setting as it is about the food.",
      note: "For a more relaxed pause, drop by the coffee shop or unwind at the executive bar.",
      image: wide(img("/images/lecrown/lecrown-restaurant.webp", 1535, 1024, "The glass-walled restaurant at Le Crown, tables set before windows onto the hills", "50% 55%"), "The restaurant, walled in glass"),
      items: [
        { name: "Multi-cuisine restaurant", concept: "Chinese, Continental and pan-Indian, behind glass walls that look out over the hills" },
        { name: "Coffee shop", concept: "For the hours in between" },
        { name: "Executive bar", concept: "Quiet, in a corner of its own" },
      ],
    },
    recreation: {
      image: wide(img("/images/lecrown/lecrown-terrace-from-above.webp", 1535, 1024, "The curved wooden terrace at Le Crown seen from above, with parasols and tea gardens beyond", "50% 55%"), "The terrace, above the tea gardens"),
      heading: "More to experience in Vagamon",
      intro: "From mist-covered viewpoints and forest trails to adventure activities, Vagamon has plenty to fill your days. Explore the nearby Pine Forest, visit Kurisumala or head to Kolahalamedu for paragliding.",
      items: [
        { icon: "campfire", title: "Campfire and barbecue", detail: "On cold evenings, weather permitting" },
        { icon: "spa", title: "Crown Spa", detail: "Thai and relaxation massages, on request" },
        { icon: "target", title: "Paragliding", detail: "At Kolahalamedu" },
        { icon: "trails", title: "Guided treks", detail: "Through forests and tea estates" },
        { icon: "target", title: "Rock climbing and rappelling" },
        { icon: "sea-sports", title: "Lake fishing", detail: "Bring your own tackle" },
        { icon: "garden", title: "A picnic hamper", detail: "For a day by the water" },
        { icon: "gym", title: "Gym" },
      ],
      note: "Back at the hotel, wind down with a massage at Crown Spa, enjoy an evening around the campfire or arrange a barbecue under the open sky. Activities and experiences are subject to availability and weather conditions.",
    },
    events: {
      image: wide(img("/images/lecrown/lecrown-banquet-hall.webp", 1525, 1031, "The banquet hall at Le Crown, set theatre-style with rows of chairs facing a stage", "50% 55%"), "The banquet hall"),
      heading: "Made for working trips and offsites",
      intro: "Le Crown has a banquet hall that also works as an auditorium, and a board room for meetings and conferences. There are high-speed lifts, the Wi-Fi is free, and the front desk is open around the clock.",
      occasions: ["Meetings and conferences", "Team offsites", "Celebrations"],
      note: "Tell us the size of the group and the agenda, and we'll plan the days with you, from the sessions to the campfire.",
      link: { label: "Meetings, offsites and retreats with Citrine", href: "/weddings-and-events/meetings" },
    },
    nearby: {
      heading: "Nearby",
      rows: [
        { label: "Kurisumala", value: "About 4.6 km" },
        { label: "Pine Forest", value: "About 5.4 km" },
        { label: "Adventure Park", value: "About 6.4 km" },
        { label: "Vagamon Meadows" },
        { label: "Vagamon Lake", value: "Boating" },
        { label: "Ayyappan Kovil", value: "A 200 m suspension bridge" },
        { label: "Karikadu Viewpoint", value: "The highest point around, by jeep" },
        { label: "Parunthumpara" },
        { label: "Illikkal Kallu" },
        { label: "Ulipooni Wildlife Sanctuary" },
      ],
      note: "Distances are by road from the hotel, where the hotel states them.",
    },
    gettingThere: {
      heading: "Getting there",
      rows: [{ label: "Cochin International Airport", value: "About 3 hours by road" }],
      note: "Just off the highway at the edge of Vagamon town.",
      address: "Le Crown Hotel, Vagamon, Idukki, Kerala 685503",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: READ,
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "plane", title: "Airport", chip: "About 3 hours", text: "Fly to Cochin International Airport. Then drive to Vagamon. The drive takes about 3 hours." },
          { icon: "parking", title: "Parking", chip: "Free", text: "Park your car at the hotel. Parking is free." },
          { icon: "check-in", title: "Check-in", chip: "From 1 pm", text: "Check-in starts at 1 pm." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          childPolicy.tip,
          { icon: "check-in", title: "Check-out", text: "Check out by 11 am." },
          { icon: "child", title: "Extra beds", text: "Ask us about extra mattresses when you enquire." },
          { icon: "pet", title: "Pets", text: "Do not bring pets." },
          { icon: "parking", title: "Wi-Fi and parking", text: "Wi-Fi is free in every room. Parking at the hotel is free." },
          { icon: "boat", title: "Lake fishing", text: "Bring your own fishing tackle. Ask us for a picnic hamper." },
          { icon: "campfire", title: "Campfire", text: "The campfire and barbecue are in the evening, if the weather permits." },
          { icon: "jeep", title: "Activities", text: "Activities depend on availability and the weather. Tell us your choices when you enquire." },
        ],
      },
    },
    plan: { heading: "Plan your stay at Le Crown", text: "Tell us your dates, how many adults and children, which Tiara room you'd like, and whether the trip is for work or rest. We'll confirm availability and the rate." },
    alsoIn: { heading: "More hill country", items: [{ slug: "vanya-nelliampathi", text: "an award-winning forest retreat in the Nelliampathi hills" }] },
    faqs: [
      { q: "Where is Le Crown Hotel?", a: "In Vagamon, in Kerala's Idukki district, just off the highway at the edge of town." },
      { q: "Does Le Crown have a swimming pool?", a: "Yes. An infinity pool on the roof, with views over the hills." },
      { q: "What are the room types?", a: "Five Tiara categories: Pearl, Emerald, Sapphire and Ruby, and the Diamond Tiara Suite. All 30 rooms have a private balcony." },
      { q: "What time is check-in?", a: "From 1 pm. Check-out is by 11 am." },
      { q: "Can we hold a conference or offsite at Le Crown?", a: "Yes. There is a banquet hall and a board room for meetings and conferences. Send us your dates and the size of the group." },
      { q: "How far is the airport?", a: "Cochin International Airport is about 3 hours by road." },
      { q: "What is there to eat and drink?", a: "A glass-walled multi-cuisine restaurant serving Chinese, Continental and pan-Indian food, a coffee shop, and a quiet executive bar." },
      { q: "Is there Wi-Fi and parking?", a: "Yes. Wi-Fi is free in every room, and parking at the hotel is free." },
      { q: "What can we do around Vagamon?", a: "We can arrange paragliding at Kolahalamedu, guided treks through forests and tea estates, rock climbing and rappelling, lake fishing and a picnic hamper. Kurisumala is about 4.6 km away, the Pine Forest about 5.4 km and the Adventure Park about 6.4 km." },
      { q: "Is there a spa?", a: "Thai and relaxation massages at Crown Spa can be arranged on request." },
      { q: "Can we bring children?", a: "Yes. There is a children's play area. Ask us about extra mattresses when you enquire." },
      { q: "Are pets allowed?", a: "No. The hotel does not accept pets." },
      childPolicy.faq,
    ],
    schema: { description: "A business class hotel in Vagamon, Kerala, with 30 rooms with balconies, a rooftop infinity pool, a glass-walled multi-cuisine restaurant, a banquet hall and a board room.", streetAddress: "", locality: "Vagamon", region: "Kerala", postalCode: "685503", checkinTime: "13:00", numberOfRooms: 30, petsAllowed: false, amenities: ["Rooftop infinity pool", "Gym", "Children's play area", "Multi-cuisine restaurant", "Coffee shop", "Bar", "Banquet hall", "Board room", "Free Wi-Fi", "Free parking", "24-hour front desk"] },
  },
  {
    slug: "mango-lantern-kollam",
    seo: {
      title: "Mango Lantern: A Family Resort in Kollam with Pool",
      description: "Cottages and suites by the lake in Kollam, with a pool, a garden and breakfast every morning. Ashtamudi Lake 14 km, Munroe Island 22 km. Plan a family stay.",
    },
    h1: "Mango Lantern",
    // intro to plan card: the client's copy (user, 2026-12-08)
    lede: "A little retreat in the heart of Kollam.",
    eyebrow: "Kollam",
    intro: [
      "Some places are best enjoyed without a packed itinerary. Mango Lantern is one of them. Set among tropical gardens on the edge of a lake, this intimate resort offers a relaxed setting for families, couples and anyone looking to spend a few unhurried days in Kollam.",
      "Stay in a garden cottage tucked among the trees or choose a suite overlooking the swimming pool. Start your morning with breakfast at the restaurant, spend the afternoon by the pool and take a leisurely walk through the landscaped grounds towards the water.",
      "When you're ready to explore, the backwaters, mangrove islands and coastline of Kollam are all within reach. And when the day is done, there's always the comfort of returning to your own quiet corner of the garden.",
      "A collection of garden cottages and suites, surrounded by greenery and complemented by a swimming pool and landscaped grounds.",
    ],
    // review meeting, 2026-12-18 (Prasad M): the gallery's first photo leads, and the cottage takes its place in the gallery
    hero: img("/images/mango/mango.jpg", 1200, 500, "A lit pavilion in the garden at Mango Lantern, Kollam, at dusk", "50% 50%"),
    // the old Citrine site's listing (2026-12-03): the lakeside the copy describes [ML-14]
    introImage: img("/images/mango/mango-lakeside-boat.webp", 1200, 500, "The water's edge at Mango Lantern, with a small boat moored below lamp posts and a railing", "50% 55%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Accommodation", value: "Garden cottages and suites" },
        { label: "Included", value: "Daily breakfast, welcome drink and pool access" },
        { label: "Check-in", value: "From 2 pm" },
        { label: "Check-out", value: "By 11 am" },
        { label: "Kollam Railway Station", value: "8 km" },
        { label: "Ashtamudi Lake", value: "14 km" },
      ],
    },
    rooms: {
      heading: "Rooms",
      tagline: "Find your own space",
      intro: "Whether you prefer a cottage surrounded by greenery or a spacious suite overlooking the pool, Mango Lantern offers two distinct ways to settle in. Both accommodation types are air-conditioned and feature a private bathroom, work desk, television and complimentary Wi-Fi.",
      // one editorial row per kind (user, 2026-12-03); the Suite photo is the brochure's room shot, its kind to confirm [ML-05]
      items: [
        { name: "Cottage", tagline: "A little privacy, tucked into the garden.", text: "Set among tropical plants, the garden cottages offer a comfortable space to unwind. Tall glass doors bring in natural light, while the pitched roofs and garden setting give each cottage its own character.", facts: [{ label: "Bathroom", value: "Private" }], image: img("/images/mango/mango-cottage.webp", 1151, 1059, "A garden cottage at Mango Lantern with a gabled roof and glass doors among tropical plants", "50% 45%") },
        { name: "Suite", tagline: "More room to relax, with a view of the pool.", text: "The suites offer a little more space, with a private bathtub and a balcony or terrace overlooking the swimming pool. A comfortable choice for guests who enjoy having room to slow down.", facts: [{ label: "Bathroom", value: "Private, with a bathtub" }, { label: "Outside", value: "A balcony or terrace" }, { label: "The view", value: "The pool" }], image: img("/images/mango/mango-room.webp", 1071, 755, "A room at Mango Lantern with a double bed, a padded headboard and a green armchair", "50% 55%") },
      ],
      common: { heading: "In every room", items: ["air-conditioning", "bathroom", "desk", "tv", "wifi"] },
    },
    included: {
      heading: "Included in every stay",
      items: [
        { icon: "welcome-drink", title: "Welcome drink", detail: "A refreshing start to your visit" },
        { icon: "breakfast", title: "Breakfast", detail: "Served every morning at the restaurant" },
        { icon: "pool", title: "Swimming pool", detail: "Complimentary access from 7 am to 6 pm" },
        { icon: "wifi", title: "Wi-Fi", detail: "Complimentary connectivity across the resort" },
        { icon: "parking", title: "Parking", detail: "Convenient on-site parking" },
        { icon: "parking", title: "Electric-vehicle charging", detail: "Available at the resort" },
        { icon: "in-room-dining", title: "Room service", detail: "Food delivered to the comfort of your room" },
      ],
      note: { title: "Restaurant", detail: "The multi-cuisine restaurant serves breakfast every day", icon: "restaurant" },
    },
    // the old listing's garden pavilion (1200 × 500; a larger original is asked for in CLIENT-GAPS)
    amenities: {
      heading: "At the resort",
      image: img("/images/mango/mango-garden-pavilion.webp", 1200, 500, "A table laid in an open garden pavilion at Mango Lantern, among flowering shrubs", "50% 50%"),
    },
    activity: {
      heading: "A little time by the pool",
      text: "An afternoon at Mango Lantern need not involve much planning. Take a refreshing dip in the swimming pool, find a comfortable spot in the garden or follow the paths towards the lakeside as the light begins to soften. The pool is open from 7 am to 6 pm and is included with every stay.",
      image: img("/images/mango/mango-pool-night.webp", 1200, 500, "The swimming pool at Mango Lantern lit at night, edged by flowering shrubs", "50% 55%"),
    },
    nearby: {
      heading: "Around Mango Lantern",
      rows: [
        { label: "Sambranikodi", value: "6 km" },
        { label: "Thangassery Lighthouse", value: "8 km" },
        { label: "Kollam Railway Station", value: "8 km" },
        { label: "Ashtamudi Lake", value: "14 km" },
        { label: "Munroe Island", value: "22 km" },
        { label: "Thiruvananthapuram International Airport", value: "68 km" },
      ],
      note: "Beyond the quiet of the resort, Kollam has a landscape of backwaters, mangrove islands and coastal landmarks waiting to be explored. Take a boat out to Sambranikodi, where small mangrove islands rise from Ashtamudi Lake. Visit the red-and-white lighthouse at Thangassery or discover the waterways of Munroe Island on a canoe ride through its narrow canals.",
    },
    gettingThere: {
      heading: "Getting here",
      rows: [
        { label: "Kollam Railway Station", value: "8 km" },
        { label: "Thiruvananthapuram International Airport", value: "68 km" },
      ],
      note: "Complimentary parking is available at the resort, and guests travelling in electric vehicles can make use of the on-site charging facility.",
      address: "Kollam, Kerala",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: READ,
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "train", title: "Arrival by train", chip: "8 km", text: "Kollam Railway Station is approximately 8 km from the resort." },
          { icon: "plane", title: "Arrival by air", chip: "68 km", text: "Thiruvananthapuram International Airport is approximately 68 km away." },
          { icon: "check-in", title: "Check-in and check-out", chip: "From 2 pm", text: "Check-in begins at 2 pm. Check-out is by 11 am. Early check-in and late check-out are subject to availability." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { ...childPolicy.tip, text: "Children up to 6 years stay free. Children aged 6 to 12 are charged a percentage of the room rate. Guests above 12 years are counted as adults." },
          { icon: "pool", title: "Swimming pool", text: "The pool is open from 7 am to 6 pm. Appropriate swimwear is required." },
          { icon: "food", title: "Dining", text: "Breakfast is included with every stay. Room service is also available. Outside food is not permitted." },
          { icon: "pet", title: "Pets", text: "Pets are not permitted at the resort." },
          { icon: "id", title: "Identification", text: "A valid government-issued photo ID is required for every guest at check-in." },
          { icon: "parking", title: "Parking and connectivity", text: "Complimentary Wi-Fi and parking are available. Electric-vehicle charging is also available at the resort." },
        ],
      },
    },
    plan: { heading: "Plan your stay at Mango Lantern", text: "A family break, a few days away together or simply some time to yourself — we'd be happy to help you plan your stay. Tell us your preferred dates, the number of adults and children, and whether you'd like a garden cottage or a suite. Our reservations team will get back to you with availability and rates." },
    alsoIn: { heading: "Also on the south coast", items: [{ slug: "vishram-village-varkala", text: "wooden cottages on Edava Lake, with Ayurveda and yoga" }] },
    faqs: [
      { q: "Where is Mango Lantern located?", a: "Mango Lantern is in Kollam, Kerala. Kollam Railway Station is approximately 8 km away, while Ashtamudi Lake is around 14 km from the resort." },
      { q: "Does Mango Lantern have a swimming pool?", a: "Yes. Guests enjoy complimentary access to the swimming pool from 7 am to 6 pm." },
      { q: "Is breakfast included?", a: "Yes. Daily breakfast at the restaurant is included with every stay. Guests also receive a welcome drink on arrival." },
      { q: "What types of rooms are available?", a: "Mango Lantern offers garden cottages and suites. The suites feature a private bathtub and a balcony or terrace overlooking the pool. Both room types are air-conditioned and include a private bathroom, work desk, television and complimentary Wi-Fi." },
      { q: "What are the check-in and check-out times?", a: "Check-in is from 2 pm and check-out is by 11 am. Early check-in and late check-out depend on availability." },
      { q: "Is there a restaurant at the resort?", a: "Yes. The multi-cuisine restaurant serves breakfast every day, and room service is available." },
      { q: "Can guests bring outside food?", a: "No. Outside food is not permitted at the resort." },
      { q: "Is parking available?", a: "Yes. Complimentary on-site parking is available, along with electric-vehicle charging." },
      { q: "Are pets allowed?", a: "No. Pets are not permitted at the resort." },
      { q: "What can guests explore nearby?", a: "Sambranikodi, Thangassery Lighthouse, Ashtamudi Lake and Munroe Island are among the nearby attractions." },
      { q: "Is the front desk open 24 hours?", a: "Yes. The front desk operates around the clock." },
      { ...childPolicy.faq, a: "Children up to 6 years stay free. Children aged 6 to 12 are charged a percentage of the room rate. Guests above 12 years are counted as adults." },
    ],
    schema: { description: "A lakeside family resort in Kollam, Kerala, with garden cottages, suites, a swimming pool and daily breakfast.", streetAddress: "", locality: "Kollam", region: "Kerala", postalCode: "", checkinTime: "14:00", petsAllowed: false, amenities: ["Swimming pool", "Landscaped garden", "Multi-cuisine restaurant", "Room service", "Free Wi-Fi", "Free parking", "EV charging", "24-hour front desk", "Breakfast included"] },
  },
  {
    // Facts: content/external/amritha-heritage.md (the client's brochure; its update block wins), then the property's own
    // site (content/external/amritha-heritage-web.md: beds, verandas, TV, Kohinoor hours, temple by road, map pin). Copy plan:
    // copy/pages/stays-amritha-heritage-thiruvananthapuram.md. No role line (docs/site-rules.md "Role lines", 2026-12-02).
    slug: "amritha-heritage-thiruvananthapuram",
    seo: {
      title: "Amritha Heritage: Heritage Hotel in Trivandrum",
      description: "A restored early-1900s bungalow in Thycaud, 1 km from Trivandrum Central: five heritage rooms, Kohinoor restaurant and events for up to 200 guests.",
    },
    h1: "Amritha Heritage",
    lede: "A restored early-1900s bungalow in a garden, in the middle of Trivandrum.",
    eyebrow: "Thycaud, Thiruvananthapuram",
    intro: [
      "Amritha Heritage is a heritage hotel in Trivandrum, set in a garden in Thycaud, a kilometre from the Central railway station. The house was built in the early 1900s and has been restored: five guest rooms around a central hall, verandas and inner courtyards, teak and patterned floors.",
      "People come here to celebrate a wedding on the lawn, host a dinner or a company day, eat at Kohinoor, or simply stay a night or two in the middle of the city.",
    ],
    hero: img("/images/amritha/amritha-site-bungalow-dusk.webp", 2400, 1601, "Amritha Heritage lit from within at dusk, its tiled roof and verandah behind a patterned stone courtyard and lawn", "50% 45%", "55% 50%"),
    introImage: img("/images/amritha/amritha-site-bungalow-lawn.webp", 2400, 1003, "The Amritha Heritage bungalow by day, seen across the lawn and its circular stone courtyard, framed by old trees", "50% 50%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Stay", value: "Five heritage rooms" },
        { label: "Dining", value: "Kohinoor Restaurant, 50 covers" },
        { label: "Events", value: "Up to 200 guests; a boardroom for 10" },
        { label: "Check-in", value: "From 12 noon; check-out by 11 am" },
        { label: "Thiruvananthapuram Central", value: "1 km" },
      ],
    },
    // the brochure's timeline (p2), as a short list after the intro
    programmes: {
      heading: "The story of the house",
      intro: "It was built as Essenden Bungalow, the home of Eunice Gomez and her husband, T. Shivaramasethu Pillai, and mixes the lines of a colonial house with older Travancore ways of building.",
      items: [
        { name: "Early 1900s", concept: "Built as Essenden Bungalow." },
        { name: "1950s", concept: "Becomes part of the Amritha Hotel." },
        { name: "1970s", concept: "A regular table for the Malayalam film world." },
        { name: "Today", concept: "Restored, as a place to stay, dine and celebrate." },
      ],
    },
    rooms: {
      heading: "Five heritage rooms",
      intro: "Each room is styled on its own and opens onto its own veranda. They suit families in town for a wedding as well as anyone visiting the city.",
      // which room each brochure photo shows is not stated [AM-05], so one wide photo and no per-room photos
      items: [
        { name: "The Magistrate's Chamber", tagline: "The largest room.", text: "A four-poster bed, a lounge corner and a desk.", facts: [{ label: "Size", value: "287 sq ft" }, { label: "Sleeps", value: "3" }, { label: "Bed", value: "King, and a sofa bed" }], amenities: ["desk", "kettle"], image: img("/images/amritha/amritha-site-room-magistrate.webp", 840, 734, "The Magistrate's Chamber at Amritha Heritage, under a pitched timber ceiling, with a teak four-poster bed and a writing desk", "50% 55%") },
        { name: "The Residency", tagline: "In the quiet wing.", text: "A desk and a sitting area.", facts: [{ label: "Size", value: "270 sq ft" }, { label: "Sleeps", value: "3" }, { label: "Bed", value: "King" }], amenities: ["desk", "sitting-area"], image: img("/images/amritha/amritha-site-room-residency.webp", 1600, 1158, "The Residency at Amritha Heritage, under a dark timber ceiling, with a carved sunburst headboard and brass wall lamps", "50% 55%") },
        { name: "The Collector's Chamber", tagline: "Teak and traditional art.", text: "Teak furniture and traditional art on the walls.", facts: [{ label: "Size", value: "270 sq ft" }, { label: "Sleeps", value: "2" }, { label: "Bed", value: "King" }, { label: "The view", value: "The city" }], amenities: ["minibar", "breakfast"], image: img("/images/amritha/amritha-site-room-collector.webp", 1280, 720, "The Collector's Chamber at Amritha Heritage, with a teak bed, brass wall lamps and a carved wooden day bed", "50% 55%") },
        { name: "Royal's Chamber", tagline: "Colonial, and full of daylight.", text: "Twin beds, period furniture and plenty of daylight.", facts: [{ label: "Size", value: "194 sq ft" }, { label: "Sleeps", value: "2" }, { label: "Beds", value: "Twin" }], amenities: ["kettle", "breakfast"], image: img("/images/amritha/amritha-site-room-royal.webp", 1280, 720, "Royal's Chamber at Amritha Heritage, a twin room with two wooden beds under red runners and brass lamps", "50% 55%") },
        { name: "The Plantation", tagline: "Onto the garden.", text: "Looks out on the garden, in calm, quiet colours.", facts: [{ label: "Size", value: "146 sq ft" }, { label: "Sleeps", value: "2" }, { label: "Bed", value: "King" }, { label: "The view", value: "The garden" }], amenities: ["minibar", "breakfast"], image: img("/images/amritha/amritha-site-room-plantation.webp", 1280, 720, "The Plantation at Amritha Heritage, with a carved teak bed, brass wall lamps and a wooden wardrobe", "50% 55%") },
      ],
      common: { heading: "In every room", items: ["air-conditioning", "wifi", "tv", "bathroom"], note: "Room service is available." },
    },
    dining: {
      heading: "Kohinoor Restaurant",
      intro: "Kohinoor brings back the restaurant the Malayalam film world knew in the 1970s. It seats 50, for a family meal, a group or a business lunch.",
      image: { ...img("/images/amritha/amritha-site-kohinoor-tables.webp", 2400, 1601, "Kohinoor Restaurant at Amritha Heritage, tables laid in white linen beside tall windows, on a patterned tiled floor", "50% 55%"), caption: "Kohinoor Restaurant." },
      items: [
        { name: "The menu", concept: "Kerala favourites, with Indian, Indo-Chinese and European dishes." },
        { name: "On the lawn", concept: "Dinner outside, under the trees." },
        { name: "On a banana leaf", concept: "A traditional Kerala meal, if you ask ahead." },
        { name: "For your event", concept: "A menu written with you for a wedding, a party or a company day." },
      ],
      note: "Open from 11 am to 10:30 pm on weekdays and to 11 pm at weekends.",
    },
    // hotel services the property lists on every room page [W-rooms]
    included: {
      heading: "For every guest",
      items: [
        { icon: "wifi", title: "Free Wi-Fi", detail: "In every room" },
        { icon: "parking", title: "Valet parking", detail: "In a secure car park" },
        { icon: "air-conditioning", title: "Air-conditioning", detail: "In every room" },
        { icon: "restaurant", title: "Room service", detail: "For every room" },
        { icon: "garden", title: "Garden and lawn", detail: "Around the house" },
      ],
      note: { title: "Breakfast", detail: "Included with some rooms; tell us which room you'd like and we'll confirm what your rate includes", icon: "breakfast" },
    },
    amenities: {
      heading: "At the house",
      image: img("/images/amritha/amritha-site-verandah.webp", 2400, 1601, "The pillared verandah at Amritha Heritage, with a carved teak bench and a small round table open to the garden", "50% 55%"),
    },
    activity: {
      heading: "Dinner on the lawn",
      text: "As the evening cools, Kohinoor sets its tables out on the lawn, under the trees and the green umbrellas, with the old house lit behind. Ask for a table for two, or for the lawn for your party.",
      image: img("/images/amritha/amritha-lawn-dining.webp", 1536, 1024, "The lawn at Amritha Heritage set with dining tables under green umbrellas at dusk", "50% 55%"),
    },
    events: {
      image: { ...img("/images/amritha/amritha-lawn-wedding-night.webp", 1672, 941, "The garden lawn at Amritha Heritage set for a wedding ceremony at night, with rows of gold chairs facing a lit stage", "50% 55%"), caption: "The Garden Lawn, set for a wedding." },
      heading: "Weddings, celebrations and meetings",
      intro: "The Garden Lawn under old trees, the Cobblestone Courtyard where guests arrive, the Central Hall indoors and Kohinoor for smaller groups. For up to 200 guests, for a half day or a full day, inside, outside or both, with a decorated mandap, a bridal suite, audio-visual support, green rooms for performers and catering by Kohinoor.",
      // 200: the property's own site, which wins over the client's 300 (user, 2026-12-05); 50 and 10: the client (the site gives none)
      halls: [
        { name: "Any event, indoors or out", capacity: 200 },
        { name: "Kohinoor Restaurant & Lounge", capacity: 50 },
        { name: "The Boardroom", capacity: 10 },
      ],
      occasions: ["Weddings and receptions", "Engagements and pre-wedding shoots", "Birthdays, anniversaries and family gatherings", "Conferences, seminars and team dinners"],
      note: "Tell us the date, the number of guests and the occasion, and we'll send availability and a proposal.",
      link: { label: "Weddings with Citrine", href: "/weddings-and-events/weddings" },
    },
    gettingThere: {
      heading: "Getting there",
      rows: [
        { label: "Thiruvananthapuram Central railway station", value: "1 km" },
        { label: "Thampanoor bus terminal", value: "1 km" },
        { label: "Sree Padmanabhaswamy Temple", value: "2.2 km by road" },
        { label: "Thiruvananthapuram International Airport", value: "10 km" },
      ],
      note: "There is secure parking on site. Tell us your train or flight when you enquire.",
      address: "Thycaud, Thiruvananthapuram 695014, Kerala",
      mapQuery: "Amritha Heritage, Thycaud, Thiruvananthapuram",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: READ,
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "train", title: "Train", chip: "1 km", text: "Thiruvananthapuram Central railway station is 1 km from the house." },
          { icon: "plane", title: "Airport", chip: "10 km", text: "Thiruvananthapuram International Airport is 10 km away. Tell us your flight when you enquire." },
          { icon: "parking", title: "Parking", chip: "Valet", text: "Valet parking at the house, in a secure car park." },
          { icon: "check-in", title: "Check-in", chip: "From 12 noon", text: "Check-in starts at 12 noon. Check-out is by 11 am." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          childPolicy.tip,
          { icon: "food", title: "Banana-leaf meal", text: "Ask ahead for a traditional meal on a banana leaf." },
          { icon: "child", title: "Wedding families", text: "Ask for the heritage rooms together when you plan your event." },
          { icon: "train", title: "Late trains", text: "Arriving early or late? Tell us your train when you enquire, so reception expects you." },
          { icon: "parking", title: "Wi-Fi and parking", text: "Wi-Fi is free in every room. Valet parking is in a secure car park." },
          { icon: "food", title: "Kohinoor's hours", text: "The restaurant opens 11 am to 10:30 pm on weekdays, and to 11 pm at weekends." },
          { icon: "child", title: "A third guest", text: "The Magistrate's Chamber and The Residency sleep three. Ask for them when you enquire." },
        ],
      },
    },
    plan: { heading: "Plan your stay or event", text: "Tell us the date, how many guests and what you are planning: a night or two, a wedding, a dinner or a meeting. We'll confirm availability and send options." },
    alsoIn: {
      heading: "Also in the south",
      items: [
        { slug: "vishram-village-varkala", text: "wooden cottages on Edava Lake, with Ayurveda and yoga" },
        { slug: "mango-lantern-kollam", text: "garden cottages and a pool by a lake in Kollam" },
      ],
    },
    faqs: [
      { q: "Where is Amritha Heritage?", a: "In Thycaud, Thiruvananthapuram, a kilometre from the Central railway station and the Thampanoor bus terminal, and 10 km from the international airport." },
      { q: "How many guests can it hold for a wedding or event?", a: "Up to 200 guests, indoors or out. Kohinoor seats 50 and the boardroom 10. Tell us your numbers and we'll suggest how to use the lawn, the hall and the courtyard." },
      { q: "Can we stay the night?", a: "Yes. There are five heritage rooms for two or three guests each. Check-in is from 12 noon and check-out by 11 am." },
      { q: "Does the restaurant serve Kerala food?", a: "Yes. Kohinoor serves Kerala favourites with Indian, Indo-Chinese and European dishes. A banana-leaf meal can be arranged if you ask ahead." },
      { q: "Is breakfast included?", a: "Breakfast comes with some rooms. Tell us which room you'd like and we'll confirm what your rate includes." },
      { q: "Is there Wi-Fi and parking?", a: "Yes. Wi-Fi is free in every room, and there is valet parking in a secure car park." },
      { q: "What are Kohinoor's hours?", a: "11 am to 10:30 pm on weekdays, and to 11 pm at weekends." },
      { q: "Which rooms suit three guests?", a: "The Magistrate's Chamber, with a king bed and a sofa bed, and The Residency." },
      { q: "How far is the Padmanabhaswamy Temple?", a: "Sree Padmanabhaswamy Temple is 2.2 km by road." },
      { q: "Is there room service?", a: "Yes. Room service is available." },
      { q: "Can Amritha Heritage host a company meeting?", a: "Yes: conferences and seminars for a half or full day, a boardroom for 10, with Wi-Fi, audio-visual support, in-house catering and parking. Visiting colleagues can stay in the heritage rooms." },
      childPolicy.faq,
    ],
    schema: { description: "A restored early-1900s bungalow in Thycaud, Thiruvananthapuram, with five heritage rooms, the Kohinoor restaurant, a boardroom for 10 and events for up to 200 guests.", streetAddress: "Thycaud", locality: "Thiruvananthapuram", region: "Kerala", postalCode: "695014", checkinTime: "12:00", numberOfRooms: 5, petsAllowed: false, amenities: ["Air conditioning", "Wi-Fi", "Parking", "Restaurant", "In-house catering", "Event venue", "Boardroom", "Garden"] },
  },
  {
    // Copy and facts: the property's own website (content/external/vishram-village-web.md, user 2026-12-06), which wins over
    // Citrine's old listing. Photos: its gallery. Left out: prices, ratings, named reviews, medical claims, and what the
    // site contradicts itself on (see the research file). Still open for the client: content/CLIENT-GAPS-stays.md.
    slug: "vishram-village-varkala",
    seo: {
      title: "Vishram Village: Ayurveda Retreat on Edava Lake, Varkala",
      description: "Six Vastu wooden cottages in three acres of gardens on Edava Lake near Varkala: Ayurveda, yoga in a lakeside shala, Satvik food and kayaking. Send an enquiry.",
    },
    h1: "Vishram Village",
    // intro to FAQ: the client's copy (user, 2026-12-08)
    lede: "A lakeside Ayurveda retreat in Varkala. A quieter kind of escape, beside the waters of Edava Lake.",
    eyebrow: "Edava Lake, Varkala",
    intro: [
      "Set along the peaceful shores of Edava Lake, just ten minutes from Varkala's cliffs and beaches, Vishram Village is a secluded retreat spread across three acres of gardens and gentle hills. Six distinctive wooden cottages offer an intimate setting, with accommodation for up to 15 guests.",
      "Wake to the stillness of the lake, begin your morning with yoga in the open-air shala, or spend the day exploring Ayurveda and naturopathy treatments planned around your needs. As evening approaches, take a kayak out on the water and watch the sun set over the backwaters.",
      "Whether you're visiting for a few quiet days or considering a longer wellness stay, Vishram Village offers room to slow down and reconnect with yourself and the natural surroundings.",
      "With just six cottages and a maximum of 15 guests, Vishram Village offers a more personal approach to hospitality. The setting, daily yoga, Ayurvedic care and thoughtfully prepared food come together to create an experience centred on rest and well-being.",
    ],
    hero: img("/images/vishram/vishram-lake-sunset.webp", 2048, 1363, "Edava Lake at sunset from Vishram Village, with palms leaning over the water", "50% 55%", "45% 55%"),
    introImage: img("/images/vishram/vishram-dock-sunset.webp", 2048, 1363, "The floating dock at Vishram Village on Edava Lake at dusk, framed by palms", "50% 55%"),
    glance: {
      heading: "A retreat shaped around you",
      rows: [
        { label: "Setting", value: "Three acres beside Edava Lake" },
        { label: "Stay", value: "Six Vastu-inspired wooden cottages" },
        { label: "Capacity", value: "Up to 15 guests" },
        { label: "Wellness", value: "Ayurveda, naturopathy and daily yoga" },
        { label: "Dining", value: "Satvik vegetarian cuisine; chicken and seafood on request" },
        { label: "Varkala Cliff", value: "10 minutes by car" },
      ],
    },
    rooms: {
      heading: "Cottages",
      tagline: "Six cottages, each with its own character.",
      intro: "Built with wood and terracotta in keeping with Vastu principles, the cottages feature high wooden ceilings, air-conditioning and private verandas. Some open directly towards the lake, while others look out onto quiet gardens. Each has its own setting, giving you a choice between waking up beside the water or enjoying a more secluded garden retreat.",
      image: { ...img("/images/vishram/vishram-cottage-room.webp", 2560, 1703, "A cottage room at Vishram Village with a king bed, wooden floor and a glass wall open to the garden", "50% 50%"), caption: "Inside a cottage." },
      items: [
        { name: "Krishna, Flower and Shakuntala", tagline: "The heritage chambers", text: "A collection of three heritage chambers, brought together by lake-facing verandas and quiet courtyards. At 1,850 sq ft, this is the largest accommodation option, suited to families or groups of friends travelling together.", facts: [{ label: "Size", value: "1,850 sq ft" }, { label: "Sleeps", value: "Up to 5" }, { label: "Beds", value: "Three king beds or twin configuration" }, { label: "View", value: "Lake" }] },
        { name: "Lakshmi", tagline: "For the morning sun.", text: "Positioned to welcome the morning sun, Lakshmi features a spacious veranda and a separate room for an additional adult. A lovely choice for guests who want extra room and a view towards the temple and garden.", facts: [{ label: "Size", value: "850 sq ft" }, { label: "Sleeps", value: "3" }, { label: "Bed", value: "King or twin" }, { label: "View", value: "Temple and garden" }] },
        { name: "Ganesha", tagline: "On the lakefront.", text: "Set along the lakefront, Ganesha has a private veranda and garden, with views towards the water. A peaceful setting for a couple's stay.", facts: [{ label: "Size", value: "720 sq ft" }, { label: "Sleeps", value: "2" }, { label: "Bed", value: "King or twin" }, { label: "View", value: "Lake" }] },
        { name: "Sithar", tagline: "A secluded garden.", text: "Glass-walled rooms open towards a private veranda and secluded garden, creating a bright and peaceful place to retreat.", facts: [{ label: "Size", value: "750 sq ft" }, { label: "Sleeps", value: "2" }, { label: "Bed", value: "King or twin" }, { label: "View", value: "Secluded garden" }] },
        { name: "Peacock", tagline: "At the edge of the trees.", text: "Set at the edge of the trees, Peacock features bright, glass-walled rooms and a veranda looking out towards the garden canopy.", facts: [{ label: "Size", value: "680 sq ft" }, { label: "Sleeps", value: "2" }, { label: "Bed", value: "King or twin" }, { label: "View", value: "Forest and gardens" }] },
        { name: "Jasmine", tagline: "Among the jasmine.", text: "Surrounded by jasmine flowers, this cottage opens onto a garden beside the lake. Its private veranda offers a quiet place to enjoy the fragrance and greenery.", facts: [{ label: "Size", value: "600 sq ft" }, { label: "Sleeps", value: "2" }, { label: "Bed", value: "Queen or twin" }, { label: "View", value: "Garden by the lake" }] },
      ],
      common: { heading: "In every cottage", items: ["air-conditioning", "wifi", "veranda"], note: "Extra single beds are available on request. Stays of 14 days or more receive priority, while shorter stays are accommodated subject to availability." },
    },
    programmes: {
      heading: "Ayurveda, yoga and time to unwind",
      intro: "Well-being at Vishram Village begins with an individual approach. A resident medical team, led by Dr Vasundhara V.R., Chief Medical Officer, plans treatments and wellness programmes following a consultation. Daily group yoga sessions take place in the open-air shala overlooking the lake. Whether you are here to explore traditional Ayurvedic treatments or simply enjoy a slower routine, the team can help you find an approach suited to your stay.",
      image: { ...img("/images/vishram/vishram-yoga-shala-class.webp", 2048, 1363, "Guests at yoga in the open-sided shala at Vishram Village, with the lake beyond", "50% 55%"), caption: "The yoga shala on the lake." },
      items: [
        { name: "Ayurvedic treatments", concept: "Explore traditional therapies including Abhyangam, Kizhi, Shirodhara, Navara and mud baths. Treatments are available by the session and planned following consultation." },
        { name: "Rejuvenation", concept: "A 7–9-day programme designed around rest, relaxation and well-being." },
        { name: "Pain care", concept: "A 12–14-day programme focused on back and spine care." },
        { name: "Nidra", concept: "A 14–16-day programme centred on sleep and rest." },
        { name: "Panchakarma", concept: "A traditional Ayurvedic programme undertaken over 21–28 days." },
        { name: "Weight management", concept: "A 21–28-day programme combining treatments with guidance on sustainable lifestyle changes." },
      ],
    },
    dining: {
      heading: "Dining beside the lake",
      intro: "Enjoy freshly prepared meals at the open-air restaurant overlooking Edava Lake. The kitchen serves Satvik vegetarian food by default, with an emphasis on organic Kerala dishes. Guests who prefer other options can request chicken or seafood. Vegan, gluten-free and Ayurvedic menus can also be arranged to suit individual dietary requirements.",
      image: { ...img("/images/vishram/vishram-restaurant.webp", 2048, 1363, "The open-sided restaurant at Vishram Village, with tables under a tiled roof and a red tiled floor", "50% 55%"), caption: "The restaurant." },
      items: [
        { name: "Satvik cuisine", concept: "Traditional vegetarian Kerala cooking is the default dining experience, complementing the retreat's wellness approach." },
        { name: "Additional choices", concept: "Chicken and seafood are available on request for guests who are not following a treatment programme." },
        { name: "Menus to suit your needs", concept: "Vegan, gluten-free and Ayurvedic menus can be arranged." },
      ],
    },
    // services the property's site states; nothing here is described as free (its "complimentary" wording is not used)
    included: {
      heading: "Thoughtful comforts throughout your stay",
      items: [
        { icon: "yoga", title: "Daily group yoga", detail: "In the lakeside shala" },
        { icon: "wifi", title: "High-speed Wi-Fi", detail: "Across the property" },
        { icon: "veranda", title: "A private veranda", detail: "With every cottage" },
        { icon: "air-conditioning", title: "Air-conditioning", detail: "In every cottage" },
        { icon: "sea-sports", title: "Kayaks and canoes", detail: "On Edava Lake" },
        { icon: "bed-twin", title: "Extra single beds", detail: "On request" },
      ],
      note: { title: "Ayurveda and wellness", detail: "Personalised programmes, planned following a consultation", icon: "ayurveda" },
    },
    amenities: {
      heading: "At the village",
      image: img("/images/vishram/vishram-lakeside-lounge.webp", 2048, 1363, "Benches on the lawn above Edava Lake at Vishram Village", "50% 55%"),
    },
    activity: {
      heading: "Discover the lake at your own pace",
      text: "Life at Vishram Village naturally follows the rhythm of the water. Take a kayak or canoe out onto Edava Lake as the sun begins to set, watch birds gather along the shoreline or wander through the garden paths beside the backwaters. When you feel like exploring beyond the property, arrange a boat trip through the backwaters or visit Varkala Cliff and the historic Janardanaswamy Temple. The team can also help organise visits to nearby spice plantations.",
      image: img("/images/vishram/vishram-dock-lake.webp", 2048, 1363, "The floating dock on Edava Lake at Vishram Village, seen through palms from the garden", "50% 55%"),
    },
    events: {
      heading: "Retreats, gatherings and workations",
      intro: "With space for up to 15 guests, Vishram Village offers a private setting for small groups looking to spend time together away from the usual routine. Bring your group together for a wellness retreat, a yoga programme, a workshop or a company offsite. The property can be taken as a whole, with an open-air pavilion for group sessions, the lakeside yoga shala and a dining deck. Menus can be planned around the group's requirements.",
      image: { ...img("/images/vishram/vishram-yoga-shala.webp", 2048, 1363, "The open-sided yoga shala at Vishram Village under a tiled roof, among the trees", "50% 55%"), caption: "The yoga shala." },
      halls: [{ name: "The whole property", capacity: 15 }],
      occasions: ["Wellness and yoga retreats", "Company offsites and leadership retreats", "Workshops and small group gatherings", "Extended workations"],
      note: "Tell us your dates, group size and the kind of experience you're planning. Our team will share availability and a proposal.",
      link: { label: "Meetings and offsites with Citrine", href: "/weddings-and-events/meetings" },
    },
    gettingThere: {
      heading: "Getting there",
      rows: [
        { label: "Varkala Cliff", value: "10 minutes by car" },
        { label: "Varkala Railway Station", value: "15 minutes" },
        { label: "Trivandrum International Airport", value: "Approximately 50 km" },
      ],
      note: "Let us know your arrival details when you enquire, and we can help arrange a transfer.",
      // as on the property's own site, vishramvillage.com/#/contact (user, 2026-12-07: each property's own site wins)
      address: "Edava Shore, Varkala, Kerala 695311, India",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: READ,
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "plane", title: "Arrival by air", chip: "About 50 km", text: "Trivandrum International Airport is approximately 50 km away. Share your flight details when enquiring if you would like us to arrange a transfer." },
          { icon: "train", title: "Arrival by train", chip: "15 minutes", text: "Varkala Railway Station is around 15 minutes from the property." },
          { icon: "check-in", title: "Check-in and check-out", chip: "From 12 noon", text: "Check-in is from 12 noon, or earlier if your cottage is ready. Check-out is by 11 am." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { ...childPolicy.tip, text: "Children up to 6 years stay free. Children aged 6 to 12 are charged a percentage of the room rate. Guests above 12 years are counted as adults." },
          { icon: "id", title: "Age requirement", text: "The guest checking in must be at least 18 years old." },
          { icon: "pet", title: "Pets", text: "Pets are welcome. Owners are responsible for any damage caused." },
          { icon: "food", title: "Dining", text: "Satvik vegetarian meals are served by default. Chicken and seafood can be requested." },
          { icon: "check-in", title: "Longer stays", text: "Stays of 14 days or more receive priority. Shorter stays are possible when the calendar allows." },
          { icon: "child", title: "Additional guests", text: "Extra single beds can be arranged on request. Lakshmi also has a separate room for an additional adult." },
          { icon: "boat", title: "Experiences", text: "Kayaking and canoeing are available on the lake. Boat trips, visits to Varkala Cliff, Janardanaswamy Temple and nearby spice plantations can be arranged." },
        ],
      },
    },
    plan: { heading: "Your stay at Vishram Village", text: "Whether you're considering a few quiet days beside the lake or a longer Ayurveda and wellness programme, we'd be happy to help you plan your visit. Share your preferred dates, the number of guests and what you have in mind for your stay. Our reservations team will get back to you with availability and options." },
    alsoIn: {
      heading: "Also in the south",
      items: [
        { slug: "amritha-heritage-thiruvananthapuram", text: "a restored early-1900s bungalow in the middle of Trivandrum" },
        { slug: "mango-lantern-kollam", text: "garden cottages and a pool by a lake in Kollam" },
      ],
    },
    faqs: [
      { q: "Where is Vishram Village located?", a: "Vishram Village is on the shore of Edava Lake, near Varkala. Varkala Cliff is around ten minutes away by car, and the railway station is approximately 15 minutes away." },
      { q: "How many guests can the property accommodate?", a: "The six cottages accommodate up to 15 guests. Additional beds can be arranged where suitable, and the entire property can be booked for a private group stay." },
      { q: "Do I need to book an Ayurveda programme to stay here?", a: "No. You can enjoy a stay at Vishram Village without booking a treatment programme. Longer stays of 14 days or more receive priority, while shorter visits are subject to availability." },
      { q: "What kind of food is served?", a: "The restaurant serves Satvik vegetarian food by default, with chicken and seafood available on request. Vegan, gluten-free and Ayurvedic menus can also be arranged." },
      { q: "Are pets allowed?", a: "Yes. Pets are welcome, and owners are responsible for any damage caused." },
      { q: "Is yoga available every day?", a: "Yes. Daily group yoga sessions are held in the open-air shala overlooking the lake. Individual sessions can also be arranged." },
      { q: "Which cottages have lake views?", a: "Ganesha, Lakshmi and the Krishna, Flower and Shakuntala heritage complex are positioned along the lakefront. Peacock, Sithar and Jasmine look towards the gardens." },
      { q: "Is Wi-Fi available?", a: "Yes. High-speed Wi-Fi is available across the property, including for guests planning an extended workation." },
      { q: "What Ayurveda treatments are available?", a: "Treatments include Abhyangam, Kizhi, Shirodhara, Navara and mud baths. Longer programmes include Rejuvenation, Pain Care, Nidra, Panchakarma and Weight Management. The medical team plans treatments following a consultation." },
      { q: "What can I do apart from wellness treatments?", a: "Enjoy kayaking and canoeing on Edava Lake, birdwatching and walks along the water. The team can also arrange visits to Varkala Cliff, Janardanaswamy Temple, the backwaters and nearby spice plantations." },
      { q: "What are the check-in and check-out times?", a: "Check-in is from 12 noon, or earlier if your cottage is ready. Check-out is by 11 am. The guest checking in must be at least 18 years old." },
      { q: "How far is the airport?", a: "Trivandrum International Airport is approximately 50 km away. Transfers can be arranged on request." },
      { ...childPolicy.faq, a: "Children up to 6 years stay free. Children aged 6 to 12 are charged a percentage of the room rate. Guests above 12 years are counted as adults." },
    ],
    schema: { description: "Six Vastu wooden cottages in three acres of gardens on Edava Lake near Varkala, with Ayurveda and naturopathy treatments, a lakeside yoga shala, an open-air Satvik restaurant and kayaking.", streetAddress: "Edava Shore", locality: "Varkala", region: "Kerala", postalCode: "695311", checkinTime: "12:00", numberOfRooms: 6, petsAllowed: true, amenities: ["Air conditioning", "Wi-Fi", "Restaurant", "Ayurveda", "Yoga", "Kayaking", "Garden", "Pet friendly"] },
  },
];
