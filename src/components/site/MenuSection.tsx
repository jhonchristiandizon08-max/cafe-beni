import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { menu, peso, type MenuItem, type MenuSectionGroup } from "@/data/menu";
import { SectionHeading } from "./Reveal";
import coffeeImg from "@/assets/g-coffee.jpg";
import foodImg from "@/assets/g-food.jpg";
import dessertImg from "@/assets/g-dessert.jpg";

const images: Record<string, string> = {
  coffee: coffeeImg,
  "non-coffee": coffeeImg,
  tea: coffeeImg,
  blended: coffeeImg,
  "blended-non-coffee": dessertImg,
  smoothies: dessertImg,
  juices: coffeeImg,
  "barkada-bundle": foodImg,
  "beni-deals": foodImg,
};

const imageFor = (s: MenuSectionGroup) => images[s.id] ?? foodImg;

function PriceChip({ label, value }: { label?: string; value: number }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-butter-soft px-3 py-1 text-sm font-semibold text-brown">
      {label && <span className="text-[0.65rem] tracking-[0.14em] text-brown/70 uppercase">{label}</span>}
      {peso(value)}
    </span>
  );
}

export function MenuSection() {
  const [active, setActive] = useState(menu[0]!.id);
  const [query, setQuery] = useState("");
  const category = menu.find((c) => c.id === active)!;
  const showHeadings = category.sections.length > 1;

  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!q) return [];
    return menu.flatMap((c) =>
      c.sections.flatMap((s) =>
        s.items
          .filter(
            (i) =>
              i.name.toLowerCase().includes(q) ||
              s.label.toLowerCase().includes(q) ||
              c.label.toLowerCase().includes(q),
          )
          .map((item) => ({ item, section: s })),
      ),
    );
  }, [q]);

  return (
    <section id="menu" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <SectionHeading
        eyebrow="The Menu"
        title="Crafted cup by cup, plate by plate"
        description="Curated drinks and all-day plates, served around the clock. Prices in Philippine pesos."
      />

      <div className="mx-auto mt-10 flex max-w-md items-center gap-2 rounded-full border border-border bg-card px-4 shadow-soft focus-within:border-sage">
        <Search aria-hidden="true" className="size-4 shrink-0 text-sage-deep" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the menu…"
          aria-label="Search the menu"
          className="min-h-11 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="shrink-0 rounded-full p-1 text-muted-foreground transition-colors hover:text-brown"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      {q ? (
        <div className="mt-10">
          <p className="text-center text-sm text-muted-foreground">
            {results.length === 0
              ? `No menu items match “${query.trim()}”.`
              : `${results.length} item${results.length === 1 ? "" : "s"} match “${query.trim()}”.`}
          </p>
          {results.length > 0 && (
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {results.map(({ item, section }) => (
                <li key={`${section.id}-${item.name}`}>
                  <ItemCard item={item} section={section} />
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <>
      <div
        role="tablist"
        aria-label="Menu categories"
        className="mt-8 flex flex-wrap justify-center gap-2"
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
      {category.note && (
        <p className="mt-2 text-center text-xs tracking-wide text-sage-deep">{category.note}</p>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={category.id}
          id={`panel-${category.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${category.id}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
          className="space-y-14"
        >
          {category.sections.map((section) => (
            <div key={section.id}>
              {showHeadings && (
                <div className="mt-14 text-center">
                  <h3 className="font-display text-2xl text-brown-deep sm:text-3xl">
                    {section.label}
                  </h3>
                  {section.blurb && (
                    <p className="mt-2 text-sm text-muted-foreground">{section.blurb}</p>
                  )}
                </div>
              )}

              {section.items.length === 0 ? (
                <div className="mt-10 rounded-[1.75rem] border border-dashed border-border bg-card/60 px-8 py-16 text-center">
                  <p className="font-display text-2xl text-brown-deep">Menu coming soon</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Our {section.label.toLowerCase()} selection is being finalised — ask our baristas
                    in-store for today's offerings.
                  </p>
                </div>
              ) : (
                <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {section.items.map((item) => (
                    <li key={item.name}>
                      <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                        <div className="aspect-4/3 overflow-hidden">
                          <img
                            src={imageFor(section)}
                            alt={item.name}
                            width={900}
                            height={900}
                            loading="lazy"
                            className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        </div>
                        <div className="flex flex-1 flex-col gap-4 p-6">
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <h4 className="text-lg leading-snug text-brown-deep">{item.name}</h4>
                              <p className="eyebrow mt-1.5">{section.label}</p>
                            </div>
                            {item.price !== undefined && (
                              <div className="shrink-0">
                                <PriceChip value={item.price} />
                              </div>
                            )}
                          </div>

                          {item.includes && (
                            <ul className="space-y-1.5 text-sm text-muted-foreground">
                              {item.includes.map((inc) => (
                                <li key={inc} className="flex gap-2">
                                  <span aria-hidden="true" className="text-sage-deep">
                                    ·
                                  </span>
                                  {inc}
                                </li>
                              ))}
                            </ul>
                          )}

                          {(item.hot !== undefined || item.iced !== undefined) && (
                            <div className="mt-auto flex flex-wrap gap-2">
                              {item.hot !== undefined && <PriceChip label="Hot" value={item.hot} />}
                              {item.iced !== undefined && (
                                <PriceChip label="Iced" value={item.iced} />
                              )}
                            </div>
                          )}
                        </div>
                      </article>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
