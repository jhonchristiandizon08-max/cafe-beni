import { Star } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const reviews = [
  {
    name: "Althea R.",
    role: "College Student",
    text: "I finished my whole thesis here. It's open all night, the Wi-Fi never drops, and nobody rushes you out. The Spanish latte is dangerous in the best way.",
  },
  {
    name: "Marco D.",
    role: "Remote Professional",
    text: "Peaceful environment, real desk-height tables and outlets everywhere. I take client calls from the outdoor patio and it still feels calm.",
  },
  {
    name: "Jen & Paolo",
    role: "Coffee Enthusiasts",
    text: "The staff are genuinely friendly and know their beans. Great coffee, better cheesecake — the Basque burnt is the best in Pampanga.",
  },
];

export function Testimonials() {
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <SectionHeading
        eyebrow="Reviews"
        title="Loved by students, night owls and locals"
        description="Rated 4.4 by guests who come for the coffee and stay for the quiet."
      />

      <ul className="mt-14 grid gap-6 lg:grid-cols-3">
        {reviews.map((r, i) => (
          <li key={r.name}>
            <Reveal delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-[1.75rem] border border-border bg-card p-8 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="flex gap-1" aria-label="Rated 5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4 fill-butter text-butter" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-5 grow text-base leading-relaxed text-foreground/85">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage font-semibold text-accent-foreground">
                    {r.name.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-brown-deep">{r.name}</span>
                    <span className="block text-xs text-muted-foreground">{r.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}