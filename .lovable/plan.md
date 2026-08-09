# Add the official Café Béni logo

Swap the placeholder coffee-cup icon for the uploaded logo (coffee bean sprouting leaves, held in an open hand) across the site, and use it as the favicon.

## What changes

1. **Logo asset** — upload the transparent PNG to CDN storage and reference it through an asset pointer in `src/assets/`.
2. **Navbar** — replace the brown circle + Lucide `Coffee` icon with the logo image, sized to match the current 40px mark. Wordmark "Café Béni" and the "Open 24 Hours" line stay as-is, including the scroll-aware light/dark colour switch.
3. **Footer** — same swap for the footer mark next to "Café Béni".
4. **Mobile menu / any other coffee-icon brand marks** — checked and swapped where the icon is used as the brand logo (decorative coffee icons in content sections stay).
5. **Favicon** — downscale the logo to a square 64x64 `public/favicon.png`, point the root route's icon link at it, and remove the old `favicon.ico`.
6. **Metadata** — leave copy unchanged; only the icon link is updated.

Nothing else about layout, spacing, colours, or animations changes.

## Technical notes

- Asset created with `lovable-assets create` from the upload; imported as `import logo from "@/assets/cafe-beni-logo.png.asset.json"` and used via `logo.url`.
- Favicon must be a real file in `public/`, not a CDN pointer — generated with an ImageMagick resize that pads rather than stretches.
- `alt="Café Béni logo"` on the navbar image; footer image marked decorative since the wordmark sits beside it.
