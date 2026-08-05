import { CalendarCheck, CupSoda, Home, Images, MapPin } from "lucide-react";

const items = [
  { href: "#home", label: "Home", icon: Home },
  { href: "#menu", label: "Menu", icon: CupSoda },
  { href: "#gallery", label: "Gallery", icon: Images },
  { href: "#visit", label: "Visit", icon: MapPin },
  { href: "#contact", label: "Reserve", icon: CalendarCheck },
];

export function MobileBar() {
  return (
    <nav
      aria-label="Quick navigation"
      className="glass-panel fixed inset-x-0 bottom-0 z-50 border-t border-border pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      <ul className="grid grid-cols-5">
        {items.map((i) => (
          <li key={i.href}>
            <a
              href={i.href}
              className="flex min-h-14 flex-col items-center justify-center gap-1 text-[0.65rem] font-medium text-brown-deep/80 transition-colors active:text-brown"
            >
              <i.icon className="size-5" aria-hidden="true" />
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}