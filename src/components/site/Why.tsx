import {
  Accessibility,
  Armchair,
  Car,
  Clock,
  Coffee,
  CakeSlice,
  Laptop,
  Leaf,
  BookOpen,
  Smile,
  Wifi,
} from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const perks = [
  { icon: Clock, title: "Open 24 Hours", text: "Sunrise espresso or 3 a.m. deadline — we're open." },
  { icon: Wifi, title: "Fast Wi-Fi", text: "Stable fibre connection across every seat." },
  { icon: BookOpen, title: "Study Friendly", text: "Long tables, outlets and no time limits." },
  { icon: Coffee, title: "Great Coffee", text: "Specialty beans pulled by trained baristas." },
  { icon: CakeSlice, title: "Premium Desserts", text: "Basque cheesecakes baked every morning." },
  { icon: Leaf, title: "Quiet Atmosphere", text: "Low music, soft lighting, calm corners." },
  { icon: Armchair, title: "Outdoor Seating", text: "Breezy patio under warm string lights." },
  { icon: Car, title: "Free Parking", text: "Ample on-site parking, day and night." },
  { icon: Accessibility, title: "Wheelchair Accessible", text: "Step-free entry and accessible restrooms." },
  { icon: Laptop, title: "Laptop Friendly", text: "Power outlets at nearly every table." },
  { icon: Smile, title: "Friendly Staff", text: "Recommendations, refills and real hospitality." },
];

export function Why() {
  return (
    <section id="why" className="bg-[var(--gradient-warm)] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Why Café Béni"
          title="Built for long stays and short breaks alike"
          description="Every detail — from the outlets to the lighting — is designed around the way people actually use a café."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {perks.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={(i % 3) * 0.08}>
                <div className="group h-full rounded-[1.75rem] border border-border bg-card p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                  <span className="grid size-12 place-items-center rounded-2xl bg-butter-soft text-brown transition-colors duration-500 group-hover:bg-sage group-hover:text-accent-foreground">
                    <p.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl text-brown-deep">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}