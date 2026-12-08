/* eslint-disable @next/next/no-img-element -- the logo is shown as rendered from the client's PDF; next/image would re-encode it. */

/**
 * The lockup from the client's vector logo (design-system/logo/citrine-logo.pdf), rendered at 1121 × 451, cropped to the
 * artwork, transparent: 4× the widest it is shown (the 280 px footer logo), so it is sharp on every screen. Rendered on
 * white and on black and the transparency taken from the pair, so its colours match the PDF exactly over any ground.
 */
export function LogoFull({ alt = "", sizes = "(min-width: 1024px) 140px, 132px" }: { alt?: string; sizes?: string }) {
  // logo-280 and logo-560 are the same render scaled down (public/), so a phone header doesn't fetch the 1121 px file
  return <img className="logo" src="/logo.png" srcSet="/logo-280.png 280w, /logo-560.png 560w, /logo.png 1121w" sizes={sizes} alt={alt} width={1121} height={451} decoding="async" />;
}
