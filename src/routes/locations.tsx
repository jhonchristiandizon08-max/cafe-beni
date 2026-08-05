import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { MobileBar } from "@/components/site/MobileBar";
import { Branches } from "@/components/site/Branches";
import { Reveal } from "@/components/site/Reveal";
import { branches, fullAddress } from "@/data/branches";

export const Route = createFileRoute("/locations")({
  component: LocationsPage,
  head: () => ({
    meta: [
      { title: "Café Béni Locations — 3 Branches in Pampanga" },
      {
        name: "description",
        content:
          "Find every Café Béni branch: Skytech IT Park (24 hours), Angeles City and Magalang. Addresses, hours, services, maps and directions.",
      },
      { property: "og:title", content: "Café Béni Locations — Skytech, Angeles City & Magalang" },
      {
        property: "og:description",
        content:
          "Three Café Béni branches across Pampanga with hours, services, live open status and one-tap directions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/locations" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: branches.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "CafeOrCoffeeShop",
              name: b.name,
              address: fullAddress(b),
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: String(b.rating),
                reviewCount: "20",
              },
            },
          })),
        }),
      },
    ],
  }),
});

function LocationsPage() {
  return (
    <div className="min-h-dvh bg-background">
      <Navbar solid />
      <main>
        <section className="bg-[var(--gradient-warm)] px-5 pt-36 pb-16 lg:px-8 lg:pt-44">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Locations</p>
            <h1 className="mt-4 text-4xl leading-tight text-brown-deep sm:text-6xl">
              Every Café Béni, one page
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Three branches across Pampanga — with live open status, services, maps and directions.
              More locations are on the way.
            </p>
          </Reveal>
        </section>
        <Branches />
      </main>
      <Footer />
      <div className="h-14 sm:hidden" />
      <MobileBar />
      <Toaster position="top-center" />
    </div>
  );
}
