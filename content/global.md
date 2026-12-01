# Global elements — citrinehotels.com (captured 2026-11-30)

Platform (from page markup): WordPress 7.1.5, Elementor 3.35.7, WooCommerce 10.6.1, theme **Bookora – Hotel Booking WordPress Theme** by themexriver. Plugins seen in loaded assets: Directorist (property listings), Contact Form 7, Envira Gallery Lite, WP Job Manager, AddonsKit for Elementor, Icon Element, bookora-plugin. `<html lang="en-US">`. No favicon `<link rel="icon">` is declared. No analytics/tag-manager script was found in the homepage HTML.

The site-wide header is Elementor template **777** (public URL `/bookora_template/header-1/`, file `pages/bookora_template__header-1.md`) and the footer is template **244** (`/bookora_template/footer-1/`, file `pages/bookora_template__footer-1.md`). Every page uses these two except: `/about/` (no header or footer), `/home-2/` (header 465 + footer 704), `/home-3/` (header 797 + footer 244).

## Header (template 777), verbatim in order

Top bar:
- "1800 2020 166" (plain text, not a `tel:` link)
- "Trivandrum Kerala"
- "crs@citrinehotels.com" (plain text, not a `mailto:` link)
- Social icons: Facebook → https://www.facebook.com/citrinehospitality/ · Instagram → https://www.instagram.com/citrine_hospitality/

Logo bar: logo image `https://citrinehotels.com/wp-content/uploads/2025/12/Untitled-design.png22.png` (alt text empty) → links to `https://citrinehotels.com`

Main navigation (label → target):

| Level 1 | Level 2 (location label) | Level 3 (property) |
|---|---|---|
| Home → `/` | | |
| Our Story → `/our-story/` | | |
| Destinations → `#` | Wayanad → `#` | Wave Water Front Resort-Wayand → `/?at_biz_dir=wave-water-front-resort` |
| | Calicut → `#` | Neelagiri Heritage-Calicut → `/?at_biz_dir=neelagiri-heritage` |
| | Nelliampathi → `#` | Vanya Holiday Resort-Nelliampathi → `/vanya` (301 → `/vanya/`) |
| | Munnar → `#` | Anubhav Resort-Munnar → `/?at_biz_dir=anubhav-resort` |
| | Vagamon (no link) | Le Crown Hotel-Vagamon → `/directory/business/le-crown/` |
| | Kollam → `#` | Mango Lantern-Kollam → `/?at_biz_dir=mango-lantern` |
| | Varkala → `#` | Vishram Village-Varkala → `/directory/business/vishram-village/` |
| | Trivandrum → `#` | Amritha Heritage-Trivandrum → `/directory/hotels/amritha-heritage-trivandrum/` (**404**) |
| | Spain → `#` | TORRES de SELMA-Spain → `/directory/business/torres-de-selma-eco-wellness-resort/` |
| Blog → `/blog/` | | |
| Contact → `/contact/` | | |

Header CTA button: **"Book Now" → `https://citrinehotels.com/rooms/`** (styled via custom CSS: background `#c29d68`, white text, 8px radius).

Mobile menu panel (same template): second logo `https://citrinehotels.com/wp-content/uploads/2025/12/Untitled-design-1.png22-1.png` → `https://citrinehotels.com`; search form (GET `https://citrinehotels.com/`, field `s`, placeholder "Search..."); then the same navigation tree as above.

## Footer (template 244), verbatim in order

Logo strip (7 images, all alt "List", none linked):
`https://citrinehotels.com/wp-content/uploads/2025/12/2-1-1.png`, `…/2025/12/4.png`, `…/2025/12/5.png`, `…/2025/12/6.png`, `…/2025/12/7.png`, `…/2025/12/8.png`, `…/2025/12/Torres.png` (file names suggest property logos; the images carry no names in alt text).

Text: "Citrine Hotels & Resorts – Delivering exceptional hospitality, comfort, and unforgettable stays."

Social icons: Facebook → https://www.facebook.com/citrinehospitality/ · LinkedIn → https://www.linkedin.com/company/citrinehotelsandresorts/ · Instagram → https://www.instagram.com/citrinehotels/

### Contact
- "TOLL FREE 18002020166"
- "+91 73567 77860 +91 73567 77861 +91 73567 77862"
- "Trivandrum Kerala"
- "crs@citrinehotels.com"
(None of these are `tel:`/`mailto:` links.)

### Quick Links (all link to `#`)
About Us · Hotel Classic · Contact Us · Pricing plan · Our Services

### Guest Services (all link to `#`)
24/7 Front Desk · Parking · Room Service · Free Wi-Fi · Concierge Service

### Newsletter
"Subscribe Our Newsletter" — Contact Form 7 form (id 257, posts to `/#wpcf7-f257-o1`), email field `email-444` placeholder "Enter E- Mail", button "Subscribe Now". (Not submitted.)

Bottom bar: "Copyright @ 2025 Citrine Hospitality Ventures pvt.ltd." · "Designed By Scellent Innovations"

## Alternative header/footer templates (published but not used on Citrine pages)
- Header 2 (465) and Header 3 (797): same nav tree; used by `/home-2/` and `/home-3/` (theme demo pages). Body files: `pages/bookora_template__header-2.md`, `pages/bookora_template__header-3.md`.
- Footer 2 (704): theme placeholder contacts — "Reservation: (303) 555-0105", "Booking : (303) 555-0105", "Information: bwcarty@yahoo.com", "Reception : leviathan@yahoo.com", embedded Google Map of a Washington DC location. File `pages/bookora_template__footer-2.md`.

## Brand assets (URLs only, not downloaded)

| Asset | URL | Where |
|---|---|---|
| Primary logo | https://citrinehotels.com/wp-content/uploads/2025/12/Untitled-design.png22.png | Header |
| Mobile-menu logo | https://citrinehotels.com/wp-content/uploads/2025/12/Untitled-design-1.png22-1.png | Header mobile panel |
| Footer logo strip | https://citrinehotels.com/wp-content/uploads/2025/12/2-1-1.png … /8.png, /Torres.png (7 files) | Footer |
| Homepage hero image | https://citrinehotels.com/wp-content/uploads/2026/03/vishram1.jpg | Homepage hero (`images.csv`) |
| Homepage video | https://www.youtube.com/watch?v=aVQPpfvgCV8 (play-icon link, "Take a closer look at what makes Citrine more than just a stay.") | Homepage |
| Favicon | none declared | — |

## Colours (from CSS in use)

| Value | Where it is defined | Use |
|---|---|---|
| `#c29d68` | WordPress "Additional CSS" (`wp-custom-css`) | Header "Book Now" button background and border |
| `#22493a` | `wp-custom-css` | Room card text panel background (`.bk-room4-item .item-text`) |
| `#ffffff` / `#fff` | `wp-custom-css`; Elementor post CSS (most frequent colour) | Text on dark panels, icons (`.fas { color:white }`) |
| `#22493A`, `#004040`, `#F7F6F2`, `#000000` | Elementor post CSS for header/footer/homepage (`post-777.css`, `post-244.css`, `post-927.css`) | Section colours |
| `#135CFD`, `#AD4BFF`, `#5550FF`, `#3CEDB7` | Theme inline CSS `--tc-prime-c` … `--tc-prime-c4` | Bookora theme defaults (not obviously visible on Citrine pages) |
| `#6EC1E4`, `#54595F`, `#7A7A7A`, `#61CE70` | Elementor kit globals (post-6.css) | Elementor default kit colours (unchanged from defaults) |

## Fonts (Google Fonts requested on the homepage)
Inter, Public Sans (theme), Roboto, Roboto Slab (Elementor kit defaults), STIX Two Text, Abyssinica SIL, Lora. Elementor post CSS also references "Ruluko". Elementor kit typography: primary/text/accent "Roboto", secondary "Roboto Slab". Which font renders on which element was not audited beyond this.

## Booking path
- There is **no third-party booking engine** linked anywhere on the site (searched all captured HTML for common Indian/hotel booking-engine domains; none found).
- Header and homepage "Book Now" → `/rooms/`, which is a "Plan Your Stay" enquiry form (Guest Name, Mobile Number, Check-In, Check-Out, Number of Guests, Special Requirements). Its "Send Enquiry" button runs an inline script `sendWhatsApp()` that opens `https://wa.me/917356777860?text=…` (WhatsApp to +91 73567 77860) with the form values. The script carries the comment "// Replace with Client WhatsApp Number". Not executed during capture.
- `/rooms/` also has a "Plan Your Stay" link to `https://yourdomain.com/property-enquiry/?property=Vishram%20Village` (placeholder domain).
- `/vanya/`, `/new/`, `/new1/` booking buttons are in-page anchors (`#rooms`) or `#`.
- Theme demo pages (`/about/`, `/home-2/`, `/home-3/`, `/project/`, `/pricing/`) contain "Booking Now"/"Get Started Now" links to `https://themexriver.com/wp/bookora/contact/` (the theme vendor's demo site).

## Contact / map
- `/contact/`: Contact Form 7 form id 932 ("Start Contact With us": First Name, Email Address, Subject, Message, "Send Message") and an embedded Google Map iframe `https://maps.google.com/maps?q=Citrine%20Hospitality%20Ventures%20pvt.ltd.&t=m&z=13&output=embed&iwloc=near` (search by company name, no street address).
- No street address for the company appears anywhere on the site; only "Trivandrum Kerala".

## Social links
| Network | URL | Where |
|---|---|---|
| Facebook | https://www.facebook.com/citrinehospitality/ | Header and footer |
| Instagram | https://www.instagram.com/citrine_hospitality/ | Header |
| Instagram | https://www.instagram.com/citrinehotels/ | Footer (different handle from header) |
| LinkedIn | https://www.linkedin.com/company/citrinehotelsandresorts/ | Footer |
| YouTube video | https://www.youtube.com/watch?v=aVQPpfvgCV8 | Homepage play button |
Blog posts also have share buttons (Facebook sharer, X/Twitter share; the LinkedIn-icon share button links to a twitter.com share URL).

## Legal / policy text
- No privacy policy, terms & conditions, cancellation policy, cookie policy or refund policy page exists in the sitemap or in any link on the site. No cookie banner was observed.
- The only legal-type text is the footer copyright line ("Copyright @ 2025 Citrine Hospitality Ventures pvt.ltd.").
- `robots.txt` disallows WooCommerce log/upload folders, `?add-to-cart=` URLs and `/wp-admin/`; it points to `https://citrinehotels.com/wp-sitemap.xml`.

## Site-wide meta
- Most pages (116 of 122 captured) have `<meta name="description" content="Hotel Booking WordPress Theme">` (the theme tagline). Exceptions are listed per page in `pages/*.md`.
- No Open Graph tags on most pages; listing pages carry `og:image` only.
- `<title>` pattern: "<Page> – Citrine Hotels" (WordPress pages/posts) or "<Page> | Citrine Hotels" (Directorist pages); homepage title is "Citrine Hotels".

## Outbound links found (not crawled)
Facebook, Instagram ×2, LinkedIn, YouTube (above); Google Maps directions links (one per listing, `http://www.google.com/maps?daddr=<lat>, <lng>`); Google Maps embeds (`/contact/`, footer-2); `https://wa.me/917356777860` (script); `https://yourdomain.com/property-enquiry/?property=Vishram%20Village`; `https://themexriver.com/wp/bookora/{contact,about,blog,wp-admin}/` and theme demo images; `https://new.sellbuylands.com/wp-admin/` (WordPress sample page) and 17 full-size gallery images on `new.sellbuylands.com`; `secure.gravatar.com` avatars; `images.unsplash.com` images on `/vanya/`.
