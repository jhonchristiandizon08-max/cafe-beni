export type MenuItem = {
  name: string;
  /** Single price (₱) for items with one variant. */
  price?: number;
  /** Hot / iced pricing for drinks served both ways. */
  hot?: number;
  iced?: number;
  /** Inclusions for bundles and set deals. */
  includes?: string[];
};

export type MenuSectionGroup = {
  id: string;
  /** Heading rendered above the group (only shown when a tab has 2+ groups). */
  label: string;
  /** Optional line rendered under the group heading. */
  blurb?: string;
  items: MenuItem[];
};

export type MenuCategory = {
  id: string;
  label: string;
  blurb: string;
  /** Optional note rendered under the category blurb (e.g. add-ons). */
  note?: string;
  sections: MenuSectionGroup[];
};

const flat = (entries: [string, number][]): MenuItem[] =>
  entries.map(([name, price]) => ({ name, price }));

export const menu: MenuCategory[] = [
  {
    id: "coffee",
    label: "Coffee Based",
    blurb: "Single-origin espresso, pulled to order.",
    note: "Milk substitutions: Soy ₱45 · Almond ₱50 · Oat ₱50",
    sections: [
      {
        id: "coffee",
        label: "Coffee Based",
        items: [
          { name: "Espresso", hot: 110 },
          { name: "Spanish Latte", hot: 200, iced: 210 },
          { name: "Caramel Macchiato", hot: 205, iced: 215 },
          { name: "Salted Caramel", hot: 205, iced: 215 },
          { name: "Café Americano", hot: 160, iced: 165 },
          { name: "Butterscotch Cookie Latte", hot: 205, iced: 215 },
          { name: "Vanilla Almond Latte", hot: 190, iced: 205 },
          { name: "Café Latte", hot: 180, iced: 185 },
          { name: "Dirty Matcha", hot: 220, iced: 235 },
          { name: "White Mocha", hot: 205, iced: 215 },
          { name: "Dark Mocha", hot: 205, iced: 215 },
          { name: "Hazelnut Latte", hot: 190, iced: 205 },
          { name: "Cappuccino", hot: 180, iced: 185 },
          { name: "Mochaccino", hot: 205, iced: 215 },
        ],
      },
    ],
  },
  {
    id: "non-coffee",
    label: "Non-Coffee",
    blurb: "Creamy comfort, whole-leaf teas, yogurt smoothies and bright refreshers.",
    sections: [
      {
        id: "non-coffee",
        label: "Non-Coffee",
        blurb: "Creamy, caffeine-free comfort in a cup.",
        items: [
          { name: "Green Matcha", hot: 195, iced: 215 },
          { name: "Double Chocolate", hot: 195, iced: 205 },
          { name: "Strawberry Matcha", hot: 235 },
          { name: "Strawberry Bliss", iced: 210 },
          { name: "White Chocolate", hot: 195, iced: 205 },
          { name: "Butterscotch", hot: 195, iced: 205 },
          { name: "Strawberry Chocolate", iced: 235 },
          { name: "Blueberry Matcha", iced: 235 },
          { name: "Blueberry Bliss", iced: 235 },
        ],
      },
      {
        id: "tea",
        label: "Premium Teas",
        blurb: "Whole-leaf infusions, steeped slowly. All served hot.",
        items: ["Chamomile", "Hibiscus", "Earl Grey", "English Breakfast", "Jasmine", "Mint"].map(
          (name) => ({ name, hot: 155 }),
        ),
      },
      {
        id: "smoothies",
        label: "Yogurt Smoothies",
        blurb: "Yogurt smoothies blended with real fruit.",
        items: flat([
          ["Blueberry Yogurt", 110],
          ["Kiwi Yogurt", 160],
          ["Strawberry Yogurt", 180],
          ["Ube Queso Yogurt", 180],
          ["Supreme Matcha Yogurt", 190],
        ]),
      },
      {
        id: "juices",
        label: "Juices",
        blurb: "Bright lemonades and cold-pressed refreshers. All served iced.",
        items: flat([
          ["Green Apple Lemonade with Lychee", 170],
          ["Cucumber Lemonade", 175],
          ["Tropical Passion Tea", 175],
          ["Citrus Lemonade", 170],
          ["Blue Lemonade", 170],
          ["Orange Lemonade", 170],
          ["Lavender Berries", 175],
          ["Pink Lemonade", 170],
        ]),
      },
    ],
  },
  {
    id: "blended",
    label: "Blended Coffee",
    blurb: "Ice-blended espresso classics.",
    sections: [
      {
        id: "blended",
        label: "Blended Coffee",
        items: flat([
          ["Java Chip", 245],
          ["Coffee Jelly", 230],
          ["Dark Mocha", 245],
          ["Oreo Latte", 230],
          ["Tiramisu", 230],
          ["Almond Latte", 225],
          ["Black Forest", 230],
          ["Mochaccino", 240],
        ]),
      },
    ],
  },
  {
    id: "blended-non-coffee",
    label: "Blended Non-Coffee",
    blurb: "Frappés for the sweet tooth, zero espresso.",
    sections: [
      {
        id: "blended-non-coffee",
        label: "Blended Non-Coffee",
        items: flat([
          ["Dark Choco Kitkat", 240],
          ["Biscoff Frappe Crunch", 285],
          ["Hazelnut Choco Kitkat", 240],
          ["Oreo Madagascar", 230],
        ]),
      },
    ],
  },
  {
    id: "all-day-breakfast",
    label: "All Day Breakfast",
    blurb: "Morning plates served from open to close.",
    sections: [{ id: "all-day-breakfast", label: "All Day Breakfast", items: [] }],
  },
  {
    id: "food",
    label: "Food",
    blurb: "Small plates, sandwiches, pasta, stone-baked pizza and crisp salads.",
    sections: [
      { id: "appetizers", label: "Appetizers", blurb: "Small plates to start the table.", items: [] },
      { id: "sandwiches", label: "Sandwiches", blurb: "Stacked, pressed and served warm.", items: [] },
      { id: "soup", label: "Soup", blurb: "Comfort in a bowl.", items: [] },
      { id: "pasta", label: "Pasta", blurb: "Twirled fresh in-house.", items: [] },
      { id: "panizza", label: "Panizza", blurb: "Our thin, crisp house speciality.", items: [] },
      { id: "pizza", label: "Pizza", blurb: "Stone-baked with generous toppings.", items: [] },
      { id: "salad", label: "Salad", blurb: "Crisp greens, bright dressings.", items: [] },
    ],
  },
  {
    id: "mains",
    label: "Main Courses",
    blurb: "Hearty plates made to order.",
    sections: [{ id: "mains", label: "Main Courses", items: [] }],
  },
  {
    id: "barkada-bundle",
    label: "Barkada Bundle",
    blurb: "Built for sharing with the whole barkada.",
    sections: [
      {
        id: "barkada-bundle",
        label: "Barkada Bundle",
        items: [
          {
            name: "Barkada Bundle",
            price: 580,
            includes: ["Beef Quesadilla", "Chicken Tenders", "Fries", "Chips"],
          },
        ],
      },
    ],
  },
  {
    id: "beni-deals",
    label: "Béni Deals",
    blurb: "Set deals good for the family table.",
    sections: [
      {
        id: "beni-deals",
        label: "Béni Deals",
        items: [
          {
            name: "BD1",
            price: 1005,
            includes: [
              "Sweet Chicken Mamba",
              "Chicken Tenders",
              "Bistek Negro with Garden Salad",
              "1 Platter of Rice",
            ],
          },
          {
            name: "BD2",
            price: 1005,
            includes: [
              "Chicken Cordon Bleu",
              "Beef Teriyaki",
              "Pork Tonkatsu with Garden Salad",
              "1 Platter of Rice",
            ],
          },
          {
            name: "BD3",
            price: 995,
            includes: ["Whole Pepperoni Panizza", "Chopsuey", "1 Platter of Rice"],
          },
        ],
      },
    ],
  },
];

export const peso = (n: number) => `₱${n.toLocaleString("en-PH")}`;
