import Image from "@/components/Img";

/**
 * The full-screen photo hero for pages without one of their own design (brand pages, Our Team, the journal, legal pages):
 * the photo, the words over a dark wash on the left, and below 1024px the whole photo above the words with a blurred copy
 * filling the screen (globals.css, .offers-hero / .info-hero). User, 2026-12-06: "make sure all pages have full screen hero image".
 */
export function PhotoHero({ id, image, eyebrow, title, intro, children }: { id: string; image: { src: string; position?: string; alt?: string }; eyebrow?: React.ReactNode; title: string; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="offers-hero info-hero" aria-labelledby={id}>
      <Image src={image.src} alt="" aria-hidden fill quality={85} sizes="100vw" className="hero-backdrop" />
      <Image src={image.src} alt={image.alt ?? ""} fill preload quality={85} sizes="100vw" className="hero-fg object-cover" style={{ objectPosition: image.position }} />
      <div className="wrap offers-hero-text">
        {/* the words; the shade behind them is the hero's ::after (globals.css, .hero-plate) */}
        <div className="hero-plate">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 id={id} className="info-title">
            {title}
          </h1>
          {intro && <p className="max-w-narrow text-body-lg">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
