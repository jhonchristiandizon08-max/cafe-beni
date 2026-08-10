import { useState, type FormEvent } from "react";
import { Facebook, Instagram, Navigation } from "lucide-react";
import logoAsset from "@/assets/cafe-beni-logo.png.asset.json";
import { toast } from "sonner";
import { branches, directionsUrl, SOCIALS } from "@/data/branches";

const quickLinks = [
  { href: "/#about", label: "About" },
  { href: "/#menu", label: "Menu" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#branches", label: "Our Branches" },
  { href: "/locations", label: "Locations" },
  { href: "/#contact", label: "Contact" },
];

const socials = [
  { icon: Facebook, label: "Facebook", href: SOCIALS.facebook },
  { icon: Instagram, label: "Instagram", href: SOCIALS.instagram },
];

export function Footer() {
  const [email, setEmail] = useState("");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    setEmail("");
    toast.success("You're on the list — see you at the counter.");
  };

  return (
    <footer className="bg-brown-deep text-cream/85">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logoAsset.url}
              alt=""
              aria-hidden="true"
              width={40}
              height={40}
              className="size-10 shrink-0 object-contain"
            />
            <span className="font-display text-xl text-cream">Café Béni</span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            A Taste of the Blessed Life. Three cozy cafés across Pampanga.
          </p>
          <ul className="mt-6 flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Café Béni on ${s.label}`}
                  className="grid size-11 place-items-center rounded-full border border-cream/20 transition-all duration-300 hover:-translate-y-0.5 hover:border-butter hover:bg-cream/10 hover:text-butter"
                >
                  <s.icon className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-sm tracking-[0.24em] text-butter uppercase">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-butter">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm tracking-[0.24em] text-butter uppercase">Our Branches</h3>
          <ul className="mt-5 space-y-5">
            {branches.map((b) => (
              <li key={b.id}>
                <p className="text-sm font-semibold text-cream">
                  {b.isMain ? `Main Branch – ${b.shortName}` : `${b.shortName} Branch`}
                </p>
                <address className="mt-1 text-sm leading-relaxed not-italic">
                  {b.addressLines.join(", ")}
                </address>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                  <a
                    href={directionsUrl(b)}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Get directions to ${b.name}`}
                    className="inline-flex items-center gap-1.5 text-butter transition-colors hover:text-cream"
                  >
                    <Navigation className="size-3.5" aria-hidden="true" />
                    Get Directions
                  </a>
                  {b.facebook && (
                    <a
                      href={b.facebook}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${b.name} on Facebook`}
                      className="inline-flex items-center gap-1.5 text-butter transition-colors hover:text-cream"
                    >
                      <Facebook className="size-3.5" aria-hidden="true" />
                      Facebook
                    </a>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm tracking-[0.24em] text-butter uppercase">Newsletter</h3>
          <p className="mt-5 text-sm leading-relaxed">
            Seasonal drinks, dessert drops and late-night specials.
          </p>
          <form onSubmit={subscribe} className="mt-5 flex flex-col gap-3">
            <label htmlFor="newsletter" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="min-h-12 rounded-full border border-cream/20 bg-cream/10 px-5 text-sm text-cream placeholder:text-cream/50 focus:border-butter focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-12 rounded-full bg-butter px-6 text-sm font-semibold text-brown-deep transition-transform duration-300 hover:-translate-y-0.5"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <p className="mx-auto max-w-7xl px-5 py-6 text-center text-xs text-cream/60 lg:px-8">
          © 2022 Café Béni. All rights reserved.
        </p>
      </div>
    </footer>
  );
}