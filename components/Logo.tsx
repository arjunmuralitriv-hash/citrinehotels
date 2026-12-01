/* eslint-disable @next/next/no-img-element -- the raster logo is shown unoptimised and cropped with CSS; next/image would re-encode it. */

/**
 * The lockup: the raster wordmark and butterfly, cropped with CSS to exclude the tagline pixels (never redrawn), and the
 * tagline "HOTELS AND RESORTS PVT. LTD." as live Tinos text, sharp at any density (CLAUDE.md "Logo" exception). The box is
 * exactly the artwork, 254 × 89 file px; the tagline is sized in cqw of the logo's width, so it keeps the image's
 * position and span (measured in the PNG, app/globals.css .logo-tagline) at every logo size.
 */
export function LogoFull({ alt = "" }: { alt?: string }) {
  return (
    <span className="logo">
      <span className="logo-art">
        <img src="/logo.png" alt={alt} width={531} height={212} decoding="async" />
      </span>
      <span className="logo-tagline" aria-hidden="true">
        HOTELS AND RESORTS PVT. LTD.
      </span>
    </span>
  );
}
