import { useState, type FormEvent } from "react";
import { Coffee, Facebook, Instagram, Twitter } from "lucide-react";
import { toast } from "sonner";

const quickLinks = [
  { href: "/#about", label: "About" },
  { href: "/#menu", label: "Menu" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#branches", label: "Our Branches" },
  { href: "/locations", label: "Locations" },
  { href: "/#contact", label: "Contact" },
];

const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook, label: "Facebook" },
  { icon: Twitter, label: "X" },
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
            <span className="grid size-10 place-items-center rounded-full bg-butter text-brown-deep">
              <Coffee className="size-5" aria-hidden="true" />
            </span>
            <span className="font-display text-xl text-cream">Café Béni</span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Brewed with passion. Shared with purpose. A cozy 24-hour café in Skytech IT Park.
          </p>
          <ul className="mt-6 flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href="/#contact"
                  aria-label={`Café Béni on ${s.label}`}
                  className="grid size-11 place-items-center rounded-full border border-cream/20 transition-colors duration-300 hover:bg-cream/10"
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
          <h3 className="text-sm tracking-[0.24em] text-butter uppercase">Hours & Location</h3>
          <p className="mt-5 text-sm leading-relaxed">
            Open 24 hours, 7 days a week
            <br />
            Kitchen: 7:00 AM – 11:00 PM
          </p>
          <address className="mt-4 text-sm leading-relaxed not-italic">
            5HRM+C6J MacArthur Highway
            <br />
            Skytech IT Park, Mabalacat City, Pampanga
          </address>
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
          © {new Date().getFullYear()} Café Béni. All rights reserved.
        </p>
      </div>
    </footer>
  );
}