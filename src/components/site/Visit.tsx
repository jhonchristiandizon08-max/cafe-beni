import { Accessibility, Car, Clock, MapPin, ShoppingBag, Trees, UtensilsCrossed } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const features = [
  { icon: Clock, label: "Open 24 Hours" },
  { icon: Car, label: "Free Parking" },
  { icon: Trees, label: "Outdoor Seating" },
  { icon: Accessibility, label: "Wheelchair Accessible" },
  { icon: ShoppingBag, label: "Takeout" },
  { icon: UtensilsCrossed, label: "Dine-In" },
];

export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Skytech+IT+Park+MacArthur+Highway+Mabalacat+Pampanga";

export function Visit() {
  return (
    <section id="visit" className="bg-[var(--gradient-warm)] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Visit Us"
          title="Find us in Skytech IT Park"
          description="Right along MacArthur Highway — easy to reach, easy to park, always open."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="overflow-hidden rounded-[2rem] border border-border shadow-lift">
            <iframe
              title="Map showing Café Béni in Skytech IT Park, Mabalacat City"
              src="https://www.google.com/maps?q=Skytech%20IT%20Park%20MacArthur%20Highway%20Mabalacat%20Pampanga&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full lg:h-full lg:min-h-[460px]"
            />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div className="rounded-[2rem] border border-border bg-card p-8 shadow-soft">
              <span className="grid size-11 place-items-center rounded-2xl bg-butter-soft text-brown">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl text-brown-deep">Café Béni</h3>
              <address className="mt-3 text-sm leading-relaxed text-muted-foreground not-italic">
                5HRM+C6J MacArthur Highway
                <br />
                Skytech IT Park
                <br />
                Mabalacat City, Pampanga
              </address>
              <p className="mt-4 text-xs text-sage-deep">
                Nearby landmark — Skytech IT Park main entrance
              </p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-brown px-6 text-sm font-semibold text-butter transition-transform duration-300 hover:-translate-y-0.5"
              >
                Get Directions
              </a>
            </div>

            <ul className="grid grid-cols-2 gap-3">
              {features.map((f) => (
                <li
                  key={f.label}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 text-sm text-foreground/85 shadow-soft"
                >
                  <f.icon className="size-4 shrink-0 text-sage" aria-hidden="true" />
                  <span className="min-w-0 truncate">{f.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}