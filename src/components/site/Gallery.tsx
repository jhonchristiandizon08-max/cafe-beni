import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { SectionHeading } from "./Reveal";
import { galleryShots } from "@/data/gallery";
import { branches } from "@/data/branches";

export function Gallery({ branchId }: { branchId?: string }) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [active, setActive] = useState<string>("all");
  const filter = branchId ?? active;
  const shots = useMemo(
    () => (filter === "all" ? galleryShots : galleryShots.filter((s) => s.branchId === filter)),
    [filter],
  );
  const branch = branchId ? branches.find((b) => b.id === branchId) : undefined;
  const tabs = [{ id: "all", label: "All Branches" }, ...branches.map((b) => ({ id: b.id, label: b.shortName }))];

  return (
    <section id="gallery" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title={branch ? `Moments at ${branch.shortName}` : "Moments from the room"}
          description="Coffee, desserts, quiet corners and the golden-hour glow that regulars come back for."
        />

        {!branchId && (
          <div role="tablist" aria-label="Choose a branch gallery" className="mt-10 flex flex-wrap justify-center gap-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active === t.id}
                onClick={() => setActive(t.id)}
                className={`min-h-10 rounded-full border px-5 text-sm font-medium transition-colors ${
                  active === t.id
                    ? "border-sage bg-sage text-cream"
                    : "border-border bg-card text-brown-deep hover:bg-butter-soft"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}

        <div key={filter} className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {shots.map((s, i) => (
            <motion.button
              key={s.src + s.alt}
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
        {lightbox !== null && shots[lightbox] && (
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
              src={shots[lightbox].src}
              alt={shots[lightbox].alt}
              className="max-h-[85dvh] w-auto rounded-[1.5rem] object-contain shadow-lift"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
