# Food Menu Content Update

Fill every food category with real items and prices. No layout, styling or animation changes — the same cards, price chips and grid already used by the drinks render these items.

## All Day Breakfast (4 items)

Daing na Bangus ₱315 · Bacon & Egg ₱355 · Hungarian Sausage & Egg ₱370 · 3-Piece Pancake ₱285

## Food tab sections

- Appetizers (9): Supreme Beef Nachos ₱410, Potato Fries ₱165, Chicken Tenders ₱345, Fish and Chips ₱315, Chicken Wings ₱365, Beef Quesadilla ₱325, Chicken Quesadilla ₱325, Cheese Quesadilla ₱310, Potato Croquettes ₱325
- Sandwiches (4): Crispy Chicken ₱325, Tuna ₱265, Eggdrop ₱280, Monte Cristo ₱375
- Soup (1): Special Ramyeon ₱295
- Pasta (9): Chicken Alfredo ₱370, Charlie Chan ₱370, Beef Truffle Cream ₱445, Shrimp Aglio Olio ₱395, Carbonara ₱390, Chicken Parmigiana ₱395, Spaghetti Meatballs ₱385, Tuna Pesto ₱370, Seafood Cioppino ₱445
- Panizza (2): Pepperoni ₱400, Rolled Temptation ₱400
- Pizza (7): Chargee ₱595, Aglio Formaggio ₱400, Hawaiian ₱510, La Viande ₱510, Margherita ₱420, Takoyaki ₱490, Gamberi El Pesto Cremoso ₱535
- Salad (3): Chicken Caesar ₱335, Insalata Balsamico with Grilled Chicken ₱320, Waldorf ₱325

## Notes

- Main Courses was not part of this list, so that tab keeps its current "coming soon" state.
- Section blurbs stay; only the empty-state block disappears once a section has items.

## Technical

- `src/data/menu.ts`: populate the `items` arrays for the `all-day-breakfast` section and the seven food sections using the existing `flat([...])` helper.
- `src/components/site/MenuSection.tsx`: unchanged — it already renders the coming-soon block only for empty sections. Food/breakfast sections fall back to the existing food image via `imageFor`.
