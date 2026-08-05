export type MenuItem = { name: string; price: number };
export type MenuCategory = { id: string; label: string; blurb: string; items: MenuItem[] };

const p = (names: string[], base: number, step = 5): MenuItem[] =>
  names.map((name, i) => ({ name, price: base + (i % 4) * step }));

export const menu: MenuCategory[] = [
  {
    id: "coffee",
    label: "Coffee",
    blurb: "Single-origin espresso, pulled to order.",
    items: p(
      [
        "Espresso",
        "Spanish Latte",
        "Caramel Macchiato",
        "Salted Caramel",
        "Café Americano",
        "Butterscotch Cookie Latte",
        "Vanilla Almond Latte",
        "Café Latte",
        "Dirty Matcha",
        "White Mocha",
        "Dark Mocha",
        "Hazelnut Latte",
        "Cappuccino",
        "Mochaccino",
      ],
      135,
    ),
  },
  {
    id: "non-coffee",
    label: "Non-Coffee",
    blurb: "Creamy, caffeine-free comfort in a cup.",
    items: p(
      [
        "Green Matcha",
        "Double Chocolate",
        "Strawberry Matcha",
        "Strawberry Bliss",
        "White Chocolate",
        "Butterscotch",
        "Strawberry Chocolate",
        "Blueberry Matcha",
        "Blueberry Bliss",
      ],
      140,
    ),
  },
  {
    id: "tea",
    label: "Premium Tea",
    blurb: "Whole-leaf infusions, steeped slowly.",
    items: p(["Chamomile", "Hibiscus", "Earl Grey", "English Breakfast", "Jasmine", "Mint"], 120),
  },
  {
    id: "blended",
    label: "Blended",
    blurb: "Ice-blended classics, coffee and beyond.",
    items: p(
      [
        "Java Chip",
        "Coffee Jelly",
        "Dark Mocha",
        "Oreo Latte",
        "Tiramisu",
        "Almond Latte",
        "Black Forest",
        "Mochaccino",
        "Dark Choco Kitkat",
        "Biscoff Frappe Crunch",
        "Hazelnut Choco Kitkat",
        "Oreo Madagascar",
      ],
      155,
    ),
  },
  {
    id: "smoothies",
    label: "Smoothies",
    blurb: "Yogurt smoothies blended with real fruit.",
    items: p(
      [
        "Blueberry Yogurt",
        "Kiwi Yogurt",
        "Strawberry Yogurt",
        "Ube Queso Yogurt",
        "Supreme Matcha Yogurt",
      ],
      160,
    ),
  },
  {
    id: "juices",
    label: "Juices",
    blurb: "Bright lemonades and cold-pressed refreshers.",
    items: p(
      [
        "Green Apple Lemonade",
        "Cucumber Lemonade",
        "Tropical Passion Tea",
        "Citrus Lemonade",
        "Blue Lemonade",
        "Orange Lemonade",
        "Lavender Berries",
        "Pink Lemonade",
      ],
      125,
    ),
  },
  {
    id: "food",
    label: "Food",
    blurb: "All-day plates made to share or savour solo.",
    items: p(
      [
        "Tuna Salad Sandwich",
        "Chicken Quesadilla",
        "Beef Truffle Cream",
        "Pizza Margherita",
        "Pork Tonkatsu",
        "Bistke Negro",
        "Bacon & Egg",
      ],
      245,
      15,
    ),
  },
  {
    id: "desserts",
    label: "Desserts",
    blurb: "Baked in-house every single morning.",
    items: p(
      ["Basque Burnt Cheesecake", "Blueberry Cheesecake", "Matcha Cheesecake"],
      185,
      10,
    ),
  },
];
