import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Why } from "@/components/site/Why";
import { MenuSection } from "@/components/site/MenuSection";
import { Gallery } from "@/components/site/Gallery";
import { Testimonials } from "@/components/site/Testimonials";
import { Visit } from "@/components/site/Visit";
import { Branches } from "@/components/site/Branches";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { MobileBar } from "@/components/site/MobileBar";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Café Béni — Specialty Coffee in Skytech IT Park, Open 24/7" },
      {
        name: "description",
        content:
          "Handcrafted coffee, premium meals and desserts in a cozy, study-friendly café open 24 hours along MacArthur Highway, Mabalacat City, Pampanga.",
      },
      { property: "og:title", content: "Café Béni — Brewed with Passion, Shared with Purpose" },
      {
        property: "og:description",
        content:
          "A premium 24-hour specialty coffee shop in Skytech IT Park: great coffee, desserts, fast Wi-Fi and quiet corners.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CafeOrCoffeeShop",
          name: "Café Béni",
          servesCuisine: ["Coffee", "Desserts", "Sandwiches"],
          openingHours: "Mo-Su 00:00-23:59",
          address: {
            "@type": "PostalAddress",
            streetAddress: "5HRM+C6J MacArthur Highway, Skytech IT Park",
            addressLocality: "Mabalacat City",
            addressRegion: "Pampanga",
            addressCountry: "PH",
          },
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.4", reviewCount: "120" },
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-dvh bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Why />
        <MenuSection />
        <Gallery />
        <Testimonials />
        <Branches />
        <Visit />
        <Contact />
      </main>
      <Footer />
      <div className="h-14 sm:hidden" />
      <MobileBar />
      <Toaster position="top-center" />
    </div>
  );
}
