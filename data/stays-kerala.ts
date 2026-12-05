/**
 * Stay pages for Le Crown Hotel, Mango Lantern and Neelagiri Heritage (user, 2026-12-03: "build the stay pages for those
 * three"), joined to data/stays.ts there. Copy: copy/pages/stays-<slug>.md, from the client's fact sheet or brochure and
 * each property's own site (content/external/<short>-factsheet.md); every client-placeholder part is left out. Photos:
 * the client's brochures (Mango Lantern, Neelagiri) and the ones already on the site (Le Crown). No prices, no role line.
 */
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
      description: "150 m from Calicut Railway Station, in the heart of the city: a hotel for business stays, corporate bookings and transit, with a spa and steam. Enquire now.",
    },
    h1: "Neelagiri Heritage",
    lede: "A hotel in the heart of Calicut, 150 metres from the railway station.",
    eyebrow: "Calicut (Kozhikode)",
    intro: [
      "Step off the train and you are almost there. Neelagiri Heritage is a hotel near Calicut Railway Station, 150 metres from the station, in the heart of the city.",
      "It is made for business stays, corporate bookings and travellers passing through, with a spa and a steam room to undo the journey.",
    ],
    hero: img("/images/neelagiri/neelagiri-facade.webp", 1564, 1006, "Front of Neelagiri Heritage hotel in Calicut, lit at night", "50% 45%"),
    // the client's Neelagiri shoot (2026-12-01); the hero stays the facade (user, 2026-12-03)
    introImage: img("/images/neelagiri/neelagiri-station-dusk.webp", 2560, 1707, "Calicut Railway Station at dusk, seen from Neelagiri Heritage: the platforms and footbridge lit below the trees", "50% 55%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Calicut Railway Station", value: "150 m" },
        { label: "Kozhikode bus station", value: "2 km" },
        { label: "Calicut International Airport", value: "26 km" },
        { label: "Spa", value: "With a steam room" },
        { label: "Made for", value: "Business stays, corporate bookings and transit" },
      ],
    },
    // the brochure's two kinds of stay, as a short list after the intro
    programmes: {
      heading: "For business and for leisure",
      items: [
        { name: "On business", concept: "A central address, 150 metres from the trains. Corporate bookings are welcome." },
        { name: "On holiday", concept: "A base for Calicut's food, history and seafront, and the easy first night on the way to Wayanad." },
        { name: "Calicut on your doorstep", concept: "The city's markets, food streets and seafront are close by." },
      ],
    },
    rooms: {
      heading: "Rooms",
      // the room names: the user, from the shoot (2026-12-03); sizes, beds and guests per room still open [N-06]
      intro: "Rooms come in three kinds: Smart Rooms, Business Suites and the Premium Suite. Interconnecting rooms suit families and colleagues travelling together, and smoking rooms are available.",
      // one editorial row per kind (user, 2026-12-03); each line says only what its photo shows [N-06]
      items: [
        { name: "Smart Room", text: "A king bed, a wall-mounted TV and a tea tray, in warm wood and soft light.", image: img("/images/neelagiri/neelagiri-room-twin-view.webp", 2560, 1707, "A Smart Room at Neelagiri Heritage with a king bed, a wall-mounted TV and a tea tray", "50% 55%") },
        { name: "Business Suite", text: "A king bed against a stone feature wall, a writing desk by the wardrobe, and a window onto the trees.", image: img("/images/neelagiri/neelagiri-room-window.webp", 2560, 1707, "A Business Suite at Neelagiri Heritage with a king bed, a stone feature wall and a window onto the trees", "50% 55%") },
        { name: "Premium Suite", text: "A king bed against the stone wall, and a sitting area of its own, with two armchairs and a lamp on a wooden floor.", image: img("/images/neelagiri/neelagiri-room-wide.webp", 2560, 1786, "The Premium Suite at Neelagiri Heritage, its bed set against a stone feature wall", "50% 55%") },
      ],
    },
    nearby: {
      heading: "Nearby",
      rows: [
        { label: "Pazhassi Raja Archaeological Museum", value: "6 km" },
        { label: "Kadalundi Bird Sanctuary", value: "17 km" },
      ],
      note: "A concierge and multilingual staff look after arrivals and plans. There is in-room dining, a laundry, Wi-Fi and parking, and a doctor is on call.",
    },
    gettingThere: {
      heading: "Getting there",
      rows: [
        { label: "Kozhikode (Calicut) Railway Station", value: "150 m" },
        { label: "Kozhikode bus station", value: "2 km" },
        { label: "Calicut International Airport", value: "26 km" },
      ],
      note: "Tell us your train or flight when you enquire.",
      address: "Kozhikode, Kerala",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: READ,
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "checkpost", title: "Train", chip: "150 m", text: "Leave Kozhikode Railway Station. Walk 150 metres to the hotel." },
          { icon: "plane", title: "Airport", chip: "26 km", text: "Calicut International Airport is 26 km from the hotel. Tell us your flight when you enquire." },
          { icon: "jeep", title: "Bus", chip: "2 km", text: "The Kozhikode bus station is 2 km from the hotel." },
          { icon: "parking", title: "Parking", chip: "At the hotel", text: "Park your car at the hotel." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { icon: "id", title: "Health", text: "A doctor is on call. Tell the front desk if you need help." },
          { icon: "child", title: "Rooms", text: "Ask for interconnecting rooms when you enquire." },
          { icon: "campfire", title: "Smoking", text: "Ask for a smoking room when you enquire." },
        ],
      },
    },
    plan: { heading: "Plan your stay at Neelagiri", text: "Tell us your train or flight, your dates and how many guests. We'll confirm availability and the rate." },
    alsoIn: { heading: "Going on from Calicut", items: [{ slug: "wave-water-front-resort-wayanad", text: "an infinity pool over Karapuzha Lake, up in Wayanad" }] },
    faqs: [
      { q: "How far is Neelagiri Heritage from Calicut Railway Station?", a: "150 metres: a short walk from the platform." },
      { q: "How far is the airport?", a: "Calicut International Airport is 26 km away." },
      { q: "Is Neelagiri Heritage good for business travellers?", a: "Yes. It is made for business stays and corporate bookings, with a concierge, multilingual staff and Wi-Fi, 150 metres from the station." },
      { q: "Does the hotel have a spa?", a: "Yes. There is a spa and a steam room." },
      { q: "Are there rooms for families or groups?", a: "Yes. Interconnecting rooms are available. Ask for them when you enquire." },
      { q: "Can I stay here on the way to Wayanad?", a: "Yes. Many travellers arrive in Calicut by train before driving up to Wayanad. Our Wayanad resort, Wave Water Front Resort, overlooks Karapuzha Lake." },
    ],
    schema: { description: "A hotel in the heart of Calicut, 150 metres from Calicut Railway Station, for business stays, corporate bookings and transit guests, with a spa and steam room.", streetAddress: "", locality: "Kozhikode", region: "Kerala", postalCode: "", petsAllowed: false, amenities: ["Spa", "Steam room", "In-room dining", "Concierge", "Laundry", "Doctor on call", "Wi-Fi", "Parking"] },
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
      "Le Crown is a business class hotel in Vagamon, just off the highway at the edge of town. The restaurant is walled in glass and looks out over the mountains, a stream and a reservoir. There is an infinity pool on the roof, and every one of the 30 rooms opens onto a balcony.",
      "It suits a team offsite as well as a few quiet days in the hills. Vagamon's meadows, pine forest and paragliding slopes are a short drive away, and in the evenings, when the mist comes in, there is a campfire and a barbecue, weather permitting.",
    ],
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
      intro: "There are 30 rooms in five categories, and every room has a private balcony.",
      // one editorial row per category, each with the hotel's own photo of it (user, 2026-12-03)
      items: [
        { name: "Pearl Tiara", text: "A king bed and a wide balcony over a valley of tea plantations and hills.", image: img("/images/lecrown/lecrown-pearl-tiara.webp", 1512, 1009, "A Pearl Tiara room at Le Crown with a king bed, an armchair and a wall of glass onto the balcony", "50% 55%") },
        { name: "Emerald Tiara", text: "Wide windows, and balconies facing a stream that runs down into the lake.", image: img("/images/lecrown/lecrown-emerald-tiara.webp", 1512, 1009, "An Emerald Tiara room at Le Crown with a king bed and glass doors onto the balcony", "50% 55%") },
        { name: "Sapphire Tiara", text: "Roomy and quiet, with a balcony and wide views. Our best-value room.", image: img("/images/lecrown/lecrown-sapphire-tiara.webp", 1512, 1009, "A Sapphire Tiara room at Le Crown with a king bed, an armchair and a balcony onto the hills", "50% 55%") },
        { name: "Ruby Tiara", text: "A king room in calm tones of cream, brown and white.", image: img("/images/lecrown/lecrown-ruby-tiara.webp", 1512, 1009, "A Ruby Tiara room at Le Crown in cream, brown and white, with a king bed and an armchair", "50% 55%") },
        { name: "Diamond Tiara Suite", text: "A king bed, a separate living and dining area, a full bathroom, and balconies that wrap around the suite, with a view of the lake below the mountains.", image: img("/images/lecrown/lecrown-diamond-tiara-bedroom.webp", 1512, 1009, "The bedroom of the Diamond Tiara Suite at Le Crown, with a king bed and windows onto the hills", "50% 55%") },
      ],
      common: { heading: "In every room", items: ["balcony", "air-conditioning", "tv", "minibar", "kettle", "safe", "wifi"], note: "Also mineral water and a telephone." },
    },
    dining: {
      heading: "Food and drink",
      image: wide(img("/images/lecrown/lecrown-restaurant.webp", 986, 658, "The glass-walled restaurant at Le Crown, tables set before windows onto the hills", "50% 55%"), "The restaurant, walled in glass"),
      items: [
        { name: "Multi-cuisine restaurant", concept: "Chinese, Continental and pan-Indian, behind glass walls that look out over the hills" },
        { name: "Coffee shop", concept: "For the hours in between" },
        { name: "Executive bar", concept: "Quiet, in a corner of its own" },
      ],
    },
    recreation: {
      image: wide(img("/images/lecrown/lecrown-rooftop-pool.webp", 981, 664, "The rooftop infinity pool at Le Crown, its edge meeting the green hills", "50% 60%"), "The rooftop infinity pool"),
      heading: "Things to do",
      intro: "Kurisumala is about 4.6 km from the hotel, the Pine Forest about 5.4 km and the Adventure Park about 6.4 km. Ask us to arrange any of these when you enquire.",
      items: [
        { icon: "pool", title: "Rooftop infinity pool" },
        { icon: "campfire", title: "Campfire and barbecue", detail: "In the evening, weather permitting" },
        { icon: "target", title: "Paragliding", detail: "At Kolahalamedu" },
        { icon: "trails", title: "Guided treks", detail: "Through forests and tea estates" },
        { icon: "target", title: "Rock climbing and rappelling" },
        { icon: "sea-sports", title: "Lake fishing", detail: "Bring your own tackle" },
        { icon: "garden", title: "A picnic hamper", detail: "For a day by the water" },
        { icon: "gym", title: "Gym" },
      ],
      note: "Activities are arranged locally, and depend on availability and the weather. Also worth a day: Vagamon Meadows, Vagamon Lake, Parunthumpara, Illikkal Kallu, Karikadu Viewpoint and the Ulipooni Wildlife Sanctuary.",
    },
    events: {
      image: wide(img("/images/lecrown/lecrown-banquet-hall.webp", 981, 664, "The banquet hall at Le Crown, set theatre-style with rows of chairs facing a stage", "50% 55%"), "The banquet hall"),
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
      ],
    },
    gettingThere: {
      heading: "Getting there",
      rows: [{ label: "Cochin International Airport", value: "About 3 hours by road" }],
      note: "Just off the highway at the edge of Vagamon town.",
      address: "Le Crown Hotel, Vagamon, Idukki District, Kerala",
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
          { icon: "check-in", title: "Check-out", text: "Check out by 11 am." },
          { icon: "child", title: "Children and extra beds", text: "Ask us about the child policy and extra mattresses when you enquire." },
          { icon: "pet", title: "Pets", text: "Do not bring pets." },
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
    ],
    schema: { description: "A business class hotel in Vagamon, Kerala, with 30 rooms with balconies, a rooftop infinity pool, a glass-walled multi-cuisine restaurant, a banquet hall and a board room.", streetAddress: "", locality: "Vagamon", region: "Kerala", postalCode: "", checkinTime: "13:00", numberOfRooms: 30, petsAllowed: false, amenities: ["Rooftop infinity pool", "Gym", "Children's play area", "Multi-cuisine restaurant", "Coffee shop", "Bar", "Banquet hall", "Board room", "Free Wi-Fi", "Free parking", "24-hour front desk"] },
  },
  {
    slug: "mango-lantern-kollam",
    seo: {
      title: "Mango Lantern: A Family Resort in Kollam with Pool",
      description: "Cottages and suites by the lake in Kollam, with a pool, a garden and breakfast every morning. Ashtamudi Lake 14 km, Munroe Island 22 km. Plan a family stay.",
    },
    h1: "Mango Lantern",
    lede: "A small family resort in Kollam, with cottages among the trees and a pool.",
    eyebrow: "Kollam",
    intro: [
      "Mango Lantern is a small family resort in Kollam, on the edge of a lake, with cottages set among the trees, a pool and a landscaped garden. Breakfast is included every morning, the Wi-Fi is free, and there is a charger for your electric car.",
      "The lawns run down to the lakeside, with benches under the palms. It is a quiet, private place for families and for anyone who wants a few slow days, and Kollam's backwaters, islands and seafront are close when you want them.",
    ],
    hero: img("/images/mango/mango-cottage.webp", 1151, 1059, "A garden cottage at Mango Lantern with a gabled roof and glass doors among tropical plants", "50% 45%"),
    // the old Citrine site's listing (2026-12-03): the lakeside the copy describes [ML-14]
    introImage: img("/images/mango/mango-lakeside-boat.webp", 1200, 500, "The water's edge at Mango Lantern, with a small boat moored below lamp posts and a railing", "50% 55%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Stay", value: "Garden cottages and suites" },
        { label: "Included", value: "Breakfast, a welcome drink, the pool" },
        { label: "Check-in", value: "From 2 pm; check-out by 11 am" },
        { label: "Kollam Railway Station", value: "8 km" },
        { label: "Ashtamudi Lake", value: "14 km" },
      ],
    },
    rooms: {
      heading: "Rooms",
      intro: "Two kinds of room, both air-conditioned, each with a private bathroom, a work desk, a flat-screen TV and free Wi-Fi.",
      // one editorial row per kind (user, 2026-12-03); the Suite photo is the brochure's room shot, its kind to confirm [ML-05]
      items: [
        { name: "Cottage", text: "A cottage in the garden, with tall glass doors under a pitched roof.", image: img("/images/mango/mango-cottage.webp", 1151, 1059, "A garden cottage at Mango Lantern with a gabled roof and glass doors among tropical plants", "50% 45%") },
        { name: "Suite", text: "A larger room with a bathtub, and a balcony or terrace looking over the pool.", image: img("/images/mango/mango-room.webp", 1071, 755, "A room at Mango Lantern with a double bed, a padded headboard and a green armchair", "50% 55%") },
      ],
      common: { heading: "In every room", items: ["air-conditioning", "bathroom", "desk", "tv", "wifi"] },
    },
    included: {
      heading: "Included in every stay",
      items: [
        { icon: "welcome-drink", title: "Welcome drink", detail: "When you arrive" },
        { icon: "breakfast", title: "Breakfast", detail: "Every day, at the restaurant" },
        { icon: "pool", title: "Swimming pool", detail: "Open 7 am to 6 pm" },
        { icon: "wifi", title: "Wi-Fi", detail: "Across the resort" },
        { icon: "parking", title: "Parking", detail: "On site" },
        { icon: "parking", title: "Electric-vehicle charging", detail: "At the resort" },
      ],
      note: { title: "Food", detail: "The multi-cuisine restaurant serves breakfast every day, and there is room service" },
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
      note: "Sambranikodi is a string of small mangrove islands out in Ashtamudi Lake, reached by boat. Thangassery has the red-and-white lighthouse by the sea. Munroe Island, where the lake meets the Kallada river, is best seen from a canoe through its narrow canals.",
    },
    gettingThere: {
      heading: "Getting there",
      rows: [
        { label: "Kollam Railway Station", value: "8 km" },
        { label: "Thiruvananthapuram International Airport", value: "68 km" },
      ],
      note: "You can charge an electric vehicle at the resort.",
      address: "Kollam, Kerala",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: READ,
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "checkpost", title: "Train", chip: "8 km", text: "Kollam Railway Station is 8 km from the resort." },
          { icon: "plane", title: "Airport", chip: "68 km", text: "Thiruvananthapuram International Airport is 68 km from the resort." },
          { icon: "parking", title: "Parking", chip: "Free", text: "Park your car at the resort. Parking is free. You can charge an electric vehicle." },
          { icon: "check-in", title: "Check-in", chip: "From 2 pm", text: "Check-in starts at 2 pm. Show a valid government photo ID for each guest." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { icon: "check-in", title: "Early arrival", text: "Ask for early check-in when you enquire. It depends on availability." },
          { icon: "check-in", title: "Check-out", text: "Check out by 11 am. Ask for late check-out at the front desk. It depends on availability." },
          { icon: "pool", title: "Pool", text: "Use the pool from 7 am to 6 pm. Wear swimwear in the pool." },
          { icon: "food", title: "Food", text: "Do not bring food from outside." },
          { icon: "pet", title: "Pets", text: "Do not bring pets." },
        ],
      },
    },
    plan: { heading: "Plan your family stay", text: "Tell us your dates, how many adults and children, and whether you'd like a Cottage or a Suite. We'll confirm availability and the rate." },
    alsoIn: { heading: "Also on the south coast", items: [{ slug: "vishram-village-varkala", text: "bungalows above a lake, with an Ayurveda centre" }] },
    faqs: [
      { q: "Where is Mango Lantern?", a: "In Kollam, Kerala, by a lake. Ashtamudi Lake is 14 km away and Kollam Railway Station 8 km." },
      { q: "Does Mango Lantern have a swimming pool?", a: "Yes. The pool is open from 7 am to 6 pm, and use of it is included in your stay." },
      { q: "Is breakfast included?", a: "Yes. Breakfast at the restaurant is included every day, with a welcome drink when you arrive." },
      { q: "What are the room types?", a: "Cottages, and Suites with a bathtub and a balcony or terrace over the pool. Both are air-conditioned, with a work desk, a TV and free Wi-Fi." },
      { q: "What time is check-in?", a: "From 2 pm. Check-out is by 11 am. Early check-in and late check-out depend on availability." },
      { q: "How far is it from the airport?", a: "Thiruvananthapuram International Airport is 68 km away." },
    ],
    schema: { description: "A lakeside family resort in Kollam, Kerala, with garden cottages, suites, a swimming pool and daily breakfast.", streetAddress: "", locality: "Kollam", region: "Kerala", postalCode: "", checkinTime: "14:00", petsAllowed: false, amenities: ["Swimming pool", "Landscaped garden", "Multi-cuisine restaurant", "Room service", "Free Wi-Fi", "Free parking", "EV charging", "24-hour front desk", "Breakfast included"] },
  },
  {
    // Facts: content/external/amritha-heritage.md (the client's brochure; its update block wins), then the property's own
    // site (content/external/amritha-heritage-web.md: beds, verandas, TV, Kohinoor hours, temple by road, map pin). Copy plan:
    // copy/pages/stays-amritha-heritage-thiruvananthapuram.md. No role line (CLAUDE.md "Role lines", 2026-12-02).
    slug: "amritha-heritage-thiruvananthapuram",
    seo: {
      title: "Amritha Heritage: Heritage Hotel in Trivandrum",
      description: "A restored early-1900s bungalow in Thycaud, 1 km from Trivandrum Central: five heritage rooms, Kohinoor restaurant and events for up to 200 guests. Enquire now.",
    },
    h1: "Amritha Heritage",
    lede: "A restored early-1900s bungalow in a garden, in the middle of Trivandrum.",
    eyebrow: "Thycaud, Thiruvananthapuram",
    intro: [
      "Amritha Heritage is a heritage hotel in Trivandrum, set in a garden in Thycaud, a kilometre from the Central railway station. The house was built in the early 1900s and has been restored: five guest rooms around a central hall, verandas and inner courtyards, teak and patterned floors.",
      "People come here to celebrate a wedding on the lawn, host a dinner or a company day, eat at Kohinoor, or simply stay a night or two in the middle of the city.",
    ],
    hero: img("/images/amritha/amritha-heritage-dusk.webp", 1535, 1024, "Amritha Heritage, a white tiled-roof bungalow lit at dusk, with a banyan tree and a lawn in front", "55% 45%", "60% 50%"),
    introImage: img("/images/amritha/amritha-front-day.jpg", 1700, 1132, "The front of Amritha Heritage by day, a tiled-roof bungalow behind a low white wall, with a patterned forecourt and lawn", "50% 55%"),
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
      image: { ...img("/images/amritha/amritha-room-gabled.jpg", 1700, 1486, "A room at Amritha Heritage under a sloping timber ceiling, with a four-poster bed, a writing desk and a patterned tiled floor", "50% 55%"), caption: "One of the five heritage rooms." },
      items: [
        { name: "The Magistrate's Chamber", text: "The largest room, with a four-poster bed, a lounge corner and a desk.", facts: [{ label: "Size", value: "287 sq ft" }, { label: "Sleeps", value: "3" }, { label: "Bed", value: "King, and a sofa bed" }] },
        { name: "The Residency", text: "In a quiet wing, with a desk and a sitting area.", facts: [{ label: "Size", value: "270 sq ft" }, { label: "Sleeps", value: "3" }, { label: "Bed", value: "King" }] },
        { name: "The Collector's Chamber", text: "Teak furniture and traditional art on the walls.", facts: [{ label: "Size", value: "270 sq ft" }, { label: "Sleeps", value: "2" }, { label: "Bed", value: "King" }] },
        { name: "Royal's Chamber", text: "Twin beds, period furniture and plenty of daylight.", facts: [{ label: "Size", value: "194 sq ft" }, { label: "Sleeps", value: "2" }, { label: "Beds", value: "Twin" }] },
        { name: "The Plantation", text: "Looks out on the garden, in calm, quiet colours.", facts: [{ label: "Size", value: "146 sq ft" }, { label: "Sleeps", value: "2" }, { label: "Bed", value: "King" }] },
      ],
      common: { heading: "In every room", items: ["air-conditioning", "wifi", "tv", "bathroom"], note: "Room service is available." },
    },
    dining: {
      heading: "Kohinoor Restaurant",
      intro: "Kohinoor brings back the restaurant the Malayalam film world knew in the 1970s. It seats 50, for a family meal, a group or a business lunch.",
      image: { ...img("/images/amritha/amritha-restaurant.jpg", 1700, 1275, "The restaurant at Amritha Heritage, with dining tables under a timber ceiling, white arches and a patterned floor", "50% 55%"), caption: "Kohinoor Restaurant." },
      items: [
        { name: "The menu", concept: "Kerala favourites, with Indian, Indo-Chinese and European dishes." },
        { name: "On the lawn", concept: "Dinner outside, under the trees." },
        { name: "On a banana leaf", concept: "A traditional Kerala meal, if you ask ahead." },
        { name: "For your event", concept: "A menu written with you for a wedding, a party or a company day." },
      ],
      note: "Open from 11 am to 10:30 pm on weekdays and to 11 pm at weekends.",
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
          { icon: "checkpost", title: "Train", chip: "1 km", text: "Thiruvananthapuram Central railway station is 1 km from the house." },
          { icon: "plane", title: "Airport", chip: "10 km", text: "Thiruvananthapuram International Airport is 10 km away. Tell us your flight when you enquire." },
          { icon: "parking", title: "Parking", chip: "Valet", text: "Valet parking at the house, in a secure car park." },
          { icon: "check-in", title: "Check-in", chip: "From 12 noon", text: "Check-in starts at 12 noon. Check-out is by 11 am." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { icon: "food", title: "Banana-leaf meal", text: "Ask ahead for a traditional meal on a banana leaf." },
          { icon: "child", title: "Wedding families", text: "Ask for the heritage rooms together when you plan your event." },
        ],
      },
    },
    plan: { heading: "Plan your stay or event", text: "Tell us the date, how many guests and what you are planning: a night or two, a wedding, a dinner or a meeting. We'll confirm availability and send options." },
    alsoIn: {
      heading: "Also in the south",
      items: [
        { slug: "vishram-village-varkala", text: "bungalows above a lake, with an Ayurveda centre" },
        { slug: "mango-lantern-kollam", text: "garden cottages and a pool by a lake in Kollam" },
      ],
    },
    faqs: [
      { q: "Where is Amritha Heritage?", a: "In Thycaud, Thiruvananthapuram, a kilometre from the Central railway station and the Thampanoor bus terminal, and 10 km from the international airport." },
      { q: "How many guests can it hold for a wedding or event?", a: "Up to 200 guests, indoors or out. Kohinoor seats 50 and the boardroom 10. Tell us your numbers and we'll suggest how to use the lawn, the hall and the courtyard." },
      { q: "Can we stay the night?", a: "Yes. There are five heritage rooms for two or three guests each. Check-in is from 12 noon and check-out by 11 am." },
      { q: "Does the restaurant serve Kerala food?", a: "Yes. Kohinoor serves Kerala favourites with Indian, Indo-Chinese and European dishes. A banana-leaf meal can be arranged if you ask ahead." },
      { q: "Can Amritha Heritage host a company meeting?", a: "Yes: conferences and seminars for a half or full day, a boardroom for 10, with Wi-Fi, audio-visual support, in-house catering and parking. Visiting colleagues can stay in the heritage rooms." },
    ],
    schema: { description: "A restored early-1900s bungalow in Thycaud, Thiruvananthapuram, with five heritage rooms, the Kohinoor restaurant, a boardroom for 10 and events for up to 200 guests.", streetAddress: "Thycaud", locality: "Thiruvananthapuram", region: "Kerala", postalCode: "695014", checkinTime: "12:00", numberOfRooms: 5, petsAllowed: false, amenities: ["Air conditioning", "Wi-Fi", "Parking", "Restaurant", "In-house catering", "Event venue", "Boardroom", "Garden"] },
  },
  {
    // Copy and facts: Citrine's own listing (content/pages/directory__business__vishram-village.md, content/properties.md §7);
    // Vishram has no official website of its own (searched 2026-12-06), so nothing from booking sites. Address: its Google
    // listing. Photos: the slideshow on that listing. Left out until the client answers (content/CLIENT-GAPS-stays.md):
    // number of bungalows, sizes, check-in, the restaurant's hours, airport and station distances, policies.
    slug: "vishram-village-varkala",
    seo: {
      title: "Vishram Village: Lakeside Bungalows near Varkala",
      description: "Bungalows on a green hill above Hariharapuram Lake in Edava, near Varkala: Ayurveda, yoga, country boat rides and a multicuisine restaurant. Send an enquiry.",
    },
    h1: "Vishram Village",
    lede: "Bungalows on a green hill that slopes down to Hariharapuram Lake.",
    eyebrow: "Edava, near Varkala",
    intro: [
      "Vishram Village is in Edava, near Varkala, on a lush green hill that slopes gently down to the banks of Hariharapuram Lake. Kappil beach is a 15-minute boat ride across the water, and Varkala about four kilometres away.",
      "It is a place for rest and well-being. The bungalows bring together Kerala Vastu and French comfort, with spacious rooms dressed in the colours of India's many traditions, and each veranda looks over a private garden to the lake.",
    ],
    hero: img("/images/vishram/vishram.jpg", 1560, 660, "A tiled bungalow and a stone path through the hillside garden at Vishram Village", "50% 50%", "50% 50%"),
    introImage: img("/images/vishram/vishram-lake-garden.webp", 1200, 500, "Benches and a stone table on the lawn at Vishram Village, above Hariharapuram Lake", "50% 50%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Setting", value: "A green hill above Hariharapuram Lake" },
        { label: "Stay", value: "Bungalows with verandas and garden views of the lake" },
        { label: "Wellness", value: "Ayurveda centre and yoga centre" },
        { label: "Dining", value: "A multicuisine restaurant" },
        { label: "Kappil beach", value: "15 minutes by boat" },
        { label: "Varkala", value: "About 4 km" },
      ],
    },
    rooms: {
      heading: "The bungalows",
      tagline: "Every veranda looks over a private garden to the lake.",
      intro: "Spacious bungalows that pair Kerala Vastu with French comfort, decorated with the colours of India's many traditions.",
      items: [
        {
          name: "Garden bungalow",
          text: "Air-conditioned, with fans in the room and on the veranda. The king-size bed can be made up as a double or as twin beds, if you ask. Hot water round the clock and a television with satellite channels.",
          image: img("/images/vishram/vishram-bedroom-garden-door.webp", 1200, 500, "A bungalow bedroom at Vishram Village with a padded headboard, a planter's chair, and the door open onto the garden", "50% 55%"),
          facts: [{ label: "Bed", value: "King, or twin on request" }, { label: "View", value: "Private garden and the lake" }],
          amenities: ["air-conditioning", "tv", "bed-king", "garden-view"],
        },
      ],
    },
    programmes: {
      heading: "Ayurveda, yoga and the lake",
      intro: "Rest is the point of Vishram. The resort has its own Ayurveda and yoga centres, and the lake is at the foot of the garden.",
      image: { ...img("/images/vishram/vishram-yoga-class.webp", 1200, 500, "A yoga class in the open-sided yoga hall at Vishram Village, with mats on a red floor and the garden all round", "50% 50%"), caption: "The yoga hall, open to the garden." },
      items: [
        { name: "Ayurveda centre", concept: "Ayurvedic treatments at the resort's own centre." },
        { name: "Yoga centre", concept: "Yoga in an open-sided hall among the trees." },
        { name: "Country boat rides", concept: "Out on Hariharapuram Lake, below the bungalows." },
        { name: "Travel desk", concept: "Help planning your days out." },
      ],
    },
    activity: {
      heading: "On the water",
      text: "A floating deck sits out on Hariharapuram Lake, below the bungalows. Country boat rides on the lake can be arranged, and the sand at Kappil beach is a 15-minute boat ride away.",
      image: img("/images/vishram/vishram-floating-deck.webp", 1200, 500, "A thatched floating deck on Hariharapuram Lake at Vishram Village, with palms on the far shore", "50% 50%"),
    },
    gettingThere: {
      heading: "Getting there",
      rows: [
        { label: "Varkala", value: "About 4 km" },
        { label: "Kappil beach", value: "15 minutes by boat" },
        { label: "Janardanaswamy Temple, Varkala" },
      ],
      note: "Tell us how you are travelling when you enquire, and we'll send directions.",
      address: "Kappil HS Road, Thottumugham, Edava, Kerala 695311",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: READ,
      tips: {
        heading: "Good to know",
        items: [
          { icon: "boat", title: "Country boat rides", text: "Country boat rides on Hariharapuram Lake can be arranged at the resort." },
          { icon: "check-in", title: "Twin beds", text: "The king-size bed in each bungalow can be made up as twin beds. Ask when you enquire." },
        ],
      },
    },
    plan: { heading: "Plan your stay", text: "Tell us your dates and how many are travelling, and whether you'd like Ayurveda or yoga during your stay. We'll confirm availability and send options." },
    alsoIn: {
      heading: "Also in the south",
      items: [
        { slug: "amritha-heritage-thiruvananthapuram", text: "a restored early-1900s bungalow in the middle of Trivandrum" },
        { slug: "mango-lantern-kollam", text: "garden cottages and a pool by a lake in Kollam" },
      ],
    },
    faqs: [
      { q: "Where is Vishram Village?", a: "In Edava, near Varkala, on a hill above Hariharapuram Lake. Varkala is about four kilometres away, and Kappil beach a 15-minute boat ride across the lake." },
      { q: "What are the bungalows like?", a: "Spacious and air-conditioned, pairing Kerala Vastu with French comfort. Each has a veranda over a private garden with a view of the lake, a king-size bed that can be made up as twin beds, hot water round the clock and satellite television." },
      { q: "Is there Ayurveda and yoga?", a: "Yes. The resort has its own Ayurveda centre and a yoga centre, in an open-sided hall in the garden." },
      { q: "Can we go out on the lake?", a: "Yes. Country boat rides on Hariharapuram Lake can be arranged at the resort, and Kappil beach is a 15-minute boat ride away." },
      { q: "Is there a restaurant?", a: "Yes, a multicuisine restaurant at the resort." },
    ],
    schema: { description: "Bungalows on a green hill above Hariharapuram Lake in Edava, near Varkala, with an Ayurveda centre, a yoga centre, country boat rides and a multicuisine restaurant.", streetAddress: "Kappil HS Road, Thottumugham", locality: "Edava", region: "Kerala", postalCode: "695311", petsAllowed: false, amenities: ["Air conditioning", "Restaurant", "Ayurveda centre", "Yoga", "Boat rides", "Travel desk", "24-hour security", "Garden"] },
  },
];
