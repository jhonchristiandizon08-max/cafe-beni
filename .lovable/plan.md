# Café Béni — Branding & Menu Update

Content-only update. No redesign: same palette, typography, animations, layout.

## 1. Tagline
Replace the current tagline wording with **"A Taste of the Blessed Life"** wherever the tagline appears (hero, footer intro line, page/social meta descriptions), keeping existing type styles.

## 2. Logo
Waiting on your upload. Once it lands:
- Nav bar and footer mark swap in at the current sizes and responsive behaviour.
- Favicon derived from the same file.
Until then the current coffee-cup icon stays.

## 3. Beverage menu
Rewrite the menu data with your exact names and prices:
- **Coffee Based** — 14 drinks, each with Hot and Iced prices shown as two small chips on the card (a dash when one isn't offered). Milk substitutions (Soy ₱45, Almond ₱50, Oat ₱50) shown as a small note under the category.
- **Non-Coffee** — 9 drinks, same Hot/Iced chip treatment.
- **Premium Teas** — 6 teas, all ₱155 hot.
- **Blended Coffee** — 8 items.
- **Blended Non-Coffee** — 4 items (new category, split out from the old "Blended").
- **Yogurt Smoothies** — 5 items.
- **Juices (Iced)** — 8 items.

## 4. Food menu
Categories added in your order: All Day Breakfast, Appetizers, Sandwiches, Soup, Main Courses, Pasta, Panizza, Pizza, Salad, Barkada Bundle, Béni Deals.
- Barkada Bundle (₱580) and Béni Deals (BD1 ₱1,005 / BD2 ₱1,005 / BD3 ₱995) get cards listing their inclusions.
- The nine categories without items yet render a tidy "Menu coming soon" state inside the existing tab layout, ready for you to paste items later.

## Technical notes
- Work is confined to `src/data/menu.ts` (data model + content) and `src/components/site/MenuSection.tsx` (price chips, inclusions list, empty state). The tab strip, cards, grid and animations are untouched.
- `MenuItem` type extends to `{ name; priceHot?; priceIced?; price?; includes?: string[] }` so a single card component handles all category shapes.
- Prices render with ₱ and thousands separators.
- Tagline edits touch `Hero.tsx`, `Footer.tsx`, `__root.tsx` and route `head()` descriptions only.
