# Menu Navigation Restructure

Reduce the menu to 9 tabs by grouping related categories into sections inside a single tab. No items are removed and the card design, chips, animations and responsive grid stay exactly as they are.

## New tab list

Coffee Based · Non-Coffee · Blended Coffee · Blended Non-Coffee · All Day Breakfast · Food · Main Courses · Barkada Bundle · Béni Deals

## Non-Coffee tab

Four labelled sections in order, each keeping its current items and prices:

1. Non-Coffee (9 drinks)
2. Premium Teas (6 teas, hot ₱155)
3. Yogurt Smoothies (5 smoothies)
4. Juices (8 lemonades/refreshers)

## Food tab

Seven labelled sections in order: Appetizers, Sandwiches, Soup, Pasta, Panizza, Pizza, Salad. These have no items yet, so each section shows the existing "Menu coming soon" state under its own heading rather than one blank tab.

## Technical notes

- `src/data/menu.ts`: change `MenuCategory` to hold `sections: { id, label, blurb?, note?, items }[]` instead of a flat `items` array. Single-section categories (Coffee Based, Blended, All Day Breakfast, Main Courses, bundles) keep one unnamed section so their layout is unchanged. Premium Teas / Smoothies / Juices become sections of Non-Coffee; the seven food categories become sections of a new `food` category.
- `src/components/site/MenuSection.tsx`: render sections in sequence inside the animated tab panel. Show a section heading only when the tab has more than one section, so existing single-section tabs render identically. Reuse the current card grid and the "coming soon" block per empty section.
- Card markup, price chips, includes lists, tab styling and motion transitions are untouched.
