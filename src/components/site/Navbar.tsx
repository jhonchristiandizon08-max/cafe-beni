import { useEffect, useState } from "react";
import { Menu as MenuIcon, X } from "lucide-react";
import logoAsset from "@/assets/cafe-beni-logo.png.asset.json";

const links = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#menu", label: "Menu" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#branches", label: "Branches" },
  { href: "/locations", label: "Locations" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar({ solid = false }: { solid?: boolean } = {}) {
  const [scrolledRaw, setScrolled] = useState(false);
  const scrolled = solid || scrolledRaw;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-panel shadow-soft" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8"
      >
        <a href="/#home" className="flex min-w-0 items-center gap-3">
          <img
            src={logoAsset.url}
            alt="Café Béni logo"
            width={40}
            height={40}
            className="size-10 shrink-0 object-contain"
          />
          <span className="min-w-0">
            <span
              className={`block font-display text-lg leading-none ${scrolled ? "text-brown-deep" : "text-cream"}`}
            >
              Café Béni
            </span>
            <span
              className={`block text-[0.6rem] tracking-[0.3em] uppercase ${scrolled ? "text-sage-deep" : "text-butter"}`}
            >
              A Taste of the Blessed Life
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-6 xl:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative text-sm font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-sage after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100 ${
                  scrolled ? "text-foreground/80 hover:text-brown" : "text-cream/90 hover:text-butter"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="/#contact"
            className="hidden rounded-full bg-sage px-5 py-2.5 text-sm font-semibold text-cream shadow-soft transition-transform duration-300 hover:-translate-y-0.5 hover:bg-sage-deep sm:inline-flex"
          >
            Reserve Table
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            className={`grid size-11 place-items-center rounded-full border xl:hidden ${
              scrolled
                ? "border-border bg-card text-brown-deep"
                : "border-cream/30 bg-brown-deep/30 text-cream backdrop-blur-md"
            }`}
          >
            {open ? <MenuIconSwap open /> : <MenuIconSwap />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass-panel border-t border-border xl:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-base font-medium text-foreground/90 transition-colors hover:bg-butter-soft"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

function MenuIconSwap({ open }: { open?: boolean }) {
  return open ? (
    <X className="size-5" aria-hidden="true" />
  ) : (
    <MenuIcon className="size-5" aria-hidden="true" />
  );
}