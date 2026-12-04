# Logo sources

Files here are saved byte-for-byte as served or supplied, except `butterfly.svg`, which is cut from the PDF. Nothing was traced, recoloured or recreated.

| File | Source URL | Format | Notes |
|---|---|---|---|
| `citrine-logo.pdf` | Supplied by the user, 2026-12-04 (client file "Citrine_hotels and resorts copy.pdf") | PDF 1.4, vector, Adobe InDesign CC 2015, A4, CMYK, no embedded images | The master logo: wordmark, butterfly and tagline as vectors. |
| `butterfly.svg` | Lifted from `citrine-logo.pdf` (page clip x 278–387, y 274–331.5 pt) with PyMuPDF's SVG export; its four wing gradients, which the export rasterises, rebuilt as SVG gradients from the PDF's own shadings (CMYK → RGB by MuPDF) | SVG | Matches the PDF render at 720 dpi to a mean of 2 / 255 per channel. Hairlines inside the wings are in the PDF too. |
| `header-logo.png` | https://citrinehotels.com/wp-content/uploads/2025/12/Untitled-design.png22.png | PNG, 531 × 212 px, RGBA | Header logo (desktop, class `logo_site-size`). Retrieved 2026-11-30. |

## Checked and not found

- **Mobile header logo** `https://citrinehotels.com/wp-content/uploads/2025/12/Untitled-design-1.png22-1.png`: byte-identical to `header-logo.png` (checked with `cmp`), so it is not kept twice.
- **Footer logo**: the footer has no separate logo image. The other images there are 170 × 68 partner logos.
- **Favicon**: `/favicon.ico` returns 404. The page has no `<link rel="icon">`. WordPress `site_icon` is set to media ID 677, but its `site_icon_url` is empty.
- **SVG or high-resolution master**: none. The WordPress media library has no SVG logo, and guessed originals such as `Untitled-design.png` and `logo.svg` in `2025/12/` return 404.

## Consequence

The only logo available is a **raster** file. The visible lockup inside it is only **254 × 89 px**: the canvas has 137 px of transparent padding left and right, and 56–67 px above and below. Its alpha is uneven, too: most "solid" pixels have alpha 232–251, not 255, so the logo shows slightly translucent on any background. **Decision (2026-11-30): this PNG is final.** No vector or reversed version will be requested. DESIGN.md §2 states the limits that follow: no sizes above 254 CSS px, the full lockup never on dark, and no favicon from this file.
