import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, MapPin, Navigation, Star } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { MobileBar } from "@/components/site/MobileBar";
import { MenuSection } from "@/components/site/MenuSection";
import { Gallery } from "@/components/site/Gallery";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { StatusBadge } from "@/components/site/BranchCard";
import { ReservationForm } from "@/components/site/ReservationForm";
import { branches, directionsUrl, fullAddress, mapEmbedUrl } from "@/data/branches";

export const Route = createFileRoute("/branches/$branchId")({
  loader: ({ params }) => {
    const branch = branches.find((b) => b.id === params.branchId);
    if (!branch) throw notFound();
    return { branchId: branch.id };
  },
  head: ({ loaderData, params }) => {
    const b = branches.find((x) => x.id === loaderData?.branchId);
    if (!b) return { meta: [{ title: "Branch not found — Café Béni" }, { name: "robots", content: "noindex" }] };
    const url = `https://cafe-beni.lovable.app/branches/${params.branchId}`;
    const title = `${b.name} — Menu, Hours & Reservations`;
    const desc = `${b.name} at ${fullAddress(b)}. ${b.hours.label}. View the menu, get directions and request a table.`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: BranchPage,
  notFoundComponent: () => (
    <div className="grid min-h-dvh place-items-center p-8 text-center">
      <div>
        <h1 className="text-3xl text-brown-deep">Branch not found</h1>
        <Link to="/locations" className="mt-4 inline-block text-sage-deep underline">See all branches</Link>
      </div>
    </div>
  ),
  errorComponent: () => <p className="p-8 text-center">Something went wrong loading this branch.</p>,
});

function BranchPage() {
  const { branchId } = Route.useLoaderData();
  const b = branches.find((x) => x.id === branchId)!;
  const others = branches.filter((x) => x.id !== b.id);

  return (
    <div className="min-h-dvh bg-background">
      <Navbar />
      <main>
        <section className="relative isolate flex min-h-[70vh] items-end overflow-hidden">
          <img src={b.image} alt={b.imageAlt} className="absolute inset-0 -z-10 size-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brown-deep/90 via-brown-deep/40 to-brown-deep/20" />
          <Reveal className="mx-auto w-full max-w-7xl px-5 pt-36 pb-16 lg:px-8">
            <div className="flex flex-wrap gap-2">
              <StatusBadge branch={b} />
              {b.isMain && (
                <span className="rounded-full bg-butter px-3 py-1.5 text-xs font-semibold text-brown-deep">Main Branch</span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-cream/90 px-3 py-1.5 text-xs font-semibold text-brown-deep">
                <Star className="size-3 fill-current text-sage-deep" aria-hidden="true" /> {b.rating.toFixed(1)}
              </span>
            </div>
            <h1 className="mt-5 text-4xl leading-tight text-cream sm:text-6xl">{b.name}</h1>
            <p className="mt-4 flex items-center gap-2 text-cream/90"><MapPin className="size-4" aria-hidden="true" />{fullAddress(b)}</p>
            <p className="mt-2 flex items-center gap-2 text-cream/90"><Clock className="size-4" aria-hidden="true" />{b.hours.label}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#reserve" className="inline-flex min-h-12 items-center rounded-full bg-sage px-7 text-sm font-semibold text-cream hover:bg-sage-deep">Reserve a Table</a>
              <a href={directionsUrl(b)} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-cream/40 px-7 text-sm font-semibold text-cream hover:bg-cream/10">
                <Navigation className="size-4" aria-hidden="true" /> Get Directions
              </a>
            </div>
          </Reveal>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="eyebrow">About this branch</p>
            <ul className="mt-5 space-y-2 text-muted-foreground">
              {b.highlights.map((h) => <li key={h}>• {h}</li>)}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {b.services.map((s) => (
                <li key={s} className="rounded-full border border-border bg-butter-soft px-3 py-1.5 text-xs font-medium text-brown-deep">{s}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="overflow-hidden rounded-[2rem] border border-border shadow-lift">
            <iframe title={`Map of ${b.name}`} src={mapEmbedUrl(b)} loading="lazy" className="h-[320px] w-full" />
          </Reveal>
        </section>

        <MenuSection />

        <Gallery branchId={b.id} />

        <section id="reserve" className="mx-auto max-w-5xl px-5 py-24 lg:px-8">
          <SectionHeading eyebrow="Reservations" title={`Reserve at ${b.shortName}`} description="Send a request and the branch team will confirm your table." />
          <Reveal delay={0.1} className="mt-12"><ReservationForm branch={b} /></Reveal>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
          <p className="eyebrow text-center">Other branches</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <Link key={o.id} to="/branches/$branchId" params={{ branchId: o.id }} className="rounded-[1.75rem] border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-soft">
                <h3 className="font-display text-xl text-brown-deep">{o.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{o.hours.label}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <div className="h-14 sm:hidden" />
      <MobileBar />
      <Toaster position="top-center" />
    </div>
  );
}
