import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { menu } from "@/data/menu";
import { SectionHeading } from "./Reveal";
import coffeeImg from "@/assets/g-coffee.jpg";
import foodImg from "@/assets/g-food.jpg";
import dessertImg from "@/assets/g-dessert.jpg";

const images: Record<string, string> = {
  coffee: coffeeImg,
  "non-coffee": coffeeImg,
  tea: coffeeImg,
  blended: coffeeImg,
  smoothies: dessertImg,
  juices: coffeeImg,
  food: foodImg,
  desserts: dessertImg,
};

export function MenuSection() {
  const [active, setActive] = useState(menu[0]!.id);
  const category = menu.find((c) => c.id === active)!;

  return (
    <section id="menu" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <SectionHeading
        eyebrow="The Menu"
        title="Crafted cup by cup, plate by plate"
        description="Eight curated categories, all served around the clock. Prices in Philippine pesos."
      />

      <div
        role="tablist"
        aria-label="Menu categories"
        className="mt-12 flex flex-wrap justify-center gap-2"
      >
        {menu.map((c) => (
          <button
            key={c.id}
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={active === c.id}
            aria-controls={`panel-${c.id}`}
            onClick={() => setActive(c.id)}
            className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-all duration-300 ${
              active === c.id
                ? "bg-brown text-butter shadow-soft"
                : "border border-border bg-card text-foreground/75 hover:border-sage hover:text-brown"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">{category.blurb}</p>

      <AnimatePresence mode="wait">
        <motion.ul
          key={category.id}
          id={`panel-${category.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${category.id}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {category.items.map((item) => (
            <li key={item.name}>
              <article className="group h-full overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="aspect-4/3 overflow-hidden">
                  <img
                    src={images[category.id]}
                    alt={item.name}
                    width={900}
                    height={900}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="flex items-start justify-between gap-4 p-6">
                  <div className="min-w-0">
                    <h3 className="text-lg leading-snug text-brown-deep">{item.name}</h3>
                    <p className="eyebrow mt-1.5">{category.label}</p>
                  </div>
                  <p className="shrink-0 rounded-full bg-butter-soft px-3 py-1 text-sm font-semibold text-brown">
                    ₱{item.price}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </section>
  );
}