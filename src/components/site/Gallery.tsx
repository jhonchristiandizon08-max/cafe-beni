import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { SectionHeading } from "./Reveal";
import gCoffee from "@/assets/g-coffee.jpg";
import gDessert from "@/assets/g-dessert.jpg";
import gWorkspace from "@/assets/g-workspace.jpg";
import gNight from "@/assets/g-night.jpg";
import gInterior from "@/assets/g-interior.jpg";
import gPeople from "@/assets/g-people.jpg";
import gFood from "@/assets/g-food.jpg";
import hero from "@/assets/hero.jpg";

const shots = [
  { src: gCoffee, alt: "Latte art in a cream ceramic cup", tag: "Coffee" },
  { src: gInterior, alt: "Sunlit café interior with arched windows", tag: "Interior" },
  { src: gDessert, alt: "Slice of Basque burnt cheesecake", tag: "Desserts" },
  { src: gWorkspace, alt: "Quiet workspace corner with laptop", tag: "Workspace" },
  { src: gNight, alt: "Outdoor seating at night under string lights", tag: "Night ambiance" },
  { src: gPeople, alt: "Two friends laughing over coffee", tag: "Customers" },
  { src: gFood, alt: "Grilled sandwich with side salad", tag: "Food" },
  { src: hero, alt: "Barista pouring coffee at golden hour", tag: "Outdoor seating" },
];

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments from the room"
          description="Coffee, desserts, quiet corners and the golden-hour glow that regulars come back for."
        />

        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {shots.map((s, i) => (
            <motion.button
              key={s.alt}
              type="button"
              onClick={() => setLightbox(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.06 }}
              className="group block w-full overflow-hidden rounded-[1.5rem] shadow-soft focus-visible:ring-2 focus-visible:ring-sage focus-visible:outline-none"
              aria-label={`Open image: ${s.alt}`}
            >
              <span className="relative block">
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  className="w-full transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-brown-deep/70 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="text-xs tracking-[0.24em] text-cream uppercase">{s.tag}</span>
                </span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[60] grid place-items-center bg-brown-deep/90 p-5 backdrop-blur-sm"
          >
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setLightbox(null)}
              className="absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-cream/15 text-cream"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <motion.img
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              src={shots[lightbox]!.src}
              alt={shots[lightbox]!.alt}
              className="max-h-[85dvh] w-auto rounded-[1.5rem] object-contain shadow-lift"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}