import { useMemo, useRef, useState } from "react";
import { Clock, MapPin, Navigation, Star } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { BranchCard, StatusBadge } from "./BranchCard";
import { branches, directionsUrl, mapEmbedUrl, type Branch } from "@/data/branches";

export function Branches({
  items = branches,
  showHeading = true,
}: {
  items?: Branch[];
  showHeading?: boolean;
}) {
  const cities = useMemo(() => ["All", ...new Set(items.map((b) => b.city))], [items]);
  const [filter, setFilter] = useState("All");
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const mapRef = useRef<HTMLDivElement>(null);

  const visible = filter === "All" ? items : items.filter((b) => b.city === filter);
  const active = items.find((b) => b.id === activeId) ?? items[0];

  const viewOnMap = (id: string) => {
    setActiveId(id);
    mapRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="branches" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {showHeading && (
          <SectionHeading
            eyebrow="Our Branches"
            title="Three homes for your coffee ritual"
            description="From our main branch in Magalang to the 24-hour spots in Skytech IT Park and Angeles City — same beans, same warmth, three neighbourhoods."
          />
        )}

        <Reveal delay={0.05} className="mt-10 flex flex-wrap justify-center gap-2.5">
          {cities.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-all duration-300 ${
                filter === c
                  ? "border-brown bg-brown text-butter shadow-soft"
                  : "border-border bg-card text-brown-deep hover:bg-butter-soft"
              }`}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((b, i) => (
            <BranchCard key={b.id} branch={b} delay={i * 0.08} onViewOnMap={viewOnMap} />
          ))}
        </div>

        <div ref={mapRef} className="mt-20">
          <SectionHeading
            eyebrow="Branch Map"
            title="Find the branch nearest to you"
            description="Pick a location to preview it on the map, check today's hours and open directions."
          />

          <Reveal delay={0.1} className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <ul className="flex flex-col gap-3">
              {items.map((b) => {
                const isActive = active?.id === b.id;
                return (
                  <li key={b.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(b.id)}
                      aria-pressed={isActive}
                      className={`w-full rounded-[1.75rem] border p-5 text-left transition-all duration-300 ${
                        isActive
                          ? "border-sage bg-butter-soft shadow-soft"
                          : "border-border bg-card hover:-translate-y-0.5 hover:shadow-soft"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex items-center gap-2.5">
                          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brown text-butter">
                            <MapPin className="size-4" aria-hidden="true" />
                          </span>
                          <span className="font-display text-lg text-brown-deep">{b.shortName}</span>
                        </span>
                        <StatusBadge branch={b} />
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                        {b.addressLines.join(", ")}
                      </p>
                      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-sage-deep">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="size-3.5" aria-hidden="true" />
                          {b.hours.label}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Star className="size-3.5 fill-current" aria-hidden="true" />
                          {b.rating.toFixed(1)}
                        </span>
                        <span>{b.services.join(" · ")}</span>
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-lift">
              {active && (
                <>
                  <iframe
                    key={active.id}
                    title={`Map showing ${active.name}`}
                    src={mapEmbedUrl(active)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[340px] w-full lg:h-[420px]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border p-6">
                    <div>
                      <h3 className="font-display text-xl text-brown-deep">{active.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {active.hours.label} · {active.services.join(", ")}
                      </p>
                    </div>
                    <a
                      href={directionsUrl(active)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brown px-6 text-sm font-semibold text-butter transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <Navigation className="size-4" aria-hidden="true" />
                      Get Directions
                    </a>
                  </div>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
