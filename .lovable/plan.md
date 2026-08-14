# Home Hero + logo visual update

Only the Navbar brand area and the Hero section change. Menu, Branches, About, Contact, Footer stay untouched.

## 1. Navbar logo area
- Remove the "A Taste of the Blessed Life" line under the wordmark.
- Enlarge the logo mark so it fills roughly three quarters of the header's brand height, keeping its natural aspect ratio (no crop, no stretch), with the "Café Béni" wordmark beside it.
- Scale down on small screens so the header stays balanced.

## 2. Hero
- Add a large centered Café Béni logo at the top of the hero stack, above the tagline. Fluid width so it stays prominent on desktop and comfortable on mobile, aspect ratio preserved.
- Tagline "A Taste of the Blessed Life" becomes the dominant type: responsive clamp scale landing around 36–48px mobile, 48–64px tablet, 64–80px desktop.
- Caption below reads:
  "Experience handcrafted coffee, premium meals, and a cozy atmosphere / where every visit feels like home." with an intentional break after "cozy atmosphere" on wider screens, wrapping naturally on mobile.
- Existing CTA buttons, badge, floating beans, and parallax/fade animations are kept as they are.

Resulting order: logo → tagline → caption → buttons.

## 3. Hero background photo
- Swap the current hero image for the Café Béni photo you're uploading next, as a full-bleed cover background with intelligent focal positioning so the subject stays visible.
- Keep the existing brand-toned dark overlay, tuned so the enlarged tagline and caption stay readable without dulling the photo. Overlay stays within the brown/sage palette already in the design tokens.

Note: the photo hasn't arrived yet — send it with your approval and I'll wire it in. If it isn't attached, everything else in this plan still ships and the current hero image stays.

## Technical notes
- Edits limited to `src/components/site/Navbar.tsx` and `src/components/site/Hero.tsx`, plus a new asset for the hero photo (uploaded to CDN and referenced by pointer).
- Tagline sizing via a Tailwind arbitrary `clamp()` value; caption break via a `<br className="hidden sm:block" />`.
- No design tokens, palette values, or other components changed.
