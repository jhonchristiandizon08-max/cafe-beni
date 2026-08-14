import { Reveal, SectionHeading } from "./Reveal";
import interiorAsset from "@/assets/our-story-landscape.jpg.asset.json";
import workspaceAsset from "@/assets/our-story-portrait.jpg.asset.json";

const interior = interiorAsset.url;
const workspace = workspaceAsset.url;

const stats = [
  { value: "4.4", label: "Guest rating" },
  { value: "24h", label: "Open daily" },
  { value: "60+", label: "Drinks & plates" },
  { value: "Free", label: "Parking & Wi-Fi" },
];

const offers = [
  "Premium handcrafted coffee",
  "Delicious all-day meals",
  "Freshly baked desserts",
  "Study-friendly environment",
  "Comfortable workspace",
  "Friendly staff & cozy ambiance",
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-[2rem] shadow-lift">
            <img
              src={interior}
              alt="Café Béni dining area with green booth seating, rattan chairs and a lush indoor planter"
              width={1200}
              height={900}
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
          <div className="absolute -bottom-12 -right-6 hidden w-64 overflow-hidden rounded-[1.5rem] border-4 border-background shadow-lift sm:block lg:-right-14 lg:w-80">
            <img
              src={workspace}
              alt="Wooden display shelf with Café Béni mugs, tumblers and takeaway cups beside a palm plant"
              width={900}
              height={1100}
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <SectionHeading
            align="left"
            eyebrow="Our Story"
            title="A neighbourhood café that never closes its door."
            description="Café Béni began with a simple idea: a place warm enough to feel like home, quiet enough to finish a thesis, and refined enough to slow down in. We roast for balance, plate with care, and keep the lights on around the clock for the students, makers and night owls of Skytech IT Park."
          />

          <Reveal delay={0.1}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {offers.map((o) => (
                <li key={o} className="flex items-start gap-3 text-sm text-foreground/85">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-sage" />
                  {o}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-border bg-card px-4 py-5 text-center shadow-soft"
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl text-brown">{s.value}</dd>
                  <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}