import { contact, officeLine } from "../config/contact.ts";

/**
 * The legal pages (user, 2026-12-05): Privacy Policy, Terms of Use, Cookie Policy and Cookie settings. DRAFTS for review
 * by a lawyer: written from what the site actually does (legal/data-inventory.md), not from another company's text.
 * `[[…]]` marks a fact only Citrine or its lawyer can give; the page shows it as "To confirm". Gaps: legal/compliance-gaps.md.
 */
export type LegalBlock = { p: string } | { list: string[] } | { table: { caption: string; head: string[]; rows: string[][] } };
export type LegalSection = { id: string; heading: string; blocks: LegalBlock[] };
export type LegalDoc = { path: string; title: string; description: string; summary: string; sections: LegalSection[] };

/** Shown on every legal page; set `draft` to false once a lawyer has approved the text and every [[…]] is filled. */
export const legalMeta = { version: "0.4", updated: "7 December 2026", draft: true };
/** The legal pages' hero: Hondaafushi's palms at dawn, a quiet photo (user, 2026-12-06: a full-screen hero on every page). */
export const legalHero = { src: "/images/hondaafushi/hondaafushi-beach-palms-dawn.webp", position: "50% 60%" };

const company = contact.company;
const email = contact.email;
const p = (text: string): LegalBlock => ({ p: text });
const list = (...items: string[]): LegalBlock => ({ list: items });

export const privacy: LegalDoc = {
  path: "/privacy",
  title: "Privacy Policy",
  description: "How Citrine Hotels and Resorts uses the personal data you share when you visit this website, send an enquiry, call or message us.",
  summary: "What we collect when you visit this website, send an enquiry, call or message us, why we use it, who we share it with, and the choices and rights you have.",
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      blocks: [
        p(`This website is run by ${company} (“Citrine”, “we”, “us”), a company registered in India (CIN U74999KL2018PTC054900) with its registered office at ${officeLine}, India.`),
        p("We decide how and why the personal data described here is used. Under India’s Digital Personal Data Protection Act, 2023 we are the “data fiduciary”; under the EU General Data Protection Regulation (GDPR) we are the “controller”."),
        p(`Questions about your personal data: write to ${email}, or to the person named under “Complaints and grievance officer” below.`),
      ],
    },
    {
      id: "scope",
      heading: "What this policy covers",
      blocks: [
        p("This policy covers this website and the enquiries you make through it, by phone, by WhatsApp and by email."),
        p("It does not cover other companies’ websites and apps that this site links to or shows, such as WhatsApp, Google Maps, YouTube, Instagram, LinkedIn and Facebook. They have their own privacy policies."),
        p("When you stay with us, the hotel or resort will ask for the details the law requires at check-in, such as photo identification. That is handled at the property, under [[the notice given to guests at check-in]]."),
      ],
    },
    {
      id: "what-we-collect",
      heading: "What we collect",
      blocks: [
        {
          table: {
            caption: "The personal data we collect",
            head: ["What", "When", "Why"],
            rows: [
              ["The place, your dates, the number of adults and children, your name, your mobile number, and anything you write in the notes", "You send a stay enquiry", "To reply, check availability and rates, and arrange your stay"],
              ["The kind of event and occasion, dates, guest numbers, rooms and nights, the venue or place you have in mind, your company, your requirements and an optional budget per person, your name, mobile number, email and notes", "You send a wedding or event enquiry", "To reply, plan the event and send a proposal"],
              ["Your phone number, WhatsApp number or email address, and what you tell us", "You call, message or email us", "To answer you and arrange what you ask for"],
              ["Your IP address, browser and device type, the pages you request and when", "You visit the website", "To deliver the website and keep it secure (recorded in our hosting provider’s server logs)"],
              ["How you use the website: pages viewed, clicks, scrolling and time on page, how you arrived (for example a search or an ad), your approximate location from your IP address, and your device and browser", "You visit the website, only if you allow Analytics", "To understand what guests look for and improve the website (Google Analytics, Microsoft Clarity)"],
              ["That you visited the website and sent an enquiry, linked to your Meta account if you have one", "You visit the website, only if you allow Marketing", "To show you our places in ads on Facebook and Instagram, and to measure those ads (Meta Pixel)"],
              ["Small settings stored in your browser", "You use the website", "See the Cookie Policy"],
            ],
          },
        },
        p("This website does not ask for payment details or identity documents. Please don’t put sensitive information in the notes unless we need it to prepare your stay, such as an accessibility or dietary need; we use it only for that."),
        p("Analytics and marketing tools load only after you allow them in the cookie banner or in Cookie settings, and you can withdraw that at any time. Session recordings in Microsoft Clarity do not capture what you type into forms. We do not sell personal data."),
      ],
    },
    {
      id: "why-we-use-it",
      heading: "Why we use it, and on what basis",
      blocks: [
        list(
          "To answer your enquiry and plan your stay or event. You give us these details yourself for that purpose. Where the GDPR applies, we use them to take the steps you ask for before a booking is made.",
          "To run and secure the website. Where the GDPR applies, this is our legitimate interest in a working, safe website. [[Legal basis under Indian law for server logs, to be confirmed by counsel]]",
          "To understand how the website is used, and to show and measure our ads: only with your consent, which you give in the cookie banner or Cookie settings and can withdraw there at any time.",
          "To meet our legal obligations, for example tax and accounting records once a stay is booked, or a lawful request from an authority.",
        ),
        p("We do not send you marketing. If we ever offer it, we will ask for your consent separately, and you can withdraw it at any time."),
      ],
    },
    {
      id: "sharing",
      heading: "Who we share it with",
      blocks: [
        list(
          "The hotel or resort you enquire about, so it can confirm and prepare your stay or event.",
          "Companies that provide services to us, only for those services: our website host (Vercel Inc., [[the region where the site and its logs are hosted]]); [[the email or software service that receives enquiries from the website]]; Cloudflare, which checks that an enquiry is sent by a person and not a robot (it receives your IP address and browser details for that check); and WhatsApp (Meta) when you message us there.",
          "If you allow them: Google (Google Analytics and Google Maps), Microsoft (Clarity) and Meta Platforms (the Meta Pixel). Google and Meta may also use this data for their own purposes, as their privacy policies explain.",
          "Authorities, where the law requires it.",
        ),
        p("We do not sell or rent personal data to anyone."),
      ],
    },
    {
      id: "transfers",
      heading: "Data sent to other countries",
      blocks: [
        p("Our places are in several countries. If you enquire about a place outside your own country, we share your enquiry with that place, in that country. Our service providers, including Google, Microsoft and Meta, may process data outside your country, for example in the United States."),
        p("Where the GDPR applies, we protect these transfers with [[the safeguard used, for example the EU standard contractual clauses]]. Transfers from India follow any restrictions the Government of India sets."),
      ],
    },
    {
      id: "retention",
      heading: "How long we keep it",
      blocks: [
        list(
          "Enquiries that do not lead to a booking: [[retention period]], then deleted.",
          "Enquiries that lead to a booking: for as long as needed to provide the stay or event, then as long as the law requires us to keep booking and accounting records ([[period]]).",
          "Server logs: [[period, as set with our hosting provider]].",
          "Analytics and advertising data: [[retention set in Google Analytics, Clarity and Meta]].",
        ),
        p("We delete personal data sooner if you ask us to and the law allows it."),
      ],
    },
    {
      id: "security",
      heading: "How we protect it",
      blocks: [
        p("The website is served only over an encrypted connection (HTTPS). [[Other measures in place, for example who in the team can see enquiries and how access is controlled]]"),
        p("If a breach affects your personal data, we will tell you and the authorities as the law requires, including the Data Protection Board of India and, where the GDPR applies, the supervisory authority within 72 hours."),
      ],
    },
    {
      id: "your-rights",
      heading: "Your rights",
      blocks: [
        p("Depending on where you live, you can ask us to:"),
        list(
          "tell you what personal data we hold about you and how we use it, and who we have shared it with;",
          "correct, complete or update it;",
          "delete it, where we no longer need it or the law allows;",
          "withdraw a consent you gave, as easily as you gave it;",
          "under Indian law, name a person to exercise your rights if you die or become unable to;",
          "under the GDPR, also restrict or object to our use of it, or receive a copy in a portable format.",
        ),
        p(`To use any of these rights, write to ${email}. We may ask you to confirm who you are. We reply within [[response time; at most one month where the GDPR applies]].`),
      ],
    },
    {
      id: "children",
      heading: "Children",
      blocks: [
        p("This website is meant for adults planning travel. An enquiry may include the number of children travelling, which the adult making the enquiry gives us. We do not knowingly collect other personal data from anyone under 18; if you are under 18, ask a parent or guardian to enquire for you."),
      ],
    },
    {
      id: "grievance",
      heading: "Complaints and grievance officer",
      blocks: [
        p("If you have a concern about how we handle your personal data, contact our grievance officer:"),
        // name and email: the client, 2026-12-07; the address is Citrine's office (user, 2026-12-06)
        list("Name: Samson Benedict", "Email: samson@citrinehotels.com", `Address: ${officeLine}`),
        p("We acknowledge complaints and resolve them within [[the timeline the DPDP Rules set]]."),
        p("If you are not satisfied with our answer, you can complain to the Data Protection Board of India. In the European Union, you can complain to your local data protection authority (in Spain, the Agencia Española de Protección de Datos). In Malaysia, you can contact the Personal Data Protection Commissioner."),
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      blocks: [p("We update this policy when what we do changes. The version and date at the top of this page show when it last changed; we describe important changes on this page.")],
    },
  ],
};

export const terms: LegalDoc = {
  path: "/terms",
  title: "Terms of Use",
  description: "The terms for using the Citrine Hotels and Resorts website and sending an enquiry.",
  summary: "The terms for using this website. An enquiry is not a booking and costs nothing; a stay is booked only when our reservations team confirms it in writing.",
  sections: [
    {
      id: "about",
      heading: "About these terms",
      blocks: [
        p(`This website is run by ${company} (“Citrine”, “we”, “us”), a company registered in India (CIN U74999KL2018PTC054900) with its registered office at ${officeLine}, India. By using it you accept these terms. If you do not accept them, please do not use the website.`),
      ],
    },
    {
      id: "enquiries",
      heading: "Enquiries are not bookings",
      blocks: [
        p("This website tells you about our places and lets you send an enquiry. It does not take bookings or payments."),
        p("Sending an enquiry does not confirm a reservation and costs nothing. A stay or event is booked only when our reservations team confirms it to you in writing, with the rate and the booking and cancellation terms that apply to it: [[the booking and cancellation terms given with each confirmation]]."),
        p("When you send an enquiry, please give accurate details, be at least 18 years old, and only include other people’s details with their permission."),
      ],
    },
    {
      id: "information",
      heading: "Information on the website",
      blocks: [
        p("We take care to keep the information on this website accurate and up to date, but it may change. Photographs show the place but may not show the exact room you will have. Facilities, activities and services can change, may be seasonal, may depend on the weather and may need booking ahead. Please confirm anything that matters to you when you enquire."),
      ],
    },
    {
      id: "use",
      heading: "Using the website",
      blocks: [
        p("Please do not:"),
        list(
          "use the website for anything unlawful, or send false enquiries;",
          "try to get into parts of the website or its systems that are not public, or interfere with how it works;",
          "copy content from it in bulk, by automated means or otherwise;",
          "upload or send anything harmful, such as malicious code.",
        ),
      ],
    },
    {
      id: "content",
      heading: "Our content",
      blocks: [
        p("The text, photographs, logos and design of this website belong to Citrine or to the people who licensed them to us, including the places shown. You may view and share pages for your own, non-commercial use. Please ask us before using any of it in any other way."),
      ],
    },
    {
      id: "third-parties",
      heading: "Reviews, links and other services",
      blocks: [
        p("Google reviews on this website are shown as their authors published them on Google, without changes. Video reviews are by their creators and play from YouTube. They are the opinions of their authors."),
        p("The website links to, or shows content from, other services such as WhatsApp, Google Maps, YouTube and social networks. Their own terms and privacy policies apply when you use them, and we are not responsible for them."),
      ],
    },
    {
      id: "liability",
      heading: "Our responsibility",
      blocks: [
        p("We provide this website as it is and do not promise that it will always be available or free of errors. As far as the law allows, we are not responsible for loss that comes from using it or from relying on information on it, other than as stated in a booking confirmation. Nothing in these terms limits a responsibility that the law does not allow us to limit, or your rights as a consumer. [[Liability wording to be confirmed by counsel]]"),
      ],
    },
    {
      id: "privacy",
      heading: "Privacy and cookies",
      blocks: [p("How we use personal data is explained in our Privacy Policy, and what the website stores in your browser in our Cookie Policy. You can change your choices at any time in Cookie settings.")],
    },
    {
      id: "law",
      heading: "Law and disputes",
      blocks: [
        p("These terms are governed by the laws of India, and the courts at [[city, for example Thiruvananthapuram]] have jurisdiction. If you are a consumer living elsewhere, you keep the protections the law of your country gives you."),
      ],
    },
    {
      id: "changes",
      heading: "Changes and contact",
      blocks: [p(`We may update these terms. The version and date at the top of this page show when they last changed. Questions: ${email}.`)],
    },
  ],
};

/** Every key this site stores in the browser. lib/content.test.ts checks the code sets no key that is missing here. */
export const storageKeys = [
  { name: "citrine-consent", where: "Local storage", purpose: "Remembers your choices in Cookie settings", kind: "Strictly necessary", lasts: "Until you clear this site’s data" },
  { name: "citrine-hero-paused", where: "Session storage", purpose: "Remembers that you paused the homepage slideshow", kind: "Strictly necessary", lasts: "Until you close the tab" },
  { name: "citrine-featured-closed", where: "Session storage", purpose: "Remembers that you closed the featured offer", kind: "Strictly necessary", lasts: "Until you close the tab" },
  { name: "citrine-featured-turn", where: "Local storage", purpose: "Shows a different featured offer on your next visit", kind: "Preferences (you can turn it off)", lasts: "Until you clear this site’s data" },
  { name: "citrine-review", where: "Cookie", purpose: "Turns on the review mode Citrine’s team uses to check the website; set only when someone opens a review link", kind: "Strictly necessary", lasts: "Until you close the browser" },
];

export const cookies: LegalDoc = {
  path: "/cookies",
  title: "Cookie Policy",
  description: "The small settings the Citrine Hotels and Resorts website stores in your browser, and the content it shows from Google.",
  summary: "What this website stores in your browser, the analytics and marketing tools it uses with your consent, and how to change your choice.",
  sections: [
    {
      id: "ours",
      heading: "What this website stores",
      blocks: [
        {
          table: {
            caption: "What this website stores in your browser",
            head: ["Name", "Where", "What it does", "Type", "How long"],
            rows: storageKeys.map((k) => [k.name, k.where, k.purpose, k.kind, k.lasts]),
          },
        },
        p("None of these contain your name or contact details, and none are sent to anyone else."),
      ],
    },
    {
      id: "with-consent",
      heading: "Analytics and marketing, with your consent",
      blocks: [
        p("These load only if you allow their group in the cookie banner or in Cookie settings. Their cookies are set by the companies that provide them; how long they last is set by those companies and may change."),
        {
          table: {
            caption: "Analytics and marketing cookies",
            head: ["Tool", "Group", "What it does", "Cookies it sets"],
            rows: [
              ["Google Analytics", "Analytics", "Counts visits and shows how the website is used and how visitors found it", "_ga, _ga_<id>"],
              ["Microsoft Clarity", "Analytics", "Heatmaps and recordings of how pages are used, without what you type into forms", "_clck, _clsk"],
              ["Meta Pixel", "Marketing", "Shows our ads to visitors on Facebook and Instagram and measures them", "_fbp"],
            ],
          },
        },
      ],
    },
    {
      id: "others",
      heading: "Content from other companies",
      blocks: [
        list(
          "Google Maps. Stay pages with a map load it from Google only if you allow Google Maps; Google may then set cookies and receives your IP address. Until then the page shows a link to Google Maps instead.",
          "YouTube. Video reviews show a preview image from YouTube’s image server. The video itself loads from youtube-nocookie.com only when you press play; once it plays, YouTube may store data in your browser.",
          "Cloudflare Turnstile. The enquiry forms load a check from Cloudflare that tells people from robots, usually without asking you anything. It sets no cookies; Cloudflare receives your IP address and browser details for the check.",
          "WhatsApp and social networks. Their links open their own apps or websites, which use their own cookies.",
        ),
        p("These companies explain what they do in their own privacy and cookie policies."),
      ],
    },
    {
      id: "choices",
      heading: "Your choices",
      blocks: [p("You can change your choices at any time in Cookie settings. You can also delete or block cookies and site data in your browser’s settings; the website still works, but it will not remember your choices.")],
    },
  ],
};

export const cookieSettings = {
  path: "/cookie-settings",
  title: "Cookie settings",
  description: "Choose what the Citrine Hotels and Resorts website may store in your browser and load from Google.",
  summary: "Choose what this website may store in your browser and what it may load from other companies. Nothing beyond the strictly necessary loads until you allow it. Your choice is saved in this browser and applies straight away.",
  options: [
    { key: "necessary", title: "Strictly necessary", text: "Remembers your choices here and things you ask for, such as pausing the slideshow. These are always on.", fixed: true },
    { key: "analytics", title: "Analytics", text: "Google Analytics and Microsoft Clarity: how the website is used, so we can improve it.", fixed: false },
    { key: "marketing", title: "Marketing", text: "The Meta Pixel: shows our places to you in ads on Facebook and Instagram, and measures those ads.", fixed: false },
    { key: "maps", title: "Google Maps", text: "Shows the map on stay pages. Google may set cookies and receives your IP address when the map loads.", fixed: false },
    { key: "prefs", title: "Preferences", text: "Shows a different featured offer on each visit.", fixed: false },
  ],
} as const;

export const legalPages = [privacy, terms, cookies];
export const legalLinks = [
  { label: "Privacy Policy", href: privacy.path },
  { label: "Terms of Use", href: terms.path },
  { label: "Cookie Policy", href: cookies.path },
  { label: "Cookie settings", href: cookieSettings.path },
];
