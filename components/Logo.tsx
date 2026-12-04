/* eslint-disable @next/next/no-img-element -- the logo is shown as rendered from the client's PDF; next/image would re-encode it. */

/**
 * The lockup from the client's vector logo (design-system/logo/citrine-logo.pdf), rendered at 1121 × 451, cropped to the
 * artwork, transparent: 4× the widest it is shown (the 280 px footer logo), so it is sharp on every screen. Rendered on
 * white and on black and the transparency taken from the pair, so its colours match the PDF exactly over any ground.
 */
export function LogoFull({ alt = "" }: { alt?: string }) {
  return <img className="logo" src="/logo.png" alt={alt} width={1121} height={451} decoding="async" />;
}
